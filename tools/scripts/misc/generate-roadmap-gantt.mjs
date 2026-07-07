#!/usr/bin/env node
/**
 * Reads docs/work/{product}/roadmap.yaml and injects a chronological timeline
 * table between <!-- TIMELINE:START --> and <!-- TIMELINE:END --> markers in ROADMAP.md.
 *
 * NOTE: Paths (docs/work) are currently hardcoded below. A future version should
 * read these from a `.work-know.yaml` config file at the workspace root rather than
 * assuming fixed directory names.
 *
 * Usage:
 *   node tools/scripts/misc/generate-roadmap-gantt.mjs <product>
 *   node tools/scripts/misc/generate-roadmap-gantt.mjs --all
 */

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join, resolve } from 'path';
import { load } from 'js-yaml';

const DOCS_WORK = resolve(process.cwd(), 'docs/work');
const MARKER_START = '<!-- TIMELINE:START -->';
const MARKER_END = '<!-- TIMELINE:END -->';

function parseRoadmap(yamlPath) {
  const raw = readFileSync(yamlPath, 'utf-8');
  const data = load(raw);
  if (!data || typeof data !== 'object' || !Array.isArray(data.initiatives)) {
    return null;
  }
  return data;
}

function toDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

function formatUS(date) {
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  const y = date.getUTCFullYear();
  return `${m}/${d}/${y}`;
}

function collectDates(roadmap) {
  const entries = [];

  for (const init of roadmap.initiatives) {
    const plan = init.plan || init.title || 'unnamed';

    if (init.start) {
      const d = toDate(init.start);
      if (d) entries.push({ date: d, initiative: plan, type: 'start', detail: 'Work starts' });
    }
    if (init.target) {
      const d = toDate(init.target);
      if (d) entries.push({ date: d, initiative: plan, type: 'target', detail: 'Delivery target' });
    }
    if (Array.isArray(init.milestones)) {
      for (const m of init.milestones) {
        const d = toDate(m.target);
        if (d) entries.push({ date: d, initiative: plan, type: 'milestone', detail: m.name || 'Milestone' });
      }
    }
  }

  entries.sort((a, b) => a.date.getTime() - b.date.getTime());
  return entries;
}

function generateTimeline(roadmap) {
  const entries = collectDates(roadmap);
  if (entries.length === 0) return '*No dates found in roadmap.yaml.*';

  const lines = [];
  lines.push('## Timeline');
  lines.push('');
  lines.push('| Date         | Initiative                             | Type      | Detail                                           |');
  lines.push('|--------------|----------------------------------------|-----------|--------------------------------------------------|');

  for (const e of entries) {
    const date = formatUS(e.date);
    const init = e.initiative.padEnd(38).slice(0, 38);
    const type = e.type.padEnd(9).slice(0, 9);
    const detail = e.detail.slice(0, 48);
    lines.push(`| ${date}   | ${init} | ${type} | ${detail} |`);
  }

  return lines.join('\n');
}

function injectIntoMarkdown(mdPath, block) {
  let content = readFileSync(mdPath, 'utf-8');

  const startIdx = content.indexOf(MARKER_START);
  const endIdx = content.indexOf(MARKER_END);

  // Remove old GANTT markers if present
  const oldGanttStart = '<!-- GANTT:START -->';
  const oldGanttEnd = '<!-- GANTT:END -->';
  const gs = content.indexOf(oldGanttStart);
  const ge = content.indexOf(oldGanttEnd);
  if (gs !== -1 && ge !== -1) {
    content = content.slice(0, gs) + content.slice(ge + oldGanttEnd.length);
  }

  if (startIdx === -1 || endIdx === -1) {
    const injection = `\n${MARKER_START}\n${block}\n${MARKER_END}\n`;
    const titleEnd = content.indexOf('\n---');
    if (titleEnd !== -1) {
      content = content.slice(0, titleEnd) + injection + '\n' + content.slice(titleEnd);
    } else {
      content = injection + '\n' + content;
    }
  } else {
    content =
      content.slice(0, startIdx + MARKER_START.length) +
      '\n' +
      block +
      '\n' +
      content.slice(endIdx);
  }

  writeFileSync(mdPath, content, 'utf-8');
}

function processProduct(product) {
  const productDir = join(DOCS_WORK, product);
  const yamlPath = join(productDir, 'roadmap.yaml');
  const mdPath = join(productDir, 'ROADMAP.md');

  if (!existsSync(yamlPath)) {
    console.log(`  skip ${product}: no roadmap.yaml`);
    return true;
  }
  if (!existsSync(mdPath)) {
    console.log(`  skip ${product}: no ROADMAP.md`);
    return true;
  }

  try {
    const roadmap = parseRoadmap(yamlPath);
    if (!roadmap) {
      console.error(`  ERROR ${product}: failed to parse roadmap.yaml`);
      return false;
    }
    const timeline = generateTimeline(roadmap);
    injectIntoMarkdown(mdPath, timeline);
    console.log(`  ✓ ${product}: timeline injected into ROADMAP.md`);
    return true;
  } catch (e) {
    console.error(`  ERROR ${product}: ${e.message}`);
    return false;
  }
}

function listProducts() {
  return readdirSync(DOCS_WORK).filter((f) => {
    const p = join(DOCS_WORK, f);
    return statSync(p).isDirectory() && !f.startsWith('.');
  });
}

// --- Main ---
const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: generate-roadmap-gantt.mjs <product> | --all');
  process.exit(1);
}

let products;
if (args[0] === '--all') {
  products = listProducts();
} else {
  products = args;
}

console.log('Generating roadmap timelines...');
let errors = 0;
for (const p of products) {
  if (!processProduct(p)) errors++;
}

if (errors > 0) {
  console.error(`\n${errors} product(s) had issues.`);
  process.exit(1);
}
console.log('\nDone.');
