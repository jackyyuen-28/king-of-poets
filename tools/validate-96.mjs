#!/usr/bin/env node
/* Validate the 168/170 invariants: one home stage, one authentic quote, one
   faction and one explicit soundtrack assignment per poet, painted map
   backgrounds present, and 24C art ids registered. Run: node tools/validate-96.mjs */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
globalThis.window = globalThis;
for (const f of ['data/poets-26.js', 'data/poets-24.js', 'data/poets-24b.js', 'data/poets-24c.js', 'data/quotes.js', 'data/quotes-24c.js', 'data/stages-26.js', 'data/stages-hidden.js', 'data/poet-detail.js', 'data/detail-24c.js', 'data/geo-24c.js', 'data/factions.js', 'data/factions-24c.js', 'data/effects.js', 'data/personality.js', 'data/personality-24c.js', 'data/poets-ipnhk.js','data/quotes-ipnhk.js','data/personality-ipnhk.js','data/factions-ipnhk.js','data/detail-ipnhk.js', 'data.js']) {
  eval(readFileSync(join(root, f), 'utf8'));
}
const D = globalThis.POET_DATA;
const errors = [];

if (D.STAGES.length !== D.CHARS.length+2) errors.push(`expected poets+2 stages, got ${D.STAGES.length}`);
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
  if (!bgmBlock.includes(`'${c.id}'`) && !(globalThis.POET_BGM_EXTRA||{})[c.id]) errors.push(`${c.id}: no explicit BGM assignment`);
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
const DETAIL = { ...(globalThis.POET_DETAIL || {}), ...(globalThis.POET_DETAIL_24C || {}), ...(globalThis.POET_DETAIL_IPNHK || {}) };
const BANNED = /crosses the arena in a line of light|化作一道光|fills the arena|充滿整個擂台/;
for (const c of D.CHARS) {
  const d = DETAIL[c.id];
  if (!d) { errors.push(`${c.id}: missing poet-detail`); continue; }
  if (!d.bioLong || d.bioLong.length < 180) errors.push(`${c.id}: bioLong too short`);
  if (!d.bioLongZh || d.bioLongZh.length < 60) errors.push(`${c.id}: bioLongZh too short`);
  if (!d.geo || typeof d.geo.lat !== 'number' || typeof d.geo.lon !== 'number' || !d.geo.placeZh ||
      !(typeof d.geo.birth === 'number' || d.geo.birth === null))
    errors.push(`${c.id}: missing geo/era`);
  if (d.geo && d.geo.birth === null && d.geo.death !== null)
    errors.push(`${c.id}: birth undocumented but death set (inconsistent geo)`);
  if (d.geo && (d.geo.lat < -60 || d.geo.lat > 82 || d.geo.lon < -180 || d.geo.lon > 180)) errors.push(`${c.id}: geo out of range`);
  for (const [k, m] of Object.entries(c.moves)) {
    const txt = [m.poem, m.poemZh, m.effectDesc, m.effectDescZh, m.explanation, m.explanationZh].join(' ');
    if (BANNED.test(txt)) errors.push(`${c.id}.${k}: canned template text remains`);
    if (!m.src) errors.push(`${c.id}.${k}: missing src`);
  }
}
if (Object.keys(DETAIL).length !== D.CHARS.length) errors.push(`poet-detail entries ${Object.keys(DETAIL).length} != ${D.CHARS.length}`);
// Factions （流派） for every poet (144 + 24C merged in data.js).
const FACTIONS = globalThis.POET_FACTIONS || {};
for (const c of D.CHARS) {
  const f = FACTIONS[c.id];
  if (!f || !f.primary || !f.secondary) errors.push(`${c.id}: missing primary/secondary faction`);
  if (!c.faction || c.faction.primary !== (f && f.primary)) errors.push(`${c.id}: faction not attached to character`);
}
if (Object.keys(FACTIONS).length !== D.CHARS.length)
  errors.push(`faction entries ${Object.keys(FACTIONS).length} != poets ${D.CHARS.length}`);
// Painted map backgrounds: 6 era + 6 region.
for (const name of ['era_ancient','era_medieval','era_renaissance','era_romantic','era_modern','era_contemporary',
                    'region_china','region_europe','region_eastasia','region_americas','region_middleeast_centralasia','region_africa_oceania']) {
  if (!existsSync(join(root, 'assets/maps', `${name}.jpg`))) errors.push(`missing map background assets/maps/${name}.jpg`);
}
// 24C portrait/sprite/stage ids registered for lazy-loading (art may land later).
const spritesSrc = readFileSync(join(root, 'sprites.js'), 'utf8');
const stagesSrc = readFileSync(join(root, 'stages.js'), 'utf8');
for (const entry of (globalThis.POET_EXPANSION_24C || [])) {
  if (!spritesSrc.includes(`'${entry.character.id}'`)) errors.push(`${entry.character.id}: portrait/sprite id not registered in sprites.js`);
  if (!stagesSrc.includes(`'${entry.stage.id}'`)) errors.push(`${entry.stage.id}: painted stage id not registered in stages.js`);
}
for (const entry of (globalThis.POET_EXPANSION_IPNHK || [])) {
  if (!spritesSrc.includes(`'${entry.character.id}'`)) errors.push(`${entry.character.id}: art id not registered`);
  if (!stagesSrc.includes(`'${entry.stage.id}'`)) errors.push(`${entry.stage.id}: stage id not registered`);
}
// Stage 同年代 logic spot-check: Goethe (1749–1832) must exclude Borges/Eliot/Lorca.
{
  const birth = c => (typeof c.geo.birth === 'number' ? c.geo.birth : 1960);
  const death = c => (typeof c.geo.death === 'number' ? c.geo.death : 2100);
  const sameEra = (a, b) => (birth(a) <= death(b) && birth(b) <= death(a)) || Math.abs(birth(a) - birth(b)) <= 60;
  const goethe = D.charById('goethe');
  for (const id of ['borges', 'eliot', 'lorca']) {
    if (sameEra(goethe, D.charById(id))) errors.push(`same-era check: goethe must exclude ${id}`);
  }
  if (!sameEra(goethe, D.charById('wordsworth'))) errors.push('same-era check: goethe should include wordsworth');
}
// Cache-bust version wired in index.html.
const indexHtml = readFileSync(join(root, 'index.html'), 'utf8');
if (indexHtml.includes('20270110')) errors.push('index.html: stale cache-bust ?v=20270110 remains');
for (const f of ['data/poets-24c.js','data/quotes-24c.js','data/personality-24c.js','data/detail-24c.js','data/factions.js','data/factions-24c.js','data/geo-24c.js']) {
  if (!indexHtml.includes(`${f}?v=20270113`)) errors.push(`index.html: ${f} not loaded with ?v=20270113`);
}
if (errors.length) {
  console.error('VALIDATION FAILED\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${D.CHARS.length} poets, ${D.STAGES.length} stages (${D.CHARS.length} home + 2 hidden), unique home stage + quote + faction + BGM for every poet, 60 move effects assigned to all poets and all used, MBTI+zodiac+relationZh, detailed bios, geo/era, 12 painted map backgrounds, 24C art ids registered and no canned move text for all poets (${unknownZodiac} zodiac 不詳).`);
