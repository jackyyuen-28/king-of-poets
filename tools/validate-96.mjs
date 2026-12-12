#!/usr/bin/env node
/* Validate the 96/96 invariants: one home stage, one authentic quote and one
   explicit soundtrack assignment per poet. Run: node tools/validate-96.mjs */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
for (const f of ['data/poets-26.js', 'data/poets-24.js', 'data/poets-24b.js', 'data/quotes.js', 'data/stages-26.js', 'data/stages-hidden.js', 'data.js', 'data/effects.js']) {
  eval(readFileSync(join(root, f), 'utf8'));
}
const D = globalThis.POET_DATA;
const errors = [];
if (D.CHARS.length !== 144) errors.push(`expected 144 poets, got ${D.CHARS.length}`);
if (D.STAGES.length !== 146) errors.push(`expected 146 stages (144 home + 2 hidden), got ${D.STAGES.length}`);
if (D.STAGES.filter(s => s.hidden).length !== 2) errors.push('expected exactly 2 hidden stages');
const homes = new Set(D.CHARS.map(c => c.homeStage));
if (homes.size !== D.CHARS.length) errors.push(`home stages not unique: ${homes.size}/${D.CHARS.length}`);
for (const c of D.CHARS) {
  if (!D.STAGES[c.homeStage]) errors.push(`${c.id}: homeStage out of range`);
  if (!c.quote?.quoteEn || !c.quote?.quoteZh || !c.quote?.source) errors.push(`${c.id}: missing authentic quote`);
}
for (const s of D.STAGES) {
  if (!s.hidden && !s.poetId) errors.push(`stage ${s.id}: no resident poet`);
  if (!s.loreZh || !s.lore) errors.push(`stage ${s.id}: missing bilingual lore`);
}
// Soundtrack mapping lives in engine.js; check every poet id appears in it.
const engine = readFileSync(join(root, 'engine.js'), 'utf8');
const bgmBlock = engine.slice(engine.indexOf('const POET_BGM'), engine.indexOf('function themeForChar'));
for (const c of D.CHARS) {
  if (!bgmBlock.includes(`'${c.id}'`)) errors.push(`${c.id}: no explicit BGM assignment`);
}
// 60 move effects: every poet assigned, every effect used.
const EFFECTS = globalThis.POET_EFFECTS || {};
const POET_EFFECT = globalThis.POET_EFFECT || {};
const effectIds = Object.keys(EFFECTS);
if (effectIds.length !== 60) errors.push(`expected 60 move effects, got ${effectIds.length}`);
const usedEffects = new Set();
for (const c of D.CHARS) {
  const eid = POET_EFFECT[c.id];
  if (!eid) errors.push(`${c.id}: no move-effect assignment`);
  else if (!EFFECTS[eid]) errors.push(`${c.id}: unknown move effect ${eid}`);
  else usedEffects.add(eid);
}
for (const eid of effectIds) {
  if (!usedEffects.has(eid)) errors.push(`effect ${eid}: not assigned to any poet`);
  if (!EFFECTS[eid].name || !EFFECTS[eid].nameZh) errors.push(`effect ${eid}: missing bilingual name`);
}
if (errors.length) {
  console.error('VALIDATION FAILED\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${D.CHARS.length} poets, ${D.STAGES.length} stages (144 home + 2 hidden), unique home stage + quote + BGM for every poet, 60 move effects assigned to all poets and all used.`);
