#!/usr/bin/env node
// work-know — installer CLI.
//
// Runs from a checkout, an npm install, or directly via npx:
//   npx github:USER/work-know#v0.1.0 init [target]
//   npx work-know@0.1.0 init [target]          (after publish)
//   work-know init [target]                    (local link / global install)
//
// `init` copies the harness into a target repo, merges the config (never
// clobbering an existing one), scaffolds docs/work + docs/know, and wires
// per-skill editor symlinks. Idempotent. Cross-platform (symlink with a
// copy fallback where symlinks are unavailable).

import { fileURLToPath } from 'node:url';
import { dirname, join, relative, resolve, sep } from 'node:path';
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readlinkSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';

const PKG_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// What gets merged into the target repo, as [source, dest] pairs.
// Skills (with their references/ + scaffolding/) are self-contained dirs:
// package skills/<name> lands at .agents/skills/<name> in the consumer repo.
// README/CHANGELOG/semver-policy, package.json, and tools/sync (maintainer
// drift tracking) are intentionally NOT copied.
const COPY = [
  ['skills/work', '.agents/skills/work'],
  ['skills/know', '.agents/skills/know'],
  ['docs/agents', 'docs/agents'],
  ['tools/scripts', 'tools/scripts'],
  ['docs/work/README.md', 'docs/work/README.md'],
  ['docs/know/README.md', 'docs/know/README.md'],
];

const SCAFFOLD_DIRS = ['docs/work/_backlog', 'docs/work/_archived', 'docs/know'];
const EDITORS = ['.claude', '.cursor'];
const SKILLS = ['work', 'know'];

const FORCE = process.env.WORK_KNOW_FORCE === '1';

// ---- tiny output helpers ----
const log = (s = '') => console.log(s);
const die = (s) => {
  console.error(`ERROR: ${s}`);
  process.exit(1);
};

// ---- subcommand: init ----
function init(target) {
  const TARGET = resolve(target ?? process.cwd());

  if (TARGET === PKG_ROOT) {
    die('target is the package dir itself. Pass your repo path:\n  work-know init /path/to/your-repo');
  }
  if (!existsSync(TARGET) || !lstatSync(TARGET).isDirectory()) {
    die(`target not a directory: ${TARGET}`);
  }

  log('work-know init');
  log(`  source: ${PKG_ROOT}`);
  log(`  target: ${TARGET}`);
  log('');

  // 1. copy package content (merge trees)
  log('Copying package files:');
  for (const [srcRel, dstRel] of COPY) {
    const src = join(PKG_ROOT, srcRel);
    if (!existsSync(src)) continue;
    const dst = join(TARGET, dstRel);
    mkdirSync(dirname(dst), { recursive: true });
    cpSync(src, dst, { recursive: true });
    log(`  + ${srcRel}${srcRel === dstRel ? '' : ` -> ${dstRel}`}`);
  }

  // 2. config — never clobber
  const cfg = join(TARGET, '.work-know.yaml');
  if (existsSync(cfg)) {
    log('  = .work-know.yaml exists — left untouched');
  } else {
    cpSync(join(PKG_ROOT, '.work-know.yaml'), cfg);
    log('  + .work-know.yaml');
  }

  // 3. scaffold work/know dirs (keep empty dirs in git)
  log('Scaffolding dirs:');
  for (const d of SCAFFOLD_DIRS) {
    const abs = join(TARGET, d);
    if (existsSync(abs)) {
      log(`  = ${d}/ exists`);
    } else {
      mkdirSync(abs, { recursive: true });
      writeFileSync(join(abs, '.gitkeep'), '');
      log(`  + ${d}/`);
    }
  }

  // 4. editor skill symlinks (per-skill, composes with existing setups)
  log('Wiring editor skill discovery (per-skill):');
  let collision = false;
  for (const ed of EDITORS) {
    for (const sk of SKILLS) {
      collision = linkOneSkill(TARGET, ed, sk) || collision;
    }
  }
  if (collision) {
    log('');
    log('  NOTE: one or more skills collided with an existing real dir/file.');
    log('  Resolve manually (rename theirs, or point agents.specs at a different name),');
    log('  then re-run. Nothing was overwritten.');
  }

  log('');
  log('Done. Next:');
  log('  1. Edit .work-know.yaml — layout.profile, default_scope, vocabulary.scope_unit, git.integration_branch.');
  log('  2. In your editor: /know <scope>  •  /work create requirements <scope>/<plan>  •  /work status');
  log('  3. Roadmap: node tools/scripts/misc/generate-roadmap-gantt.mjs <scope>');
}

// Wire one editor's skills/<skill> -> ../../.agents/skills/<skill>.
// Returns true on a real-file collision (caller aggregates).
function linkOneSkill(TARGET, editorDir, skill) {
  const skillsDir = join(TARGET, editorDir, 'skills');
  const link = join(skillsDir, skill);
  const rel = join('..', '..', '.agents', 'skills', skill); // from .ed/skills/ to root
  const canonical = join(TARGET, '.agents', 'skills', skill);

  mkdirSync(skillsDir, { recursive: true });

  let st;
  try {
    st = lstatSync(link);
  } catch {
    st = null;
  }

  if (st && st.isSymbolicLink()) {
    const cur = readlinkSync(link);
    let resolvesToCanonical = false;
    try {
      resolvesToCanonical = realpathSync(link) === realpathSync(canonical);
    } catch {
      /* dangling */
    }
    if (cur === rel || resolvesToCanonical) {
      log(`  = ${editorDir}/skills/${skill} -> already linked`);
    } else if (FORCE) {
      rmSync(link);
      makeLink(rel, link, canonical);
      log(`  ~ ${editorDir}/skills/${skill} -> relinked (was foreign: ${cur})`);
    } else {
      log(`  ! ${editorDir}/skills/${skill} -> foreign symlink (${cur}); skipped (WORK_KNOW_FORCE=1 to replace)`);
    }
    return false;
  }

  if (st) {
    const kind = st.isDirectory() ? 'dir' : 'file';
    log(`  ✗ ${editorDir}/skills/${skill} EXISTS as a real ${kind} — name collision, NOT touched`);
    return true;
  }

  makeLink(rel, link, canonical);
  log(`  + ${editorDir}/skills/${skill} -> ${rel}`);
  return false;
}

// Symlink with a copy fallback (Windows without privilege/dev-mode).
function makeLink(rel, link, canonical) {
  try {
    symlinkSync(rel, link, 'dir');
  } catch (e) {
    if (process.platform === 'win32') {
      cpSync(canonical, link, { recursive: true });
      log(`    (symlink unavailable — copied instead: ${relative(process.cwd(), link)})`);
    } else {
      throw e;
    }
  }
}

// ---- arg parsing ----
const [cmd, ...rest] = process.argv.slice(2);
switch (cmd) {
  case 'init':
    init(rest[0]);
    break;
  case undefined:
  case '-h':
  case '--help':
  case 'help':
    log('work-know — governed planning (/work) + institutional memory (/know) harness.');
    log('');
    log('Usage:');
    log('  work-know init [target]   Install into target repo (default: cwd)');
    log('');
    log('Env:');
    log('  WORK_KNOW_FORCE=1         Replace foreign skill symlinks');
    break;
  default:
    die(`unknown command: ${cmd}\nRun \`work-know help\`.`);
}
