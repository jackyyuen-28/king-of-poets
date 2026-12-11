import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import sharp from 'sharp';
import { addAssetRegistrations, makeSpriteSheet } from './add-poet.mjs';

const ROOT = process.cwd();
const context = { window: {} };
const packSource = await fs.readFile(path.join(ROOT, 'data', 'poets-26.js'), 'utf8');
vm.runInNewContext(packSource, context);
const pack = context.window.POET_EXPANSION_26;
if (!Array.isArray(pack) || pack.length !== 26) throw new Error('Expected exactly 26 expansion entries.');

const STAGE_MOTIFS = [
  'tram', 'archive', 'gallery', 'courtyard', 'bridge', 'garden', 'city', 'valley',
  'mountain', 'forest', 'blackboard', 'flower', 'bosporus', 'letter', 'dawn',
  'house', 'window', 'history', 'harbor', 'station', 'moor', 'wreck', 'attic',
  'drum', 'volcano', 'sea'
];

function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[char]);
}

function hash(value) {
  let result = 0;
  for (const char of value) result = (result * 31 + char.charCodeAt(0)) >>> 0;
  return result;
}

function portraitSvg(character, index) {
  const seed = hash(character.id);
  const hairShape = index % 3 === 0 ? 'path d="M139 185 Q256 65 373 185 L348 132 Q256 77 164 132Z"' :
    index % 3 === 1 ? 'path d="M148 190 Q256 70 364 190 L342 126 Q256 95 170 126Z"' :
      'circle cx="256" cy="174" r="116"';
  const glasses = character.glasses ? '<g fill="none" stroke="#10131d" stroke-width="10"><circle cx="213" cy="231" r="33"/><circle cx="299" cy="231" r="33"/><path d="M246 231H266"/></g>' : '';
  const beard = character.facial === 'beard' ? '<path d="M187 270 Q256 350 325 270 Q313 365 256 382 Q199 365 187 270Z" fill="#17151a" opacity=".78"/>' :
    character.facial === 'mustache' ? '<path d="M216 287 Q256 304 296 287 Q280 319 256 304 Q232 319 216 287Z" fill="#211c1d"/>' : '';
  const motif = ['◆','✦','◉','◒','≋','✺','♜','✧','◇','◈','⌁','❖','☾','✣','⌘','◍','✤','◐','≛','◫','△','✥','⌇','◌','▲','◬'][index];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs><radialGradient id="bg" cx=".5" cy=".35" r=".75"><stop stop-color="${character.accentCol}"/><stop offset=".5" stop-color="${character.topCol}"/><stop offset="1" stop-color="#080b17"/></radialGradient></defs>
    <rect width="512" height="512" fill="url(#bg)"/>
    <circle cx="${82 + seed % 90}" cy="106" r="92" fill="none" stroke="${character.accentCol}" stroke-width="18" opacity=".28"/>
    <circle cx="420" cy="390" r="150" fill="none" stroke="#fff" stroke-width="4" opacity=".13"/>
    <text x="390" y="112" fill="${character.accentCol}" font-family="Arial" font-size="78" font-weight="700" opacity=".7">${motif}</text>
    <path d="M74 512 Q74 334 256 324 Q438 334 438 512Z" fill="${character.topCol}" stroke="#080910" stroke-width="14"/>
    <path d="M151 416 L256 348 L361 416 L328 512H184Z" fill="${character.pantsCol}" stroke="#080910" stroke-width="12"/>
    <ellipse cx="256" cy="226" rx="109" ry="137" fill="${character.skin}" stroke="#080910" stroke-width="13"/>
    <${hairShape} fill="${character.hair}" stroke="#080910" stroke-width="12"/>
    <path d="M170 221 Q207 198 238 222 M274 222 Q305 198 342 221" fill="none" stroke="#251e1c" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="210" cy="238" rx="10" ry="12" fill="${character.eyeCol}"/><ellipse cx="302" cy="238" rx="10" ry="12" fill="${character.eyeCol}"/>
    ${glasses}${beard}
    <path d="M256 245 L239 291 L270 294" fill="none" stroke="#8c604d" stroke-width="7" stroke-linecap="round"/>
    <path d="M207 323 Q256 351 305 323" fill="none" stroke="#5c302d" stroke-width="9" stroke-linecap="round"/>
    <path d="M119 402 Q85 424 74 512 M393 402 Q427 424 438 512" fill="none" stroke="#080910" stroke-width="16"/>
    <path d="M102 372 L138 334 L167 386" fill="${character.accentCol}" stroke="#080910" stroke-width="10"/>
    <path d="M410 372 L374 334 L345 386" fill="${character.accentCol}" stroke="#080910" stroke-width="10"/>
  </svg>`;
}

function fighterPose(character, index, pose) {
  const x = pose === 'kick' ? 486 : pose === 'attack' ? 500 : 510;
  const armY = pose === 'special' ? 530 : 558;
  const leg = pose === 'kick'
    ? '<path d="M462 688 L650 735 L800 630" fill="none" stroke="#080910" stroke-width="62" stroke-linecap="round"/><path d="M462 688 L650 735 L800 630" fill="none" stroke="${pants}" stroke-width="38" stroke-linecap="round"/>'
    : '<path d="M448 690 L420 898 M560 690 L600 900" fill="none" stroke="#080910" stroke-width="66" stroke-linecap="round"/><path d="M448 690 L420 898 M560 690 L600 900" fill="none" stroke="${pants}" stroke-width="42" stroke-linecap="round"/>';
  const arm = pose === 'attack'
    ? '<path d="M610 505 L835 475" fill="none" stroke="#080910" stroke-width="60" stroke-linecap="round"/><path d="M610 505 L835 475" fill="none" stroke="${skin}" stroke-width="38" stroke-linecap="round"/>'
    : pose === 'special'
      ? '<path d="M606 520 L760 305 M390 520 L250 310" fill="none" stroke="#080910" stroke-width="60" stroke-linecap="round"/><path d="M606 520 L760 305 M390 520 L250 310" fill="none" stroke="${skin}" stroke-width="38" stroke-linecap="round"/>'
      : '<path d="M610 510 L730 715 M390 510 L270 715" fill="none" stroke="#080910" stroke-width="60" stroke-linecap="round"/><path d="M610 510 L730 715 M390 510 L270 715" fill="none" stroke="${skin}" stroke-width="38" stroke-linecap="round"/>';
  const top = character.topCol, pants = character.pantsCol, skin = character.skin, hair = character.hair;
  return `<g transform="translate(${pose === 'attack' ? -20 : 0} 0)">
    ${leg.replace(/\${pants}/g,pants)}
    <path d="M382 470 Q505 402 626 470 L665 706 Q505 750 345 706Z" fill="${top}" stroke="#080910" stroke-width="18"/>
    <path d="M390 500 L505 455 L620 500 L585 620 L505 584 L425 620Z" fill="${character.accentCol}" opacity=".78"/>
    ${arm.replace(/\${skin}/g,skin)}
    <ellipse cx="${x}" cy="330" rx="112" ry="142" fill="${skin}" stroke="#080910" stroke-width="18"/>
    <path d="M396 340 Q505 166 616 340 L592 230 Q505 180 420 230Z" fill="${hair}" stroke="#080910" stroke-width="17"/>
    <circle cx="545" cy="340" r="11" fill="${character.eyeCol}"/><circle cx="462" cy="340" r="11" fill="${character.eyeCol}"/>
    <path d="M505 350 L490 390 L520 394 M456 426 Q505 448 554 426" fill="none" stroke="#65473e" stroke-width="8" stroke-linecap="round"/>
    ${pose === 'special' ? `<circle cx="815" cy="260" r="76" fill="${character.accentCol}" opacity=".22" stroke="${character.accentCol}" stroke-width="18"/><path d="M775 260H855 M815 220V300" stroke="${character.accentCol}" stroke-width="16"/>` : ''}
  </g>`;
}

function spriteSvg(character, index) {
  const poses = ['idle', 'attack', 'kick', 'special'];
  const panels = poses.map((pose, poseIndex) => {
    const left = (poseIndex % 2) * 1024;
    const top = Math.floor(poseIndex / 2) * 1024;
    return `<g transform="translate(${left} ${top})">
      <rect width="1024" height="1024" fill="#ff00ff"/>
      ${fighterPose(character, index, pose)}
    </g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048" viewBox="0 0 2048 2048">${panels}</svg>`;
}

