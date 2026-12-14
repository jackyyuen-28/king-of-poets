#!/usr/bin/env node
/**
 * THE KING OF POETS — Automated Zero-Regression Validator & Cache-Buster
 * Usage:
 *   node scripts/validate.mjs          # Run all 7 checks
 *   node scripts/validate.mjs --bump   # Run all checks, then auto-bump ?v= in index.html if clean
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const bump = process.argv.includes('--bump');
const errors = [];
const warnings = [];

const err = msg => errors.push(msg);
const warn = msg => warnings.push(msg);

// 1. Parse index.html scripts
const htmlPath = path.join(root, 'index.html');
if (!fs.existsSync(htmlPath)) {
  console.error('❌ index.html not found in current directory:', root);
  process.exit(1);
}
const html = fs.readFileSync(htmlPath, 'utf8');
const scripts = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map(m => m[1].split('?')[0]);

// 2. Syntax check all local scripts & load data + VFX registry into VM
const sandbox = {
  window: {}, console, Math, Date, Object, Array, String, Number, Boolean, RegExp, JSON, Set, Map,
  parseInt, parseFloat, isNaN, isFinite
};
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);

for (const rel of scripts) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    warn(`Script listed in index.html not found locally (skip if hosted separately): ${rel}`);
    continue;
  }
  const code = fs.readFileSync(full, 'utf8');
  try {
    new vm.Script(code, { filename: rel });
  } catch (e) {
    err(`Syntax error in ${rel}: ${e.message}`);
    continue;
  }
  if (rel === 'vfx-registry.js' || rel.startsWith('data/') || rel === 'data.js') {
    try {
      vm.runInContext(code, ctx, { filename: rel });
    } catch (e) {
      err(`Runtime error loading ${rel}: ${e.message}`);
    }
  }
}

const chars = sandbox.POET_DATA?.CHARS || [];
const stages = sandbox.POET_DATA?.STAGES || [];
if (!chars.length || !stages.length) err('POET_DATA failed to initialize CHARS or STAGES');

// 3. Duplicate ID checks
const seenCharIds = new Set();
const seenStageIds = new Set();
for (const c of chars) {
  if (seenCharIds.has(c.id)) err(`Duplicate poet id: ${c.id}`);
  seenCharIds.add(c.id);
}
for (const s of stages) {
  if (seenStageIds.has(s.id)) err(`Duplicate stage id: ${s.id}`);
  seenStageIds.add(s.id);
}

// 4. Field completeness & geo & homeStage & VFX wiring checks
const engPath = path.join(root, 'engine.js');
const engCode = fs.existsSync(engPath) ? fs.readFileSync(engPath, 'utf8') : '';
const vfx = sandbox.KOP_VFX;

const forbiddenMoveZh = /^(終極|超必殺|必殺|奧義)[：:]|拳|掌|腳|踢|重擊|輕擊|連擊|昇龍|突襲/;
const forbiddenMoveEn = /^(Ultimate|Super|Finisher)\s*:|\b(Uppercut|Punch|Kick|Slash|Strike|Slam|Stomp|Barrage)\b/i;
let badMoveCount = 0;

for (const c of chars) {
  if (!c.bioZh || !c.bio) err(`Missing bioZh/bio on poet: ${c.id}`);
  if (!c.knowledgeZh || !c.knowledge) err(`Missing knowledgeZh/knowledge on poet: ${c.id}`);
  if (!c.geo || typeof c.geo.lat !== 'number' || typeof c.geo.lon !== 'number' || !c.geo.placeZh) {
    err(`Missing/incomplete geo (lat/lon/placeZh) on poet: ${c.id}`);
  }
  if (typeof c.homeStage !== 'number' || c.homeStage < 0 || c.homeStage >= stages.length) {
    err(`Invalid homeStage (${c.homeStage}) on poet: ${c.id}`);
  }
  if (c.moves) {
    for (const k of ['light', 'heavy', 'special', 'special2', 'super']) {
      const m = c.moves[k];
      if (!m) continue;
      if (forbiddenMoveZh.test(m.nameZh || '') || forbiddenMoveEn.test(m.name || '')) {
        badMoveCount++;
      }
      if ((k === 'special' || k === 'special2') && m.spType) {
        const ok = engCode.includes(`'${m.spType}'`) || (vfx && vfx.hasSpecial(m.spType));
        if (!ok) err(`Unregistered spType '${m.spType}' on ${c.id}.${k}`);
      }
      if (k === 'super' && m.superType) {
        const ok = engCode.includes(`'${m.superType}'`) || (vfx && vfx.hasSuper(m.superType));
        if (!ok) err(`Unregistered superType '${m.superType}' on ${c.id}.super`);
      }
    }
  }
  // Optional local asset check if assets/portraits exists
  const pDir = path.join(root, 'assets/portraits');
  if (fs.existsSync(pDir) && !fs.existsSync(path.join(pDir, `${c.id}.jpg`))) {
    warn(`Missing portrait image: assets/portraits/${c.id}.jpg`);
  }
}

if (badMoveCount > 0) warn(`Found ${badMoveCount} moves containing combat-style wording (review recommended).`);

// 5. Report
console.log(`\n=== KING OF POETS VALIDATION REPORT ===`);
console.log(`Poets: ${chars.length} | Stages: ${stages.length} | Hall of Fame: ${chars.filter(c => c.hallOfFame).length}`);
console.log(`Errors: ${errors.length} | Warnings: ${warnings.length}`);
errors.slice(0, 20).forEach(e => console.error('  ❌', e));
warnings.slice(0, 10).forEach(w => console.warn('  ⚠️ ', w));

if (errors.length > 0) {
  console.error('\nValidation FAILED. Fix errors before deploying.');
  process.exit(1);
}

if (bump) {
  const now = new Date();
  const ver = `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}_${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}`;
  const updated = html.replace(/\?v=[0-9_]+/g, `?v=${ver}`);
  fs.writeFileSync(htmlPath, updated, 'utf8');
  console.log(`\n✅ All checks passed! Bumped cache-busting query string in index.html to ?v=${ver}`);
} else {
  console.log('\n✅ All checks passed! Run with --bump to update index.html cache version.');
}
