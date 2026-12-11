import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import {
  addAssetRegistrations,
  appendGeneratedRecords,
  makeSpriteSheet,
  readData,
  updateReadmeForPoet,
  validateGeneratedData
} from './add-poet.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataSource = fs.readFileSync(path.join(root, 'data.js'), 'utf8');
const expansionSource = fs.readFileSync(path.join(root, 'data', 'poets-26.js'), 'utf8');
const readmeSource = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const data = readData(dataSource);

test('validates generated moves against the existing engine data', () => {
  const character = structuredClone(data.CHARS[0]);
  character.id = 'test_poet';
  character.name = 'TEST POET';
  character.fullName = 'TEST POET';
  character.nameZh = '測試詩人';
  const stage = structuredClone(data.STAGES[0]);
  stage.id = 'test_poet_stage';
  const generated = {
    confidence: 0.95,
    reason: 'The source pages identify the requested poet.',
    slug: 'test_poet',
    visualDescription: 'A scholar in a dark blue robe holding a brush.',
    character,
    stage
  };
  assert.equal(validateGeneratedData(generated, data).slug, 'test_poet');
  generated.character.moves.special.spType = 'not_a_game_move';
  assert.throws(() => validateGeneratedData(generated, data), /spType is not supported/);
  generated.character.moves.special.spType = data.CHARS[0].moves.special.spType;
  generated.character.moves.special.poem = '<img src=x>';
  assert.throws(() => validateGeneratedData(generated, data), /markup or control characters/);
});

test('appends a stage and poet before the data export without breaking JavaScript', () => {
  const stage = { id: 'test_poet_stage', name: 'TEST STAGE' };
  const character = { id: 'test_poet', homeStage: data.STAGES.length };
  const updated = appendGeneratedRecords(dataSource, stage, character);
  const context = { window: {} };
  vm.runInNewContext(updated, context);
  assert.equal(context.window.POET_DATA.CHARS.length, data.CHARS.length + 1);
  assert.equal(context.window.POET_DATA.STAGES.length, data.STAGES.length + 1);
  assert.equal(context.window.POET_DATA.CHARS.at(-1).homeStage, data.STAGES.length);
  assert.equal(context.window.POET_DATA.MOVEMENTS[0].label, `ALL ${data.CHARS.length + 1} POETS`);
  assert.match(updated, new RegExp(`${data.CHARS.length + 1} POETS & ${data.STAGES.length + 1} STAGES`));
});

test('updates README counts and records a builder-added poet exactly once', () => {
  const character = { fullName: 'TEST POET', nameZh: '測試詩人' };
  const stage = { name: 'TEST STAGE', nameZh: '測試場地' };
  const first = updateReadmeForPoet(readmeSource, 57, 31, character, stage);
  const second = updateReadmeForPoet(first, 57, 31, character, stage);
  assert.match(second, /\*\*57 iconic poets\*\*/);
  assert.match(second, /\*\*31 Interactive Stages with Real Gameplay Gimmicks:/);
  assert.equal((second.match(/TEST POET/g) || []).length, 1);
  assert.match(second, /\*TEST STAGE\* \(測試場地\)/);
});

test('registers new portrait, sprite, and stage ids exactly once', () => {
  const sprites = fs.readFileSync(path.join(root, 'sprites.js'), 'utf8');
  const stages = fs.readFileSync(path.join(root, 'stages.js'), 'utf8');
  const first = addAssetRegistrations(sprites, stages, 'test_poet', 'test_poet_stage');
  const second = addAssetRegistrations(first.sprites, first.stages, 'test_poet', 'test_poet_stage');
  assert.equal((second.sprites.match(/'test_poet'/g) || []).length, 2);
  assert.equal((second.stages.match(/'test_poet_stage'/g) || []).length, 1);
  assert.doesNotThrow(() => new vm.Script(second.sprites));
  assert.doesNotThrow(() => new vm.Script(second.stages));
});