function stageSvg(entry, index) {
  const { stage } = entry;
  const motif = STAGE_MOTIFS[index];
  const seed = hash(entry.slug);
  const detail = {
    tram: '<rect x="720" y="242" width="390" height="210" rx="40" fill="#b8b0a5" stroke="#0a0d18" stroke-width="18"/><circle cx="805" cy="470" r="48" fill="#111"/><circle cx="1030" cy="470" r="48" fill="#111"/>',
    archive: '<rect x="460" y="110" width="620" height="470" fill="#0b1223" opacity=".7"/><g stroke="#d7c9a5" stroke-width="22"><path d="M520 150V550M650 150V550M780 150V550M910 150V550M1040 150V550"/></g>',
    gallery: '<rect x="390" y="120" width="700" height="420" fill="#1a1627" opacity=".7"/><circle cx="740" cy="330" r="150" fill="none" stroke="#fff" stroke-width="18" opacity=".35"/>',
    courtyard: '<path d="M300 500V210H980V500" fill="none" stroke="#d2b88e" stroke-width="34"/><path d="M430 500V285H850V500" fill="none" stroke="#d2b88e" stroke-width="22"/>',
    bridge: '<path d="M80 460 Q640 90 1200 460" fill="none" stroke="#d7c79d" stroke-width="46"/><path d="M120 475H1160" stroke="#d7c79d" stroke-width="18"/>',
    garden: '<g fill="#123a29" stroke="#06150f" stroke-width="15"><circle cx="360" cy="315" r="170"/><circle cx="930" cy="285" r="190"/></g>',
    city: '<g fill="#10192a" stroke="#5f718a" stroke-width="12"><rect x="160" y="220" width="170" height="370"/><rect x="410" y="110" width="220" height="480"/><rect x="720" y="185" width="150" height="405"/><rect x="960" y="90" width="210" height="500"/></g>',
    valley: '<path d="M0 470L310 190L500 430L720 160L1280 500V720H0Z" fill="#4f553c" opacity=".8"/>',
    mountain: '<path d="M0 500L360 150L610 430L850 115L1280 510V720H0Z" fill="#374b45" stroke="#d8d0b7" stroke-width="20"/>',
    forest: '<g fill="#1b3b30" stroke="#071b17" stroke-width="16"><path d="M180 560L300 160L420 560Z"/><path d="M780 560L900 120L1020 560Z"/><path d="M500 560L620 220L740 560Z"/></g>',
    blackboard: '<rect x="220" y="120" width="840" height="440" fill="#17231e" stroke="#c4a366" stroke-width="28"/><g stroke="#e7e1c9" stroke-width="11" opacity=".65"><path d="M340 250H800M410 330H950M300 410H690"/></g>',
    flower: '<g fill="${accent}" stroke="#1a1020" stroke-width="14"><circle cx="640" cy="300" r="95"/><circle cx="820" cy="300" r="95"/><circle cx="730" cy="200" r="95"/><circle cx="730" cy="400" r="95"/><circle cx="730" cy="300" r="70" fill="#fff4bd"/></g>',
    bosporus: '<path d="M80 470Q640 330 1200 470" fill="none" stroke="#98d9df" stroke-width="36"/><path d="M330 460V210H900V460" fill="none" stroke="#d9c7ab" stroke-width="26"/>',
    letter: '<g fill="#f2dfd1" stroke="#301920" stroke-width="16"><rect x="410" y="170" width="460" height="300" rx="24"/><path d="M420 190L640 360L860 190"/></g>',
    dawn: '<circle cx="640" cy="260" r="150" fill="${accent}" opacity=".78"/><path d="M0 480Q320 360 640 480T1280 480V720H0Z" fill="#2f3b35" opacity=".8"/>',
    house: '<path d="M300 520V250H980V520" fill="#3d332b" stroke="#d0a56d" stroke-width="26"/><path d="M250 250L640 80L1030 250Z" fill="#241c19" stroke="#d0a56d" stroke-width="24"/>',
    window: '<rect x="400" y="120" width="480" height="470" fill="#1d2838" stroke="#d4c4a5" stroke-width="28"/><path d="M640 120V590M400 355H880" stroke="#d4c4a5" stroke-width="18"/>',
    history: '<g fill="#6f5a45" stroke="#221d19" stroke-width="18"><rect x="260" y="250" width="180" height="340"/><rect x="500" y="160" width="280" height="430"/><rect x="840" y="250" width="180" height="340"/></g>',
    harbor: '<path d="M0 520Q320 430 640 520T1280 520V720H0Z" fill="#4e7d86" opacity=".8"/><path d="M370 520L700 260L850 520Z" fill="#d4c3a4" stroke="#1a1c22" stroke-width="24"/>',
    station: '<path d="M150 165H1130V550H150Z" fill="#202b37" stroke="#b4a78e" stroke-width="26"/><g stroke="#d8cdb2" stroke-width="18"><path d="M230 220V500M430 220V500M630 220V500M830 220V500M1030 220V500"/></g>',
    moor: '<path d="M0 520Q320 320 640 520T1280 480V720H0Z" fill="#394d3c"/><g stroke="#171d17" stroke-width="22"><path d="M300 520V260M980 520V230"/></g>',
    wreck: '<path d="M260 480Q640 300 1020 480L930 560H350Z" fill="#263d50" stroke="#c8b584" stroke-width="24"/><path d="M640 480V190" stroke="#c8b584" stroke-width="20"/>',
    attic: '<path d="M180 560V250L640 90L1100 250V560Z" fill="#3a3035" stroke="#aa7e64" stroke-width="28"/><g fill="#f4ddca" opacity=".8"><rect x="340" y="320" width="180" height="130"/><rect x="760" y="320" width="180" height="130"/></g>',
    drum: '<ellipse cx="640" cy="400" rx="250" ry="165" fill="#7d4a2f" stroke="#201712" stroke-width="28"/><ellipse cx="640" cy="275" rx="250" ry="90" fill="#d4b07a" stroke="#201712" stroke-width="24"/>',
    volcano: '<path d="M0 570L420 170L640 390L850 120L1280 570V720H0Z" fill="#543d31" stroke="#d68145" stroke-width="24"/><path d="M790 200Q840 90 920 190" fill="none" stroke="${accent}" stroke-width="36"/>',
    sea: '<path d="M0 500Q300 390 640 500T1280 500V720H0Z" fill="#3f7187" opacity=".8"/><circle cx="1040" cy="220" r="120" fill="${accent}" opacity=".7"/>'
  }[motif].replace(/\${accent}/g, stage.accent);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${stage.sky[0]}"/><stop offset=".55" stop-color="${stage.sky[1]}"/><stop offset="1" stop-color="${stage.sky[2]}"/></linearGradient></defs>
    <rect width="1280" height="720" fill="url(#sky)"/>
    <circle cx="${(seed % 900) + 180}" cy="${120 + seed % 100}" r="${160 + seed % 80}" fill="${stage.accent}" opacity=".12"/>
    <g opacity=".32" stroke="${stage.accent}" fill="none" stroke-width="12"><circle cx="640" cy="340" r="250"/><circle cx="640" cy="340" r="330"/></g>
    ${detail}
    <rect y="574" width="1280" height="146" fill="${stage.floorCol}" stroke="#080910" stroke-width="18"/>
    <g stroke="${stage.accent}" opacity=".28" stroke-width="8"><path d="M0 610H1280M0 655H1280"/><path d="M150 574L70 720M420 574L370 720M700 574L700 720M980 574L1030 720M1150 574L1230 720"/></g>
  </svg>`;
}

async function writeImage(file, buffer) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, buffer);
}

const files = new Map();
let spriteSource = await fs.readFile(path.join(ROOT, 'sprites.js'), 'utf8');
let stageSource = await fs.readFile(path.join(ROOT, 'stages.js'), 'utf8');

for (let index = 0; index < pack.length; index++) {
  const entry = pack[index];
  const portrait = await sharp(Buffer.from(portraitSvg(entry.character, index)))
    .resize(512, 512)
    .jpeg({ quality: 89, mozjpeg: true })
    .toBuffer();
  const sprite = await makeSpriteSheet(await sharp(Buffer.from(spriteSvg(entry.character, index)))
    .png()
    .toBuffer());
  const stage = await sharp(Buffer.from(stageSvg(entry, index)))
    .resize(1280, 720)
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  for (const [label, image] of [['portrait', portrait], ['sprite', sprite], ['stage', stage]]) {
    if (image.length > 2 * 1024 * 1024) throw new Error(`${entry.slug} ${label} exceeds 2 MB.`);
  }
  files.set(`assets/portraits/${entry.slug}.jpg`, portrait);
  files.set(`assets/sprites/${entry.slug}.png`, sprite);
  files.set(`assets/stages/${entry.stage.id}.jpg`, stage);
  const provenance = {
    poet: entry.character.fullName,
    preparedAt: new Date().toISOString(),
    sourcePages: entry.sources,
    imageReference: null,
    imageGeneration: 'Original procedural vector artwork generated locally for the game; no third-party portraits or stage photographs were reused.',
    generatedAssets: [
      `assets/portraits/${entry.slug}.jpg`,
      `assets/sprites/${entry.slug}.png`,
      `assets/stages/${entry.stage.id}.jpg`
    ]
  };
  files.set(`assets/provenance/${entry.slug}.json`, Buffer.from(JSON.stringify(provenance, null, 2) + '\n'));
  const registrations = addAssetRegistrations(spriteSource, stageSource, entry.slug, entry.stage.id);
  spriteSource = registrations.sprites;
  stageSource = registrations.stages;
  console.log(`Generated ${entry.character.fullName}.`);
}

files.set('sprites.js', Buffer.from(spriteSource));
files.set('stages.js', Buffer.from(stageSource));
for (const [file, buffer] of files) await writeImage(path.join(ROOT, file), buffer);
console.log(`Generated ${files.size} integrated files for 26 poets.`);
