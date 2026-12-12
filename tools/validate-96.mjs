#!/usr/bin/env node
/* Validate the 96/96 invariants: one home stage, one authentic quote and one
   explicit soundtrack assignment per poet. Run: node tools/validate-96.mjs */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
for (const f of ['data/poets-26.js', 'data/poets-24.js', 'data/poets-24b.js', 'data/quotes.js', 'data/stages-26.js', 'data/stages-hidden.js', 'data/poet-detail.js', 'data.js', 'data/effects.js', 'data/personality.js']) {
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
// MBTI + zodiac for every poet (zodiac may be 不詳 with stated basis).
const PERSONALITY = globalThis.POET_PERSONALITY || {};
const ZODIACS = new Set(['白羊座','金牛座','雙子座','巨蟹座','獅子座','處女座','天秤座','天蠍座','射手座','摩羯座','水瓶座','雙魚座','不詳']);
let unknownZodiac = 0;
for (const c of D.CHARS) {
  const p = PERSONALITY[c.id];
  if (!p) { errors.push(`${c.id}: missing personality entry`); continue; }
  if (!/^[EI][NS][TF][JP]$/.test(p.mbti || '')) errors.push(`${c.id}: invalid MBTI ${p.mbti}`);
  if (!ZODIACS.has(p.zodiac)) errors.push(`${c.id}: invalid zodiac ${p.zodiac}`);
  if (p.zodiac === '不詳') unknownZodiac++;
  if (!p.zodiacBasis) errors.push(`${c.id}: missing zodiacBasis`);
  if (!p.mbtiNoteZh) errors.push(`${c.id}: missing mbtiNoteZh`);
  if (!p.relationZh || p.relationZh.length < 30) errors.push(`${c.id}: missing/short relationZh`);
}
if (Object.keys(PERSONALITY).length !== D.CHARS.length)
  errors.push(`personality entries ${Object.keys(PERSONALITY).length} != poets ${D.CHARS.length}`);
// Detailed bios, geo/era, no canned move text
const DETAIL = globalThis.POET_DETAIL || {};
const BANNED = /crosses the arena in a line of light|化作一道光|fills the arena|充滿整個擂台/;
for (const c of D.CHARS) {
  const d = DETAIL[c.id];
  if (!d) { errors.push(`${c.id}: missing poet-detail`); continue; }
  if (!d.bioLong || d.bioLong.length < 180) errors.push(`${c.id}: bioLong too short`);
  if (!d.bioLongZh || d.bioLongZh.length < 60) errors.push(`${c.id}: bioLongZh too short`);
  if (!d.geo || typeof d.geo.lat !== 'number' || typeof d.geo.lon !== 'number' || !d.geo.placeZh || typeof d.geo.birth !== 'number')
    errors.push(`${c.id}: missing geo/era`);
  if (d.geo && (d.geo.lat < -60 || d.geo.lat > 82 || d.geo.lon < -180 || d.geo.lon > 180)) errors.push(`${c.id}: geo out of range`);
  for (const [k, m] of Object.entries(c.moves)) {
    const txt = [m.poem, m.poemZh, m.effectDesc, m.effectDescZh, m.explanation, m.explanationZh].join(' ');
    if (BANNED.test(txt)) errors.push(`${c.id}.${k}: canned template text remains`);
    if (!m.src) errors.push(`${c.id}.${k}: missing src`);
  }
}
if (Object.keys(DETAIL).length !== D.CHARS.length) errors.push(`poet-detail entries ${Object.keys(DETAIL).length} != ${D.CHARS.length}`);
if (errors.length) {
  console.error('VALIDATION FAILED\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${D.CHARS.length} poets, ${D.STAGES.length} stages (144 home + 2 hidden), unique home stage + quote + BGM for every poet, 60 move effects assigned to all poets and all used, MBTI+zodiac+relationZh, detailed bios, geo/era and no canned move text for all poets (${unknownZodiac} zodiac 不詳).`);