test('converts a magenta 2-by-2 image into the game sprite strip', async () => {
  const width = 1024, height = 1024, channels = 3;
  const raw = Buffer.alloc(width * height * channels);
  for (let i = 0; i < raw.length; i += channels) {
    raw[i] = 255;
    raw[i + 1] = 0;
    raw[i + 2] = 255;
  }
  const colors = [[255, 0, 0], [0, 255, 0], [0, 0, 255], [255, 255, 0]];
  for (let cell = 0; cell < 4; cell++) {
    const left = (cell % 2) * 512 + 210;
    const top = Math.floor(cell / 2) * 512 + 210;
    for (let y = top; y < top + 100; y++) {
      for (let x = left; x < left + 100; x++) {
        const index = (y * width + x) * channels;
        raw[index] = colors[cell][0];
        raw[index + 1] = colors[cell][1];
        raw[index + 2] = colors[cell][2];
      }
    }
  }
  const source = await sharp(raw, { raw: { width, height, channels } }).png().toBuffer();
  const output = await makeSpriteSheet(source);
  const image = sharp(output);
  const metadata = await image.metadata();
  const { data: pixels, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  assert.equal(metadata.width, 1360);
  assert.equal(metadata.height, 340);
  assert.equal(metadata.channels, 4);
  assert.equal(pixels[3], 0);
  for (let cell = 0; cell < 4; cell++) {
    const index = (170 * info.width + cell * 340 + 170) * info.channels;
    assert.deepEqual([...pixels.subarray(index, index + 3)], colors[cell]);
    assert.equal(pixels[index + 3], 255);
  }
});

test('loads the 26-poet expansion with integrated assets and new move types', async () => {
  const context = { window: {} };
  vm.runInNewContext(expansionSource, context);
  vm.runInNewContext(dataSource, context);
  const expanded = context.window.POET_DATA;
  const pack = context.window.POET_EXPANSION_26;
  assert.equal(pack.length, 26);
  assert.equal(expanded.CHARS.length, 96);
  assert.equal(expanded.STAGES.length, 70);
  assert.equal(new Set(pack.map(entry => entry.character.id)).size, 26);
  assert.equal(new Set(pack.map(entry => entry.stage.id)).size, 26);
  const specialTypes = new Set(pack.flatMap(entry => [
    entry.character.moves.special.spType,
    entry.character.moves.special2.spType
  ]));
  for (const type of ['lotus_bloom', 'paper_swarm', 'echo_chain', 'orbit_lattice', 'tide_surge', 'shadow_step']) {
    assert.ok(specialTypes.has(type));
  }
  for (const entry of pack) {
    const portrait = await sharp(path.join(root, 'assets', 'portraits', `${entry.slug}.jpg`)).metadata();
    const sprite = await sharp(path.join(root, 'assets', 'sprites', `${entry.slug}.png`)).metadata();
    const stage = await sharp(path.join(root, 'assets', 'stages', `${entry.stage.id}.jpg`)).metadata();
    assert.deepEqual([portrait.width, portrait.height], [512, 512]);
    assert.deepEqual([sprite.width, sprite.height, sprite.channels], [1360, 340, 4]);
    assert.deepEqual([stage.width, stage.height], [1280, 720]);
  }
});

test('adds complete Codex education, move explanations, and unique visual themes to every poet', () => {
  const context = { window: {} };
  vm.runInNewContext(expansionSource, context);
  vm.runInNewContext(dataSource, context);
  const expanded = context.window.POET_DATA;
  assert.equal(expanded.CHARS.length, 96);
  assert.equal(expanded.STAGES.length, 70);
  const themes = new Set();
  for (const character of expanded.CHARS) {
    assert.ok(character.education?.length > 100);
    assert.ok(character.educationZh?.length > 100);
    assert.ok(character.visualTheme?.label);
    assert.equal(themes.has(character.visualTheme.label), false);
    themes.add(character.visualTheme.label);
    for (const move of Object.values(character.moves)) {
      assert.equal(move.quoteStatus, 'original-battle-caption');
      assert.ok(move.explanation?.length > 80);
      assert.ok(move.explanationZh?.length > 40);
    }
  }
  for (const stage of expanded.STAGES) {
    assert.ok(stage.education?.length > 80);
    assert.ok(stage.educationZh?.length > 80);
  }
});
