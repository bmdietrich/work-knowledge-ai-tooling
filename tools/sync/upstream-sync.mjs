#!/usr/bin/env node
/**
 * upstream-sync — drift detector against the source monorepo.
 *
 * The work-know harness was extracted (sanitized + restructured) from a source
 * monorepo whose skills/guides/scaffolding keep evolving. Files here are NOT
 * byte-identical to upstream, so this tool does not diff content across repos.
 * Instead it keeps a hash BASELINE of the upstream files as of the last time a
 * maintainer ported changes. `status` reports which upstream files changed
 * since that baseline; the maintainer ports what matters, then runs `accept`
 * to re-baseline.
 *
 * Usage:
 *   node tools/sync/upstream-sync.mjs status  [--upstream <path>]
 *   node tools/sync/upstream-sync.mjs accept  [--upstream <path>]
 *   node tools/sync/upstream-sync.mjs diff <upstream-rel-path> [--upstream <path>]
 *
 * Upstream root resolution: --upstream flag > WORK_KNOW_UPSTREAM env >
 * manifest `upstreamDefault` (relative paths resolve from this repo's root).
 *
 * Exit codes: 0 = no drift, 1 = drift found (status), 2 = error.
 */

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, '..', '..');
const MANIFEST_PATH = join(HERE, 'upstream-manifest.json');

function fail(msg) {
  console.error(`upstream-sync: ${msg}`);
  process.exit(2);
}

function loadManifest() {
  if (!existsSync(MANIFEST_PATH)) fail(`manifest not found: ${MANIFEST_PATH}`);
  return JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
}

function resolveUpstream(manifest, flagValue) {
  const raw = flagValue || process.env.WORK_KNOW_UPSTREAM || manifest.upstreamDefault;
  if (!raw) fail('no upstream root: use --upstream, WORK_KNOW_UPSTREAM, or manifest upstreamDefault');
  const root = resolve(REPO_ROOT, raw);
  if (!existsSync(root)) fail(`upstream root does not exist: ${root}`);
  return root;
}

function walk(dir, out) {
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === '.git' || entry === '.DS_Store') continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (st.isFile()) out.push(full);
  }
  return out;
}

/** Expand tracked entries (files or directories) to a sorted list of upstream-relative file paths. */
function expandTracked(upstreamRoot, tracked) {
  const files = new Set();
  const missing = [];
  for (const entry of tracked) {
    const full = join(upstreamRoot, entry);
    if (!existsSync(full)) {
      missing.push(entry);
      continue;
    }
    if (statSync(full).isDirectory()) {
      for (const f of walk(full, [])) files.add(relative(upstreamRoot, f));
    } else {
      files.add(entry);
    }
  }
  return { files: [...files].sort(), missing };
}

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

function currentState(upstreamRoot, manifest) {
  const { files, missing } = expandTracked(upstreamRoot, manifest.tracked);
  const hashes = {};
  for (const f of files) hashes[f] = sha256(join(upstreamRoot, f));
  return { hashes, missing };
}

function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];
  const flagIdx = args.indexOf('--upstream');
  const flagValue = flagIdx >= 0 ? args[flagIdx + 1] : undefined;

  const manifest = loadManifest();
  const upstreamRoot = resolveUpstream(manifest, flagValue);
  const baseline = manifest.baseline || {};
  const { hashes: current, missing } = currentState(upstreamRoot, manifest);

  if (cmd === 'accept') {
    manifest.baseline = current;
    manifest.baselinedAt = new Date().toISOString();
    manifest.baselinedFrom = upstreamRoot;
    writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
    console.log(`baseline updated: ${Object.keys(current).length} files from ${upstreamRoot}`);
    if (missing.length) console.log(`  (tracked-but-missing upstream entries: ${missing.join(', ')})`);
    return;
  }

  if (cmd === 'diff') {
    const rel = args[1];
    if (!rel || rel.startsWith('--')) fail('diff needs an upstream-relative path');
    console.log(`upstream file: ${join(upstreamRoot, rel)}`);
    console.log('No cross-repo auto-diff (files are restructured); open the upstream file and port by hand.');
    return;
  }

  if (cmd !== 'status') {
    console.log('usage: upstream-sync.mjs status|accept|diff [--upstream <path>]');
    process.exit(cmd ? 2 : 0);
  }

  const changed = [];
  const added = [];
  const removed = [];
  for (const [f, h] of Object.entries(current)) {
    if (!(f in baseline)) added.push(f);
    else if (baseline[f] !== h) changed.push(f);
  }
  for (const f of Object.keys(baseline)) if (!(f in current)) removed.push(f);

  const clean = !changed.length && !added.length && !removed.length;
  console.log(`upstream: ${upstreamRoot}`);
  console.log(`baseline: ${manifest.baselinedAt || 'never'} (${Object.keys(baseline).length} files)`);
  if (missing.length) console.log(`tracked-but-missing upstream entries: ${missing.join(', ')}`);
  if (clean) {
    console.log('no drift — harness baseline matches upstream.');
    return;
  }
  const print = (label, list) => {
    if (!list.length) return;
    console.log(`\n${label} (${list.length}):`);
    for (const f of list) console.log(`  ${f}`);
  };
  print('CHANGED since baseline', changed);
  print('NEW upstream files', added);
  print('REMOVED upstream files', removed);
  console.log('\nPort relevant changes into this repo (sanitize!), then: node tools/sync/upstream-sync.mjs accept');
  process.exit(1);
}

main();
