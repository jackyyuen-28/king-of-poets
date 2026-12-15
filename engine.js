/* ============================================================================
   THE KING OF POETS — CORE COMBAT, AUDIO, UI & STAGE GIMMICK ENGINE
   ============================================================================ */
'use strict';

(function(){
  const D = window.POET_DATA;
  const STAGES_API = window.POET_STAGES;
  const SPRITES = window.POET_SPRITES;

  const cv = document.getElementById('game');
  const ctx = cv.getContext('2d');
  const W = 1280, H = 720, FLOOR = 636;
  const LEFT_WALL = 96, RIGHT_WALL = W - 96;

  // Preload 16 KOF/SF3 Illustrated Move & VFX Sprites (transparent PNGs)
  const VFX_NAMES = [
    'onion','phoenix','butterflies','raven','sunstone','crane','stele','desk',
    'ice','iris','hitspark','guardspark','pillar','bogpillar','saxwave','aleph'
  ];
  const VFX_IMGS = {};
  VFX_NAMES.forEach(n => {
    const im = new Image();
    im.src = `assets/vfx/${n}.png`;
    VFX_IMGS[n] = im;
  });

  // 60 move-effect images (data/effects.js), lazy-loaded on first use.
  const EFFECT_IMGS = {};
  function effectImg(id){
    if(!id || !window.POET_EFFECTS || !window.POET_EFFECTS[id]) return null;
    if(!EFFECT_IMGS[id]){
      const im = new Image();
      im.src = `assets/effects/${id}.png?v=20270118`;
      EFFECT_IMGS[id] = im;
    }
    const im = EFFECT_IMGS[id];
    return (im.complete && im.naturalWidth > 0) ? im : null;
  }
  let moveEffects = [];
  function spawnMoveEffect(f, o, big){
    const id = window.POET_EFFECT && f && f.char ? window.POET_EFFECT[f.char.id] : null;
    if(!id) return;
    effectImg(id); // kick off lazy load
    const tx = big && o ? o.x : f.x + f.facing * 70;
    moveEffects.push({
      id, x: tx, y: (big && o ? o.y : f.y) - 120,
      t: 0, dur: big ? 1.0 : 0.55, big: !!big,
      rot: (Math.random() - 0.5) * 0.35, flip: f.facing < 0
    });
    if(moveEffects.length > 6) moveEffects.shift();
  }

  // === MBTI + Zodiac affinity （相生相剋）===
  // Data: data/personality.js (window.POET_PERSONALITY). Zodiac from documented
  // birth dates (不詳 when unknown -> no element bonus). MBTI is a reasoned,
  // interpretive attribution. Bonuses are deliberately small (total <= ~8%).
  const ZODIAC_ELEMENT = {
    '白羊座':'火','獅子座':'火','射手座':'火',
    '金牛座':'土','處女座':'土','摩羯座':'土',
    '雙子座':'風','天秤座':'風','水瓶座':'風',
    '巨蟹座':'水','天蠍座':'水','雙魚座':'水'
  };
  // 相剋 cycle: 火剋風、風剋土、土剋水、水剋火
  const ELEMENT_BEATS = { '火':'風', '風':'土', '土':'水', '水':'火' };
  function personalityOf(id){
    return (window.POET_PERSONALITY && window.POET_PERSONALITY[id]) || null;
  }
  function personalityLabel(id){
    const p = personalityOf(id);
    if(!p) return '';
    const el = ZODIAC_ELEMENT[p.zodiac];
    return `${p.mbti} · ${p.zodiac}${el ? '（' + el + '）' : ''}`;
  }
  const ELEMENT_ICON = { '火':'🔥', '土':'⛰', '風':'🌪', '水':'💧' };
  const ELEMENT_COLOR = { '火':'#ff7b54', '土':'#e0b36a', '風':'#7be0c3', '水':'#5cb8ff' };
  function personalityBigLabel(id){
    const p = personalityOf(id); if(!p) return '';
    const el = ZODIAC_ELEMENT[p.zodiac];
    return el ? `${p.mbti} · ${p.zodiac}（${el}）${ELEMENT_ICON[el]}` : `${p.mbti} · 星座不詳`;
  }
  // Returns { dmgMult, atkMeterMult, defMeterMult, notes:[zh strings] }
  function affinityFor(atkId, defId, opts){
    opts = opts || {};
    const a = personalityOf(atkId), d = personalityOf(defId);
    const out = { dmgMult: 1, atkMeterMult: 1, defMeterMult: 1, notes: [] };
    if(!a || !d) return out;
    const ea = ZODIAC_ELEMENT[a.zodiac], ed = ZODIAC_ELEMENT[d.zodiac];
    if(ea && ed){
      if(ELEMENT_BEATS[ea] === ed){ out.dmgMult += 0.04; out.notes.push(`相剋 ${ea}剋${ed} 傷害+4%`); }
      else if(ea === ed){ out.atkMeterMult += 0.02; out.notes.push(`相生 同屬${ea} 儲氣+2%`); }
    }
    const A = a.mbti, Dm = d.mbti;
    if(A[1] === 'N' && Dm[1] === 'S' && (opts.isSpecial || opts.isSuper)){
      out.dmgMult += 0.03; out.notes.push('直覺 N 剋實感 S 必殺+3%');
    }
    if(A[2] === 'T' && Dm[2] === 'F'){
      out.dmgMult += 0.02; out.defMeterMult += 0.03;
      out.notes.push('理性 T 攻情感 F 傷害+2%／對方受擊儲氣+3%');
    }
    if(A[0] === 'E' && Dm[0] === 'I'){
      out.atkMeterMult += 0.02; out.notes.push('外向 E 壓內向 I 儲氣+2%');
    }
    if(A[3] === 'P' && Dm[3] === 'J' && opts.isSpecial){
      out.dmgMult += 0.01; out.notes.push('感知 P 破判斷 J 必殺+1%');
    }
    out.dmgMult = Math.min(out.dmgMult, 1.08);
    return out;
  }
  function affinitySummary(id1, id2){
    const fwd = affinityFor(id1, id2, { isSpecial: true });
    const rev = affinityFor(id2, id1, { isSpecial: true });
    const parts = [];
    if(fwd.notes.length) parts.push(`1P ${fwd.notes.join('；')}`);
    if(rev.notes.length) parts.push(`2P ${rev.notes.join('；')}`);
    return parts.join('　|　');
  }

  // === FACTIONS （流派）===
  // Data: data/factions.js (144) + data/factions-24c.js (24), merged in
  // data.js into window.POET_FACTIONS and character.faction.
  // primary = principal school; secondary = documented affinity.
  // Same primary = full synergy; primary/secondary cross-match = partial.
  function factionOf(id){
    const c = D.CHARS.find(ch => ch.id === id);
    if(c && c.faction) return c.faction;
    return (window.POET_FACTIONS && window.POET_FACTIONS[id]) || null;
  }
  function factionLabel(id){
    const f = factionOf(id);
    if(!f) return '';
    return f.secondary ? `${f.primary} · ${f.secondary}` : f.primary;
  }
  // { level:2|1|0, name, dmgMult, scoreMult, meterBonus }
  function factionSynergy(idA, idB){
    const a = factionOf(idA), b = factionOf(idB);
    const none = { level: 0, name: '', dmgMult: 1, scoreMult: 1, meterBonus: 0 };
    if(!a || !b || idA === idB) return none;
    if(a.primary && a.primary === b.primary){
      return { level: 2, name: a.primary, dmgMult: 1.05, scoreMult: 1.25, meterBonus: 8 };
    }
    const cross = (a.primary && a.primary === b.secondary) ? a.primary
      : (b.primary && b.primary === a.secondary) ? b.primary
      : (a.secondary && a.secondary === b.secondary) ? a.secondary : '';
    if(cross) return { level: 1, name: cross, dmgMult: 1.025, scoreMult: 1.10, meterBonus: 4 };
    return none;
  }
  const FACTION_LIST = (() => {
    const counts = {};
    D.CHARS.forEach(c => {
      const f = factionOf(c.id); if(!f) return;
      if(f.primary) counts[f.primary] = (counts[f.primary] || 0) + 2;
      if(f.secondary) counts[f.secondary] = (counts[f.secondary] || 0) + 1;
    });
    return Object.keys(counts).sort((x, y) => counts[y] - counts[x] || x.localeCompare(y, 'zh-Hant'));
  })();
  // Short display name for grid cells / map labels: surname part after · or ・
  function shortNameZh(c){
    return (c.nameZh || '').split(/[·・]/).pop().trim() || c.nameZh || c.name;
  }
  // Effective birth year for era/decade logic; null birth = not publicly
  // documented (living poets) — treated as active from 1960, never displayed.
  function poetBirth(c){
    if(!c) return null;
    if(c.geo && typeof c.geo.birth === 'number') return c.geo.birth;
    if(c.geo && typeof c.geo.death === 'number') return c.geo.death - 60;
    if(typeof c.birth === 'number') return c.birth;
    if(c.years){
      const s = String(c.years);
      const bc = /前|BC/i.test(s);
      const m = s.match(/(\d{1,4})/);
      if(m){
        const y = parseInt(m[1], 10);
        return bc ? -y : y;
      }
    }
    return 1960;
  }
  function poetDeath(c){
    if(!c || !c.geo) return null;
    return (typeof c.geo.death === 'number') ? c.geo.death : 2100;
  }

  function pickProjectileVfx(p){
    if(p.vfxKey) return p.vfxKey;
    const id = p.owner && p.owner.char ? p.owner.char.id : '';
    const gl = p.glyph || '';
    if(gl === '蔥') return 'onion';
    if(p.shape === 'table' || id === 'beidao') return 'desk';
    if(p.shape === 'textwave' || ['harjo','ginsberg','liaowei','lorca','whitman'].includes(id)) return 'saxwave';
    if(['鶴','燕','翅'].includes(gl) || ['xixi','zagajewski','rilke','yeshi'].includes(id)) return 'crane';
    if(['鴉','蠅'].includes(gl) || ['kimhyesoon','holub','baudelaire'].includes(id)) return 'raven';
    if(gl === '蝶' || id === 'vuong') return 'butterflies';
    if(['鳶','冬','蔓','雪','蓮','草'].includes(gl) || ['gluck','hankang','zhengchouyu','tagore','basho','sushi'].includes(id)) return 'iris';
    if(['晶','沙','雨','鋼','劍','羽'].includes(gl) || ['celan','szymborska','transtromer','vallejo','yugwongchung','akhmatova','dickinson','rimbaud','libai'].includes(id)) return 'ice';
    if(['蜂','鳳'].includes(gl) || ['plath','adonis'].includes(id)) return 'phoenix';
    if(['星','宙','鏡','異','靜'].includes(gl) || ['borges','tanikawa','pessoa','eliot'].includes(id)) return 'aleph';
    if(['海','波'].includes(gl) || ['walcott','haizi'].includes(id)) return 'ice';
    if(['碑','石','魔'].includes(gl) || ['darwish','lofu','mandelstam'].includes(id)) return 'stele';
    return 'sunstone';
  }

  function pickSuperVfx(id){
    const map = {
      neruda:'onion', plath:'phoenix', angelou:'sunstone', darwish:'stele',
      szymborska:'ice', heaney:'bogpillar', paz:'sunstone', ginsberg:'saxwave',
      thomas:'sunstone', celan:'ice', gluck:'iris', holub:'ice',
      beidao:'desk', hankang:'iris', kimhyesoon:'raven', tanikawa:'aleph',
      xixi:'crane', walcott:'ice', carson:'phoenix', vuong:'butterflies',
      harjo:'saxwave', limon:'sunstone', gorman:'phoenix', borges:'aleph',
      yeshi:'iris', transtromer:'ice', haizi:'sunstone', mandelstam:'stele',
      zagajewski:'crane', lofu:'stele', vallejo:'ice', liaowei:'saxwave',
      adonis:'phoenix', pessoa:'aleph', yugwongchung:'iris', zhengchouyu:'butterflies',
      rilke:'crane', eliot:'pillar', akhmatova:'ice', lorca:'saxwave',
      dickinson:'crane', whitman:'sunstone', baudelaire:'raven', tagore:'sunstone',
      rimbaud:'ice', basho:'iris', sushi:'stele', libai:'aleph'
    };
    return map[id] || 'sunstone';
  }

  // === POET CULTURAL BGM ENGINE + ARCHETYPE PASSIVES & ELEMENTS ===
  const MOV_PASSIVES = {
    giants:    { name:'LAUREATE CROWN · 桂冠護佑',  desc:'4+ hit Stanza heals +4 HP & buffs next Special +20% DMG' },
    beat:      { name:'ARIEL OVERDRIVE · 狂飆覺醒', desc:'Below 45 HP: +15% Speed & +25% POW Meter gain' },
    eastasia:  { name:'INK PARRY · 行氣拆招',       desc:'Block within 0.22s of impact: 0 chip, +20% POW & stuns foe' },
    vanguard:  { name:'MYTHIC ECHO · 星辰連環',   desc:'3 Special hits halve [O] Striker/EX cost to 15% POW + double blast' },
    sinophone: { name:'HARBOUR INK · 雙城水墨韻',   desc:'Special hits grant +4% extra POW & Couplet Link deals +8 DMG' },
    european:  { name:'ACMEIST MARBLE · 石雕格律盾', desc:'Reduces chip dmg & Guard Gauge regenerates +50% faster' },
    timeless:  { name:'IMMORTAL MUSE · 詩神傳世境',  desc:'Match opens at +15% extra POW & 4-Stanza triggers heal +5 HP' }
  };

  function getCharElement(id){
    if(['plath','thomas','paz','carson','gorman','adonis','haizi','baudelaire'].includes(id)) return 'burn';
    if(['celan','hankang','szymborska','beidao','gluck','transtromer','akhmatova','vallejo','lofu','libai'].includes(id)) return 'frost';
    if(['ginsberg','harjo','angelou','tanikawa','limon','lorca','whitman','zhengchouyu','liaowei'].includes(id)) return 'rhythm';
    return 'spirit';
  }

  const BGM_THEMES = {
    arcade: {
      label: 'HEROIC POET ARCHONS · HEROIC AGE (交響詩皇開場主題曲)', bpm: 128,
      poets: 'Title & Main Theme · Kevin MacLeod (CC-BY 4.0)',
      bass: [110,0,110,164.8, 130.8,0,146.8,164.8, 110,0,196,146.8, 130.8,146.8,164.8,196],
      lead: [440,523.2,659.2,784, 659.2,587.3,523.2,440, 523.2,659.2,784,880, 784,659.2,587.3,523.2],
      pad:  [220,261.6,329.6], bassWave:'triangle', leadWave:'triangle', leadCut:2000
    },
    charselect: {
      label: 'LITERARY LOUNGE SELECT · COOL VIBES (街機爵士選角)', bpm: 118,
      poets: 'Member Select · Stage Select · Codex · Vault',
      bass: [130.8,0,164.8,196, 146.8,0,174.6,220, 130.8,0,164.8,196, 123.5,146.8,196,164.8],
      lead: [523.2,622.3,698.5,622.3, 523.2,466.2,392,466.2, 523.2,622.3,784,698.5, 622.3,523.2,466.2,392],
      pad:  [261.6,311.1,392], bassWave:'triangle', leadWave:'sine', leadCut:1700
    },
    hk_nocturne: {
      label: 'HONG KONG HARBOUR NIGHT · BOSSA ANTIGUA (香港夜茶與浮城)', bpm: 124,
      poets: '也斯 Yesi · 西西 Xi Xi · 廖偉棠 Liao Weitang',
      bass: [146.8,0,196,220, 130.8,0,164.8,196, 146.8,196,220,246.9, 196,164.8,146.8,110],
      lead: [440,523.2,587.3,659.2, 587.3,523.2,440,392, 523.2,587.3,659.2,784, 659.2,587.3,440,0],
      pad:  [220,293.7,329.6], bassWave:'triangle', leadWave:'sine', leadCut:1900
    },
    taiwan_ink: {
      label: 'TAIWAN MODERNIST INK · ISHIKARI LORE (台灣現代詩水墨笛韻)', bpm: 126,
      poets: '洛夫 Lo Fu · 余光中 Yu Kwang-chung · 鄭愁予 Zheng Chouyu',
      bass: [146.8,0,220,196, 164.8,0,220,246.9, 146.8,0,196,164.8, 130.8,146.8,196,146.8],
      lead: [587.3,659.2,784,659.2, 587.3,440,523.2,587.3, 659.2,784,880,784, 659.2,587.3,440,0],
      pad:  [293.7,392,440], bassWave:'triangle', leadWave:'sine', leadCut:2100
    },
    haizi_dawn: {
      label: 'DELINGHA WHEAT DAWN · TOUCHING MOMENTS (海子與北島破曉鋼琴)', bpm: 120,
      poets: '海子 Haizi · 北島 Bei Dao',
      bass: [130.8,0,196,261.6, 146.8,0,220,261.6, 164.8,0,246.9,293.7, 196,164.8,146.8,130.8],
      lead: [523.2,587.3,659.2,784, 880,784,659.2,587.3, 523.2,659.2,784,1046.5, 880,784,659.2,523.2],
      pad:  [261.6,329.6,392], bassWave:'triangle', leadWave:'sine', leadCut:2100
    },
    tang_epic: {
      label: 'CHANG’AN IMMORTAL SWORD · EASTERN THOUGHT (盛唐古箏與赤壁長風)', bpm: 136,
      poets: '★ 李白 Li Bai · 蘇軾 Su Shi',
      bass: [146.8,0,220,293.7, 164.8,0,246.9,293.7, 146.8,220,293.7,329.6, 220,196,164.8,146.8],
      lead: [587.3,659.2,784,880, 1046.5,880,784,659.2, 587.3,784,880,1174.7, 1046.5,880,784,587.3],
      pad:  [293.7,392,440], bassWave:'triangle', leadWave:'sine', leadCut:2500
    },
    edo_haiku: {
      label: 'EDO HAIKU POND · WATER LILY (芭蕉古池與谷川星語)', bpm: 122,
      poets: '★ 松尾芭蕉 Bashō · 谷川俊太郎 Tanikawa',
      bass: [130.8,0,196,261.6, 146.8,0,220,261.6, 164.8,0,246.9,293.7, 196,164.8,146.8,130.8],
      lead: [523.2,587.3,659.2,784, 880,1046.5,880,784, 659.2,587.3,659.2,784, 1046.5,880,784,523.2],
      pad:  [261.6,392,523.2], bassWave:'triangle', leadWave:'sine', leadCut:2400
    },
    seoul_snow: {
      label: 'SEOUL WHITE SNOW · GYMNOPÉDIE NO. 1 (首爾白雪極簡鋼琴)', bpm: 112,
      poets: '韓江 Han Kang · 金惠順 Kim Hyesoon',
      bass: [146.8,0,220,0, 130.8,0,196,0, 146.8,0,220,0, 123.5,0,185,0],
      lead: [587.3,739.9,659.2,587.3, 523.2,493.9,440,493.9, 587.3,739.9,880,739.9, 659.2,587.3,493.9,440],
      pad:  [293.7,370,440], bassWave:'triangle', leadWave:'sine', leadCut:1700
    },
    india_lotus: {
      label: 'SHANTINIKETAN LOTUS · DESERT CITY (泰戈爾印度西塔琴與蓮池)', bpm: 132,
      poets: 'Rabindranath Tagore 泰戈爾',
      bass: [146.8,0,220,146.8, 155.6,0,220,146.8, 146.8,220,233.1,220, 155.6,146.8,130.8,146.8],
      lead: [587.3,622.3,739.9,784, 880,784,739.9,622.3, 587.3,739.9,880,932.3, 880,784,739.9,587.3],
      pad:  [293.7,370,440], bassWave:'triangle', leadWave:'triangle', leadCut:2100
    },
    paris_waltz: {
      label: 'PARIS SYMBOLIST NIGHT · PARISIAN (巴黎惡之華與醉舟手風琴)', bpm: 132,
      poets: 'Charles Baudelaire 波特萊爾 · ★ Arthur Rimbaud 蘭波',
      bass: [164.8,0,246.9,164.8, 146.8,0,220,146.8, 130.8,0,196,130.8, 123.5,146.8,164.8,246.9],
      lead: [659.2,698.5,784,880, 784,698.5,659.2,587.3, 523.2,587.3,659.2,698.5, 659.2,587.3,493.9,659.2],
      pad:  [329.6,392,493.9], bassWave:'triangle', leadWave:'triangle', leadCut:2000
    },
    granada: {
      label: 'GRANADA GREEN MOON · LAID BACK GUITARS (格拉納達綠月古典吉他)', bpm: 128,
      poets: 'Federico García Lorca 洛爾迦',
      bass: [164.8,0,246.9,164.8, 174.6,0,261.6,174.6, 146.8,0,220,146.8, 130.8,146.8,164.8,123.5],
      lead: [659.2,698.5,830.6,880, 830.6,698.5,659.2,587.3, 523.2,659.2,698.5,830.6, 698.5,659.2,523.2,659.2],
      pad:  [329.6,415.3,493.9], bassWave:'triangle', leadWave:'triangle', leadCut:2100
    },
    fado: {
      label: 'LISBON HETERONYM TRAM · SARDANA FADO (里斯本異名吉他)', bpm: 136,
      poets: 'Fernando Pessoa 佩索阿',
      bass: [164.8,0,246.9,164.8, 146.8,0,220,146.8, 130.8,0,196,130.8, 123.5,146.8,164.8,246.9],
      lead: [659.2,698.5,784,880, 784,698.5,659.2,587.3, 523.2,587.3,659.2,698.5, 659.2,587.3,493.9,659.2],
      pad:  [329.6,392,493.9], bassWave:'triangle', leadWave:'sawtooth', leadCut:2100
    },
    nordic: {
      label: 'BALTIC AURORA PIANO · PIPPIN HUNCHBACK (斯德哥爾摩北歐極光)', bpm: 126,
      poets: 'Tomas Tranströmer 特朗斯特羅默',
      bass: [130.8,0,196,0, 116.5,0,174.6,0, 103.8,0,155.6,0, 98,130.8,146.8,196],
      lead: [523.2,622.3,784,932.3, 880,784,622.3,523.2, 466.2,587.3,698.5,587.3, 523.2,466.2,392,523.2],
      pad:  [261.6,311.1,392], bassWave:'triangle', leadWave:'sine', leadCut:1800
    },
    vienna_elegy: {
      label: 'DUINO & CRYSTAL ELEGY · SUONATORE DI LIUTO (維也納魯特琴與哀歌)', bpm: 126,
      poets: 'R.M. Rilke 里爾克 · Paul Celan 保羅·策蘭',
      bass: [146.8,0,220,174.6, 130.8,0,196,164.8, 116.5,0,174.6,146.8, 110,130.8,146.8,164.8],
      lead: [587.3,659.2,698.5,880, 784,698.5,659.2,587.3, 523.2,587.3,659.2,698.5, 659.2,587.3,523.2,440],
      pad:  [293.7,349.2,440], bassWave:'triangle', leadWave:'sine', leadCut:2000
    },
    slavic: {
      label: 'SILVER AGE NEVA · UNDAUNTED (聖彼得堡涅瓦白銀交響詩)', bpm: 146,
      poets: 'Osip Mandelstam 曼德爾施塔姆 · Anna Akhmatova 阿赫瑪托娃',
      bass: [110,110,164.8,110, 130.8,130.8,196,130.8, 146.8,146.8,220,146.8, 164.8,146.8,130.8,110],
      lead: [440,523.2,659.2,880, 784,659.2,587.3,523.2, 440,587.3,698.5,880, 830.6,659.2,523.2,440],
      pad:  [220,261.6,329.6], bassWave:'sawtooth', leadWave:'sawtooth', leadCut:2300
    },
    chopin_salon: {
      label: 'KRAKÓW & LVOV SALON · BARROOM BALLET (中歐圓舞曲與雨燕沙龍)', bpm: 132,
      poets: 'Wisława Szymborska 辛波絲卡 · Adam Zagajewski · Miroslav Holub',
      bass: [130.8,196,261.6,196, 146.8,220,293.7,220, 164.8,246.9,329.6,246.9, 146.8,196,246.9,196],
      lead: [523.2,659.2,784,659.2, 587.3,698.5,880,698.5, 659.2,784,987.8,784, 659.2,587.3,523.2,0],
      pad:  [261.6,329.6,392], bassWave:'triangle', leadWave:'triangle', leadCut:2100
    },
    london_chamber: {
      label: 'THE WASTE LAND & 4 A.M. · MOONLIGHT HALL (倫敦荒原與月光室內樂)', bpm: 128,
      poets: 'T.S. Eliot 艾略特 · Sylvia Plath 普拉斯 · Louise Glück 格麗克',
      bass: [164.8,0,246.9,329.6, 146.8,0,220,293.7, 130.8,0,196,261.6, 123.5,146.8,164.8,246.9],
      lead: [659.2,784,987.8,784, 587.3,739.9,880,739.9, 523.2,659.2,784,659.2, 493.9,622.3,739.9,987.8],
      pad:  [329.6,392,493.9], bassWave:'triangle', leadWave:'triangle', leadCut:2200
    },
    americana: {
      label: 'LEAVES OF GRASS & QUILL · PORCH SWING DAYS (美國草原與新英格蘭民謠)', bpm: 132,
      poets: 'Emily Dickinson 狄金森 · Walt Whitman 惠特曼 · Ocean Vuong 王鷗行',
      bass: [130.8,0,196,130.8, 174.6,0,220,174.6, 196,0,246.9,196, 130.8,164.8,196,130.8],
      lead: [523.2,587.3,659.2,784, 659.2,587.3,523.2,440, 587.3,659.2,784,880, 784,659.2,587.3,523.2],
      pad:  [261.6,329.6,392], bassWave:'triangle', leadWave:'triangle', leadCut:2100
    },
    jazzbeat: {
      label: 'SIX GALLERY BEBOP · HOT SWING (1955 舊金山爵士搖擺)', bpm: 144,
      poets: 'Allen Ginsberg 金斯堡 · Joy Harjo 哈喬',
      bass: [174.6,220,261.6,293.7, 233.1,293.7,349.2,261.6, 261.6,311.1,349.2,392, 349.2,293.7,261.6,220],
      lead: [523.2,622.3,698.5,739.9, 784,0,698.5,622.3, 523.2,466.2,523.2,0, 784,739.9,698.5,587.3],
      pad:  [261.6,311.1,392,466.2], bassWave:'triangle', leadWave:'sawtooth', leadCut:1450
    },
    harlem_swing: {
      label: 'HARLEM APOLLO DAWN · FASTER DOES IT (哈林阿波羅靈魂搖擺)', bpm: 142,
      poets: 'Maya Angelou 瑪雅·安傑洛 · Amanda Gorman 阿曼達·戈爾曼',
      bass: [174.6,220,261.6,293.7, 233.1,293.7,349.2,261.6, 261.6,311.1,349.2,392, 349.2,293.7,261.6,220],
      lead: [587.3,698.5,784,880, 784,698.5,659.2,587.3, 523.2,659.2,784,880, 784,698.5,587.3,523.2],
      pad:  [293.7,349.2,440], bassWave:'triangle', leadWave:'triangle', leadCut:1800
    },
    celtic: {
      label: 'MOSSBAWN DORIAN REEL · CELTIC IMPULSE (愛爾蘭凱爾特舞曲)', bpm: 148,
      poets: 'Seamus Heaney 希尼 · Dylan Thomas 狄蘭·湯瑪斯 · Derek Walcott',
      bass: [146.8,146.8,220,146.8, 130.8,130.8,196,130.8, 146.8,146.8,220,261.6, 196,174.6,164.8,146.8],
      lead: [587.3,659.2,698.5,784, 880,784,698.5,659.2, 587.3,523.2,587.3,698.5, 784,659.2,587.3,440],
      pad:  [293.7,349.2,440], bassWave:'triangle', leadWave:'square', leadCut:1800
    },
    latin: {
      label: 'ANDES & SUNSTONE · NO FRILLS SALSA (拉美太平洋與太陽石銅管)', bpm: 132,
      poets: 'Pablo Neruda 聶魯達 · Octavio Paz 帕斯 · Ada Limón 利蒙',
      bass: [130.8,130.8,196,146.8, 164.8,0,196,130.8, 174.6,174.6,220,196, 146.8,196,246.9,196],
      lead: [523.2,659.2,784,0, 659.2,587.3,523.2,440, 587.3,698.5,880,784, 659.2,587.3,523.2,0],
      pad:  [261.6,329.6,392], bassWave:'triangle', leadWave:'sawtooth', leadCut:1900
    },
    andes: {
      label: 'THURSDAY RAIN TANGO · TANGO DE MANZANA (秘魯巴黎小調探戈)', bpm: 134,
      poets: 'César Vallejo 巴列霍',
      bass: [146.8,0,220,174.6, 146.8,0,196,164.8, 130.8,0,196,146.8, 110,146.8,196,130.8],
      lead: [587.3,698.5,880,698.5, 659.2,587.3,554.4,587.3, 523.2,659.2,784,659.2, 587.3,554.4,440,587.3],
      pad:  [293.7,349.2,440], bassWave:'sawtooth', leadWave:'triangle', leadCut:2000
    },
    levant: {
      label: 'GALILEE & DAMASCUS · IBN AL-NOOR (地中海與大馬士革烏德琴)', bpm: 134,
      poets: 'Mahmoud Darwish 達爾維什 · Adonis 阿多尼斯 · Anne Carson 安妮·卡森',
      bass: [146.8,0,220,146.8, 155.6,0,220,146.8, 146.8,220,233.1,220, 155.6,146.8,130.8,146.8],
      lead: [587.3,622.3,739.9,784, 880,784,739.9,622.3, 587.3,739.9,880,932.3, 880,784,739.9,587.3],
      pad:  [293.7,370,440], bassWave:'sawtooth', leadWave:'triangle', leadCut:2100
    },
        west_africa_kora: {
      label: 'WEST AFRICA KORA & TALKING DRUM · 西非科拉琴與手鼓', bpm: 120,
      poets: 'Soyinka · Okri · Okigbo · Senghor · Brathwaite',
      bass: [130.8,0,196,130.8, 174.6,0,196,146.8, 130.8,196,220,174.6, 196,146.8,130.8,0],
      lead: [523.2,587.3,659.2,784, 659.2,587.3,523.2,440, 523.2,659.2,784,880, 784,659.2,587.3,523.2],
      pad:  [261.6,329.6,392], bassWave:'triangle', leadWave:'triangle', leadCut:2200
    },
    persian_oud: {
      label: 'SHIRAZ NEY & SANTUR · 波斯桑圖爾琴與奈伊笛', bpm: 96,
      poets: 'Rumi 魯米 · Hafiz 哈菲茲 · Forugh · Adonis',
      bass: [146.8,0,220,146.8, 155.6,0,220,146.8, 174.6,0,220,196, 155.6,146.8,110,146.8],
      lead: [587.3,622.3,739.9,880, 739.9,622.3,587.3,523.2, 587.3,739.9,880,932.3, 880,739.9,622.3,587.3],
      pad:  [293.7,370,440], bassWave:'triangle', leadWave:'sine', leadCut:2100
    },
    irish_fiddle: {
      label: 'DUBLIN CELTIC REEL · 愛爾蘭凱爾特提琴與哨笛', bpm: 126,
      poets: 'Boland 博蘭 · Heaney 希尼 · Yeats 葉慈 · Thomas',
      bass: [146.8,220,196,220, 146.8,220,164.8,196, 130.8,196,174.6,196, 146.8,196,220,146.8],
      lead: [587.3,659.2,739.9,880, 987.8,880,739.9,659.2, 587.3,739.9,880,1174.7, 987.8,880,739.9,587.3],
      pad:  [293.7,392,440], bassWave:'triangle', leadWave:'triangle', leadCut:2400
    },
    flamenco_guitar: {
      label: 'ANDALUSIAN FLAMENCO · 西班牙佛朗明哥吉他', bpm: 120,
      poets: 'Machado 馬查多 · Lorca 洛爾迦 · Huidobro · Paz',
      bass: [164.8,0,246.9,164.8, 174.6,0,261.6,174.6, 196,0,293.7,196, 174.6,164.8,146.8,164.8],
      lead: [659.2,698.5,830.6,987.8, 830.6,698.5,659.2,587.3, 659.2,830.6,987.8,1046.5, 987.8,830.6,698.5,659.2],
      pad:  [329.6,415.3,493.9], bassWave:'triangle', leadWave:'triangle', leadCut:2500
    },
    jiangnan_guzheng: {
      label: 'JIANGNAN WATER TOWN · 江南古箏與二胡竹笛', bpm: 108,
      poets: '戴望舒 · 卞之琳 · 馮至 · 零雨 · 蘇軾 · 李清照',
      bass: [146.8,0,220,293.7, 164.8,0,246.9,293.7, 130.8,0,196,261.6, 146.8,196,220,146.8],
      lead: [587.3,659.2,784,880, 1046.5,880,784,659.2, 587.3,784,880,1174.7, 1046.5,880,784,587.3],
      pad:  [293.7,392,440], bassWave:'triangle', leadWave:'sine', leadCut:2300
    },
    nordic_nyckelharpa: {
      label: 'NORDIC NYCKELHARPA · 北歐斯堪地那維亞民俗提琴', bpm: 118,
      poets: 'Christensen 克里斯滕森 · Tranströmer · Södergran',
      bass: [146.8,0,220,146.8, 130.8,0,196,130.8, 116.5,0,174.6,116.5, 130.8,146.8,196,146.8],
      lead: [587.3,659.2,698.5,880, 784,698.5,659.2,587.3, 523.2,587.3,698.5,880, 784,698.5,587.3,523.2],
      pad:  [293.7,349.2,440], bassWave:'triangle', leadWave:'sine', leadCut:2200
    },
babel_boss: {
      label: 'THE ALEPH FINALE · DANSE MACABRE (巴別圖書館魔王終章)', bpm: 148,
      poets: '★ Jorge Luis Borges 波赫士 (Final Archon & Tower Boss)',
      bass: [130.8,261.6,196,261.6, 138.6,261.6,207.7,261.6, 116.5,233.1,174.6,233.1, 123.5,246.9,196,146.8],
      lead: [523.2,622.3,784,622.3, 554.4,698.5,830.6,698.5, 466.2,587.3,698.5,587.3, 493.9,587.3,784,987.8],
      pad:  [261.6,311.1,392], bassWave:'square', leadWave:'sawtooth', leadCut:2500
    },
    eastasia: {
      label: 'EAST ASIAN CLASSIC · SHENYANG (絲竹二胡琵琶典藏版)', bpm: 136,
      poets: 'Jukebox Bonus · East Asian Classical Ensemble',
      bass: [146.8,0,146.8,220, 164.8,0,196,220, 146.8,146.8,246.9,220, 196,164.8,146.8,110],
      lead: [587.3,659.2,784,880, 987.8,880,784,659.2, 587.3,0,440,587.3, 659.2,784,880,1174.7],
      pad:  [293.7,392,440], bassWave:'sawtooth', leadWave:'triangle', leadCut:2600
    },
    sinophone: {
      label: 'HARBOUR NIGHT CLASSIC · EASTMINSTER (現代詩情弦樂典藏)', bpm: 130,
      poets: 'Jukebox Bonus · Sinophone Modernist Strings',
      bass: [146.8,0,196,220, 130.8,0,164.8,196, 146.8,196,220,246.9, 196,164.8,146.8,110],
      lead: [440,523.2,587.3,659.2, 587.3,523.2,440,392, 523.2,587.3,659.2,784, 659.2,587.3,440,0],
      pad:  [220,293.7,329.6], bassWave:'triangle', leadWave:'sine', leadCut:2000
    },
    babel: {
      label: 'BABEL FUGUE CLASSIC · SINFONIA NO.5 (巴別賦格交響典藏)', bpm: 142,
      poets: 'Jukebox Bonus · Baroque Literary Fugue',
      bass: [130.8,261.6,196,261.6, 138.6,261.6,207.7,261.6, 116.5,233.1,174.6,233.1, 123.5,246.9,196,146.8],
      lead: [523.2,622.3,784,622.3, 554.4,698.5,830.6,698.5, 466.2,587.3,698.5,587.3, 493.9,587.3,784,987.8],
      pad:  [261.6,311.1,392], bassWave:'square', leadWave:'sawtooth', leadCut:2500
    }
  };

  // Explicit poet -> soundtrack mapping for all 168 poets. One track may
  // serve several poets (shared culture / region / mood); no poet falls
  // through to a default. Fight BGM follows the 1P poet (activeThemeForScene).
  const POET_BGM = {};
  Object.entries({
    latin: ['neruda', 'paz', 'limon', 'aime_cesaire', 'pizarnik', 'dalton', 'huidobro'],
    harlem_swing: ['angelou', 'gorman', 'claudia_rankine', 'kwame_dawes', 'leopold_sedar_senghor', 'lorde', 'brathwaite', 'soyinka', 'okri'],
    levant: ['darwish', 'carson', 'adonis', 'fady_joudah', 'nazim_hikmet', 'nizar_qabbani', 'faiz_ahmed_faiz', 'forugh_farrokhzad', 'constantine_cavafy', 'george_seferis', 'amichai', 'adnan', 'sappho', 'rumi', 'hafiz', 'gibran'],
    chopin_salon: ['szymborska', 'holub', 'zagajewski', 'czeslaw_milosz', 'herbert'],
    celtic: ['heaney', 'thomas', 'walcott', 'imtiaz_dharker', 'ted_hughes', 'boland', 'byron', 'yeats'],
    london_chamber: ['plath', 'gluck', 'eliot', 'w_h_auden', 'carol_ann_duffy', 'simon_armitage', 'warsan_shire', 'philip_larkin', 'murray', 'shakespeare', 'keats', 'blake', 'shelley', 'wordsworth', 'coleridge'],
    jazzbeat: ['ginsberg', 'harjo', 'linton_kwesi_johnson', 'niyi_osundare', 'ohara', 'ashbery'],
    vienna_elegy: ['celan', 'rilke', 'dante', 'goethe'],
    haizi_dawn: ['beidao', 'haizi', 'gu_cheng', 'shu_ting'],
    seoul_snow: ['hankang', 'kimhyesoon', 'yun_dongju'],
    edo_haiku: ['tanikawa', 'basho', 'terayama'],
    hk_nocturne: ['xixi', 'yeshi', 'liaowei', 'yin_jiang', 'choi_yan_pui', 'huang_canran', 'chen_mie', 'luo_feng', 'huang_yubang', 'deng_xiaohua', 'yuan_zhaochang', 'guan_mengnan', 'ng_mei_kwan'],
    americana: ['vuong', 'dickinson', 'whitman', 'tracy_k_smith', 'natasha_trethewey', 'gary_snyder', 'adrienne_rich', 'bishop', 'mary_oliver', 'anne_sexton', 'robert_lowell', 'robert_frost', 'wallace_stevens'],
    babel_boss: ['borges'],
    taiwan_ink: ['lofu', 'yugwongchung', 'zhengchouyu', 'xia_yu', 'ling_yu', 'cao_yubo'],
    nordic: ['transtromer', 'edith_sodergran', 'christensen', 'atwood'],
    slavic: ['mandelstam', 'akhmatova', 'marina_tsvetaeva', 'pushkin', 'mayakovsky', 'brodsky', 'pasternak'],
    andes: ['vallejo', 'nicanor_parra', 'gabriela_mistral'],
    fado: ['pessoa', 'montale', 'ezra_pound'],
    granada: ['lorca', 'machado'],
    paris_waltz: ['baudelaire', 'rimbaud', 'guillaume_apollinaire', 'rene_char', 'eluard', 'bonnefoy', 'hugo', 'verlaine'],
    india_lotus: ['tagore', 'tishani_doshi', 'rupi_kaur', 'kamala_das', 'okigbo', 'krog'],
    tang_epic: ['sushi', 'libai'],
    eastasia: ['dufu', 'baijuyi', 'wangwei', 'lishangyin', 'liqzhao', 'xinqiji', 'quyuan', 'taoyuanming', 'nalan_xingde'],
    sinophone: ['yang_mu', 'xu_zhimo', 'li_jinfa', 'zhai_yongming', 'yu_jian', 'zheng_xiaoqiong', 'yu_xiuhua', 'ai_qing'],
    west_africa_kora: ['soyinka', 'okri', 'okigbo', 'leopold_sedar_senghor', 'brathwaite', 'niyi_osundare', 'ijeoma_umebinyuo', 'gabeba_baderoon'],
    persian_oud: ['rumi', 'hafiz', 'forugh_farrokhzad', 'adonis', 'darwish', 'nizar_qabbani', 'maram_al_masri'],
    irish_fiddle: ['boland', 'heaney', 'yeats', 'thomas', 'muldoon'],
    flamenco_guitar: ['machado', 'lorca', 'huidobro', 'neruda', 'paz', 'dalton', 'olvido_garcia_valdes', 'gemma_gorga'],
    jiangnan_guzheng: ['dai_wangshu', 'bian_zhilin', 'feng_zhi', 'ling_yu', 'liqzhao', 'cao_yubo', 'zhang_ruoxu', 'wen_tingyun', 'liu_yong', 'jiang_kui', 'gao_qi', 'yang_wanli'],
    nordic_nyckelharpa: ['christensen', 'transtromer', 'edith_sodergran', 'aase_berg'],
  }).forEach(([theme, poetIds]) => poetIds.forEach(id => { POET_BGM[id] = theme; }));
  Object.entries(window.POET_BGM_EXTRA || {}).forEach(([id, theme]) => { POET_BGM[id] = theme; });

  function themeForChar(id){
    return POET_BGM[id] || 'london_chamber';
  }

  function poetsForTheme(theme){
    return D.CHARS.filter(c => POET_BGM[c.id] === theme);
  }

  // Real CC-BY 4.0 & Public Domain Classical Cultural Poet MP3 Tracks (Kevin MacLeod, incompetech.com)
  const EXTERNAL_BGM_FILES = {
    arcade:         'assets/bgm/arcade.mp3',
    charselect:     'assets/bgm/charselect.mp3',
    hk_nocturne:    'assets/bgm/hk_nocturne.mp3',
    taiwan_ink:     'assets/bgm/taiwan_ink.mp3',
    haizi_dawn:     'assets/bgm/haizi_dawn.mp3',
    tang_epic:      'assets/bgm/tang_epic.mp3',
    edo_haiku:      'assets/bgm/edo_haiku.mp3',
    seoul_snow:     'assets/bgm/seoul_snow.mp3',
    india_lotus:    'assets/bgm/india_lotus.mp3',
    paris_waltz:    'assets/bgm/paris_waltz.mp3',
    granada:        'assets/bgm/granada.mp3',
    fado:           'assets/bgm/fado.mp3',
    nordic:         'assets/bgm/nordic.mp3',
    vienna_elegy:   'assets/bgm/vienna_elegy.mp3',
    slavic:         'assets/bgm/slavic.mp3',
    chopin_salon:   'assets/bgm/chopin_salon.mp3',
    london_chamber: 'assets/bgm/london_chamber.mp3',
    americana:      'assets/bgm/americana.mp3',
    jazzbeat:       'assets/bgm/jazzbeat.mp3',
    harlem_swing:   'assets/bgm/harlem_swing.mp3',
    celtic:         'assets/bgm/celtic.mp3',
    latin:          'assets/bgm/latin.mp3',
    andes:          'assets/bgm/andes.mp3',
    levant:         'assets/bgm/levant.mp3',
        west_africa_kora: 'assets/bgm/west_africa_kora.mp3',
    persian_oud:    'assets/bgm/persian_oud.mp3',
    irish_fiddle:   'assets/bgm/irish_fiddle.mp3',
    flamenco_guitar:'assets/bgm/flamenco_guitar.mp3',
    jiangnan_guzheng:'assets/bgm/jiangnan_guzheng.mp3',
    nordic_nyckelharpa:'assets/bgm/nordic_nyckelharpa.mp3',
    babel:          'assets/bgm/babel.mp3',
    babel_boss:     'assets/bgm/babel_boss.mp3',
    eastasia:       'assets/bgm/eastasia.mp3',
    nocturne:       'assets/bgm/nocturne.mp3',
    sinophone:      'assets/bgm/sinophone.mp3',
    tang:           'assets/bgm/tang.mp3',
    shakespeare_lute:'assets/bgm/shakespeare_lute.mp3',
    africa_drum:    'assets/bgm/africa_drum.mp3',
    blues_harlem:   'assets/bgm/blues_harlem.mp3',
    babel_boss:     'assets/bgm/babel_boss.mp3',
    eastasia:       'assets/bgm/eastasia.mp3',
    sinophone:      'assets/bgm/sinophone.mp3',
    babel:          'assets/bgm/babel.mp3'
  };

  // Preload CC0 Sound Effects & Arcade Announcer Clips (OpenGameArt / Kenney CC0)
  const SFX_SAMPLES = {};
  [
    'hit1.flac','hit2.flac','hit3.flac','hit4.flac',
    'whiff1.wav','whiff2.wav','whiff3.wav',
    'choose_your_character.ogg','round_1.ogg','round_2.ogg','round_3.ogg','final_round.ogg',
    'fight.ogg','ready.ogg','combo.ogg','sudden_death.ogg','time.ogg',
    'flawless_victory.ogg','you_win.ogg','you_lose.ogg'
  ].forEach(fn => { SFX_SAMPLES[fn] = 'assets/sfx/' + fn; });

  function playSample(fn, vol){
    if(SND.muted || !SFX_SAMPLES[fn]) return;
    try{
      const a = new Audio(SFX_SAMPLES[fn]);
      a.volume = Math.min(1, vol || 0.72);
      a.play().catch(()=>{});
    }catch(e){}
  }

  const SND = {
    ac: null, master: null, muted: false, bgmOn: true, bgmTimer: 0, step: 0, buf: null,
    curTheme: '', jukeboxTheme: null, audioEl: null, audioReady: false, unlocked: false,
    init(){
      this.unlocked = true;
      if(this.ac) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return;
      this.ac = new AC();
      this.master = this.ac.createGain();
      this.master.gain.value = 0.72;
      this.master.connect(this.ac.destination);
      const len = Math.floor(this.ac.sampleRate * 0.8);
      this.buf = this.ac.createBuffer(1, len, this.ac.sampleRate);
      const ch = this.buf.getChannelData(0);
      for(let i=0; i<len; i++) ch[i] = Math.random()*2 - 1;
    },
    resume(){
      this.unlocked = true;
      if(this.ac && this.ac.state === 'suspended') this.ac.resume();
      if(this.audioEl && this.audioEl.paused && this.bgmOn && !this.muted){
        this.audioEl.play().catch(()=>{});
      }
    },
    voice(freq, dur, type, vol, cutoff){
      if(!this.ac || this.muted || !freq) return;
      const t0 = this.ac.currentTime;
      const o = this.ac.createOscillator(), g = this.ac.createGain();
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol || 0.12, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      if(cutoff){
        const f = this.ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(cutoff, t0);
        o.connect(f); f.connect(g);
      } else { o.connect(g); }
      g.connect(this.master || this.ac.destination);
      o.start(t0); o.stop(t0 + dur + 0.025);
    },
    tone(freq, dur, type, vol){ this.voice(freq, dur, type, vol); },
    noise(dur, vol, filt, sweep){
      if(!this.ac || this.muted || !this.buf) return;
      const t0 = this.ac.currentTime;
      const s = this.ac.createBufferSource(); s.buffer = this.buf;
      const f = this.ac.createBiquadFilter(); f.type = 'bandpass';
      f.frequency.setValueAtTime(filt || 1200, t0);
      if(sweep) f.frequency.exponentialRampToValueAtTime(Math.max(50, sweep), t0 + dur);
      const g = this.ac.createGain();
      g.gain.setValueAtTime(vol || 0.2, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      s.connect(f); f.connect(g); g.connect(this.master || this.ac.destination);
      s.start(t0); s.stop(t0 + dur + 0.02);
    },
    setTheme(key){
      const target = this.jukeboxTheme || key;
      if(!BGM_THEMES[target] || this.curTheme === target) return;
      this.curTheme = target;
      this.step = 0;
      this.audioReady = false;
      // Smooth fade-out of previous track
      if(this.audioEl){
        const prev = this.audioEl;
        this.audioEl = null;
        try{
          const fadeOut = setInterval(()=>{
            if(prev.volume > 0.04){ prev.volume = Math.max(0, prev.volume - 0.05); }
            else { clearInterval(fadeOut); try{ prev.pause(); }catch(e){} }
          }, 35);
        }catch(e){ try{ prev.pause(); }catch(e2){} }
      }
      if(EXTERNAL_BGM_FILES[target]){
        try{
          const a = new Audio(EXTERNAL_BGM_FILES[target]);
          a.loop = true; a.volume = 0.02;
          a.addEventListener('playing', ()=>{ this.audioReady = true; });
          a.addEventListener('error', ()=>{ this.audioReady = false; this.audioEl = null; });
          if(this.bgmOn && !this.muted && this.unlocked) a.play().catch(()=>{});
          this.audioEl = a;
        }catch(e){}
      }
    },
    updateBGM(dt, fast, themeKey){
      if(externalSuspended){
        if(this.audioEl && !this.audioEl.paused) this.audioEl.pause();
        return;
      }
      if(themeKey || !this.curTheme) this.setTheme(themeKey || 'arcade');
      if(this.audioEl){
        if(!this.bgmOn || this.muted){
          if(!this.audioEl.paused) this.audioEl.pause();
          return;
        }
        try{
          this.audioEl.playbackRate = fast ? 1.08 : 1.0;
          if(this.audioEl.volume < 0.34) this.audioEl.volume = Math.min(0.34, this.audioEl.volume + dt * 0.55);
        }catch(e){}
        if(this.audioEl.paused && this.unlocked) this.audioEl.play().catch(()=>{});
        if(this.audioReady) return;
      }
      if(!this.ac || this.muted || !this.bgmOn) return;
      const th = BGM_THEMES[this.curTheme] || BGM_THEMES.arcade;
      const bpm = fast ? th.bpm * 1.18 : th.bpm;
      const stepDur = (60 / bpm) * 0.5;
      this.bgmTimer -= dt;
      if(this.bgmTimer <= 0){
        this.bgmTimer = stepDur;
        const s = this.step % 16;
        const bassF = th.bass[s];
        const leadF = th.lead[s];
        if(bassF > 0) this.voice(bassF, stepDur * 0.9, th.bassWave, 0.048, 900);
        if(leadF > 0) this.voice(leadF, stepDur * 0.92, th.leadWave, 0.028, th.leadCut);
        if(s % 8 === 0 && th.pad){
          th.pad.forEach(pf => this.voice(pf, stepDur * 3.8, 'sine', 0.015, 1200));
        }
        if(s % 4 === 0) this.voice(76, 0.065, 'sine', 0.08);
        if(s % 8 === 4) this.noise(0.055, 0.05, 1900, 480);
        else if(this.curTheme === 'jazzbeat' && s % 2 === 1) this.noise(0.03, 0.025, 5800, 5200);
        this.step++;
      }
    }
  };

  const sfx = {
    hit(){
      playSample(Math.random()<0.5 ? 'hit1.flac' : 'hit2.flac', 0.55);
      SND.noise(0.09, 0.25, 1100, 320); SND.tone(190, 0.08, 'square', 0.14);
    },
    heavy(){
      playSample(Math.random()<0.5 ? 'hit3.flac' : 'hit4.flac', 0.75);
      SND.noise(0.22, 0.35, 520, 120); SND.tone(95, 0.22, 'sawtooth', 0.2);
    },
    throw(){ playSample('hit4.flac', 0.72); SND.noise(0.24, 0.4, 380, 90); SND.tone(135, 0.26, 'sawtooth', 0.24); },
    block(){ SND.tone(1420, 0.07, 'square', 0.18); SND.noise(0.06, 0.14, 3000, 2800); },
    whiff(){
      const w = ['whiff1.wav','whiff2.wav','whiff3.wav'][Math.floor(Math.random()*3)];
      playSample(w, 0.38);
    },
    jump(){ SND.tone(290, 0.1, 'sine', 0.13); },
    roll(){ playSample('whiff2.wav', 0.32); SND.noise(0.11, 0.12, 900, 320); },
    land(){ SND.noise(0.07, 0.12, 360, 200); },
    shoot(){ playSample('whiff3.wav', 0.42); SND.tone(720, 0.15, 'sawtooth', 0.15); },
    striker(){ SND.tone(587, 0.09, 'square', 0.2); SND.tone(880, 0.15, 'square', 0.2); },
    orb(){ SND.tone(660, 0.09, 'triangle', 0.2); SND.tone(990, 0.16, 'triangle', 0.22); },
    super(){ SND.tone(523, 0.14, 'square', 0.28); SND.tone(110, 0.75, 'sawtooth', 0.28); SND.noise(0.7, 0.32, 900, 150); },
    ko(){ playSample('hit4.flac', 0.8); SND.tone(420, 0.85, 'sawtooth', 0.35); SND.noise(0.9, 0.35, 650, 80); },
    select(){ SND.tone(860, 0.07, 'square', 0.16); },
    move(){ SND.tone(540, 0.04, 'square', 0.11); },
    deny(){ SND.tone(160, 0.13, 'square', 0.16); },
    round(){ SND.tone(330, 0.15, 'square', 0.18); SND.tone(440, 0.22, 'square', 0.18); },
    annVoice(clip){ playSample(clip + '.ogg', 0.85); }
  };

  function sanitizeSpeechText(raw){
    if(!raw) return '';
    let s = String(raw);
    // Pause on verse/line separators instead of pronouncing "slash" or symbols
    s = s.replace(/[／/—–|·•]+/g, ', ');
    // Strip decorative quotes, brackets, stars, tildes, ellipses, hashes
    s = s.replace(/[…~〜*#_「」『』《》〈〉【】（）()\[\]“”"❝❞★✦]+/g, ' ');
    s = s.replace(/\.{2,}/g, ', ');
    s = s.replace(/\s*,\s*(?:,\s*)+/g, ', ');
    s = s.replace(/^[,\s]+|[,\s]+$/g, '');
    s = s.replace(/\s{2,}/g, ' ').trim();
    if(!/[A-Za-z\u4e00-\u9fff]/.test(s)) return '';
    return s;
  }

  function pickGenderVoice(pool, gender){
    if(!pool || !pool.length) return null;
    const isMale = n => /\b(paul|henri|thomas|remy|nicolas|daniel|claude|antoine|alain|guillaume|wanlung|danny|yunxi|yunjian|yunyang|kangkang|keita|ichiro|hyunsu|david|mark|george|james|ryan|guy|male|man)\b|男/i.test(n || '');
    const isFemale = n => /\b(denise|hortense|julie|amelie|audrey|celine|marie|hiugaai|hiumaan|tracy|sin-ji|xiaoxiao|xiaoyi|nanami|haruka|ayumi|sunhi|zira|hazel|susan|jenny|aria|female|woman)\b|女/i.test(n || '');
    if(gender === 'female'){
      return pool.find(v => isFemale(v.name)) || pool.find(v => !isMale(v.name)) || pool[0];
    }
    return pool.find(v => isMale(v.name)) || pool.find(v => !isFemale(v.name)) || pool[0];
  }

  function isFemalePoet(c){
    if(!c) return false;
    const meta = [c.id, c.name, c.nameZh, c.fullName, c.bio, c.desc].filter(Boolean).join(' ');
    return /\b(xixi|xi\s*xi|sappho|dickinson|plath|angelou|szymborska|akhmatova|tsvetaeva|gluck|bishop|carson|gorman|harjo|limon|oliver|sexton|atwood|rich|rossetti|mistral|pizarnik|liqzhao|li_qingzhao|yu_xuanji|cai_wenji|lin_huiyin|shu_ting|zhai_yongming|xia_yu|yu_xiuhua|hankang|kimhyesoon|yosano_akiko|murasaki|hwang_jini|ho_xuan_huong|sor_juana|pizan|wheatley|bradstreet|harper|lazarus|farrokhzad|al_khansa|kabir|mirabai)\b|女詩人|女作家|她/i.test(meta);
  }

  function say(text, preferredLang, gender){
    if(SND.muted || !('speechSynthesis' in window) || !text) return;
    try{
      const voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
      if(!voices || voices.length === 0) return;

      let raw = String(text);
      const hasEn = /[A-Za-z]/.test(raw);
      const hasZh = /[\u4e00-\u9fff]/.test(raw);
      let targetMode = '';
      const pl = (preferredLang || '').toLowerCase();
      if(pl.startsWith('en')){
        if(!hasEn) return;
        raw = raw.replace(/[\u4e00-\u9fff]+/g, ' ');
        targetMode = 'en';
      } else if(pl === 'zh-hk' || pl === 'yue'){
        if(!hasZh) return;
        raw = raw.replace(/[A-Za-z]+/g, ' ');
        targetMode = 'zh-hk';
      } else if(pl.startsWith('zh')){
        if(!hasZh) return;
        raw = raw.replace(/[A-Za-z]+/g, ' ');
        targetMode = 'zh-mandarin';
      } else if(pl){
        targetMode = pl.split('-')[0];
      } else {
        if(hasEn && !hasZh) targetMode = 'en';
        else if(hasZh && !hasEn) targetMode = 'zh-mandarin';
        else if(hasEn && hasZh) targetMode = (raw.match(/[A-Za-z]/g) || []).length >= 4 ? 'en' : 'zh-mandarin';
        else return;
      }

      const clean = sanitizeSpeechText(raw);
      if(!clean) return;
      if(targetMode === 'en' && !/[A-Za-z]/.test(clean)) return;
      if(targetMode.startsWith('zh') && !/[\u4e00-\u9fff]/.test(clean)) return;

      let pool = [];
      if(targetMode === 'en'){
        pool = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
      } else if(targetMode === 'zh-hk'){
        pool = voices.filter(v => {
          const l = (v.lang || '').toLowerCase();
          const n = v.name || '';
          return l.includes('hk') || l.startsWith('yue') || /cantonese|粵|香港/i.test(n);
        });
      } else if(targetMode === 'zh-mandarin'){
        pool = voices.filter(v => {
          const l = (v.lang || '').toLowerCase();
          const n = v.name || '';
          return l.startsWith('zh') && !l.includes('hk') && !l.startsWith('yue') && !/cantonese|粵|香港/i.test(n);
        });
      } else {
        pool = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(targetMode));
      }
      const matchVoice = pickGenderVoice(pool, gender);
      if(!matchVoice) return;

      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.voice = matchVoice;
      u.lang = matchVoice.lang;
      u.volume = 0.78;
      u.rate = 1.0;
      u.pitch = gender === 'female' ? 1.05 : (gender === 'male' ? 0.86 : 1.0);
      speechSynthesis.speak(u);
    }catch(e){}
  }

  function isChinesePoet(c){
    if(!c) return false;
    const meta = [c.id, c.country, c.region, c.faction, c.era, c.bio, c.bgmTheme, c.homeStage].filter(Boolean).join(' ');
    return /香港|澳門|中國|台灣|臺灣|華語|華夏|古典|唐|宋|漢|魏|晉|先秦|清|明|元|hong\s*kong|macau|macao|china|taiwan|sinophone|changan|hk_|tang_epic|jiangnan_guzheng|taiwan_ink|haizi_dawn/i.test(meta);
  }

  function getPoetNativeLang(c){
    if(!c) return 'en';
    const meta = [c.id, c.country, c.region, c.faction, c.bgmTheme, c.homeStage].filter(Boolean).join(' ');
    if(/香港|澳門|hong\s*kong|macau|macao|hk_nocturne|hk_/i.test(meta)) return 'zh-HK';
    if(isChinesePoet(c)) return 'zh-CN';
    if(/日本|japan|edo|haiku|basho|tanikawa|komachi|chuya|buson|akiko|takuboku/i.test(meta)) return 'ja';
    if(/韓國|朝鮮|korea|seoul|hankang|kimhyesoon|yun_dongju|hwang_jini/i.test(meta)) return 'ko';
    if(/法國|france|paris|apollinaire|baudelaire|verlaine|rimbaud|breton|hugo|mallarme|villon|ronsard|eluard|bonnefoy/i.test(meta)) return 'fr';
    if(/德國|奧地利|germany|austria|rilke|goethe|heine|holderlin|schiller|celan|novalis/i.test(meta)) return 'de';
    if(/西班牙|智利|秘魯|阿根廷|墨西哥|古巴|哥倫比亞|spain|chile|peru|argentina|mexico|cuba|lorca|neruda|vallejo|borges|paz|machado|marti|dario/i.test(meta)) return 'es';
    if(/葡萄牙|巴西|portugal|brazil|pessoa|camoes|bilac|matos/i.test(meta)) return 'pt';
    if(/義大利|意大利|italy|dante|petrarch|montale|leopardi|tasso|ariosto/i.test(meta)) return 'it';
    if(/俄國|俄羅斯|蘇聯|russia|pushkin|akhmatova|tsvetaeva|mandelstam|mayakovsky|brodsky|pasternak|lermontov/i.test(meta)) return 'ru';
    if(/阿拉伯|敘利亞|巴勒斯坦|黎巴嫩|arab|syria|palestine|adonis|darwish|qabbani|mutanabbi|gibran/i.test(meta)) return 'ar';
    return 'en';
  }

  function sayPoetVerse(c, enText, zhText){
    const gender = isFemalePoet(c) ? 'female' : 'male';
    // Rule: All Chinese poems (ancient/modern China, HK, Macao) -> Cantonese; all others -> English
    if(isChinesePoet(c) && zhText){
      say(zhText, 'zh-HK', gender);
    } else if(enText){
      say(enText, 'en', gender);
    }
  }

  function sayPoetName(c){
    if(!c) return;
    const gender = isFemalePoet(c) ? 'female' : 'male';
    const lang = getPoetNativeLang(c);
    const nameText = (lang.startsWith('zh') && (c.nameZh || c.name)) ? (c.nameZh || c.name) : (c.fullName || c.name);
    say(nameText, lang, gender);
  }
  try{ if('speechSynthesis' in window) speechSynthesis.getVoices(); }catch(e){}

  // === PERSISTENT SAVE PROFILE, VAULT, UPGRADES & UNLOCK SYSTEM ===
  const SAVE_KEY = 'kop_save_v2';
  function defaultSave(){
    return { ink: 80, verses: {}, poetExp: {}, unlocked: [], bestTower: 0, arcadeWins: 0, maxCombo: 0, wins: 0 };
  }
  let SAVE = defaultSave();
  try{
    const raw = localStorage.getItem(SAVE_KEY);
    if(raw){
      const parsed = JSON.parse(raw);
      if(parsed && typeof parsed === 'object') SAVE = Object.assign(defaultSave(), parsed);
    }
  }catch(e){}
  function saveProgress(){
    try{ localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); }catch(e){}
  }
  function isPoetUnlocked(c){
    return true;
  }
  function getPoetExp(id){ return (SAVE.poetExp && SAVE.poetExp[id]) || 0; }
  function getMasteryRank(id){
    const exp = getPoetExp(id);
    let rank = D.MASTERY_RANKS[0];
    for(const r of D.MASTERY_RANKS){ if(exp >= r.expNeed) rank = r; }
    return rank;
  }
  function checkAutoUnlocks(){
    const verseCount = Object.keys(SAVE.verses || {}).length;
    const newly = [];
    D.CHARS.forEach(c=>{
      if(!c.unlockReq || isPoetUnlocked(c)) return;
      const req = c.unlockReq;
      let ok = false;
      if(req.type === 'verses' && verseCount >= req.target) ok = true;
      else if(req.type === 'combo' && (SAVE.maxCombo || 0) >= req.target) ok = true;
      else if(req.type === 'tower' && (SAVE.bestTower || 0) >= req.target) ok = true;
      else if(req.type === 'arcade_or_tower' && ((SAVE.arcadeWins || 0) >= 1 || (SAVE.bestTower || 0) >= req.target)) ok = true;
      if(ok){
        SAVE.unlocked.push(c.id);
        newly.push(c);
      }
    });
    if(newly.length > 0){
      saveProgress();
      newly.forEach(c => ann('HIDDEN POET UNLOCKED! · 解鎖隱藏詩神', 2.4, `${c.fullName} · ${c.nameZh}`));
    }
    return newly;
  }
  function unlockWithInk(c){
    if(!c || !c.unlockReq || isPoetUnlocked(c)) return false;
    const cost = c.unlockReq.inkCost || 300;
    if(SAVE.ink < cost){ sfx.deny(); return false; }
    SAVE.ink -= cost;
    SAVE.unlocked.push(c.id);
    saveProgress();
    sfx.super();
    return true;
  }
  function trainPoetWithInk(c){
    if(!c) return false;
    const cost = 100;
    if(SAVE.ink < cost){ sfx.deny(); return false; }
    SAVE.ink -= cost;
    SAVE.poetExp[c.id] = (SAVE.poetExp[c.id] || 0) + 120;
    saveProgress();
    sfx.orb();
    return true;
  }

  // === GLOBAL GAME STATE ===
  let scene = 'title'; // title | select | stageSelect | codex | vault | loading | fight | worldMap
  let mapEra = 17, mapReturn = 'title', mapSel = null, mapRegion = 'global', mapHover = null, stageMapMode = false; // mapEra indexes MAP_PERIODS (17 = 2020s)
  let loadingGate = null; // { imgs, t, args } preload gate before a fight
  let loadingBypass = false; // true when re-entering startMatch after gate/timeout
  let gameMode = 'team3v3'; // arcade1v1 | tower | team3v3 | quick1v1
  let vsHuman = false;
  let cpuPickMode = 'random'; // 'random' | 'manual'
  let aiDiff = 'NORMAL'; // EASY | NORMAL | HARD
  let time = 0;

  let p1Team = [], p2Team = [], p1Idx = 0, p2Idx = 0;
  let p1Wins = 0, p2Wins = 0; // For 1v1 Best-of-3 rounds
  let arcadeStageNum = 0; // 0..3 in 1P Arcade ladder
  let towerFloor = 1, towerCarryHp = 100, towerMaxHp = 100, towerRelics = [], towerRelicChoices = null, towerClearedReward = null;
  let p1 = null, p2 = null, striker = null;

  let cursor = 0, selectPage = 0, stagePage = 0;
  const REGION_FILTERS = [
    { id:'all', label:'ALL '+D.CHARS.length, labelZh:'全部', color:'#ffd166' },
    { id:'hof24', label:'HALL OF FAME 24', labelZh:'★ 殿堂詩人 (24)', color:'#ffd700' },
    { id:'eastasia', label:'EAST ASIA', labelZh:'東亞', color:'#80ed99' },
    { id:'southasia', label:'SOUTH ASIA', labelZh:'南亞', color:'#fcbf49' },
    { id:'europe', label:'EUROPE', labelZh:'歐洲', color:'#9bf6ff' },
    { id:'americas', label:'AMERICAS', labelZh:'美洲', color:'#ff9f43' },
    { id:'africa', label:'AFRICA', labelZh:'非洲', color:'#d9a441' },
    { id:'middleeast', label:'MIDDLE EAST', labelZh:'中東', color:'#ff8fa3' },
    { id:'oceania', label:'OCEANIA', labelZh:'大洋洲', color:'#64dfdf' },
    { id:'classics', label:'CLASSICS', labelZh:'古典', color:'#d5b8ff' }
  ];
  const REGION_LABELS = Object.fromEntries(REGION_FILTERS.map(item => [item.id, item.labelZh]));

  const ERA_FILTERS = [
    { id:'all',      labelZh:'全部時代', min:-9999, max:9999 },
    { id:'ancient',  labelZh:'遠古–兩漢 (≤220)', min:-9999, max:220 },
    { id:'medieval', labelZh:'魏晉唐宋元 (221–1368)', min:221, max:1368 },
    { id:'earlymod', labelZh:'明清–18世紀 (1369–1799)', min:1369, max:1799 },
    { id:'c19',      labelZh:'19世紀 (1800–1899)', min:1800, max:1899 },
    { id:'mod20',    labelZh:'20世紀前中 (1900–1949)', min:1900, max:1949 },
    { id:'contemp',  labelZh:'當代詩人 (1950–今)', min:1950, max:9999 }
  ];
  const REGION_ORDER = { eastasia:0, southasia:1, middleeast:2, europe:3, americas:4, africa:5, classics:6 };
  function eraForChar(c){
    const b = poetBirth(c);
    const y = (typeof b === 'number') ? b : 1960;
    for(const e of ERA_FILTERS){
      if(e.id !== 'all' && y >= e.min && y <= e.max) return e.id;
    }
    return 'contemp';
  }
  function eraLabelForChar(c){
    const eid = eraForChar(c);
    const f = ERA_FILTERS.find(x => x.id === eid);
    return f ? f.labelZh.split(' ')[0] : '當代';
  }

  function enterCharacterSelect(){
    scene = 'select';
    filterRegion = 'all'; filterEra = 'all'; filterZodiac = 'all'; filterMbti = 'all'; filterElement = 'all'; filterFaction = 'all';
    previewOppId = null;
    selectPage = 0;
    cursor = 0;
  }

  let filterRegion = 'all', filterEra = 'all';
  let filterZodiac = 'all', filterMbti = 'all', filterElement = 'all', filterFaction = 'all';
  let stageFilter = 'all'; // all | region | era | poet
  let stageRegionFilter = 'all';
  let previewOppId = null;
  let stageCursor = 0;
  // Hidden stages stay masked as ??? in Stage Select until first played.
  const revealedHidden = (()=>{ try{ return new Set(JSON.parse(localStorage.getItem('kop_hidden_revealed')||'[]')); }catch(e){ return new Set(); } })();
  const stageMasked = () => false;
  function revealStage(s){
    if(s && s.hidden && !revealedHidden.has(s.id)){
      revealedHidden.add(s.id);
      try{ localStorage.setItem('kop_hidden_revealed', JSON.stringify([...revealedHidden])); }catch(e){}
    }
  }
  let currentStage = D.STAGES[0];
  let codexIdx = 0, codexTab = 'profile', vaultTab = 'verses', vaultPage = 0;
  let coverIdx = 0, coverTimer = 0;

  let projectiles = [], particles = [], hazards = [], popups = [], museOrbs = [], hitSparks = [];
  let gState = {}; // Stage gimmick dynamic state
  let round = 1, roundTimer = 99, fightPhase = 'intro', phaseTimer = 0;
  let koWinner = null, matchWinner = null, p1Score = 0;
  let announce = { text:'', sub:'', t:0, max:1 };
  let poemCard = null, cine = null, superFX = null, affinityBanner = null, factionBanner = null;
  let shakeT = 0, shakeMag = 0, hitStop = 0;
  let paused = false;
  let externalSuspended = false;

  const keys = {};
  const pressed = {};
  const tapTimes = {};

  // === 1P & 2P CUSTOMIZABLE KEYBOARD BINDINGS (Laptop + Numpad + Keyboard 2 friendly) ===
  const KEYBIND_KEY = 'kop_keybinds_v4';
  const KEY_ACTIONS = [
    ['left', 'Move Left · 向左'],
    ['right', 'Move Right · 向右'],
    ['jump', 'Jump · 跳躍'],
    ['down', 'Crouch / Block · 蹲下防禦'],
    ['light', 'Light Attack · 輕攻擊'],
    ['heavy', 'Heavy Attack · 重攻擊'],
    ['special', 'Special 1 · 必殺技 1'],
    ['special2', 'Special 2 · 必殺技 2'],
    ['throw', 'Throw · 破防摔'],
    ['roll', 'Roll / Break · 幻影閃避'],
    ['striker', 'Striker / EX · 援護爆氣'],
    ['super', 'MAX Super · 超必殺']
  ];
  // Default: Ergonomic Left/Right Split (1P on left cluster WASD+QERFZXCV, 2P on right arrows+JKL;UIO+Enter)
  const DEFAULT_KEYBINDS = {
    p1: {
      left: 'KeyA', right: 'KeyD', jump: 'KeyW', down: 'KeyS',
      light: 'KeyE', heavy: 'KeyR', special: 'KeyF', special2: 'KeyC',
      throw: 'KeyQ', roll: 'KeyX', striker: 'KeyZ', super: 'KeyV'
    },
    p2: {
      left: 'ArrowLeft', right: 'ArrowRight', jump: 'ArrowUp', down: 'ArrowDown',
      light: 'KeyJ', heavy: 'KeyK', special: 'KeyL', special2: 'Semicolon',
      throw: 'KeyU', roll: 'KeyI', striker: 'KeyO', super: 'Enter'
    }
  };
  const SOLO_CLASSIC_PRESET = {
    p1: {
      left: 'KeyA', right: 'KeyD', jump: 'KeyW', down: 'KeyS',
      light: 'KeyJ', heavy: 'KeyK', special: 'KeyL', special2: 'Semicolon',
      throw: 'KeyU', roll: 'KeyI', striker: 'KeyO', super: 'Space'
    },
    p2: {
      left: 'ArrowLeft', right: 'ArrowRight', jump: 'ArrowUp', down: 'ArrowDown',
      light: 'Numpad1', heavy: 'Numpad2', special: 'Numpad3', special2: 'Numpad4',
      throw: 'Numpad5', roll: 'Numpad6', striker: 'NumpadDecimal', super: 'Numpad0'
    }
  };
  const NUMPAD_P2_PRESET = {
    left: 'ArrowLeft', right: 'ArrowRight', jump: 'ArrowUp', down: 'ArrowDown',
    light: 'Numpad1', heavy: 'Numpad2', special: 'Numpad3', special2: 'Numpad4',
    throw: 'Numpad5', roll: 'Numpad6', striker: 'NumpadDecimal', super: 'Numpad0'
  };
  const P2_ALT_CODES = {
    light: 'Numpad1', heavy: 'Numpad2', special: 'Numpad3', special2: 'Numpad4',
    throw: 'Numpad5', roll: 'Numpad6', striker: 'NumpadDecimal', super: 'Numpad0'
  };
  function loadKeybinds(){
    try {
      const raw = localStorage.getItem(KEYBIND_KEY);
      if(raw){
        const parsed = JSON.parse(raw);
        return {
          p1: Object.assign({}, DEFAULT_KEYBINDS.p1, parsed.p1 || {}),
          p2: Object.assign({}, DEFAULT_KEYBINDS.p2, parsed.p2 || {})
        };
      }
    } catch(_){}
    return { p1: Object.assign({}, DEFAULT_KEYBINDS.p1), p2: Object.assign({}, DEFAULT_KEYBINDS.p2) };
  }
  let KEYBINDS = loadKeybinds();
  let listeningBind = null; // { player: 'p1'|'p2', action: string }
  function saveKeybinds(){
    try { localStorage.setItem(KEYBIND_KEY, JSON.stringify(KEYBINDS)); } catch(_){}
  }
  function formatKeyCode(code){
    if(!code) return '—';
    const map = {
      Space:'SPACE', Enter:'ENTER', Semicolon:';', Quote:"'", Comma:',', Period:'.', Slash:'/',
      BracketLeft:'[', BracketRight:']', Backslash:'\\', Backquote:'`', Minus:'-', Equal:'=',
      ArrowLeft:'←', ArrowRight:'→', ArrowUp:'↑', ArrowDown:'↓',
      NumpadDecimal:'Num.', ShiftLeft:'L-Shift', ShiftRight:'R-Shift', ControlLeft:'L-Ctrl', ControlRight:'R-Ctrl'
    };
    if(map[code]) return map[code];
    if(code.startsWith('Key')) return code.slice(3);
    if(code.startsWith('Digit')) return code.slice(5);
    if(code.startsWith('Numpad')) return 'Num' + code.slice(6);
    return code;
  }
  function p2Down(act){
    const c = KEYBINDS.p2[act];
    return !!(keys[c] || (P2_ALT_CODES[act] && keys[P2_ALT_CODES[act]]));
  }
  function p2Pressed(act){
    const c = KEYBINDS.p2[act];
    return !!(pressed[c] || (P2_ALT_CODES[act] && pressed[P2_ALT_CODES[act]]));
  }
  let mouseX = -1, mouseY = -1;
  let hitBoxes = [];

  // === HELPERS ===
  function clamp(v, a, b){ return v < a ? a : (v > b ? b : v); }
  function shake(mag, dur){ shakeMag = Math.max(shakeMag, mag); shakeT = Math.max(shakeT, dur); }
  function ann(text, dur, sub){ announce = { text, sub: sub||'', t: dur, max: dur }; }
  function spawnSpark(x, y, color, big, isGuard){
    hitSparks.push({ x, y, color: isGuard ? '#5ce1e6' : (color || '#ffd166'), big: !!big, isGuard: !!isGuard, t: 0, dur: big ? 0.30 : 0.22, rot: Math.random()*Math.PI });
  }
  function spawnParticles(x, y, n, color, speed, life, glyph){
    for(let i=0; i<n; i++){
      const a = Math.random()*Math.PI*2, s = speed*(0.3 + Math.random());
      particles.push({
        x, y, vx: Math.cos(a)*s, vy: Math.sin(a)*s - 80,
        life: life*(0.6 + Math.random()*0.7), max: life,
        color, sz: 4 + Math.random()*7, glyph: glyph && Math.random()<0.38 ? glyph : null
      });
    }
  }
  function spawnPopup(x, y, textEn, textZh, color, big){
    let py = y;
    for(const existing of popups){
      if(Math.abs(existing.x - x) < 220 && Math.abs(existing.y - py) < 32){
        py = Math.min(py, existing.y - 32);
      }
    }
    if(popups.length >= 5) popups.shift();
    popups.push({ x, y: Math.max(125, py), vy: big ? -65 : -45, textEn: textEn||'', textZh: textZh||'', color: color||'#ffd166', life: 1.15, max: 1.15, big: !!big });
  }
  function displayTitle(c){
    const zhHead = c.nameZh.split('·')[0];
    return (c.fullName.includes(c.nameZh) || c.fullName.includes(zhHead)) ? c.fullName : `${c.fullName} · ${c.nameZh}`;
  }
  function fitText(text, maxW){
    if(!text) return '';
    if(ctx.measureText(text).width <= maxW) return text;
    let out = text;
    while(out.length > 1 && ctx.measureText(out + '…').width > maxW){
      out = out.slice(0, -1);
    }
    return out.trimEnd() + '…';
  }
  // Draw text shrinking the font (to minSize) instead of ellipsising it.
  function drawFittedText(text, x, y, maxW, font, color, align, minSize){
    if(!text) return;
    const m = font.match(/(\d+(?:\.\d+)?)px/);
    let useFont = font;
    if(m){
      let size = parseFloat(m[1]);
      ctx.font = font;
      while(size > (minSize || 10) && ctx.measureText(text).width > maxW){
        size -= 0.5;
        useFont = font.replace(m[0], size + 'px');
        ctx.font = useFont;
      }
    }
    ctx.save();
    ctx.font = useFont; ctx.textAlign = align || 'left';
    if(color) ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }
  function firstSentenceZh(text){
    if(!text) return '';
    const i = text.indexOf('。');
    return i >= 0 ? text.slice(0, i + 1) : text;
  }
  // Split text into <= maxLines lines fitting maxW at current ctx.font.
  // Chinese: break at punctuation first, then greedy per character.
  // English: greedy per word. Returns null if it cannot fit.
  function wrapLinesFit(text, maxW, maxLines){
    if(!text) return [''];
    if(ctx.measureText(text).width <= maxW) return [text];
    const isCJK = /[\u2E80-\u9FFF]/.test(text);
    let tokens;
    if(isCJK){
      tokens = text.split(/(?<=[，。；：！？、,.!?;:])/).filter(Boolean);
      if(tokens.length < 2) tokens = [...text];
    } else {
      tokens = text.split(/\s+/).filter(Boolean).map((w,i,a)=> i < a.length-1 ? w + ' ' : w);
    }
    const lines = [];
    let line = '';
    for(const tok of tokens){
      const test = line + tok;
      if(ctx.measureText(test.trimEnd()).width > maxW && line){
        lines.push(line.trimEnd());
        line = tok;
        if(lines.length >= maxLines) return null;
      } else line = test;
      // Single token still too wide (long CJK segment): hard-split it
      while(ctx.measureText(line.trimEnd()).width > maxW){
        let cut = line.length - 1;
        while(cut > 1 && ctx.measureText(line.slice(0, cut)).width > maxW) cut--;
        lines.push(line.slice(0, cut));
        line = line.slice(cut);
        if(lines.length >= maxLines) return null;
      }
    }
    if(line.trim()) lines.push(line.trimEnd());
    return lines.length <= maxLines ? lines : null;
  }
  function wrapText(text, x, y, maxW, lh, maxLines){
    if(!text) return y;
    const chunks = [];
    let buf = '';
    for(let i = 0; i < text.length; i++){
      const ch = text[i];
      if(ch === ' ' || ch === '\t'){
        if(buf){ chunks.push(buf + ' '); buf = ''; }
      } else if(ch.charCodeAt(0) > 0x2E7F){
        if(buf){ chunks.push(buf); buf = ''; }
        chunks.push(ch);
      } else {
        buf += ch;
      }
    }
    if(buf) chunks.push(buf);
    const layout = () => {
      const lines = [];
      let line = '';
      for(let i = 0; i < chunks.length; i++){
        const tok = chunks[i];
        const test = line + tok;
        if(ctx.measureText(test.trimEnd()).width > maxW && line !== ''){
          if(/^[，。；：！？、,.!?;:%）」』】]/.test(tok)){
            line = line.trimEnd() + tok; // closing punctuation stays with its sentence
          } else {
            lines.push(line.trimEnd());
            line = tok;
          }
        } else {
          line = test;
        }
      }
      if(line.trim()) lines.push(line.trimEnd());
      return lines;
    };
    // If the text needs more lines than the box allows, shrink the font a
    // little (down to 11px) so the whole text stays readable instead of
    // being cut off with an ellipsis.
    const baseFont = ctx.font;
    const sizeMatch = baseFont.match(/(\d+(?:\.\d+)?)px/);
    let lines = layout();
    let useLh = lh;
    if(maxLines && lines.length > maxLines && sizeMatch){
      const baseSize = parseFloat(sizeMatch[1]);
      for(let size = baseSize - 0.5; size >= 10; size -= 0.5){
        ctx.font = baseFont.replace(sizeMatch[0], size + 'px');
        lines = layout();
        if(lines.length <= maxLines){ useLh = Math.max(13, lh * size / baseSize); break; }
      }
    }
    const limit = maxLines && lines.length > maxLines ? maxLines : lines.length;
    let yy = y;
    for(let i = 0; i < limit; i++){
      let out = lines[i];
      if(maxLines && i === limit - 1 && lines.length > maxLines){
        out = fitText(out, maxW - 10);
      }
      ctx.fillText(out, x, yy);
      yy += useLh;
    }
    ctx.font = baseFont;
    return y + limit * lh;
  }

  function regionForChar(c){
    if(c.region) return c.region;
    if(c.movement === 'timeless') return 'classics';
    const text = `${c.country || ''} ${c.nameZh || ''}`.toUpperCase();
    if(/CHINA|TAIWAN|HONG KONG|JAPAN|KOREA|BEIJING|SHANGHAI|TIBET/.test(text)) return 'eastasia';
    if(/INDIA|PAKISTAN|BANGLADESH|NEPAL|SRI LANKA|BHUTAN/.test(text)) return 'southasia';
    if(/TURKEY|IRAN|SYRIA|LEBANON|IRAQ|ISRAEL|PALESTINE|ARAB|PERSIA|EGYPT/.test(text)) return 'middleeast';
    if(/SENEGAL|NIGERIA|GHANA|KENYA|SOUTH AFRICA|AFRICA|MALI|ETHIOPIA/.test(text)) return 'africa';
    if(/AUSTRALIA|NEW ZEALAND|OCEANIA|SYDNEY|MELBOURNE|AUCKLAND/.test(text)) return 'oceania';
    if(/UNITED STATES|CANADA|MEXICO|CHILE|ARGENTINA|BRAZIL|PERU|COLOMBIA|CUBA|JAMAICA|CARIBBEAN|MARTINIQUE|VENEZUELA/.test(text)) return 'americas';
    return 'europe';
  }

  function regionLabel(c){
    return REGION_LABELS[regionForChar(c)] || '世界';
  }

  function filteredChars(){
    const arr = D.CHARS.filter(c => {
      if(filterRegion === 'hof24'){ if(!c.hallOfFame) return false; } else if(filterRegion !== 'all' && regionForChar(c) !== filterRegion) return false;
      if(filterEra !== 'all' && eraForChar(c) !== filterEra) return false;
      const pers = personalityOf(c.id);
      if(filterZodiac !== 'all' && (!pers || pers.zodiac !== filterZodiac)) return false;
      if(filterMbti !== 'all' && (!pers || pers.mbti !== filterMbti)) return false;
      if(filterElement !== 'all' && (!pers || ZODIAC_ELEMENT[pers.zodiac] !== filterElement)) return false;
      if(filterFaction !== 'all'){
        const fac = factionOf(c.id);
        if(!fac || (fac.primary !== filterFaction && fac.secondary !== filterFaction)) return false;
      }
      return true;
    });
    arr.sort((a, b) => {
      const ra = REGION_ORDER[regionForChar(a)] ?? 99;
      const rb = REGION_ORDER[regionForChar(b)] ?? 99;
      if(ra !== rb) return ra - rb;
      const ba = poetBirth(a) ?? 1960;
      const bb = poetBirth(b) ?? 1960;
      if(ba !== bb) return ba - bb;
      return (a.nameZh || a.id).localeCompare(b.nameZh || b.id, 'zh-Hant');
    });
    return arr;
  }
  const ZODIAC_LIST = ['白羊座','金牛座','雙子座','巨蟹座','獅子座','處女座','天秤座','天蠍座','射手座','摩羯座','水瓶座','雙魚座','不詳'];
  const MBTI_LIST = ['INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP','ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP'];
  function cycleFilter(kind){
    if(kind === 'zodiac'){ const all = ['all', ...ZODIAC_LIST]; filterZodiac = all[(all.indexOf(filterZodiac) + 1) % all.length]; }
    else if(kind === 'mbti'){ const all = ['all', ...MBTI_LIST]; filterMbti = all[(all.indexOf(filterMbti) + 1) % all.length]; }
    else if(kind === 'faction'){ const all = ['all', ...FACTION_LIST]; filterFaction = all[(all.indexOf(filterFaction) + 1) % all.length]; }
    else { const all = ['all','火','土','風','水']; filterElement = all[(all.indexOf(filterElement) + 1) % all.length]; }
    cursor = 0; selectPage = 0; sfx.move();
  }
  // Deterministic CPU preview: chosen once per selection session so the
  // select-screen rival matches the actual fight opponent.
  function rerollPreviewOpponent(excludeIds){
    const ex = new Set(excludeIds || []);
    const pool = D.CHARS.filter(c => isPoetUnlocked(c) && !ex.has(c.id));
    const usePool = pool.length ? pool : D.CHARS;
    previewOppId = usePool[Math.floor(Math.random() * usePool.length)].id;
    return D.charById(previewOppId);
  }
  function previewOpponent(){
    if(p2Team.length) return D.charById(p2Team[0]);
    if(!previewOppId) return rerollPreviewOpponent(p1Team);
    return D.charById(previewOppId);
  }

  // === TOP BAR & MODAL CONTROLS ===
  const btnMode = document.getElementById('btn-mode');
  const lblMode = document.getElementById('lbl-mode');
  const btnDiff = document.getElementById('btn-diff');
  const lblDiff = document.getElementById('lbl-diff');
  const btnBgm  = document.getElementById('btn-bgm');
  const btnSfx  = document.getElementById('btn-sfx');
  const btnMoves = document.getElementById('btn-moves');
  const btnKeys = document.getElementById('btn-keys');
  const btnJukebox = document.getElementById('btn-jukebox');
  const btnTouch = document.getElementById('btn-touch');
  const touchPad = document.getElementById('touch-pad');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBody = document.getElementById('modal-body');
  const btnCloseModal = document.getElementById('btn-close-modal');

  function syncTopBar(){
    if(lblMode) lblMode.textContent = vsHuman ? '1P vs 2P' : '1P vs CPU';
    if(lblDiff) lblDiff.textContent = aiDiff;
    if(btnBgm)  btnBgm.textContent = SND.bgmOn ? 'BGM: ON' : 'BGM: OFF';
    if(btnSfx)  btnSfx.textContent = SND.muted ? 'SFX: OFF' : 'SFX: ON';
  }

  function openKeyConfigModal(){
    const mh = document.querySelector('#modal-card .modal-head h2');
    if(mh) mh.textContent = 'KEYBOARD CONFIG · 1P / 2P 按鍵自訂 [F2]';
    listeningBind = null;
    const p1Codes = new Set(Object.values(KEYBINDS.p1));
    const p2Codes = new Set(Object.values(KEYBINDS.p2));
    const conflicts = new Set([...p1Codes].filter(c => p2Codes.has(c)));
    const renderRows = (player) => KEY_ACTIONS.map(([act, label]) => {
      const code = KEYBINDS[player][act];
      const clash = conflicts.has(code);
      return `
      <div class="move-row" style="align-items:center;">
        <span>${label}</span>
        <button class="keycfg-btn" style="${clash ? 'border-color:#ff4d6d;color:#ff8fa3;' : ''}" data-player="${player}" data-act="${act}">${formatKeyCode(code)}${clash ? ' ⚠' : ''}</button>
      </div>`;
    }).join('');
    modalBody.innerHTML = `
      <p class="keycfg-note">
        <b>雙人同鍵盤左右分區預設（無衝突）：</b>1P 集中於鍵盤左半部（<b>WASD</b> 移動 + <b>E / R / F / C / Q / X / Z / V</b> 攻擊，單手或雙手放左側即可操作），2P 集中於鍵盤右半部（<b>方向鍵</b> 移動 + <b>J / K / L / ; / U / I / O / Enter</b> 或 <b>Numpad</b> 攻擊），中間保留空隙不撞手。點按任一按鍵鈕即可自訂。
        ${conflicts.size ? '<br><span style="color:#ff8fa3;font-weight:700;">⚠ 偵測到 1P 與 2P 按鍵重疊，請重新綁定標記 ⚠ 的按鍵或套用預設。</span>' : ''}
      </p>
      <div class="keycfg-presets">
        <button id="preset-split" class="ui-btn accent">🎮 雙人左右分區預設 (1P: WASD+QERFZXCV · 2P: 方向+JKL;UIO)</button>
        <button id="preset-solo" class="ui-btn">🕹️ 單人經典預設 (1P: WASD+JKL;UIO+Space · 2P: Numpad)</button>
        <button id="preset-numpad" class="ui-btn">🔢 數字鍵雙人 (1P: WASD+QERFZXCV · 2P: Numpad 1-6/0)</button>
      </div>
      <div class="keycfg-cols">
        <div class="guide-box">
          <h3>PLAYER 1 (1P 按鍵)</h3>
          ${renderRows('p1')}
        </div>
        <div class="guide-box">
          <h3>PLAYER 2 (2P 按鍵 · 雙人對戰)</h3>
          ${renderRows('p2')}
        </div>
      </div>
    `;
    modalOverlay.classList.remove('hidden');
    modalBody.querySelectorAll('.keycfg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modalBody.querySelectorAll('.keycfg-btn').forEach(b => b.classList.remove('is-listening'));
        listeningBind = { player: btn.dataset.player, action: btn.dataset.act };
        btn.classList.add('is-listening');
        btn.textContent = '請按任意鍵...';
      });
    });
    const pSplit = document.getElementById('preset-split');
    const pSolo = document.getElementById('preset-solo');
    const pNum = document.getElementById('preset-numpad');
    if(pSplit) pSplit.onclick = () => {
      KEYBINDS = { p1: Object.assign({}, DEFAULT_KEYBINDS.p1), p2: Object.assign({}, DEFAULT_KEYBINDS.p2) };
      saveKeybinds(); openKeyConfigModal();
    };
    if(pSolo) pSolo.onclick = () => {
      KEYBINDS = { p1: Object.assign({}, SOLO_CLASSIC_PRESET.p1), p2: Object.assign({}, SOLO_CLASSIC_PRESET.p2) };
      saveKeybinds(); openKeyConfigModal();
    };
    if(pNum) pNum.onclick = () => {
      KEYBINDS = { p1: Object.assign({}, DEFAULT_KEYBINDS.p1), p2: Object.assign({}, NUMPAD_P2_PRESET) };
      saveKeybinds(); openKeyConfigModal();
    };
  }
  if(btnKeys) btnKeys.addEventListener('click', ()=>{ sfx.select(); openKeyConfigModal(); });

  function openMoveModal(){
    const mh = document.querySelector('#modal-card .modal-head h2');
    if(mh) mh.textContent = 'COMMAND LIST & CONTEMPORARY POETRY MECHANICS · 招式與詩意系統';
    const c1 = (scene === 'fight' && p1) ? p1.char : D.CHARS[coverIdx];
    const c2 = (scene === 'fight' && p2) ? p2.char : null;
    let html = `
      <div class="guide-grid">
        <div class="guide-box">
          <h3>CONTROLS · 街機操作指南</h3>
          <div class="move-row"><span class="move-key">${formatKeyCode(KEYBINDS.p1.left)}/${formatKeyCode(KEYBINDS.p1.right)} · ${formatKeyCode(KEYBINDS.p1.jump)} · ${formatKeyCode(KEYBINDS.p1.down)}</span><span>1P Move, Jump, Block (2P: ${formatKeyCode(KEYBINDS.p2.left)}/${formatKeyCode(KEYBINDS.p2.right)} · ${formatKeyCode(KEYBINDS.p2.jump)} · ${formatKeyCode(KEYBINDS.p2.down)})</span></div>
          <div class="move-row"><span class="move-key">${formatKeyCode(KEYBINDS.p1.light)} · ${formatKeyCode(KEYBINDS.p1.heavy)} · ${formatKeyCode(KEYBINDS.p1.down)}+${formatKeyCode(KEYBINDS.p1.heavy)}</span><span>Light · Heavy · Low Sweep Launcher (輕攻擊 / 重擊 / 下段掃腿)</span></div>
          <div class="move-row"><span class="move-key">${formatKeyCode(KEYBINDS.p1.special)} · ${formatKeyCode(KEYBINDS.p1.special2)}</span><span>Signature Special 1 &amp; Special 2 (兩大代表詩作必殺技)</span></div>
          <div class="move-row"><span class="move-key">${formatKeyCode(KEYBINDS.p1.throw)} · ${formatKeyCode(KEYBINDS.p1.roll)}</span><span>Guard-Break Throw · Phantom Step (破防詩摔 / 無敵幻影步閃避)</span></div>
          <div class="move-row"><span class="move-key">${formatKeyCode(KEYBINDS.p1.striker)}</span><span>3v3 Striker Assist / 1v1 EX Burst (隊友援護或爆氣強化，消耗33%氣)；同流派援護：攻擊 +5%、分數 ×1.25（主副流派交叉 +2.5%／×1.10）；同流派對手開場雙方儲氣 +8%</span></div>
          <div class="move-row"><span class="move-key">${formatKeyCode(KEYBINDS.p1.super)} / 2P:${formatKeyCode(KEYBINDS.p2.super)}</span><span>Unique MAX Desperation Super (每位詩人專屬大絕招，100%氣)</span></div>
          <div class="move-row"><span class="move-key">2P 攻擊預設 (可按 F2 自訂)</span><span>輕 <b>${formatKeyCode(KEYBINDS.p2.light)}</b> · 重 <b>${formatKeyCode(KEYBINDS.p2.heavy)}</b> · 技1 <b>${formatKeyCode(KEYBINDS.p2.special)}</b> · 技2 <b>${formatKeyCode(KEYBINDS.p2.special2)}</b> · 摔 <b>${formatKeyCode(KEYBINDS.p2.throw)}</b> · 閃 <b>${formatKeyCode(KEYBINDS.p2.roll)}</b> · 援 <b>${formatKeyCode(KEYBINDS.p2.striker)}</b></span></div>
        </div>
        <div class="guide-box">
          <h3>POETIC COMBAT GIMMICKS · 詩意戰鬥機制</h3>
          <div class="move-row"><span class="move-key">Chain Cancel · 連段取消</span><span>Link <b>J → K → L/; → SPACE</b> seamlessly (輕重招式接必殺大絕)!</span></div>
          <div class="move-row"><span class="move-key">Stanza Builder · 戰場寫詩</span><span>Landed hits assemble a 4-line Quatrain Stanza for <b>+12% POW</b> &amp; Finale Poem!</span></div>
          <div class="move-row"><span class="move-key">Couplet Link · 雙技聯韻</span><span>Chain Special 1 &rarr; Special 2 within 3s for <b>+5 Bonus DMG</b>!</span></div>
          <div class="move-row"><span class="move-key">Enjambment · 跨行閃避</span><span>Press <b>I</b> mid-attack (25% Meter) to dash-cancel recovery (跨行取消)!</span></div>
          <div class="move-row"><span class="move-key">Verse Clash · 詩行交鋒</span><span>Colliding shots clash for +15% POW &amp; spawn Muse Orbs (飛彈相抵爆靈感球)!</span></div>
          <div class="move-row"><span class="move-key">School Passive · 流派被動</span><span>Each movement grants a passive aura (桂冠回血 / 狂飆加速 / 行氣彈反 / 雙城增氣 / 歐陸盾甲)!</span></div>
          <div class="move-row"><span class="move-key">${D.STAGES.length} Active Arenas · 主題戰場</span><span>Every stage has real physics/portals/wind/petals/steam/piano-stasis/wine (${D.STAGES.length}座互動關卡)!</span></div>
          <div class="move-row"><span class="move-key">Tower &amp; Vault · 詩塔典藏</span><span>Climb the Endless Poetry Tower for Relics &amp; earn Ink to upgrade all poets Lv.1–5!</span></div>
        </div>
      </div>`;

    [c1, c2].filter(Boolean).forEach((c, idx)=>{
      const supFx = c.moves.super.effectDescZh ? `<div style="color:#5ce1e6;font-size:14px;margin-top:3px;">★ 大絕效果 Effect: ${c.moves.super.effectDesc} · ${c.moves.super.effectDescZh}</div>` : '';
      html += `
        <div class="guide-box" style="margin-bottom:10px; border-color:${c.accentCol}">
          <h3 style="color:${c.accentCol}">${idx===0?'1P':'2P'} MOVESET · 招式詩集: ${displayTitle(c)} (${c.style})</h3>
          ${c.quote ? `<div class="move-row"><span class="move-key">❝ 原詩句</span><span><i>${c.quote.quoteEn}</i><br><b>${c.quote.quoteZh}</b><br><small>— ${c.quote.source}（${c.quote.langNote}）· ♫ ${BGM_THEMES[themeForChar(c.id)].label}</small></span></div>` : ''}
          <div class="move-row"><span class="move-key">[J] Light</span><span><b>${c.moves.light.nameZh}</b> (${c.moves.light.name}) — ${c.moves.light.poem} / ${c.moves.light.poemZh}</span></div>
          <div class="move-row"><span class="move-key">[K] Heavy</span><span><b>${c.moves.heavy.nameZh}</b> (${c.moves.heavy.name}) — ${c.moves.heavy.poem} / ${c.moves.heavy.poemZh}</span></div>
          <div class="move-row"><span class="move-key">[L] Special 1</span><span><b>${c.moves.special.nameZh}</b> (${c.moves.special.name}) — ${c.moves.special.poem} / ${c.moves.special.poemZh}</span></div>
          <div class="move-row"><span class="move-key">[;] / S+L Sp 2</span><span><b>${c.moves.special2.nameZh}</b> (${c.moves.special2.name}) — ${c.moves.special2.poem} / ${c.moves.special2.poemZh}</span></div>
          <div class="move-row"><span class="move-key">[SPACE] Super</span><span><b>${c.moves.super.nameZh}</b> (${c.moves.super.name}) — ${c.moves.super.poem} / ${c.moves.super.poemZh}${supFx}</span></div>
        </div>`;
    });

    modalBody.innerHTML = html;
    modalOverlay.classList.remove('hidden');
    if(scene === 'fight') paused = true;
  }

  function closeMoveModal(){
    modalOverlay.classList.add('hidden');
    if(scene === 'fight') paused = false;
  }

  function openJukeboxModal(){
    const mh = document.querySelector('#modal-card .modal-head h2');
    if(mh) mh.textContent = '♫ POET CULTURAL SOUNDTRACK JUKEBOX · 世界詩人主題音樂盒';
    const keys = Object.keys(BGM_THEMES);
    let html = `
      <div class="guide-box" style="margin-bottom:12px;">
        <h3>♫ POET CULTURAL SOUNDTRACK JUKEBOX · 世界詩人主題音樂盒</h3>
        <div class="move-row"><span class="move-key">Mode</span>
          <span>
            <button id="jb-auto" class="ui-btn accent">AUTO (Follow Fighter 依出戰詩人自動切換)</button>
            <button id="jb-fight" class="ui-btn" style="margin-left:6px;">Voice: FIGHT!</button>
            <button id="jb-combo" class="ui-btn" style="margin-left:4px;">Voice: COMBO!</button>
            <button id="jb-hit" class="ui-btn" style="margin-left:4px;">SFX: Heavy Hit</button>
          </span>
        </div>
      </div>
      <div class="guide-grid">`;
    keys.forEach(k => {
      const th = BGM_THEMES[k];
      const active = SND.curTheme === k;
      const assigned = poetsForTheme(k);
      const poetLine = assigned.length
        ? assigned.map(c => `${c.nameZh.split('·').pop()} ${c.name}`).join(' · ')
        : th.poets;
      html += `
        <div class="guide-box" style="${active ? 'border-color:#ffd166;' : ''}">
          <h3 style="font-size:15px;">${th.label}</h3>
          <div style="font-size:15.5px; line-height:1.5; color:#c8d6f0; margin-bottom:8px;">${poetLine}</div>
          <button class="ui-btn ${active ? 'accent' : ''} jb-play" data-theme="${k}">${active ? '▶ PLAYING NOW' : '▶ PLAY THEME'}</button>
        </div>`;
    });
    html += `</div>
      <div style="margin-top:12px; font-size:15px; line-height:1.55; color:#8ea0bf;">
        BGM Credits (34 Tracks · Incl. 6 World Folk Themes): Kevin MacLeod (incompetech.com — <i>Heroic Age, Cool Vibes, Bossa Antigua, Ishikari Lore, Touching Moments Two, Eastern Thought, Water Lily, Gymnopédie No. 1, Desert City, Parisian, Laid Back Guitars, Sardana, Pippin the Hunchback, Suonatore di Liuto, Undaunted, Barroom Ballet, Moonlight Hall, Porch Swing Days, Hot Swing, Faster Does It, Celtic Impulse, No Frills Salsa, Tango de Manzana, Ibn Al-Noor, Danse Macabre, Shenyang, Eastminster, Sinfonia Number 5</i>) Licensed under CC-BY 4.0 · SFX &amp; Voiceovers: Independent.nu, artisticdude, &amp; Kenney (OpenGameArt.org, CC0 Public Domain).
      </div>`;

    modalBody.innerHTML = html;
    modalOverlay.classList.remove('hidden');
    if(scene === 'fight') paused = true;

    const autoBtn = document.getElementById('jb-auto');
    if(autoBtn) autoBtn.onclick = ()=>{ SND.jukeboxTheme = null; SND.setTheme(activeThemeForScene()); sfx.select(); openJukeboxModal(); };
    const fBtn = document.getElementById('jb-fight');
    if(fBtn) fBtn.onclick = ()=>sfx.annVoice('fight');
    const cBtn = document.getElementById('jb-combo');
    if(cBtn) cBtn.onclick = ()=>sfx.annVoice('combo');
    const hBtn = document.getElementById('jb-hit');
    if(hBtn) hBtn.onclick = ()=>sfx.heavy();
    modalBody.querySelectorAll('.jb-play').forEach(btn=>{
      btn.onclick = ()=>{
        const tk = btn.getAttribute('data-theme');
        SND.jukeboxTheme = tk;
        SND.bgmOn = true;
        SND.curTheme = '';
        SND.setTheme(tk);
        sfx.select();
        syncTopBar();
        openJukeboxModal();
      };
    });
  }

  btnMode.addEventListener('click', ()=>{ SND.init(); SND.resume(); vsHuman = !vsHuman; sfx.select(); syncTopBar(); });
  btnDiff.addEventListener('click', ()=>{
    SND.init(); SND.resume();
    aiDiff = aiDiff === 'EASY' ? 'NORMAL' : (aiDiff === 'NORMAL' ? 'HARD' : 'EASY');
    sfx.select(); syncTopBar();
  });
  btnBgm.addEventListener('click', ()=>{ SND.init(); SND.resume(); SND.bgmOn = !SND.bgmOn; sfx.select(); syncTopBar(); });
  btnSfx.addEventListener('click', ()=>{
    SND.init(); SND.resume(); SND.muted = !SND.muted;
    if(SND.muted && 'speechSynthesis' in window) speechSynthesis.cancel();
    syncTopBar();
  });
  btnMoves.addEventListener('click', ()=>{ SND.init(); SND.resume(); openMoveModal(); });
  if(btnJukebox) btnJukebox.addEventListener('click', ()=>{ SND.init(); SND.resume(); openJukeboxModal(); });
  btnCloseModal.addEventListener('click', closeMoveModal);
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  let touchManualOverride = false;
  function setTouchPadVisible(show){
    touchPad.classList.toggle('hidden', !show);
    touchPad.setAttribute('aria-hidden', show ? 'false' : 'true');
    btnTouch.textContent = show ? 'Pad: ON' : 'Pad: OFF';
  }
  if(isTouchDevice) setTouchPadVisible(false);

  btnTouch.addEventListener('click', ()=>{
    touchManualOverride = true;
    const willShow = touchPad.classList.contains('hidden');
    setTouchPadVisible(willShow);
  });

  // On-screen multi-touch/pointer pad bindings (tracks pointerId so multi-finger combos never stick)
  document.querySelectorAll('.pad-btn').forEach(btn=>{
    const code = btn.getAttribute('data-key');
    const activePts = new Set();
    const syncBtn = ()=>{
      const held = activePts.size > 0;
      if(held && !keys[code]) pressed[code] = true;
      keys[code] = held;
      btn.classList.toggle('is-down', held);
    };
    btn.addEventListener('contextmenu', e => e.preventDefault());
    btn.addEventListener('pointerdown', e=>{
      e.preventDefault();
      SND.init(); SND.resume();
      try{ btn.setPointerCapture(e.pointerId); }catch(_){}
      activePts.add(e.pointerId);
      syncBtn();
    });
    const release = e=>{
      e.preventDefault();
      if(activePts.has(e.pointerId)){
        activePts.delete(e.pointerId);
        syncBtn();
      }
    };
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
  });

  // === INPUT LISTENERS ===
  function getCanvasCoords(e){
    const r = cv.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (W / r.width),
      y: (e.clientY - r.top)  * (H / r.height)
    };
  }
  cv.addEventListener('pointermove', e=>{ const p = getCanvasCoords(e); mouseX = p.x; mouseY = p.y; });
  cv.addEventListener('pointerdown', e=>{
    SND.init(); SND.resume();
    const p = getCanvasCoords(e); mouseX = p.x; mouseY = p.y;
    for(let i=hitBoxes.length-1; i>=0; i--){
      const b = hitBoxes[i];
      if(p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h){
        b.onClick();
        return;
      }
    }
  });

  window.addEventListener('keydown', e=>{
    if(externalSuspended) return;
    if(listeningBind && !modalOverlay.classList.contains('hidden')){
      e.preventDefault();
      if(e.code !== 'Escape'){
        KEYBINDS[listeningBind.player][listeningBind.action] = e.code;
        saveKeybinds();
      }
      listeningBind = null;
      openKeyConfigModal();
      return;
    }
    const tag = e.target && e.target.tagName;
    if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'){
      if(e.code === 'Escape' && !modalOverlay.classList.contains('hidden')) closeMoveModal();
      return;
    }
    if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','Slash','Quote'].includes(e.code)) e.preventDefault();
    if(e.repeat) return;
    keys[e.code] = true;
    pressed[e.code] = true;
    const nowMs = performance.now();
    if(scene === 'fight' && fightPhase === 'fight'){
      if(e.code === KEYBINDS.p1.right || e.code === KEYBINDS.p1.left){
        if(nowMs - (tapTimes[e.code] || 0) < 250 && p1 && p1.onGround && !p1.attack && p1.hitstun <= 0){
          p1.dashT = 0.20; p1.dashDir = (e.code === KEYBINDS.p1.right ? 1 : -1); sfx.roll();
          spawnParticles(p1.x, FLOOR - 6, 8, '#e8dfd1', 160, 0.3);
        }
        tapTimes[e.code] = nowMs;
      }
      if(vsHuman && (e.code === KEYBINDS.p2.right || e.code === KEYBINDS.p2.left)){
        if(nowMs - (tapTimes[e.code] || 0) < 250 && p2 && p2.onGround && !p2.attack && p2.hitstun <= 0){
          p2.dashT = 0.20; p2.dashDir = (e.code === KEYBINDS.p2.right ? 1 : -1); sfx.roll();
          spawnParticles(p2.x, FLOOR - 6, 8, '#e8dfd1', 160, 0.3);
        }
        tapTimes[e.code] = nowMs;
      }
    }
    SND.init(); SND.resume();

    if(e.code === 'KeyM' && scene !== 'fight'){ SND.muted = !SND.muted; if(SND.muted && 'speechSynthesis' in window) speechSynthesis.cancel(); syncTopBar(); }
    if(e.code === 'KeyB' && scene !== 'fight'){ SND.bgmOn = !SND.bgmOn; syncTopBar(); }
    if(e.code === 'F2'){ e.preventDefault(); if(modalOverlay.classList.contains('hidden')) openKeyConfigModal(); else closeMoveModal(); }
    if(e.code === 'F1'){ e.preventDefault(); if(modalOverlay.classList.contains('hidden')) openMoveModal(); else closeMoveModal(); }
    if(e.code === 'Escape'){
      if(!modalOverlay.classList.contains('hidden')) closeMoveModal();
      else if(scene === 'fight') paused = !paused;
    }
  });
  window.addEventListener('keyup', e=>{ keys[e.code] = false; });

  // === FIGHTER CREATION & MATCH FLOW ===
  function makeFighter(id, x, facing, isCPU){
    const c = D.charById(id);
    return {
      char: c, x, y: FLOOR, vx: 0, vy: 0, facing,
      hp: 100, maxHp: 100, displayHp: 100, meter: 40,
      combo: 0, comboTimer: 0, wordIdx: 0,
      verseLog: [], lastSpecTime: -9, lastSpecId: '', portalCd: 0, rootBlocks: 0,
      onGround: true, crouching: false, blocking: false, blockStartT: -9, wasBlocking: false,
      guardHp: 100, burnT: 0, burnAcc: 0, armorT: 0, phoenixCoat: 0, specCharge: 0, museCount: 0, laureateReady: false,
      hitstun: 0, invuln: 0, freeze: 0, counter: 0, rollT: 0, dashT: 0, dashDir: 1,
      attack: null, state: 'idle', anim: Math.random()*10,
      buffDmg: 1, buffSpeed: 1, buffTime: 0, buffColor: null, enjabGlow: 0,
      factionBuffT: 0, factionDmgMult: 1, factionScoreMult: 1, factionName: '',
      isCPU,
      in: { left:false, right:false, down:false, jump:false, block:false },
      act: { light:false, heavy:false, special:false, special2:false, super:false, jump:false, throw:false, roll:false, striker:false },
      aiTimer: 0, aiPlan: 'approach', trail: []
    };
  }

  function initStageGimmick(){
    gState = {
      tideTimer: 8.0, tideActive: false, tideX: -120, tideDir: 1, tideHitP1: false, tideHitP2: false, tideWarned: false,
      jazzTimer: 0, jazzPulse: false,
      spotX: W/2, spotDir: 1,
      clockTimer: 9.5, zeroG: 0,
      bogTimer: 7.5,
      solarTimer: 0, solarPhase: false, solarRayCd: 1.4,
      windTimer: 7.0, windDir: 1,
      petalTimer: 3.5, petals: [],
      runeTimer: 4.5, runes: [],
      orbTimer: 7.0,
      echoZones: [],
      steamTimer: 5.5, steamWarn: 0, steamBurst: 0, steamUp: false, steamX: W/2,
      wheatTimer: 7.0, wheatFlash: 0,
      pianoTimer: 9.5, pianoFreeze: 0,
      bellTimer: 9.0, bellWave: 0,
      lvovPopCd: 0,
      driftTimer: 8.0, inkOrbs: [],
      rainTimer: 8.5, rainWarn: 0, rainStrikeX: W/2,
      heteroTimer: 8.5, heteroMode: 'power',
      duendeTimer: 0, duendeGreen: false,
      lotusTimer: 5.5, lotuses: [],
      wineTimer: 7.5,
      climaxTriggered: false,
      suddenDeath: false
    };
  }

  function spawnActiveFighters(){
    const id1 = p1Team[p1Idx] || D.CHARS[0].id;
    const id2 = p2Team[p2Idx] || D.CHARS[1].id;
    const m1 = p1 ? Math.min(100, p1.meter + 25) : 40;
    const m2 = p2 ? Math.min(100, p2.meter + 25) : 40;

    p1 = makeFighter(id1, 340, 1, false);
    p2 = makeFighter(id2, W - 340, -1, !vsHuman);
    p1.meter = m1; p2.meter = m2;

    // Timeless Archons Start Meter Passive
    if(p1.char.movement === 'timeless') p1.meter = Math.min(100, p1.meter + 15);
    if(p2.char.movement === 'timeless') p2.meter = Math.min(100, p2.meter + 15);

    // Apply Poet Mastery Upgrades in single-player PvE modes!
    if(!vsHuman){
      const r1 = getMasteryRank(id1);
      p1.maxHp += r1.hpBonus; p1.hp += r1.hpBonus; p1.displayHp = p1.hp;
      p1.buffDmg *= r1.dmgMult;
      if(round === 1 && gameMode !== 'tower') p1.meter = Math.max(p1.meter, r1.meterStart);
    }

    // Team Synergy passive bonuses in 3v3
    if(gameMode === 'team3v3'){
      const syn1 = D.getSynergy(p1Team);
      if(syn1.bonus.includes('Vitality')){ p1.maxHp += 12; p1.hp += 12; p1.displayHp = p1.hp; }
    }

    // Tower Mode persistent HP + Active Relics + Floor Boss scaling!
    if(gameMode === 'tower'){
      p1.maxHp = towerMaxHp;
      p1.hp = clamp(towerCarryHp, 20, towerMaxHp);
      p1.displayHp = p1.hp;
      if(towerRelics.includes('green_ink')) p1.buffDmg *= 1.18;
      if(towerRelics.includes('jade_gourd')) p1.meter = Math.min(100, p1.meter + 40);
      if(towerRelics.includes('duende_string')){ p1.buffSpeed *= 1.18; spawnMuseOrb(); }
      const scaleHp = 90 + (towerFloor - 1) * 14;
      p2.maxHp = scaleHp; p2.hp = scaleHp; p2.displayHp = scaleHp;
    }

    const RIVALRY_QUOTES = {
      'neruda|paz':      ['「我寫萬物的鹽與波浪！」 vs 「我以584日金星太陽石照耀迷宮！」', 'Pacific Odes Clash with Solar Geometry'],
      'neruda|walcott':  ['「大海是我終生的老師。」 vs 「大海即是加勒比海的歷史！」', 'Oceanic Laureates Face Off'],
      'plath|gluck':     ['「凌晨四點我的詩句如火奔馳！」 vs 「連遺忘中歸來者也終將發聲。」', 'Ariel Fire vs Wild Iris'],
      'ginsberg|harjo':  ['「我聽見一代人的爵士嚎叫！」 vs 「讓薩克斯風與紅尾鷹共鳴天地！」', 'Six Gallery Jazz Ceremony'],
      'beidao|xixi':     ['「我不相信既定的宿命！」 vs 「唯有這座浮城永遠懸浮心上。」', 'Two Pioneers of Hong Kong Letters'],
      'hankang|kimhyesoon': ['「白雪將不朽的生命映照在眼前。」 vs 「萬千渡鴉穿過肋骨之鏡展翅！」', 'Seoul Vanguard Literary Clash'],
      'darwish|celan':   ['「這片大地上仍有黎明麵包與橄欖！」 vs 「在呼吸轉折之後，詩依然向彼岸呼喚。」', 'Exile Memory Meets Hermetic Crystal'],
      'angelou|gorman':  ['「如塵土與星辰，我仍將奮起！」 vs 「光明永遠存在，只要我們敢於成為它！」', 'Generations of Presidential Poets Unite'],
      'szymborska|holub':['「沒什麼事會發生兩次。」 vs 「去開那扇門吧，外頭也許有奇蹟！」', 'Central European Wit & Microscope'],
      'heaney|thomas':   ['「安臥如槍的筆，準備深掘泥炭！」 vs 「怒吼，抗拒那將盡的夜色吧！」', 'Celtic Giants Collide'],
      'carson|vuong':    ['「[括號]之中沉默開始呼吸。」 vs 「你看帝王蝶與星光如何照亮夜空。」', '21st-Century Formal Inventors'],
      'yeshi|liaowei':   ['「茶室蒸籠熱氣與城市記憶並肩浮現。」 vs 「快門定影午夜霓虹與反叛少年游！」', 'Hong Kong Everyday vs Nocturnal Lens'],
      'haizi|zhengchouyu':['「我有一所房子，面朝大海，春暖花開。」 vs 「我達達的馬蹄是美麗的錯誤！」', 'Wheatfield Dawn Meets Errant Hooves'],
      'lofu|yugwongchung':['「石室無光，唯有一筆狂墨照明幽冥。」 vs 「一隻白玉苦瓜清涼地凝視永恆時間！」', 'Poetry Devil vs Poetry Sage of Taiwan'],
      'mandelstam|akhmatova':['「我們會在彼得堡重逢，如重埋太陽！」 vs 「我始終站在我的人民與暴雪之中！」', 'Silver Age Acmeist Guardians'],
      'transtromer|rilke':['「未完成的天堂在波羅的海冰上停駐。」 vs 「必須改變你的生活——每道光都在看你！」', 'Nordic Silence vs Duino Angel'],
      'adonis|darwish':  ['「從自己的鏡像火中重生吧！」 vs 「我們的思想比刀劍更加堅韌！」', 'Pillars of Modern Arabic Verse'],
      'pessoa|borges':   ['「要像整個宇宙一樣充滿七十二重異名！」 vs 「我從阿萊夫之中看見全宇宙同時運轉！」', 'Labyrinth of Lisbon Meets Library of Babel'],
      'libai|sushi':     ['「飛流直下三千尺，疑是銀河落九天！」 vs 「大江東去，浪淘盡千古風流人物！」', 'Immortal Tang Sword vs Song Red Cliff'],
      'whitman|dickinson':['「我頌讚自己，我包羅萬象！」 vs 「我棲居於可能性之中——更勝散文殿堂！」', 'Titans of American Free & Slant Verse'],
      'rimbaud|baudelaire':['「我即是他者！縱身躍入醉舟星海！」 vs 「躍入深淵尋找前所未見的嶄新之美！」', 'Symbolist Rebels of Paris'],
      'basho|tanikawa':  ['「古池呀——青蛙躍入的水聲震動萬古。」 vs 「二十億光年的孤獨令我打了個噴嚏！」', 'Zen Haiku Meets Cosmic Wonder'],
      'vallejo|neruda':  ['「我將死在巴黎有雨的星期四。」 vs 「我能寫出最悲傷的詩句，就在今夜。」', 'Andean Storm Meets Pacific Odes'],
      'lorca|neruda':    ['「綠啊，我多愛這片綠——綠風，綠枝！」 vs 「大海與船首像為馬德里歌唱！」', 'Granada Duende & Chilean Brotherhood'],
      'tagore|whitman':  ['「讓我的生命如夏花般燦爛！」 vs 「草葉間我向宇宙發出野性的吶喊！」', 'Song of Gitanjali Meets Leaves of Grass'],
      'eliot|borges':    ['「四月是最殘忍的月份，在荒原催生丁香。」 vs 「我在巴別圖書館的鏡中看見時間盡頭。」', 'The Waste Land Meets Infinite Library'],
      'zagajewski|szymborska':['「嘗試讚美這殘缺的世界與歸巢雨燕。」 vs 「沒什麼事會發生兩次，微笑迎向謎題！」', 'Polish Laureates of Kraków & Lvov'],
      'liaowei|beidao':  ['「快門定影香港午夜霓虹與反叛少年！」 vs 「告訴世界，我不相信既定的高牆！」', 'Nocturnal Lens Meets Misty Generation'],
      'haizi|libai':     ['「從明天起，面朝大海，春暖花開！」 vs 「長風破浪會有時，直掛雲帆濟滄海！」', 'Modern Wheatfield Meets Tang Immortal'],
      'yeshi|xixi':      ['「在蒸籠白霧與清茶間細讀香港日常。」 vs 「浮城之上，我以童真之眼重建我城！」', 'Founding Pillars of Hong Kong Literature']
    };
    function findRivalry(a, b){
      return RIVALRY_QUOTES[`${a}|${b}`] || RIVALRY_QUOTES[`${b}|${a}`] ||
        (a === 'libai' || b === 'libai' ? ['「天生我材必有用，千金散盡還復來！」', 'Li Bai 李白'] :
        (a === 'borges' || b === 'borges' ? ['「我從阿萊夫之中凝視無限宇宙與巴別圖書館！」', 'Final Archon: Jorge Luis Borges'] : null));
    }

    projectiles = []; particles = []; hazards = []; popups = []; museOrbs = []; hitSparks = []; moveEffects = [];
    striker = null; superFX = null; cine = null; poemCard = null; factionBanner = null;
    roundTimer = 99;
    fightPhase = 'intro'; phaseTimer = 1.9;
    initStageGimmick();
    const rv = findRivalry(id1, id2);
    const introSub = gameMode === 'tower' ? `TOWER FLOOR ${towerFloor}F · ${p1.char.name} VS ${p2.char.name}` : (p1.char.name + '  VS  ' + p2.char.name);
    ann(gameMode === 'tower' ? `FLOOR ${towerFloor}F · 第 ${towerFloor} 層` : 'ROUND ' + round, 1.0, introSub);
    if(rv){
      poemCard = { title:'POETIC RIVALRY · 詩壇交鋒', titleZh:rv[1], line:rv[1], lineZh:rv[0], src:currentStage.nameZh || currentStage.name, t:3.6, color:'#ffd166' };
    }
    const affSum = affinitySummary(id1, id2);
    // Same-faction opponents: rivalry meter bonus for both fighters.
    const rivalSyn = factionSynergy(id1, id2);
    if(rivalSyn.level > 0){
      p1.meter = Math.min(100, p1.meter + rivalSyn.meterBonus);
      p2.meter = Math.min(100, p2.meter + rivalSyn.meterBonus);
    }
    const rivalNote = rivalSyn.level > 0
      ? `同流派對決【${rivalSyn.name}】雙方儲氣 +${rivalSyn.meterBonus}%`
      : '';
    affinityBanner = { t: 3.4, line1: `${p1.char.nameZh} ${personalityBigLabel(id1)}  VS  ${p2.char.nameZh} ${personalityBigLabel(id2)}`, line2: [affSum ? `相生相剋：${affSum}` : 'MBTI × 星座：本場無相生相剋加成', rivalNote].filter(Boolean).join('　|　') };
    if(round === 1) sfx.annVoice('round_1');
    else if(round === 2) sfx.annVoice('round_2');
    else if(round >= 3) sfx.annVoice('final_round');
    else say('Round ' + round);
    sfx.round();
  }

  function startMatch(team1, team2, stgIdx, mode){
    // Preload gate: portraits + sprites + stage + effect images for the
    // selected fighters must be ready before the fight, so no placeholder
    // art ever shows in combat. Brief elegant loading screen; 4s timeout
    // falls back to silhouette placeholders rather than hanging.
    const stage = D.STAGES[stgIdx % D.STAGES.length];
    const ids = [...team1, ...team2].filter(Boolean);
    const imgs = SPRITES.preloadImages ? SPRITES.preloadImages(ids) : [];
    const stgImg = STAGES_API.preloadStage ? STAGES_API.preloadStage(stage.id) : null;
    if(stgImg) imgs.push(stgImg);
    for(const id of ids){
      const eid = window.POET_EFFECT && window.POET_EFFECT[id];
      if(eid){ effectImg(eid); if(EFFECT_IMGS[eid]) imgs.push(EFFECT_IMGS[eid]); }
    }
    const pending = imgs.filter(im => !(im.complete && im.naturalWidth > 0));
    if(pending.length && !loadingBypass){
      loadingGate = { imgs, t: 0, args: [team1, team2, stgIdx, mode] };
      scene = 'loading';
      return;
    }
    loadingGate = null; loadingBypass = false;
    gameMode = mode;
    p1Team = team1.slice(); p2Team = team2.slice();
    p1Idx = 0; p2Idx = 0; p1Wins = 0; p2Wins = 0;
    round = 1;
    currentStage = stage;
    p1 = null; p2 = null; paused = false;
    scene = 'fight';
    spawnActiveFighters();
  }

  function buildArcadeOpponent(stageNum){
    const pool = D.CHARS.filter(c => c.id !== p1Team[0] && c.id !== 'borges' && c.id !== 'libai');
    const opp = stageNum >= 3 ? D.charById(stageNum % 2 === 1 ? 'borges' : 'libai') : pool[(stageNum * 7 + Math.floor(Math.random()*pool.length)) % pool.length];
    p2Team = [opp.id];
    const stgIdx = stageNum >= 3 ? (opp.homeStage || 10) : (opp.homeStage || stageNum);
    startMatch(p1Team, p2Team, stgIdx, 'arcade1v1');
  }

  function pickTowerRelicChoices(){
    const pool = D.TOWER_RELICS.filter(r => !towerRelics.includes(r.id));
    const list = (pool.length >= 3 ? pool : D.TOWER_RELICS.slice()).slice();
    for(let i = list.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list.slice(0, 3);
  }

  function awardMatchEnd(won, isTowerFloor){
    const floorBonus = isTowerFloor ? towerFloor * 15 : 0;
    const inkGain = (won ? 45 : 15) + floorBonus;
    const expGain = (won ? 35 : 12) + (isTowerFloor ? towerFloor * 10 : 0);
    SAVE.ink += inkGain;
    if(won){
      SAVE.wins = (SAVE.wins || 0) + 1;
      if(gameMode === 'arcade1v1' && arcadeStageNum >= 3) SAVE.arcadeWins = (SAVE.arcadeWins || 0) + 1;
      if(isTowerFloor && towerFloor > (SAVE.bestTower || 0)) SAVE.bestTower = towerFloor;
    }
    p1Team.forEach(id => {
      if(id) SAVE.poetExp[id] = (SAVE.poetExp[id] || 0) + expGain;
    });
    saveProgress();
    checkAutoUnlocks();
    return { ink: inkGain, exp: expGain };
  }

  function startTowerFloor(floorNum){
    towerFloor = floorNum;
    towerRelicChoices = null;
    towerClearedReward = null;
    let oppId;
    if(floorNum === 3) oppId = 'sushi';
    else if(floorNum === 5) oppId = 'libai';
    else if(floorNum >= 8 && floorNum % 4 === 0) oppId = 'borges';
    else {
      const pool = D.CHARS.filter(c => c.id !== p1Team[0] && c.id !== 'libai' && c.id !== 'borges');
      oppId = pool[Math.floor(Math.random() * pool.length)].id;
    }
    const opp = D.charById(oppId);
    p2Team = [oppId];
    stageCursor = opp.homeStage !== undefined ? opp.homeStage : Math.floor(Math.random()*D.STAGES.length);
    startMatch(p1Team, p2Team, stageCursor, 'tower');
  }

  // === COMBAT HIT, STANZA COMBO & SPECIALS ===
  function inMeleeRange(f, o, range){
    const dx = (o.x - f.x) * f.facing;
    if(dx < -38 || dx > (range + 24)) return false;
    if(Math.abs(o.y - f.y) > 180) return false;
    return true;
  }

  function recordVerse(f, mv){
    if(!f || !mv || !mv.poem) return;
    if(!f.verseLog) f.verseLog = [];
    if(!f.verseLog.some(v => v.poem === mv.poem)){
      f.verseLog.push({ poem: mv.poem, poemZh: mv.poemZh || '', nameZh: mv.nameZh || mv.name || '', src: mv.src || '', quoteStatus: mv.quoteStatus || 'original-battle-caption' });
      if(f.verseLog.length === 4){
        f.meter = clamp((f.meter || 0) + 12, 0, 100);
        if(f.char.movement === 'timeless') f.hp = Math.min(f.maxHp, f.hp + 5);
        spawnPopup(f.x, f.y - 220, 'QUATRAIN STANZA COMPLETE! +12% POW', '四行絕句成章！戰詩增氣', '#ffd166', true);
      }
      if(f.verseLog.length > 5) f.verseLog.shift();
    }
    if(f === p1 && SAVE && SAVE.verses && !SAVE.verses[mv.poem]){
      SAVE.verses[mv.poem] = {
        poetId: f.char.id, nameZh: f.char.nameZh, name: f.char.fullName,
        poem: mv.poem, poemZh: mv.poemZh || '', src: mv.src || '', quoteStatus: mv.quoteStatus || 'original-battle-caption'
      };
      SAVE.ink += 10;
      saveProgress();
      checkAutoUnlocks();
    }
  }

  function applyHit(atk, def, dmg, kb, opts){
    opts = opts || {};
    if(!def || def.state === 'ko') return false;

    if(def.counter > 0 && !opts.unblockable){
      def.counter = 0; def.invuln = 0.45; def.attack = null;
      def.buffDmg = 1.6; def.buffTime = 3.5; def.buffColor = '#ffd166';
      spawnParticles(def.x, def.y - 110, 34, '#ffd166', 400, 0.85, '反');
      spawnPopup(def.x, def.y - 175, 'PARRY COUNTER!', '詩意當身反擊！', '#ffd166', true);
      hitStop = 0.16; shake(18, 0.4); sfx.heavy();
      const m = def.char.moves.special;
      recordVerse(def, m);
      poemCard = { title: m.name.toUpperCase(), titleZh: m.nameZh, line: m.poem, lineZh: m.poemZh, src: m.src, t: 3.4, color: '#ffd166' };
      sayPoetVerse(def.char, m.poem, m.poemZh);
      atk.hp -= 18; atk.hitstun = 0.55; atk.vx = (atk.x > def.x ? 1 : -1)*360; atk.vy = -290; atk.onGround = false; atk.attack = null;
      def.meter = Math.min(100, def.meter + 32);
      checkKO(atk, def);
      return true;
    }

    if(def.invuln > 0) return false;

    const facingHit = (def.facing > 0 && atk.x < def.x) || (def.facing < 0 && atk.x > def.x);
    const blocked = def.blocking && facingHit && !opts.unblockable && (opts.isLow ? def.crouching : true);

    // Stage multipliers
    let stageMult = 1;
    if(currentStage.gimmickId === 'fever4am' && atk.hp <= 45) stageMult = 1.25;
    if(currentStage.gimmickId === 'sunstone' && gState.solarPhase && (opts.isSpecial || opts.isSuper)) stageMult = 1.25;
    if(currentStage.gimmickId === 'jazzbeat' && gState.jazzPulse) stageMult = 1.20;
    if(currentStage.gimmickId === 'duendemoon' && gState.duendeGreen && (opts.isSpecial || opts.isSuper)) stageMult = 1.15;

    let actual;
    const isEastParry = blocked && def.char.movement === 'eastasia' && (time - (def.blockStartT || -9)) <= 0.22;
    if(isEastParry){
      actual = 0;
      def.hitstun = 0; def.guardHp = Math.min(100, def.guardHp + 18);
      def.meter = clamp((def.meter || 0) + 20, 0, 100);
      atk.hitstun = Math.max(atk.hitstun, 0.24); atk.attack = null;
      sfx.select();
      spawnSpark(def.x + def.facing*34, def.y - 135, '#80ed99', true, true);
      spawnPopup(def.x, def.y - 245, 'INK PARRY! +20% POW', '行氣拆招！', '#80ed99', true);
      hitStop = Math.max(hitStop, 0.08);
    } else if(blocked){
      const chip = currentStage.gimmickId === 'roots' ? 0 : (def.char.movement === 'european' ? 0.08 : 0.16);
      actual = chip === 0 ? 0 : Math.max(1, dmg * chip);
      def.guardHp = Math.max(0, (def.guardHp || 100) - (dmg >= 12 ? 26 : 12));
      if(def.guardHp <= 0){
        def.guardHp = 100; def.blocking = false; def.hitstun = 0.95; def.attack = null;
        def.vx = Math.sign(def.x - atk.x) * 260;
        sfx.heavy(); hitStop = 0.14; shake(14, 0.35);
        spawnSpark(def.x, def.y - 135, '#ff4d6d', true, false);
        spawnPopup(def.x, def.y - 245, 'GUARD CRUSH!', '防禦崩潰！', '#ff4d6d', true);
      } else {
        def.hitstun = Math.max(def.hitstun, 0.14);
        def.vx = Math.sign(def.x - atk.x) * 110;
        sfx.block();
        spawnSpark(def.x + def.facing*34, def.y - 135, '#5ce1e6', false, true);
        spawnParticles(def.x + def.facing*30, def.y - 135, 10, '#5ce1e6', 220, 0.35);
        spawnPopup(def.x, def.y - 245, currentStage.gimmickId === 'roots' ? 'ROOTS GUARD! 根系守護' : 'GUARD · 防禦', '', '#5ce1e6', false);
        shake(3, 0.08);
        if(currentStage.gimmickId === 'roots'){
          def.rootBlocks = (def.rootBlocks || 0) + 1;
          if(def.rootBlocks >= 2){
            def.rootBlocks = 0;
            def.hp = Math.min(def.maxHp, def.hp + 3);
            atk.vx = Math.sign(atk.x - def.x) * 320;
            spawnParticles(def.x, def.y - 110, 18, '#80ed99', 260, 0.45, '根');
            spawnPopup(def.x, def.y - 205, 'OLIVE SANCTUARY! +3 HP', '橄欖根系反震補血！', '#80ed99', true);
          }
        }
      }
    } else {
      const atkCombo = Number.isFinite(atk.combo) ? atk.combo : 0;
      const comboScale = Math.max(0.55, 1 - atkCombo * 0.05);
      const laureateMult = (atk.laureateReady && (opts.isSpecial || opts.isSuper)) ? 1.20 : 1;
      if(laureateMult > 1) atk.laureateReady = false;
      const aff = affinityFor(atk.char.id, def.char.id, opts);
      const factionMult = (atk.factionBuffT > 0) ? (atk.factionDmgMult || 1) : 1;
      actual = (Number(dmg) || 0) * (atk.buffDmg || 1) * stageMult * comboScale * laureateMult * aff.dmgMult * factionMult;
      if(!Number.isFinite(actual)) actual = 0;

      // Couplet Link: Alternating Special 1 -> Special 2 within 3.0s grants Bonus DMG!
      if(opts.isSpecial && opts.moveObj && !opts.isSuper){
        if(atk.char.movement === 'sinophone'){
          atk.meter = clamp((atk.meter || 0) + 4, 0, 100);
        }
        if(time - (atk.lastSpecTime || -9) <= 3.0 && atk.lastSpecId && atk.lastSpecId !== opts.moveObj.name){
          const cBonus = atk.char.movement === 'sinophone' ? 8 : 5;
          actual += cBonus;
          spawnPopup(def.x, def.y - 275, `COUPLET LINK! +${cBonus} DMG`, '雙技聯韻連攜！', '#9bf6ff', true);
        }
        atk.lastSpecTime = time;
        atk.lastSpecId = opts.moveObj.name;
      }

      const snowStunMod = currentStage.gimmickId === 'whitesnow' ? 0.88 : 1;
      const hasArmor = (def.armorT > 0 && !opts.isSuper && !opts.unblockable && dmg < 14);
      if(hasArmor){
        actual *= 0.65;
        spawnPopup(def.x, def.y - 230, 'SWORD-QI ARMOR! 劍氣霸體', '', '#70d6ff', false);
      } else {
        def.hitstun = Math.max(def.hitstun, (opts.stun || 0.34) * snowStunMod);
        def.vx = Math.sign(def.x - atk.x) * (kb || 140);
        if(opts.launch || !def.onGround){
          const duendeAir = (currentStage.gimmickId === 'duendemoon' && gState.duendeGreen) ? 1.18 : 1;
          def.vy = (opts.launch || -240) * duendeAir;
          def.onGround = false;
        }
        def.attack = null;
      }
      // Damascus Phoenix Brazier weapon flame-coat ignition!
      if(atk.phoenixCoat > 0 && (dmg >= 12 || opts.isSpecial || opts.isSuper)){
        atk.phoenixCoat = 0;
        def.burnT = Math.max(def.burnT || 0, 3.2);
        spawnParticles(def.x, def.y - 125, 16, '#ffb703', 280, 0.55, '焰');
        spawnPopup(def.x, def.y - 245, 'PHOENIX IGNITE! 煉金鳳火灼燒', '', '#ffb703', true);
      }

      atk.combo = atkCombo + 1;
      atk.comboTimer = 2.4;
      if(atk === p1){
        p1Score += Math.round(actual * 140 * (1 + atk.combo*0.1) * ((atk.factionBuffT > 0) ? (atk.factionScoreMult || 1) : 1));
        if(atk.combo > (SAVE.maxCombo || 0)){
          SAVE.maxCombo = atk.combo;
          saveProgress();
          checkAutoUnlocks();
        }
      }

      sfx.hit();
      if(dmg >= 12 || opts.isSuper){ sfx.heavy(); hitStop = Math.max(hitStop, 0.095); }
      else hitStop = Math.max(hitStop, 0.045);

      const stanza = [...D.STANZA_FORMS].reverse().find(s => atk.combo >= s.min);
      if(stanza && atk.combo === stanza.min){
        atk.meter = clamp((atk.meter || 0) + 8, 0, 100);
        if(atk.combo === 4) sfx.annVoice('combo');
        if(atk.char.movement === 'giants' && atk.combo === 4){
          atk.hp = Math.min(atk.maxHp, atk.hp + 4);
          atk.laureateReady = true;
          spawnPopup(atk.x, atk.y - 230, 'LAUREATE CROWN! +4 HP', '桂冠護佑 · 詩勢增強', '#ffd166', true);
        }
      }

      if(currentStage.gimmickId === 'jazzbeat' && gState.jazzPulse && atk.combo === 1){
        spawnPopup(atk.x, atk.y - 210, 'ON BEAT! 踩點合韻 +20%', '', '#ffd166', false);
      }

      // Movement & Elemental Special Gimmicks
      if(opts.isSpecial){
        if(atk.char.movement === 'vanguard' && atk.specCharge < 3){
          atk.specCharge = (atk.specCharge || 0) + 1;
          if(atk.specCharge === 3) spawnPopup(atk.x, atk.y - 230, 'MYTHIC ECHO READY! [O]', '星辰連環充能完畢', '#d5b8ff', true);
        }
        const elem = getCharElement(atk.char.id);
        if(elem === 'burn'){
          def.burnT = Math.max(def.burnT || 0, 1.8);
          spawnParticles(def.x, def.y - 120, 10, '#ff595e', 240, 0.45, '焰');
        } else if(elem === 'frost'){
          def.buffSpeed = Math.min(def.buffSpeed || 1, 0.68);
          def.buffTime = Math.max(def.buffTime || 0, 2.2);
          def.buffColor = '#9bf6ff';
          spawnParticles(def.x, def.y - 120, 10, '#9bf6ff', 220, 0.45, '霜');
        } else if(elem === 'rhythm' && def.meter > 0){
          const stolen = Math.min(def.meter, 6);
          def.meter -= stolen; atk.meter = Math.min(100, atk.meter + stolen);
          spawnParticles(def.x, def.y - 120, 8, '#fcbf49', 240, 0.4, '韻');
        } else if(elem === 'spirit'){
          def.hitstun += 0.06;
        }
      }

      spawnSpark(def.x, def.y - 135, atk.char.accentCol, dmg >= 12 || opts.isSuper, false);
      spawnPopup(def.x + (Math.random()-0.5)*28, def.y - 250, '-' + Math.round(actual), '', dmg >= 12 ? '#ffd166' : '#ffffff', dmg >= 12);

      spawnParticles(def.x, def.y - 135, dmg>=12 ? 22 : 12, atk.char.accentCol, 380, 0.55, '詩');
      spawnParticles(def.x, def.y - 135, 8, '#ffffff', 260, 0.3);
      shake(dmg >= 12 ? 14 : 6, 0.18);

      // Mossbawn Stage Gimmick: Heavy hits erupt nearby peat tremor!
      if(currentStage.gimmickId === 'bogtremor' && dmg >= 14 && !opts.fromStage){
        hazards.push({ type:'pillar', x: def.x, y: FLOOR, t: 0.05, life: 0.9, owner: atk, dmg: 5, color: '#e0b370', hit: false, fromStage: true });
      }
    }

    def.hp = clamp((def.hp || 0) - actual, 0, def.maxHp || 100);
    const beatMult = (currentStage.gimmickId === 'jazzbeat' && gState.jazzPulse) ? 1.5 : 1;
    const climaxMult = gState.climaxTriggered ? 1.3 : 1;
    const rageMeterMult = (atk.char.movement === 'beat' && atk.hp <= 45) ? 1.25 : 1;
    const affM = affinityFor(atk.char.id, def.char.id, opts);
    if(Number.isFinite(atk.meter)) atk.meter = clamp(atk.meter + (actual*0.65 + (blocked ? 3 : 5)) * beatMult * climaxMult * rageMeterMult * affM.atkMeterMult, 0, 100);
    if(Number.isFinite(def.meter)) def.meter = clamp(def.meter + actual*0.48 * climaxMult * affM.defMeterMult, 0, 100);

    if(!blocked && (opts.showPoem || dmg >= 12)){
      const m = opts.moveObj || (atk.attack ? atk.attack.m : atk.char.moves.heavy);
      if(m){
        recordVerse(atk, m);
        poemCard = { title: m.name.toUpperCase(), titleZh: m.nameZh, line: m.poem, lineZh: m.poemZh, src: m.src, t: 3.4, color: atk.char.accentCol };
      }
    }

    checkKO(def, atk);
    return true;
  }

  function checkKO(def, atk){
    if(def.hp <= 0 && def.state !== 'ko'){
      def.hp = 0; def.state = 'ko';
      def.vy = -510; def.vx = Math.sign(def.x - (atk ? atk.x : W/2)) * 340;
      def.attack = null; hitStop = 0.24;
      sfx.ko(); shake(26, 0.8);
      spawnParticles(def.x, def.y - 110, 55, def.char.accentCol, 480, 1.1, '絕');
      koWinner = (def === p1) ? p2 : p1;
      fightPhase = 'ko'; phaseTimer = 2.3;
      ann('K.O. · 詩意決殺', 2.2, koWinner.char.fullName + '  ' + koWinner.char.nameZh);
      if(koWinner.hp >= koWinner.maxHp * 0.99) sfx.annVoice('flawless_victory');
      else say('K. O.');
    }
  }

  function doThrow(f, o){
    if(!f || !o || f.attack || f.hitstun>0 || f.state==='ko' || f.rollT>0) return;
    if(Math.abs(o.x - f.x) < 105 && Math.abs(o.y - f.y) < 85 && o.state !== 'ko'){
      f.attack = { kind:'throw', t:0, startup:0.04, active:0.15, recovery:0.22, fired:true, hit:true, m: f.char.moves.heavy };
      o.x = f.x + f.facing * 52;
      sfx.throw();
      applyHit(f, o, 16, 360, { unblockable:true, stun:0.65, launch:-430, showPoem:true, moveObj: f.char.moves.heavy });
      spawnPopup(f.x, f.y - 190, 'STANZA THROW! 破防詩摔', f.char.nameZh, '#ffae00', true);
    } else {
      f.attack = { kind:'light', t:0, startup:0.06, active:0.08, recovery:0.18, fired:true, hit:true, m: f.char.moves.light };
      sfx.whiff();
    }
  }

  function doRollOrBreak(f){
    if(!f || f.state==='ko' || f.hitstun>0 || f.rollT>0 || !f.onGround) return;
    // Enjambment Dash-Cancel (Line Break) if mid-attack and meter >= 25!
    if(f.attack && f.meter >= 25){
      f.meter -= 25;
      f.attack = null;
      f.rollT = 0.22; f.invuln = 0.16; f.vx = f.facing * 640; f.enjabGlow = 0.45;
      sfx.roll();
      spawnParticles(f.x, f.y - 90, 18, '#ffd166', 280, 0.45, '跨');
      spawnPopup(f.x, f.y - 165, 'ENJAMBMENT CANCEL!', '跨行取消連段！', '#ffd166', true);
      return;
    }
    if(!f.attack){
      f.rollT = 0.30; f.invuln = 0.26;
      const dir = f.in.left ? -1 : (f.in.right ? 1 : f.facing);
      f.vx = dir * 560;
      sfx.roll();
      spawnPopup(f.x, f.y - 140, 'EVADE ROLL', '緊急閃避', '#5ce1e6', false);
    }
  }

  function callStrikerOrBurst(f, o, isP1){
    const mythicReady = f.char.movement === 'vanguard' && f.specCharge >= 3;
    const cost = mythicReady ? 15 : 33;
    if(fightPhase !== 'fight' || f.state === 'ko' || f.meter < cost){ sfx.deny(); return; }
    if(mythicReady) f.specCharge = 0;
    if(gameMode === 'team3v3' && !striker){
      const team = isP1 ? p1Team : p2Team;
      const idx = isP1 ? p1Idx : p2Idx;
      const bench = team.filter((_, i) => i !== idx);
      if(bench.length > 0){
        f.meter -= cost;
        // Call the bench poet with the best faction synergy (not just bench[0]).
        const stChar = bench.map(id => D.charById(id))
          .sort((a, b) => factionSynergy(f.char.id, b.id).level - factionSynergy(f.char.id, a.id).level)[0];
        // Same-faction striker/assist synergy: +5% attack (full primary
        // match; +2.5% cross-match) and a score multiplier for 6s. The
        // striker's own hit goes through applyHit(owner) so it benefits too.
        const syn = factionSynergy(f.char.id, stChar.id);
        if(syn.level > 0){
          f.factionBuffT = 6.0;
          f.factionDmgMult = syn.dmgMult;
          f.factionScoreMult = syn.scoreMult;
          f.factionName = syn.name;
        }
        striker = {
          char: stChar, owner: f, target: o,
          x: f.x - f.facing*150, y: FLOOR - 280,
          vx: f.facing * 520, vy: 560, facing: f.facing, phase: 'enter', t: 0,
          factionSyn: syn
        };
        sfx.striker();
        spawnPopup(f.x, f.y - 200, mythicReady ? 'MYTHIC STRIKER! 15%' : 'STRIKER ASSIST! 詩友援護', stChar.nameZh, '#80ed99', true);
        factionBanner = {
          t: 2.6,
          line1: syn.level > 0
            ? `★ 同流派援護【${syn.name}】${shortNameZh(f.char)} × ${shortNameZh(stChar)}`
            : `詩友援護 ${shortNameZh(f.char)} × ${shortNameZh(stChar)}（不同流派，無加成）`,
          line2: syn.level > 0
            ? `攻擊 +${Math.round((syn.dmgMult - 1) * 1000) / 10}% · 分數 ×${syn.scoreMult} · 持續 6 秒`
            : '同流派隊友援護可得攻擊與分數加成'
        };
        return;
      }
    }
    // 1v1 EX MUSE BURST (Push-wave + Power Aura!)
    f.meter -= cost;
    f.invuln = 0.35; f.buffDmg = mythicReady ? 1.4 : 1.28; f.buffSpeed = 1.18; f.buffTime = 5.0; f.buffColor = '#5ce1e6';
    sfx.striker();
    spawnParticles(f.x, f.y - 100, 32, '#5ce1e6', 420, 0.7, '靈');
    spawnPopup(f.x, f.y - 185, mythicReady ? 'MYTHIC OVERDRIVE! 雙倍爆氣' : 'MUSE OVERDRIVE!', '詩神覺醒爆發！', '#5ce1e6', true);
    if(mythicReady){
      projectiles.push({ shape:'prism', x:f.x+f.facing*45, y:f.y-115, vx:640*f.facing, vy:0, dmg:10, r:22, color:'#d5b8ff', glyph:'星', owner:f, life:1.6, spin:12, moveObj:f.char.moves.special });
    }
    if(Math.abs(o.x - f.x) < 165) applyHit(f, o, mythicReady ? 12 : 8, 320, { stun: 0.45, launch: -260 });
  }

  function buildSpecialAction(f, o, m){
    const sp = m.spType || 'fast_proj';
    const col = m.color || f.char.accentCol;
    const gl = m.glyph || '詩';
    const base = { kind: 'special', t: 0, fired: false, hit: false, m, active: 0.1, recovery: 0.30 };
    if(window.KOP_VFX){ const _custom = window.KOP_VFX.buildSpecial(sp, { base, f, o, m, col, gl, projectiles, spawnPopup, clamp, W, FLOOR, sfx }); if(_custom) return _custom; }

    if(sp === 'bounce_wave'){
      return Object.assign(base, { startup:0.15, onFire(f){
        projectiles.push({ shape:'orb', x:f.x+f.facing*48, y:f.y-125, vx:410*f.facing, vy:-240, g:520, bounce:true, dmg:m.dmg, r:26, color:col, glyph:gl, owner:f, life:2.8, slow:true, spin:6, moveObj:m });
        projectiles.push({ shape:'wave', x:f.x+f.facing*42, y:FLOOR-24, vx:580*f.facing, vy:0, g:0, dmg:6, r:22, color:'#2ec4b6', glyph:'波', owner:f, life:1.5, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'antiair_pillar'){
      return Object.assign(base, { startup:0.12, recovery:0.28, onFire(f, o){
        const px = clamp(f.x + f.facing*110, LEFT_WALL+40, RIGHT_WALL-40);
        hazards.push({ type:'pillar', x:px, y:FLOOR, t:0.06, life:1.15, owner:f, dmg:m.dmg, color:col, hit:false, moveObj:m });
        f.vy = -420; f.onGround = false; f.vx = f.facing*180;
        sfx.heavy();
      }});
    }
    if(sp === 'dash_bees'){
      return Object.assign(base, { startup:0.11, recovery:0.26, dash:true, dashTime:0.26, dashSpeed:860, dashDmg:m.dmg, dashHit:false, onFire(f){
        f.vx = f.facing * 860;
        for(let i=0; i<3; i++){
          projectiles.push({ shape:'swarm', x:f.x, y:f.y-110-i*26, vx:(460+i*65)*f.facing, vy:0, dmg:4, r:14, color:col, glyph:gl, owner:f, life:1.8, waveMove:true, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'dash_upper'){
      return Object.assign(base, { startup:0.10, recovery:0.28, dash:true, dashTime:0.25, dashSpeed:520, dashDmg:m.dmg, dashHit:false, onFire(f){
        f.vx = f.facing * 520; f.vy = -560; f.onGround = false; f.invuln = 0.16;
        spawnParticles(f.x, f.y-60, 18, col, 280, 0.5, gl);
        sfx.jump();
      }});
    }
    if(sp === 'text_wave'){
      return Object.assign(base, { startup:0.16, onFire(f){
        projectiles.push({ shape:'textwave', text: m.name.toUpperCase() + '!', x:f.x+f.facing*58, y:f.y-110, vx:490*f.facing, vy:0, dmg:m.dmg, r:36, color:col, glyph:gl, owner:f, life:2.2, grow:true, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'counter'){
      return Object.assign(base, { startup:0.05, recovery:0.35, onFire(f){
        f.counter = 0.85; f.invuln = 0.85;
        spawnParticles(f.x, f.y-110, 24, col, 210, 0.6, gl);
        sfx.select();
      }});
    }
    if(sp === 'wall_trap'){
      return Object.assign(base, { startup:0.17, onFire(f){
        hazards.push({ type:'wall', x: clamp(f.x + f.facing*140, LEFT_WALL+50, RIGHT_WALL-50), y:FLOOR, t:0, life:4.5, owner:f, dmg:6, color:col, cd:0, moveObj:m });
        projectiles.push({ shape:'orb', x:f.x+f.facing*52, y:f.y-108, vx:560*f.facing, vy:0, dmg:m.dmg, r:19, color:col, glyph:gl, owner:f, life:1.7, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'grow_arc'){
      return Object.assign(base, { startup:0.16, onFire(f){
        projectiles.push({ shape:'prism', x:f.x+f.facing*48, y:f.y-120, vx:340*f.facing, vy:-220, g:420, dmg:m.dmg, r:17, color:col, glyph:gl, owner:f, life:2.6, grow:true, spin:9, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'teleport_strike'){
      return Object.assign(base, { startup:0.14, recovery:0.24, dash:true, dashTime:0.20, dashSpeed:420, dashDmg:m.dmg, dashHit:false, onFire(f, o){
        spawnParticles(f.x, f.y-90, 18, col, 240, 0.45, gl);
        f.x = clamp(o.x - o.facing * 88, LEFT_WALL+40, RIGHT_WALL-40);
        f.facing = (o.x > f.x) ? 1 : -1;
        f.vx = f.facing * 260;
        spawnParticles(f.x, f.y-90, 22, col, 300, 0.5, gl);
        sfx.roll();
      }});
    }
    if(sp === 'bog_trap'){
      return Object.assign(base, { startup:0.17, onFire(f, o){
        const tx = clamp(f.x + f.facing*160, LEFT_WALL+60, RIGHT_WALL-60);
        hazards.push({ type:'bog', x:tx, y:FLOOR, t:0, life:5.2, owner:f, dmg:4, color:col, cd:0, moveObj:m });
        sfx.heavy();
      }});
    }
    if(sp === 'boulder_arc'){
      return Object.assign(base, { startup:0.16, onFire(f){
        for(let i=0; i<2; i++){
          projectiles.push({ shape:'orb', x:f.x+f.facing*(65+i*35), y:f.y-95, vx:(310+i*90)*f.facing, vy:-390-i*60, g:680, dmg:m.dmg*0.65, r:20, color:col, glyph:gl, owner:f, life:2.2, spin:8, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'boomerang'){
      return Object.assign(base, { startup:0.15, onFire(f){
        projectiles.push({ shape:'prism', x:f.x+f.facing*50, y:f.y-112, vx:660*f.facing, vy:0, boomerang:true, accel:-780*f.facing, dmg:m.dmg, r:25, color:col, glyph:gl, owner:f, life:2.4, spin:14, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'rage_dash'){
      return Object.assign(base, { startup:0.12, recovery:0.26, dash:true, dashTime:0.25, dashSpeed:840, dashDmg:m.dmg, dashHit:false, onFire(f){
        f.vx = f.facing * 840;
        f.buffDmg = Math.max(f.buffDmg, 1.35); f.buffSpeed = Math.max(f.buffSpeed, 1.18); f.buffTime = 5.5; f.buffColor = col;
        spawnParticles(f.x, f.y-110, 28, col, 320, 0.7, gl);
        sfx.super();
      }});
    }
    if(sp === 'crystal_fan'){
      return Object.assign(base, { startup:0.14, onFire(f){
        f.vx = -f.facing * 180;
        for(let k=-2; k<=2; k++){
          projectiles.push({ shape:'prism', x:f.x+f.facing*48, y:f.y-108+k*14, vx:580*f.facing, vy:k*58, dmg:m.dmg, r:14, color:col, glyph:gl, owner:f, life:1.8, spin:10, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'table_rush'){
      return Object.assign(base, { startup:0.14, onFire(f, o){
        projectiles.push({ shape:'table', x:f.x+f.facing*48, y:f.y-85, vx:680*f.facing, vy:0, dmg:m.dmg, r:26, color:col, glyph:gl, owner:f, life:1.8, moveObj:m });
        hazards.push({ type:'pillar', x:clamp(o.x, LEFT_WALL+50, RIGHT_WALL-50), y:FLOOR, t:0, life:1.0, owner:f, dmg:7, color:col, hit:false, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'heal_vine'){
      return Object.assign(base, { startup:0.15, onFire(f){
        f.hp = Math.min(f.maxHp, f.hp + 7);
        spawnPopup(f.x, f.y - 165, '+7 HP PHOTOSYNTHESIS', '植物光合療癒', '#80ed99', false);
        projectiles.push({ shape:'orb', x:f.x+f.facing*48, y:f.y-105, vx:540*f.facing, vy:0, dmg:m.dmg, r:22, color:col, glyph:gl, owner:f, life:2.1, slow:true, moveObj:m });
        sfx.orb();
      }});
    }
    if(sp === 'camera_flash'){
      return Object.assign(base, { startup:0.12, recovery:0.24, onFire(f, o){
        spawnSpark(f.x + f.facing*85, f.y - 125, '#ffffff', true, false);
        if(o && Math.abs(o.x - f.x) < 320 && o.state !== 'ko'){
          applyHit(f, o, m.dmg, 190, { stun:0.65, launch:-160, showPoem:true, isSpecial:true, moveObj:m });
          spawnPopup(o.x, o.y - 205, 'SHUTTER FLASH! 快門定格', '', col, true);
        } else {
          projectiles.push({ shape:'textwave', text:'FLASH!', x:f.x+f.facing*50, y:f.y-115, vx:720*f.facing, vy:0, dmg:m.dmg, r:22, color:col, glyph:gl, owner:f, life:1.6, moveObj:m });
        }
        sfx.select();
      }});
    }
    if(sp === 'heteronym_clone'){
      return Object.assign(base, { startup:0.15, onFire(f, o){
        projectiles.push({ shape:'prism', x:f.x+f.facing*48, y:f.y-115, vx:600*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.65), r:19, color:col, glyph:gl, owner:f, life:1.8, spin:12, moveObj:m });
        if(o){
          const mx = clamp(o.x + (o.x > W/2 ? 210 : -210), 100, W - 100);
          const mdir = o.x > mx ? 1 : -1;
          projectiles.push({ shape:'prism', x:mx, y:f.y-115, vx:540*mdir, vy:0, dmg:Math.ceil(m.dmg*0.65), r:19, color:col, glyph:gl, owner:f, life:1.7, spin:12, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'tea_steam_heal'){
      return Object.assign(base, { startup:0.13, onFire(f){
        f.hp = Math.min(f.maxHp, f.hp + 6); f.burnT = 0;
        spawnPopup(f.x, f.y - 165, '+6 HP WARM TEA! 清茶回血', '', '#80ed99', false);
        hazards.push({ type:'pillar', x:clamp(f.x + f.facing*105, LEFT_WALL+45, RIGHT_WALL-45), y:FLOOR, t:0.06, life:1.0, owner:f, dmg:m.dmg, color:col, hit:false, moveObj:m });
        sfx.orb();
      }});
    }
    if(sp === 'ink_rain_slash'){
      return Object.assign(base, { startup:0.14, recovery:0.25, dash:true, dashTime:0.22, dashSpeed:340, dashDmg:m.dmg, dashHit:false, onFire(f, o){
        if(o){
          f.x = clamp(o.x - o.facing*60, LEFT_WALL+45, RIGHT_WALL-45);
          f.y = Math.min(f.y, FLOOR - 180); f.onGround = false; f.vy = 240;
          f.facing = o.x > f.x ? 1 : -1;
        }
        [-1, 0, 1].forEach(k => projectiles.push({ shape:'prism', x:f.x, y:f.y-90, vx:k*160 + f.facing*140, vy:420, dmg:5, r:17, color:col, glyph:gl, owner:f, life:1.4, spin:12, moveObj:m }));
        sfx.shoot();
      }});
    }
    if(sp === 'spiral_orbit'){
      return Object.assign(base, { startup:0.14, onFire(f){
        [0, Math.PI].forEach(ph => {
          projectiles.push({ shape:'orb', x:f.x+f.facing*48, y:f.y-112, vx:470*f.facing, vy:0, spiral:true, spiralPhase:ph, dmg:Math.ceil(m.dmg*0.6), r:19, color:col, glyph:gl, owner:f, life:2.2, spin:10, moveObj:m });
        });
        sfx.shoot();
      }});
    }
    if(sp === 'rain_barrage'){
      return Object.assign(base, { startup:0.15, onFire(f, o){
        const tx = o ? o.x : (f.x + f.facing * 260);
        [-1, 0, 1].forEach(k => {
          projectiles.push({ shape:'prism', x:clamp(tx + k*88 - f.facing*85, 80, W-80), y:70 + Math.abs(k)*26, vx:f.facing*220, vy:470, dmg:Math.ceil(m.dmg*0.55), r:18, color:col, glyph:gl, owner:f, life:1.7, spin:11, moveObj:m });
        });
        sfx.shoot();
      }});
    }
    if(sp === 'split_shot'){
      return Object.assign(base, { startup:0.14, onFire(f){
        projectiles.push({ shape:'orb', x:f.x+f.facing*50, y:f.y-115, vx:580*f.facing, vy:0, splitT:0.34, dmg:m.dmg, r:23, color:col, glyph:gl, owner:f, life:1.9, spin:10, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'ground_eruption'){
      return Object.assign(base, { startup:0.15, onFire(f, o){
        projectiles.push({ shape:'wave', x:f.x+f.facing*42, y:FLOOR-24, vx:560*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.65), r:22, color:col, glyph:gl, owner:f, life:1.5, moveObj:m });
        if(o){
          hazards.push({ type:'pillar', x:clamp(o.x, LEFT_WALL+45, RIGHT_WALL-45), y:FLOOR, t:-0.28, life:1.15, owner:f, dmg:Math.ceil(m.dmg*0.75), color:col, hit:false, moveObj:m });
        }
        sfx.heavy();
      }});
    }
    if(sp === 'homing_flock'){
      return Object.assign(base, { startup:0.15, onFire(f){
        [-1, 0, 1].forEach(k => {
          projectiles.push({ shape:'swarm', homing:true, x:f.x+f.facing*40, y:f.y-115+k*30, vx:340*f.facing, vy:k*110-70, dmg:Math.ceil(m.dmg*0.48), r:16, color:col, glyph:gl, owner:f, life:2.4, spin:6, moveObj:m });
        });
        sfx.shoot();
      }});
    }
    if(sp === 'piano_stasis_wave'){
      return Object.assign(base, { startup:0.16, onFire(f){
        f.guardHp = Math.min(100, (f.guardHp || 100) + 12);
        projectiles.push({ shape:'wave', x:f.x+f.facing*50, y:f.y-108, vx:410*f.facing, vy:0, slow:true, grow:true, dmg:m.dmg, r:26, color:col, glyph:gl, owner:f, life:2.3, spin:5, moveObj:m });
        sfx.orb();
      }});
    }
    // === HALL OF FAME BATCH 1 BESPOKE SPECIALS ===
    if(sp === 'dante_vita_nuova'){
      return Object.assign(base, { startup:0.12, recovery:0.20, onFire(f){
        spawnPopup(f.x, f.y - 195, '新生 · Vita Nuova', '星辰指引之光', '#ffd166', false);
        [-1, 0, 1].forEach((k, idx) => {
          projectiles.push({ shape:'prism', x:f.x+f.facing*(42+idx*16), y:f.y-115+k*32, vx:(640+idx*45)*f.facing, vy:k*25, dmg:Math.ceil(m.dmg*0.48), r:19, color:idx===1?'#ffd700':'#ff6b6b', glyph:'星', owner:f, life:1.7, spin:14, moveObj:m });
        });
        sfx.orb();
      }});
    }
    if(sp === 'dante_purgatorio_ascend'){
      return Object.assign(base, { startup:0.10, recovery:0.22, onFire(f){
        f.vy = -420; f.vx = f.facing * 220;
        for(let k=0; k<3; k++){
          projectiles.push({ shape:'prism', x:f.x+f.facing*(45+k*26), y:f.y-60-k*48, vx:(520+k*50)*f.facing, vy:-180-k*40, dmg:Math.ceil(m.dmg*0.45), r:20, color:'#ffe8a3', glyph:'階', owner:f, life:1.5, spin:16, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'homer_achilles_spear'){
      return Object.assign(base, { startup:0.11, recovery:0.23, dash:true, dashTime:0.20, dashSpeed:760, dashDmg:Math.ceil(m.dmg*0.85), dashHit:false, onFire(f){
        f.vx = f.facing * 760;
        projectiles.push({ shape:'prism', x:f.x+f.facing*54, y:f.y-112, vx:720*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.65), r:21, color:'#ffd166', glyph:'盾', owner:f, life:1.5, spin:18, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'homer_wine_sea_arc'){
      return Object.assign(base, { startup:0.14, recovery:0.22, onFire(f){
        for(let k=0; k<4; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(36+k*26), y:f.y-75-k*24, vx:(500+k*55)*f.facing, vy:(k%2?1:-1)*70, dmg:Math.ceil(m.dmg*0.38), r:19, color:k%2?'#ffd166':'#7b2cbf', glyph:'海', owner:f, life:1.9, waveMove:true, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'shakespeare_sonnet_folio'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f){
        for(let k=0; k<4; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(34+k*24), y:f.y-85-(k%3)*34, vx:(540+k*45)*f.facing, vy:(k-1.5)*45, dmg:Math.ceil(m.dmg*0.38), r:18, color:k%2?'#ffd700':'#5ce1e6', glyph:'詩', owner:f, life:1.85, waveMove:true, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'shakespeare_midsummer_orb'){
      return Object.assign(base, { startup:0.13, recovery:0.22, onFire(f, o){
        projectiles.push({ shape:'textwave', text:'仲夏夜之夢', x:f.x+f.facing*48, y:f.y-120, vx:600*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.75), r:28, grow:true, color:'#d5b8ff', owner:f, life:1.8, moveObj:m });
        if(o){
          projectiles.push({ shape:'prism', x:clamp(o.x, 90, W-90), y:70, vx:0, vy:520, dmg:Math.ceil(m.dmg*0.5), r:20, color:'#80ed99', glyph:'夢', owner:f, life:1.5, spin:14, moveObj:m });
        }
        sfx.select();
      }});
    }
    if(sp === 'goethe_prism_ray'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f){
        const cols = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'];
        cols.forEach((c, idx) => {
          projectiles.push({ shape:'prism', x:f.x+f.facing*46, y:f.y-135+idx*16, vx:(630+idx*28)*f.facing, vy:(idx-2)*22, dmg:Math.ceil(m.dmg*0.30), r:16, color:c, glyph:'光', owner:f, life:1.65, spin:12, moveObj:m });
        });
        sfx.orb();
      }});
    }
    if(sp === 'goethe_erlkonig_dash'){
      return Object.assign(base, { startup:0.11, recovery:0.23, dash:true, dashTime:0.22, dashSpeed:780, dashDmg:Math.ceil(m.dmg*0.85), dashHit:false, onFire(f){
        f.vx = f.facing * 780;
        projectiles.push({ shape:'textwave', text:'Erlkönig', x:f.x+f.facing*50, y:f.y-115, vx:650*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.65), r:26, grow:true, color:'#9bf6ff', owner:f, life:1.6, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'sappho_lyre_chord'){
      return Object.assign(base, { startup:0.12, recovery:0.20, onFire(f){
        ['#ff8fa3', '#ffd166', '#d5b8ff'].forEach((c, idx) => {
          projectiles.push({ shape:'textwave', text:['♪', '♫', '♬'][idx], x:f.x+f.facing*(44+idx*22), y:f.y-95-idx*24, vx:(580+idx*40)*f.facing, vy:(idx-1)*30, dmg:Math.ceil(m.dmg*0.46), r:22, grow:true, color:c, owner:f, life:1.7, moveObj:m });
        });
        sfx.orb();
      }});
    }
    if(sp === 'sappho_moon_petal'){
      return Object.assign(base, { startup:0.13, recovery:0.22, onFire(f){
        for(let k=0; k<5; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(30+k*20), y:f.y-70-k*28, vx:(510+k*45)*f.facing, vy:-50+(k%2?80:-40), dmg:Math.ceil(m.dmg*0.34), r:18, color:k%2?'#e0aaff':'#ff8fa3', glyph:'月', owner:f, life:1.9, waveMove:true, moveObj:m });
        }
        sfx.select();
      }});
    }
    if(sp === 'virgil_pastoral_reed' || sp === 'virgil_georgic_arc'){
      return Object.assign(base, { startup:0.13, recovery:0.21, onFire(f){
        [-1, 0, 1].forEach((k, idx) => {
          projectiles.push({ shape:'prism', x:f.x+f.facing*(42+idx*18), y:f.y-108+k*30, vx:(600+idx*45)*f.facing, vy:k*35, dmg:Math.ceil(m.dmg*0.48), r:18, color:idx===1?'#ffd166':'#80ed99', glyph:sp==='virgil_pastoral_reed'?'枝':'穗', owner:f, life:1.75, spin:14, moveObj:m });
        });
        sfx.orb();
      }});
    }
    if(sp === 'quyuan_orchid_stream'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f){
        for(let k=0; k<5; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(32+k*22), y:f.y-80-k*24, vx:(520+k*48)*f.facing, vy:(k%2?1:-1)*65, dmg:Math.ceil(m.dmg*0.35), r:18, color:k%2?'#80ed99':'#5ce1e6', glyph:'蘭', owner:f, life:1.95, waveMove:true, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'quyuan_heaven_question'){
      return Object.assign(base, { startup:0.14, recovery:0.23, onFire(f, o){
        projectiles.push({ shape:'textwave', text:'天問', x:f.x+f.facing*48, y:f.y-125, vx:630*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.72), r:28, grow:true, color:'#ffd166', owner:f, life:1.75, moveObj:m });
        if(o){
          projectiles.push({ shape:'prism', x:clamp(o.x, 90, W-90), y:60, vx:0, vy:560, dmg:Math.ceil(m.dmg*0.55), r:21, color:'#5ce1e6', glyph:'問', owner:f, life:1.5, spin:18, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'pushkin_duel_quill' || sp === 'pushkin_winter_swirl'){
      return Object.assign(base, { startup:0.12, recovery:0.21, dash:sp==='pushkin_duel_quill', dashTime:0.18, dashSpeed:720, dashDmg:Math.ceil(m.dmg*0.7), dashHit:false, onFire(f){
        if(sp==='pushkin_duel_quill') f.vx = f.facing * 720;
        [-1, 0, 1].forEach((k, idx) => {
          projectiles.push({ shape:'prism', x:f.x+f.facing*(40+idx*20), y:f.y-108+k*28, vx:(620+idx*40)*f.facing, vy:k*30, dmg:Math.ceil(m.dmg*0.46), r:18, color:idx===1?'#ffd700':'#a8dadc', glyph:sp==='pushkin_duel_quill'?'羽':'雪', owner:f, life:1.7, spin:16, moveObj:m });
        });
        sfx.shoot();
      }});
    }
    if(sp === 'blake_lamb_radiance' || sp === 'blake_tyger_ember'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f){
        const isTyger = sp === 'blake_tyger_ember';
        for(let k=0; k<4; k++){
          projectiles.push({ shape:'prism', x:f.x+f.facing*(40+k*24), y:f.y-85-(k%2)*44, vx:(560+k*50)*f.facing, vy:(k-1.5)*36, dmg:Math.ceil(m.dmg*0.40), r:19, color:isTyger?(k%2?'#ff595e':'#ff9f1c'):(k%2?'#fff3b0':'#80ed99'), glyph:isTyger?'虎':'羊', owner:f, life:1.8, spin:16, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'khayyam_celestial_cup' || sp === 'khayyam_star_disc'){
      return Object.assign(base, { startup:0.13, recovery:0.21, onFire(f){
        for(let k=0; k<4; k++){
          const ang = (k / 4) * Math.PI * 0.6 - 0.5;
          projectiles.push({ shape:'prism', x:f.x+f.facing*45, y:f.y-115, vx:Math.cos(ang)*620*f.facing, vy:Math.sin(ang)*220, dmg:Math.ceil(m.dmg*0.42), r:19, color:k%2?'#ffd166':'#9bf6ff', glyph:sp==='khayyam_celestial_cup'?'爵':'星', owner:f, life:1.8, spin:15, moveObj:m });
        }
        sfx.orb();
      }});
    }
    // === HALL OF FAME BATCH 2 BESPOKE SPECIALS ===
    if(sp === 'dufu_thatched_gale' || sp === 'dufu_mount_tai'){
      return Object.assign(base, { startup:0.13, recovery:0.22, onFire(f){
        const isTai = sp === 'dufu_mount_tai';
        for(let k=0; k<4; k++){
          projectiles.push({ shape:isTai?'prism':'swarm', x:f.x+f.facing*(40+k*24), y:f.y-78-k*28, vx:(560+k*45)*f.facing, vy:isTai?-35:(k%2?55:-55), dmg:Math.ceil(m.dmg*0.38), r:19, color:isTai?'#a8dadc':'#ffd166', glyph:isTai?'岳':'茅', owner:f, life:1.85, waveMove:!isTai, spin:14, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'basho_old_pond_ripple' || sp === 'basho_cicada_stillness'){
      return Object.assign(base, { startup:0.12, recovery:0.20, onFire(f){
        ['#80ed99', '#5ce1e6', '#d8f3dc'].forEach((c, idx) => {
          projectiles.push({ shape:'textwave', text:sp==='basho_old_pond_ripple'?'古池':'閑さや', x:f.x+f.facing*(42+idx*28), y:f.y-85-idx*28, vx:(540+idx*50)*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.44), r:24, grow:true, color:c, owner:f, life:1.8, moveObj:m });
        });
        sfx.select();
      }});
    }
    if(sp === 'rumi_sema_whirl' || sp === 'rumi_reed_flute_arc'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f){
        for(let k=0; k<4; k++){
          const ang = (k / 4) * Math.PI * 0.7 - 0.6;
          projectiles.push({ shape:'prism', x:f.x+f.facing*44, y:f.y-115, vx:Math.cos(ang)*620*f.facing, vy:Math.sin(ang)*210, dmg:Math.ceil(m.dmg*0.42), r:19, color:k%2?'#ffd700':'#fcbf49', glyph:sp==='rumi_sema_whirl'?'旋':'笛', owner:f, life:1.8, spin:18, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'hafiz_rose_petals' || sp === 'hafiz_wine_mirror'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f){
        for(let k=0; k<5; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(32+k*22), y:f.y-75-k*26, vx:(530+k*42)*f.facing, vy:(k%2?1:-1)*60, dmg:Math.ceil(m.dmg*0.35), r:18, color:k%2?'#ff8fa3':'#ffd166', glyph:sp==='hafiz_rose_petals'?'玫':'盞', owner:f, life:1.9, waveMove:true, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'tagore_stray_birds' || sp === 'tagore_lotus_beam'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f, o){
        if(sp==='tagore_lotus_beam' && o){
          projectiles.push({ shape:'prism', x:clamp(o.x,90,W-90), y:65, vx:0, vy:540, dmg:Math.ceil(m.dmg*0.65), r:21, color:'#fcbf49', glyph:'蓮', owner:f, life:1.5, spin:14, moveObj:m });
        }
        [-1, 0, 1].forEach((k, idx) => {
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(38+idx*20), y:f.y-110+k*30, vx:(600+idx*45)*f.facing, vy:k*35, dmg:Math.ceil(m.dmg*0.42), r:18, color:idx===1?'#ffd700':'#80ed99', glyph:sp==='tagore_stray_birds'?'鳥':'蓮', owner:f, life:1.8, waveMove:true, moveObj:m });
        });
        sfx.select();
      }});
    }
    if(sp === 'baudelaire_albatross_wing' || sp === 'baudelaire_spleen_mist'){
      return Object.assign(base, { startup:0.13, recovery:0.22, onFire(f){
        for(let k=0; k<4; k++){
          projectiles.push({ shape:'prism', x:f.x+f.facing*(40+k*24), y:f.y-85-(k%2)*40, vx:(580+k*45)*f.facing, vy:(k-1.5)*34, dmg:Math.ceil(m.dmg*0.42), r:19, color:k%2?'#9d4edd':'#ff4d6d', glyph:sp==='baudelaire_albatross_wing'?'鷗':'霧', owner:f, life:1.85, spin:16, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'whitman_grass_blades' || sp === 'whitman_ferry_tide'){
      return Object.assign(base, { startup:0.13, recovery:0.21, onFire(f){
        for(let k=0; k<5; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(34+k*22), y:f.y-75-k*24, vx:(540+k*44)*f.facing, vy:(k%2?1:-1)*55, dmg:Math.ceil(m.dmg*0.35), r:18, color:k%2?'#80ed99':'#ffd166', glyph:sp==='whitman_grass_blades'?'草':'渡', owner:f, life:1.95, waveMove:true, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'dickinson_dash_quill' || sp === 'dickinson_letter_folio'){
      return Object.assign(base, { startup:0.11, recovery:0.20, onFire(f){
        [-1, 0, 1].forEach((k, idx) => {
          projectiles.push({ shape:'textwave', text:sp==='dickinson_dash_quill'?'—':'✉', x:f.x+f.facing*(42+idx*20), y:f.y-110+k*30, vx:(630+idx*40)*f.facing, vy:k*24, dmg:Math.ceil(m.dmg*0.46), r:21, grow:true, color:idx===1?'#ffd166':'#e0fbfc', owner:f, life:1.75, moveObj:m });
        });
        sfx.select();
      }});
    }
    if(sp === 'rilke_orpheus_lyre' || sp === 'rilke_apollo_light'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f){
        ['#ffd700', '#9bf6ff', '#d5b8ff'].forEach((c, idx) => {
          projectiles.push({ shape:'prism', x:f.x+f.facing*(42+idx*20), y:f.y-115+(idx-1)*32, vx:(620+idx*40)*f.facing, vy:(idx-1)*25, dmg:Math.ceil(m.dmg*0.48), r:19, color:c, glyph:sp==='rilke_orpheus_lyre'?'琴':'光', owner:f, life:1.8, spin:15, moveObj:m });
        });
        sfx.orb();
      }});
    }
    if(sp === 'eliot_quartet_rings' || sp === 'eliot_thames_mist'){
      return Object.assign(base, { startup:0.13, recovery:0.22, onFire(f){
        for(let k=0; k<4; k++){
          projectiles.push({ shape:'prism', x:f.x+f.facing*(40+k*24), y:f.y-110+(k%2?34:-34), vx:(570+k*45)*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.42), r:19, color:k%2?'#ffd166':'#a8dadc', glyph:sp==='eliot_quartet_rings'?'時':'霧', owner:f, life:1.85, spin:14, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'neruda_pacific_swell' || sp === 'neruda_andes_stone'){
      return Object.assign(base, { startup:0.13, recovery:0.22, onFire(f){
        for(let k=0; k<4; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(36+k*24), y:f.y-75-k*28, vx:(540+k*50)*f.facing, vy:(k%2?1:-1)*70, dmg:Math.ceil(m.dmg*0.40), r:20, color:k%2?'#2ec4b6':'#ffd166', glyph:sp==='neruda_pacific_swell'?'海':'峰', owner:f, life:1.95, waveMove:true, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'celan_breathturn_ice' || sp === 'celan_meridian_arc'){
      return Object.assign(base, { startup:0.12, recovery:0.21, onFire(f){
        [-1, 0, 1].forEach((k, idx) => {
          projectiles.push({ shape:'prism', x:f.x+f.facing*(42+idx*18), y:f.y-112+k*30, vx:(640+idx*45)*f.facing, vy:k*28, dmg:Math.ceil(m.dmg*0.48), r:19, color:idx===1?'#e0fbfc':'#5ce1e6', glyph:sp==='celan_breathturn_ice'?'息':'線', owner:f, life:1.75, spin:18, moveObj:m });
        });
        sfx.select();
      }});
    }
    if(sp === 'jacky_stone_reveal'){
      return Object.assign(base, { startup:0.12, recovery:0.20, onFire(f, o){
        spawnPopup(f.x, f.y - 195, '翻開石頭', '時代、城市和我們', '#80ed99', false);
        // Three-tiered emerald-gold stone strata prisms + rear echo
        [-1, 0, 1].forEach((lane, idx) => {
          projectiles.push({ shape:'prism', x:f.x+f.facing*(44+idx*16), y:f.y-108+lane*34, vx:(640+idx*45)*f.facing, vy:lane*32, dmg:Math.ceil(m.dmg*0.48), r:19, color:idx===1?'#ffd166':'#2ec4b6', glyph:'石', owner:f, life:1.75, spin:14, moveObj:m });
        });
        if(o){
          const bx = clamp(o.x + (o.x < W/2 ? 210 : -210), 95, W-95);
          const bdir = o.x > bx ? 1 : -1;
          projectiles.push({ shape:'prism', x:bx, y:f.y-150, vx:bdir*540, vy:65, dmg:Math.ceil(m.dmg*0.55), r:21, color:'#80ed99', glyph:'石', owner:f, life:1.6, spin:18, moveObj:m });
        }
        sfx.orb();
      }});
    }
    if(sp === 'jacky_night_voyage'){
      return Object.assign(base, { startup:0.13, recovery:0.22, onFire(f){
        spawnPopup(f.x, f.y - 195, '夜航', '災前與劫後之間', '#ffd166', false);
        // Crescent night-harbour lantern wave + swirling emerald-gold starlight swarm
        for(let k=0; k<5; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*(36+k*24), y:f.y-72-k*28, vx:(520+k*55)*f.facing, vy:(k%2?1:-1)*75, dmg:Math.ceil(m.dmg*0.34), r:18, color:k%2?'#ffd166':'#2ec4b6', glyph:'夜', owner:f, life:2.0, waveMove:true, moveObj:m });
        }
        projectiles.push({ shape:'textwave', text:'夜航', x:f.x+f.facing*54, y:f.y-125, vx:660*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.55), r:28, grow:true, color:'#80ed99', owner:f, life:1.7, moveObj:m });
        sfx.shoot();
      }});
    }
    if(sp === 'mirror_snipe'){
      return Object.assign(base, { startup:0.14, onFire(f, o){
        projectiles.push({ shape:'prism', x:f.x+f.facing*48, y:f.y-115, vx:680*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.6), r:18, color:col, glyph:gl, owner:f, life:1.6, spin:14, moveObj:m });
        if(o){
          const bx = clamp(o.x + (o.x < W/2 ? 220 : -220), 95, W-95);
          const bdir = o.x > bx ? 1 : -1;
          projectiles.push({ shape:'prism', x:bx, y:f.y-145, vx:bdir*500, vy:55, dmg:Math.ceil(m.dmg*0.65), r:19, color:col, glyph:gl, owner:f, life:1.6, spin:14, moveObj:m });
        }
        sfx.select();
      }});
    }
    if(sp === 'sword_dash_flurry'){
      return Object.assign(base, { startup:0.11, recovery:0.25, dash:true, dashTime:0.22, dashSpeed:780, dashDmg:Math.ceil(m.dmg*0.8), dashHit:false, onFire(f){
        f.vx = f.facing * 780;
        [0, 1].forEach(k => {
          projectiles.push({ shape:'prism', x:f.x+f.facing*(35+k*25), y:f.y-95-k*40, vx:(640+k*90)*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.5), r:18, color:col, glyph:gl, owner:f, life:1.6, spin:16, moveObj:m });
        });
        sfx.shoot();
      }});
    }
    if(sp === 'lotus_bloom'){
      return Object.assign(base, { startup:0.15, onFire(f){
        f.hp = Math.min(f.maxHp, f.hp + 5);
        for(let k=-1; k<=1; k++){
          projectiles.push({ shape:'orb', x:f.x+f.facing*52, y:f.y-120+k*38, vx:(470+k*70)*f.facing, vy:k*88, dmg:Math.ceil(m.dmg*0.62), r:20, color:col, glyph:gl, owner:f, life:2.2, spin:8, moveObj:m });
        }
        spawnParticles(f.x, f.y-105, 22, col, 280, 0.65, gl);
        sfx.orb();
      }});
    }
    if(sp === 'paper_swarm'){
      return Object.assign(base, { startup:0.14, onFire(f){
        for(let k=-2; k<=2; k++){
          projectiles.push({ shape:'swarm', x:f.x+f.facing*45, y:f.y-105+k*34, vx:(500+k*42)*f.facing, vy:k*46, dmg:Math.ceil(m.dmg*0.48), r:17, color:col, glyph:gl, owner:f, life:2.1, waveMove:true, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'echo_chain'){
      return Object.assign(base, { startup:0.14, onFire(f){
        for(let k=0; k<3; k++){
          projectiles.push({ shape:'textwave', text:m.name.toUpperCase()+'!', x:f.x+f.facing*(56+k*48), y:f.y-112+(k%2)*34, vx:(450+k*95)*f.facing, vy:(k-1)*24, dmg:Math.ceil(m.dmg*0.54), r:26, color:col, glyph:gl, owner:f, life:2.0+k*0.12, grow:true, moveObj:m });
        }
        sfx.shoot();
      }});
    }
    if(sp === 'orbit_lattice'){
      return Object.assign(base, { startup:0.15, onFire(f){
        [0, Math.PI/2, Math.PI, Math.PI*1.5].forEach((phase, k)=>{
          projectiles.push({ shape:'orb', x:f.x+f.facing*48, y:f.y-112, vx:(430+k*35)*f.facing, vy:0, spiral:true, spiralPhase:phase, dmg:Math.ceil(m.dmg*0.48), r:17, color:col, glyph:gl, owner:f, life:2.5, spin:12, moveObj:m });
        });
        sfx.orb();
      }});
    }
    if(sp === 'tide_surge'){
      return Object.assign(base, { startup:0.16, onFire(f, o){
        projectiles.push({ shape:'wave', x:f.x+f.facing*44, y:FLOOR-24, vx:620*f.facing, vy:0, dmg:Math.ceil(m.dmg*0.72), r:27, color:col, glyph:gl, owner:f, life:1.75, moveObj:m });
        if(o) hazards.push({ type:'pillar', x:clamp(o.x, LEFT_WALL+45, RIGHT_WALL-45), y:FLOOR, t:-0.18, life:1.2, owner:f, dmg:Math.ceil(m.dmg*0.65), color:col, hit:false, moveObj:m });
        sfx.heavy();
      }});
    }
    if(sp === 'shadow_step'){
      return Object.assign(base, { startup:0.12, recovery:0.24, dash:true, dashTime:0.19, dashSpeed:520, dashDmg:m.dmg, dashHit:false, onFire(f, o){
        spawnParticles(f.x, f.y-100, 20, col, 260, 0.45, gl);
        if(o) f.x = clamp(o.x - o.facing*92, LEFT_WALL+40, RIGHT_WALL-40);
        f.facing = o && o.x < f.x ? -1 : 1;
        f.vx = f.facing*280; f.invuln = 0.22;
        spawnParticles(f.x, f.y-100, 24, col, 320, 0.5, gl);
        sfx.roll();
      }});
    }

    // Default fast_proj
    return Object.assign(base, { startup:0.14, onFire(f){
      projectiles.push({ shape:'orb', x:f.x+f.facing*50, y:f.y-110, vx:660*f.facing, vy:0, dmg:m.dmg, r:20, color:col, glyph:gl, owner:f, life:1.9, spin:8, moveObj:m });
      sfx.shoot();
    }});
  }

  function fireUniqueSuper(f, o, sm){
    const st = sm.superType || 'onion_tsunami';
    const col = sm.color || f.char.accentCol;
    const dir = (o && o.x < f.x) ? -1 : 1;
    f.facing = dir;
    recordVerse(f, sm);

    // Core signature impact scaled carefully per super archetype
    const closeHit = (d, launch, stun) => {
      if(o && Math.abs(o.x - f.x) < 340){
        applyHit(f, o, d, 320, { unblockable:true, stun:stun||0.75, launch:launch||-380, showPoem:true, isSuper:true, moveObj:sm });
      }
    };

    if(st === 'onion_tsunami'){
      closeHit(14, -410);
      projectiles.push({ vfxKey:'ice', shape:'wave', x:f.x+dir*40, y:FLOOR-28, vx:640*dir, vy:0, dmg:9, r:28, color:'#2ec4b6', owner:f, life:1.8, moveObj:sm });
      for(let k=0; k<5; k++){
        projectiles.push({ vfxKey:'onion', shape:'orb', x:clamp(o.x + (k-2)*90, 140, W-140), y:70+k*25, vx:140*dir*(k%2?1:-1), vy:120, g:620, bounce:true, dmg:6, r:24, color:col, owner:f, life:2.8, spin:9, moveObj:sm });
      }
    } else if(st === 'golden_shockwave'){
      f.hp = Math.min(f.maxHp, f.hp + 12);
      f.buffDmg = Math.max(f.buffDmg, 1.28); f.buffTime = Math.max(f.buffTime, 6.0); f.buffColor = col;
      spawnPopup(f.x, f.y - 210, '+12 HP PHENOMENAL DAWN!', '不屈金光回復＋傷害強化', '#ffd166', true);
      if(o && Math.abs(o.x - f.x) < 420) applyHit(f, o, 18, 380, { unblockable:true, stun:0.85, launch:-410, showPoem:true, isSuper:true, moveObj:sm });
      [-1, 1].forEach(d => projectiles.push({ vfxKey:'sunstone', shape:'orb', x:f.x+d*40, y:f.y-115, vx:660*d, vy:0, dmg:10, r:28, color:col, owner:f, life:1.8, spin:12, moveObj:sm }));
    } else if(st === 'stele_fortress'){
      [-180, -85, 85, 180].forEach(dx => hazards.push({ type:'wall', x:clamp(o.x+dx, LEFT_WALL+40, RIGHT_WALL-40), y:FLOOR, t:0, life:4.6, owner:f, dmg:5, color:col, cd:0, moveObj:sm }));
      for(let k=0; k<4; k++){
        projectiles.push({ vfxKey:'crane', shape:'orb', x:f.x+dir*45, y:f.y-85-k*28, vx:(640+k*70)*dir, vy:0, dmg:6, r:17, color:'#80ed99', owner:f, life:1.9, moveObj:sm });
      }
      closeHit(12, -320);
    } else if(st === 'chronos_freeze'){
      if(o){
        applyHit(f, o, 15, 120, { unblockable:true, stun:1.35, launch:-180, showPoem:true, isSuper:true, moveObj:sm });
        o.buffSpeed = 0.45; o.buffTime = 5.0; o.buffColor = '#9bf6ff';
        spawnPopup(o.x, o.y - 220, 'TIME FROZEN! 時空凍結', '', '#9bf6ff', true);
        [-1, 1].forEach(dx => [-1, 1].forEach(dy => {
          projectiles.push({ vfxKey:'ice', shape:'prism', x:clamp(o.x+dx*190, 90, W-90), y:clamp(FLOOR-160+dy*80, 90, FLOOR-35), vx:-dx*260, vy:-dy*110, dmg:5, r:20, grow:true, color:col, owner:f, life:1.7, spin:10, moveObj:sm });
        }));
      }
    } else if(st === 'bog_eruption'){
      for(let k=-2; k<=3; k++){
        hazards.push({ type:'pillar', x:clamp(f.x + dir*(85 + k*125), LEFT_WALL+45, RIGHT_WALL-45), y:FLOOR, t:-Math.abs(k)*0.08, life:1.6, owner:f, dmg:6, color:'#e0b370', hit:false, fromStage:true, moveObj:sm });
      }
      hazards.push({ type:'bog', x:clamp(o.x, LEFT_WALL+60, RIGHT_WALL-60), y:FLOOR, t:0, life:5.5, owner:f, dmg:5, color:'#8a663d', cd:0, moveObj:sm });
      closeHit(13, -440);
    } else if(st === 'venus_laser'){
      projectiles.push({ vfxKey:'sunstone', shape:'prism', x:f.x+dir*50, y:f.y-120, vx:520*dir, vy:0, dmg:13, r:34, color:col, owner:f, life:2.1, spin:14, moveObj:sm });
      for(let k=0; k<4; k++){
        const sx = k < 2 ? 120 : W-120;
        const aimVx = (o.x - sx) * 1.4, aimVy = (FLOOR - 110 - (110 + (k%2)*140)) * 1.4;
        projectiles.push({ vfxKey:'sunstone', shape:'orb', x:sx, y:110+(k%2)*140, vx:aimVx, vy:aimVy, dmg:6, r:20, color:'#ffd166', owner:f, life:1.6, spin:16, moveObj:sm });
      }
    } else if(st === 'phoenix_dive'){
      f.vx = dir * 960; f.invuln = 0.75; f.buffDmg = Math.max(f.buffDmg, 1.3); f.buffTime = 5.0; f.buffColor = col;
      if(o) o.burnT = 4.5;
      closeHit(17, -420);
      for(let k=0; k<5; k++){
        projectiles.push({ vfxKey:'phoenix', shape:'swarm', x:f.x+dir*40, y:f.y-80-k*28, vx:(540+k*65)*dir, vy:(k-2)*45, dmg:5, r:18, color:col, owner:f, life:1.8, moveObj:sm });
      }
    } else if(st === 'sonic_howl'){
      const stolen = o ? Math.min(o.meter || 0, 25) : 0;
      if(o) o.meter = Math.max(0, o.meter - stolen);
      f.meter = Math.min(100, f.meter + stolen);
      spawnPopup(f.x, f.y - 210, `STOLE +${Math.round(stolen)}% POW!`, '音波汲取敵方氣條！', '#d5b8ff', true);
      ['MOLOCH!', 'HOLY!', 'HOWL!'].forEach((txt, k)=>{
        projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:txt, x:f.x+dir*(45+k*35), y:f.y-115, vx:(520+k*110)*dir, vy:0, dmg:8, r:32, grow:true, color:col, owner:f, life:2.1, moveObj:sm });
      });
    } else if(st === 'twin_suns'){
      f.buffDmg = Math.max(f.buffDmg, 1.45); f.buffTime = 7.0; f.buffColor = '#f5c256';
      spawnPopup(f.x, f.y - 210, '+45% RAGE OVERDRIVE!', '良夜雙日狂暴覺醒！', '#f5c256', true);
      [140, W - 140].forEach((sx, idx)=>{
        const tx = idx===0 ? 480 : -480;
        projectiles.push({ vfxKey:'sunstone', shape:'orb', x:sx, y:75, vx:tx, vy:180, g:560, bounce:true, dmg:13, r:30, color:'#f5c256', owner:f, life:2.6, spin:12, moveObj:sm });
      });
      closeHit(12, -380);
    } else if(st === 'ash_blades'){
      if(o){
        f.x = clamp(o.x - o.facing * 105, LEFT_WALL+40, RIGHT_WALL-40);
        f.facing = o.x > f.x ? 1 : -1;
        closeHit(12, -310);
        for(let k=-3; k<=3; k++){
          const side = k < 0 ? 1 : -1;
          projectiles.push({ vfxKey:'ice', shape:'prism', x:clamp(o.x - side*240, 80, W-80), y:FLOOR-140+Math.abs(k)*18, vx:side*560, vy:(k%2)*45, dmg:5, r:16, color:col, owner:f, life:1.7, spin:14, moveObj:sm });
        }
      }
    } else if(st === 'iris_bloom'){
      f.hp = Math.min(f.maxHp, f.hp + 16);
      spawnPopup(f.x, f.y - 210, '+16 HP IRIS SANCTUARY!', '鳶尾聖域回復 16 HP', '#b8b8ff', true);
      [W*0.26, W*0.5, W*0.74].forEach(bx => hazards.push({ type:'bog', x:bx, y:FLOOR, t:0, life:5.5, owner:f, dmg:6, color:'#b8b8ff', cd:0, moveObj:sm }));
      closeHit(14, -360);
    } else if(st === 'gamma_beam'){
      for(let k=0; k<3; k++){
        projectiles.push({ vfxKey:'ice', shape:'orb', x:f.x+dir*(45+k*55), y:f.y-120, vx:860*dir, vy:0, dmg:8, r:24, color:'#48cae4', owner:f, life:1.6, spin:18, moveObj:sm });
      }
      for(let k=0; k<4; k++){
        projectiles.push({ vfxKey:'ice', shape:'prism', x:f.x+dir*45, y:f.y-115, vx:(420+k*80)*dir, vy:-320+k*65, g:620, bounce:true, dmg:6, r:17, color:'#90e0ef', owner:f, life:2.4, spin:14, moveObj:sm });
      }
    } else if(st === 'telekinesis_tables'){
      [110, 110, W-110, W-110].forEach((sx, k)=>{
        const td = sx < W/2 ? 1 : -1;
        projectiles.push({ vfxKey:'desk', shape:'table', x:sx, y:FLOOR - 95 - (k%2)*90, vx:td*(560+(k%2)*140), vy:0, dmg:8, r:26, color:col, owner:f, life:2.0, moveObj:sm });
      });
      if(o) hazards.push({ type:'wall', x:clamp(o.x, LEFT_WALL+50, RIGHT_WALL-50), y:FLOOR, t:0, life:3.5, owner:f, dmg:8, color:col, cd:0, moveObj:sm });
      closeHit(12, -350);
    } else if(st === 'worldtree_snow'){
      f.hp = Math.min(f.maxHp, f.hp + 14); f.burnT = 0;
      spawnPopup(f.x, f.y - 210, '+14 HP WHITE SNOW!', '世界樹白雪淨化療癒 14 HP', '#e6ffe9', true);
      for(let k=0; k<6; k++){
        projectiles.push({ vfxKey:'iris', shape:'orb', x:190+k*180, y:60+(k%2)*35, vx:(k%2?90:-90), vy:220, slow:true, dmg:6, r:22, color:'#e6ffe9', owner:f, life:2.6, spin:5, moveObj:sm });
      }
      closeHit(12, -340);
    } else if(st === 'crow_eclipse'){
      for(let k=0; k<7; k++){
        projectiles.push({ vfxKey:'raven', shape:'swarm', x:f.x+dir*(25+k*20), y:FLOOR-65-(k%4)*60, vx:(440+k*48)*dir, vy:0, waveMove:true, dmg:5, r:17, color:col, owner:f, life:2.3, moveObj:sm });
      }
      closeHit(11, -330);
    } else if(st === 'cosmic_orbit'){
      for(let k=0; k<5; k++){
        projectiles.push({ vfxKey:'aleph', shape:'prism', x:f.x+dir*45, y:FLOOR-60-k*48, vx:(740+k*35)*dir, vy:0, boomerang:true, accel:-880*dir, dmg:7, r:22, color:col, owner:f, life:2.5, spin:14, moveObj:sm });
      }
    } else if(st === 'crane_origami'){
      f.vy = -510; f.onGround = false; f.vx = -dir*140;
      for(let k=-2; k<=3; k++){
        projectiles.push({ vfxKey:'crane', shape:'swarm', x:f.x+dir*40, y:f.y-120, vx:600*dir, vy:k*75, dmg:6, r:19, color:col, owner:f, life:2.0, moveObj:sm });
      }
      closeHit(11, -350);
    } else if(st === 'caribbean_maelstrom'){
      projectiles.push({ vfxKey:'ice', shape:'wave', x:105, y:FLOOR-55, vx:620, vy:0, dmg:13, r:32, color:'#5ce1e6', owner:f, life:2.1, moveObj:sm });
      projectiles.push({ vfxKey:'ice', shape:'wave', x:W-105, y:FLOOR-55, vx:-620, vy:0, dmg:13, r:32, color:'#f4d35e', owner:f, life:2.1, moveObj:sm });
      closeHit(12, -390);
    } else if(st === 'volcano_brackets'){
      f.vy = -480; f.vx = dir * 480; f.onGround = false;
      closeHit(13, -410);
      [-150, -55, 55, 150].forEach((dx, k)=>{
        projectiles.push({ vfxKey:'phoenix', shape:'orb', x:clamp(o.x+dx, 90, W-90), y:65+k*15, vx:0, vy:310, g:420, dmg:7, r:21, color:'#ff595e', owner:f, life:1.8, spin:10, moveObj:sm });
      });
    } else if(st === 'monarch_homing'){
      for(let k=0; k<6; k++){
        projectiles.push({ vfxKey:'butterflies', shape:'swarm', homing:true, x:f.x+dir*35, y:f.y-90-k*28, vx:280*dir, vy:-260+k*30, dmg:5, r:18, color:'#ff9f1c', owner:f, life:2.7, spin:6, moveObj:sm });
      }
      closeHit(11, -320);
    } else if(st === 'hawk_brass'){
      const stolen = o ? Math.min(o.meter || 0, 15) : 0;
      if(o) o.meter = Math.max(0, o.meter - stolen);
      f.meter = Math.min(100, f.meter + stolen);
      for(let k=0; k<3; k++){
        projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:'SING!', x:f.x+dir*(45+k*45), y:FLOOR-110-(k%2)*45, vx:(580+k*95)*dir, vy:0, dmg:9, r:30, grow:true, color:col, owner:f, life:2.0, moveObj:sm });
      }
    } else if(st === 'europa_meteor'){
      for(let k=0; k<6; k++){
        projectiles.push({ vfxKey:'aleph', shape:'orb', x:clamp(f.x - dir*220 + k*160*dir, 100, W-100), y:45+k*18, vx:340*dir, vy:380, dmg:6, r:21, color:col, owner:f, life:2.0, spin:14, moveObj:sm });
      }
      closeHit(11, -370);
    } else if(st === 'dawn_beacon'){
      f.buffSpeed = Math.max(f.buffSpeed, 1.32); f.buffTime = 5.5; f.invuln = 0.65; f.buffColor = col;
      for(let k=0; k<4; k++){
        hazards.push({ type:'pillar', x:clamp(f.x + dir*(95 + k*145), LEFT_WALL+45, RIGHT_WALL-45), y:FLOOR, t:-k*0.14, life:1.5, owner:f, dmg:8, color:col, hit:false, fromStage:true, moveObj:sm });
      }
      closeHit(13, -410);
    } else if(st === 'tea_dimsum_feast'){
      f.hp = Math.min(f.maxHp, f.hp + 14);
      [-110, 110].forEach(dx => hazards.push({ type:'pillar', x:clamp((o?o.x:f.x)+dx, LEFT_WALL+45, RIGHT_WALL-45), y:FLOOR, t:0, life:1.4, owner:f, dmg:8, color:col, hit:false, fromStage:true, moveObj:sm }));
      for(let k=0; k<4; k++) projectiles.push({ vfxKey:'iris', shape:'orb', x:clamp((o?o.x:W/2)+(k-1.5)*95, 110, W-110), y:70+k*22, vx:140*(k%2?1:-1), vy:150, g:580, bounce:true, dmg:6, r:21, color:col, owner:f, life:2.5, spin:9, moveObj:sm });
      closeHit(12, -380);
    } else if(st === 'baltic_piano_stasis'){
      if(o){ applyHit(f, o, 14, 140, { unblockable:true, stun:1.45, launch:-190, showPoem:true, isSuper:true, moveObj:sm }); o.buffSpeed = 0.42; o.buffTime = 5.0; o.buffColor = '#9bf6ff'; }
      for(let k=0; k<5; k++) projectiles.push({ vfxKey:'ice', shape:'prism', x:clamp((o?o.x:W/2)+(k-2)*85, 110, W-110), y:60+k*15, vx:0, vy:420, dmg:6, r:20, color:col, owner:f, life:1.9, spin:12, moveObj:sm });
    } else if(st === 'facing_sea_bloom'){
      f.hp = Math.min(f.maxHp, f.hp + 10);
      projectiles.push({ vfxKey:'sunstone', shape:'wave', x:115, y:FLOOR-45, vx:640, vy:0, dmg:12, r:28, color:col, owner:f, life:2.0, moveObj:sm });
      projectiles.push({ vfxKey:'sunstone', shape:'wave', x:W-115, y:FLOOR-45, vx:-640, vy:0, dmg:12, r:28, color:col, owner:f, life:2.0, moveObj:sm });
      closeHit(13, -380);
    } else if(st === 'tristia_violin_arch'){
      [-150, 150].forEach(dx => hazards.push({ type:'wall', x:clamp((o?o.x:W/2)+dx, LEFT_WALL+50, RIGHT_WALL-50), y:FLOOR, t:0, life:4.6, owner:f, dmg:6, color:col, cd:0, moveObj:sm }));
      for(let k=0; k<4; k++) projectiles.push({ vfxKey:'stele', shape:'prism', x:k<2?120:W-120, y:FLOOR-100-(k%2)*75, vx:(k<2?620:-620), vy:0, dmg:7, r:21, color:col, owner:f, life:2.0, spin:11, moveObj:sm });
      closeHit(12, -350);
    } else if(st === 'mutilated_world_swifts'){
      f.hp = Math.min(f.maxHp, f.hp + 12);
      for(let k=0; k<6; k++) projectiles.push({ vfxKey:'crane', shape:'swarm', homing:true, x:f.x+dir*35, y:f.y-95-k*24, vx:290*dir, vy:-220+k*30, dmg:5, r:18, color:col, owner:f, life:2.7, spin:7, moveObj:sm });
      closeHit(11, -330);
    } else if(st === 'death_stone_void'){
      for(let k=-2; k<=2; k++) hazards.push({ type:'pillar', x:clamp(W/2+k*185, LEFT_WALL+45, RIGHT_WALL-45), y:FLOOR, t:-Math.abs(k)*0.12, life:1.6, owner:f, dmg:8, color:col, hit:false, fromStage:true, moveObj:sm });
      closeHit(13, -410);
    } else if(st === 'thursday_black_rain'){
      if(o){ o.buffSpeed = 0.52; o.buffTime = 4.5; o.buffColor = '#70d6ff'; }
      for(let k=0; k<7; k++) projectiles.push({ vfxKey:'ice', shape:'orb', x:clamp(160+k*155, 100, W-100), y:45+(k%2)*25, vx:-140, vy:460, slow:true, dmg:5, r:19, color:col, owner:f, life:1.8, spin:14, moveObj:sm });
      closeHit(12, -360);
    } else if(st === 'leica_night_shutter'){
      if(o) applyHit(f, o, 14, 180, { unblockable:true, stun:1.1, launch:-240, showPoem:true, isSuper:true, moveObj:sm });
      for(let k=0; k<5; k++) projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:'CLICK!', x:f.x+dir*(40+k*30), y:FLOOR-90-(k%3)*45, vx:(580+k*85)*dir, vy:(k-2)*35, dmg:6, r:24, color:col, owner:f, life:1.7, moveObj:sm });
    } else if(st === 'mihyar_phoenix_mirror'){
      f.vx = dir * 920; f.invuln = 0.7; if(o) o.burnT = 4.8;
      closeHit(16, -400);
      [-1, 1].forEach(dx => [-1, 1].forEach(dy => projectiles.push({ vfxKey:'phoenix', shape:'orb', x:f.x, y:FLOOR-140, vx:dx*460, vy:dy*140, dmg:7, r:22, color:col, owner:f, life:1.8, spin:14, moveObj:sm })));
    } else if(st === 'heteronym_quartet'){
      [[110, 140, 560, 220],[W-110, 140, -560, 220],[110, FLOOR-100, 620, 0],[W-110, FLOOR-100, -620, 0]].forEach(([sx, sy, vx, vy])=>{
        projectiles.push({ vfxKey:'aleph', shape:'prism', x:sx, y:sy, vx, vy, dmg:8, r:23, color:col, owner:f, life:2.1, spin:14, moveObj:sm });
      });
      closeHit(12, -360);
    } else if(st === 'jade_gourd_nostalgia'){
      projectiles.push({ vfxKey:'iris', shape:'orb', x:f.x+dir*50, y:FLOOR-170, vx:480*dir, vy:-220, g:520, bounce:true, dmg:13, r:34, color:col, owner:f, life:2.8, spin:10, moveObj:sm });
      projectiles.push({ vfxKey:'ice', shape:'wave', x:f.x+dir*45, y:FLOOR-30, vx:640*dir, vy:0, dmg:9, r:24, color:'#70d6ff', owner:f, life:1.9, moveObj:sm });
      closeHit(12, -370);
    } else if(st === 'mistake_hooves_gallop'){
      f.vx = dir * 940; f.invuln = 0.65;
      if(o) hazards.push({ type:'bog', x:clamp(o.x, LEFT_WALL+60, RIGHT_WALL-60), y:FLOOR, t:0, life:5.5, owner:f, dmg:6, color:col, cd:0, moveObj:sm });
      closeHit(18, -420);
    } else if(st === 'duino_angel_chorus'){
      for(let k=-2; k<=3; k++) projectiles.push({ vfxKey:'crane', shape:'prism', x:f.x+dir*45, y:FLOOR-135+k*26, vx:660*dir, vy:k*38, dmg:6, r:19, color:col, owner:f, life:1.9, spin:10, moveObj:sm });
      closeHit(12, -360);
    } else if(st === 'thunder_datta_triad'){
      if(o) o.burnT = 4.0;
      [-125, 0, 125].forEach((dx, k) => hazards.push({ type:'pillar', x:clamp((o?o.x:W/2)+dx, LEFT_WALL+45, RIGHT_WALL-45), y:FLOOR, t:-k*0.16, life:1.5, owner:f, dmg:9, color:col, hit:false, fromStage:true, moveObj:sm }));
      closeHit(13, -400);
    } else if(st === 'neva_requiem_ice'){
      if(o){ o.buffSpeed = 0.48; o.buffTime = 5.0; }
      for(let k=0; k<6; k++) projectiles.push({ vfxKey:'ice', shape:'prism', x:f.x+dir*(40+k*25), y:FLOOR-70-(k%3)*55, vx:(580+k*45)*dir, vy:0, slow:true, dmg:5, r:19, color:col, owner:f, life:1.9, spin:14, moveObj:sm });
      closeHit(12, -340);
    } else if(st === 'green_moon_duende'){
      for(let k=0; k<5; k++) projectiles.push({ vfxKey:'saxwave', shape:'orb', x:f.x+dir*45, y:FLOOR-140, vx:(380+k*70)*dir, vy:-220-(k%2)*110, g:560, bounce:true, dmg:6, r:22, color:'#80ed99', owner:f, life:2.6, spin:10, moveObj:sm });
      closeHit(13, -410);
    } else if(st === 'feathered_hope_barrage'){
      for(let k=0; k<6; k++){
        const fromL = k % 2 === 0;
        projectiles.push({ vfxKey:'crane', shape:'prism', x:fromL?95:W-95, y:FLOOR-70-Math.floor(k/2)*65, vx:(fromL?650:-650), vy:0, dmg:6, r:19, color:col, owner:f, life:2.1, spin:9, moveObj:sm });
      }
      closeHit(11, -350);
    } else if(st === 'barbaric_yawp_cosmos'){
      f.buffDmg = Math.max(f.buffDmg, 1.35); f.buffSpeed = Math.max(f.buffSpeed, 1.25); f.buffTime = 6.0; f.buffColor = col;
      [-1, 1].forEach(d => projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:'YAWP!', x:f.x+d*45, y:FLOOR-125, vx:660*d, vy:0, dmg:13, r:36, grow:true, color:col, owner:f, life:2.0, moveObj:sm }));
      if(o && Math.abs(o.x - f.x) < 420) applyHit(f, o, 17, 410, { unblockable:true, stun:0.85, launch:-410, showPoem:true, isSuper:true, moveObj:sm });
    } else if(st === 'albatross_abyss'){
      if(o) o.burnT = 4.2;
      for(let k=0; k<6; k++) projectiles.push({ vfxKey:'raven', shape:'orb', x:clamp(180+k*165, 100, W-100), y:60+(k%2)*35, vx:(k%2?90:-90), vy:320, slow:true, dmg:6, r:20, color:col, owner:f, life:2.3, spin:10, moveObj:sm });
      closeHit(12, -370);
    } else if(st === 'gitanjali_lotus_rain'){
      f.hp = Math.min(f.maxHp, f.hp + 15);
      spawnPopup(f.x, f.y - 210, '+15 HP GITANJALI GRACE!', '吉檀迦利蓮華護體 +15 HP', '#fcbf49', true);
      for(let k=0; k<6; k++) projectiles.push({ vfxKey:'sunstone', shape:'orb', x:180+k*180, y:55+(k%2)*30, vx:0, vy:350, dmg:6, r:21, color:col, owner:f, life:2.2, spin:9, moveObj:sm });
      closeHit(12, -360);
    } else if(st === 'drunken_boat_maelstrom'){
      for(let k=0; k<6; k++) projectiles.push({ vfxKey:'ice', shape:'swarm', waveMove:true, x:f.x+dir*(30+k*30), y:FLOOR-70-(k%3)*55, vx:(480+k*65)*dir, vy:0, dmg:6, r:21, color:col, owner:f, life:2.3, spin:12, moveObj:sm });
      closeHit(13, -390);
    } else if(st === 'haiku_frog_ripple'){
      f.hp = Math.min(f.maxHp, f.hp + 10);
      [-1, 1].forEach(d => [1, 2].forEach(m => projectiles.push({ vfxKey:'iris', shape:'wave', x:f.x+d*35, y:FLOOR-26-m*12, vx:d*(420+m*180), vy:0, dmg:8, r:24, color:col, owner:f, life:2.0, moveObj:sm })));
      closeHit(13, -380);
    } else if(st === 'red_cliff_ink_scroll'){
      f.hp = Math.min(f.maxHp, f.hp + 12); f.meter = Math.min(100, f.meter + 20);
      projectiles.push({ vfxKey:'stele', shape:'textwave', text:'大江東去!', x:f.x+dir*50, y:FLOOR-135, vx:660*dir, vy:0, dmg:14, r:36, grow:true, color:col, owner:f, life:2.1, moveObj:sm });
      closeHit(14, -400);
    } else if(st === 'milky_way_sword_immortal'){
      f.hp = Math.min(f.maxHp, f.hp + 15); f.invuln = 0.9; f.buffDmg = Math.max(f.buffDmg, 1.35); f.buffTime = 6.5; f.buffColor = col;
      spawnPopup(f.x, f.y - 215, 'MILKY WAY SWORD IMMORTAL!', '飛流直下三千尺 · 銀河萬劍降臨', '#70d6ff', true);
      for(let k=0; k<9; k++) projectiles.push({ vfxKey:'ice', shape:'prism', x:clamp(140+k*125, 90, W-90), y:40+(k%3)*25, vx:220*dir, vy:520, dmg:5, r:19, color:col, owner:f, life:1.9, spin:18, moveObj:sm });
      closeHit(14, -430);
    } else if(st === 'paper_universe'){
      f.hp = Math.min(f.maxHp, f.hp + 10);
      for(let k=0; k<8; k++){
        projectiles.push({ vfxKey:'crane', shape:'swarm', x:f.x+dir*(35+k*28), y:FLOOR-75-(k%4)*70, vx:(520+k*48)*dir, vy:(k%2?1:-1)*80, dmg:6, r:19, color:col, owner:f, life:2.15, waveMove:true, moveObj:sm });
      }
      closeHit(14, -400);
    } else if(st === 'dante_divina_commedia'){
      f.hp = Math.min(f.maxHp, f.hp + 12); f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'DIVINA COMMEDIA', '地獄・煉獄・天堂玫瑰', '#ffd700', true);
      for(let k=0; k<9; k++){
        const ang = (k / 9) * Math.PI * 2;
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:f.x+Math.cos(ang)*75, y:FLOOR-145+Math.sin(ang)*60, vx:(480+(k%3)*70)*dir+Math.cos(ang)*120, vy:Math.sin(ang)*180, dmg:5, r:20, color:k<3?'#ff595e':(k<6?'#ffd166':'#fff3b0'), glyph:'星', owner:f, life:2.1, spin:16, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'homer_wine_dark_sea'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'ODYSSEY · WINE-DARK SEA', '奧德賽・酒色之海', '#ffd166', true);
      for(let k=0; k<6; k++){
        projectiles.push({ vfxKey:'saxwave', shape:'swarm', x:f.x+dir*(40+k*36), y:FLOOR-75-(k%3)*55, vx:(540+k*55)*dir, vy:(k%2?1:-1)*85, dmg:6, r:22, color:k%2?'#ffd166':'#9d4edd', glyph:'海', owner:f, life:2.2, waveMove:true, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'shakespeare_tempest_globe'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'THE TEMPEST · GLOBE', '暴風雨・十四行詩金頁', '#ffd700', true);
      for(let k=0; k<8; k++){
        projectiles.push({ vfxKey:'crane', shape:'prism', x:clamp(130+k*135, 90, W-90), y:45+(k%3)*22, vx:160*dir, vy:520, dmg:5, r:19, color:k%2?'#ffd700':'#5ce1e6', glyph:'詩', owner:f, life:1.9, spin:16, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'goethe_faust_spectrum'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'FAUST · FARBENLEHRE', '浮士德・七色光譜', '#ffd166', true);
      ['#ff595e','#ff9f1c','#ffca3a','#8ac926','#1982c4','#6a4c93','#d5b8ff'].forEach((c, idx) => {
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:f.x+dir*50, y:FLOOR-165+idx*16, vx:(580+idx*35)*dir, vy:(idx-3)*38, dmg:5, r:19, color:c, glyph:'光', owner:f, life:2.0, spin:14, moveObj:sm });
      });
      closeHit(16, -420);
    } else if(st === 'sappho_lesbos_lyre'){
      f.hp = Math.min(f.maxHp, f.hp + 12); f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'LYRE OF LESBOS', '萊斯博斯七弦琴', '#ff8fa3', true);
      for(let k=0; k<7; k++){
        projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:['♪','♫','♬','✦','♪','♫','♬'][k], x:f.x+dir*(42+k*38), y:FLOOR-80-k*28, vx:(540+k*42)*dir, vy:(k%2?1:-1)*30, dmg:5, r:24, grow:true, color:k%2?'#ff8fa3':'#ffd166', owner:f, life:2.1, moveObj:sm });
      }
      closeHit(15, -410);
    } else if(st === 'virgil_aeneid_laurel'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'AENEID · GOLDEN BOUGH', '埃涅阿斯紀・金枝桂冠', '#ffd700', true);
      for(let k=0; k<6; k++){
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:f.x+dir*(45+k*36), y:FLOOR-140+(k%2?35:-35), vx:(580+k*45)*dir, vy:0, dmg:6, r:20, color:k%2?'#ffd700':'#80ed99', glyph:'桂', owner:f, life:2.1, spin:15, moveObj:sm });
      }
      closeHit(16, -420);
    } else if(st === 'quyuan_lisao_chariot'){
      f.invuln = 0.9;
      spawnPopup(f.x, f.y - 220, 'LI SAO · 離騷驂乘', '駕飛龍兮驂乘 · 吾將上下而求索', '#5ce1e6', true);
      for(let k=0; k<8; k++){
        projectiles.push({ vfxKey:'crane', shape:'swarm', x:f.x+dir*(38+k*30), y:FLOOR-75-(k%4)*62, vx:(560+k*46)*dir, vy:(k%2?1:-1)*75, dmg:5, r:20, color:k%2?'#80ed99':'#ffd166', glyph:'騷', owner:f, life:2.2, waveMove:true, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'pushkin_bronze_horseman'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'BRONZE HORSEMAN', '青銅騎士・涅瓦河濤', '#9bf6ff', true);
      for(let k=0; k<7; k++){
        projectiles.push({ vfxKey:'ice', shape:'prism', x:f.x+dir*(44+k*32), y:FLOOR-90-(k%3)*48, vx:(600+k*42)*dir, vy:(k%2?25:-25), dmg:6, r:20, color:k%2?'#ffd166':'#9bf6ff', glyph:'騎', owner:f, life:2.0, spin:17, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'blake_tyger_symmetry'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'FEARFUL SYMMETRY', '猛虎・恐懼的對稱', '#ff9f1c', true);
      for(let k=0; k<8; k++){
        const ang = (k / 8) * Math.PI * 2;
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:f.x+Math.cos(ang)*75, y:FLOOR-145+Math.sin(ang)*55, vx:(500+Math.cos(ang)*160)*dir, vy:Math.sin(ang)*220, dmg:5, r:20, color:k%2?'#ff595e':'#ffd166', glyph:'虎', owner:f, life:2.0, spin:18, moveObj:sm });
      }
      closeHit(16, -420);
    } else if(st === 'khayyam_rubaiyat_astrolabe'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'NISHAPUR ASTROLABE', '魯拜集・內沙布爾星盤', '#ffd166', true);
      for(let k=0; k<8; k++){
        const ang = (k / 8) * Math.PI * 2;
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:W/2+Math.cos(ang)*120, y:FLOOR-170+Math.sin(ang)*80, vx:Math.cos(ang)*460, vy:Math.sin(ang)*360, dmg:5, r:19, color:k%2?'#ffd700':'#5ce1e6', glyph:'星', owner:f, life:2.0, spin:16, moveObj:sm });
      }
      closeHit(16, -420);
    } else if(st === 'dufu_autumn_gale'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, '登高・落木長江', '無邊落木蕭蕭下 · 不盡長江滾滾來', '#ffd166', true);
      for(let k=0; k<8; k++){
        projectiles.push({ vfxKey:'stele', shape:'swarm', x:f.x+dir*(38+k*32), y:FLOOR-80-(k%4)*55, vx:(560+k*45)*dir, vy:(k%2?1:-1)*70, dmg:5, r:20, color:k%2?'#ffd166':'#a8dadc', glyph:'木', owner:f, life:2.15, waveMove:true, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'basho_old_pond_satori'){
      f.hp = Math.min(f.maxHp, f.hp + 12); f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, '古池や・水之音', '古池澄心 · 翠色禪漪', '#80ed99', true);
      for(let k=0; k<6; k++){
        projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:k%2?'古池':'水之音', x:f.x+dir*(44+k*40), y:FLOOR-85-k*28, vx:(540+k*48)*dir, vy:0, dmg:6, r:26, grow:true, color:k%2?'#80ed99':'#d8f3dc', owner:f, life:2.1, moveObj:sm });
      }
      closeHit(15, -420);
    } else if(st === 'rumi_whirling_sun'){
      f.hp = Math.min(f.maxHp, f.hp + 12); f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'MASNAVI · WHIRLING SUN', '瑪斯納維・太陽迴旋', '#ffd700', true);
      for(let k=0; k<8; k++){
        const ang = (k/8)*Math.PI*2;
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:f.x+Math.cos(ang)*75, y:FLOOR-145+Math.sin(ang)*60, vx:(480+Math.cos(ang)*140)*dir, vy:Math.sin(ang)*200, dmg:5, r:20, color:k%2?'#ffd700':'#ff9f1c', glyph:'旋', owner:f, life:2.05, spin:18, moveObj:sm });
      }
      closeHit(16, -420);
    } else if(st === 'hafiz_shiraz_divan'){
      f.hp = Math.min(f.maxHp, f.hp + 12); f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'DIVAN OF SHIRAZ', '設拉子詩集・夜鶯玫瑰', '#ff8fa3', true);
      for(let k=0; k<8; k++){
        projectiles.push({ vfxKey:'crane', shape:'swarm', x:f.x+dir*(36+k*30), y:FLOOR-75-(k%4)*60, vx:(540+k*46)*dir, vy:(k%2?1:-1)*75, dmg:5, r:19, color:k%2?'#ff8fa3':'#ffd166', glyph:'玫', owner:f, life:2.15, waveMove:true, moveObj:sm });
      }
      closeHit(15, -420);
    } else if(st === 'tagore_gitanjali_lotus'){
      f.hp = Math.min(f.maxHp, f.hp + 14); f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'GITANJALI · 天國之光', '吉檀迦利・萬蓮聖雨', '#fcbf49', true);
      for(let k=0; k<7; k++){
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:clamp(140+k*155, 90, W-90), y:45+(k%3)*20, vx:140*dir, vy:520, dmg:5, r:20, color:k%2?'#fcbf49':'#80ed99', glyph:'蓮', owner:f, life:1.95, spin:14, moveObj:sm });
      }
      closeHit(15, -420);
    } else if(st === 'baudelaire_fleurs_du_mal'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'LES FLEURS DU MAL', '惡之華・信天翁深淵', '#9d4edd', true);
      for(let k=0; k<8; k++){
        projectiles.push({ vfxKey:'crane', shape:'prism', x:f.x+dir*(42+k*30), y:FLOOR-90-(k%3)*55, vx:(560+k*44)*dir, vy:(k%2?35:-35), dmg:5, r:20, color:k%2?'#9d4edd':'#ff4d6d', glyph:'華', owner:f, life:2.1, spin:16, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'whitman_leaves_of_grass'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'LEAVES OF GRASS', '草葉集・我包含萬象', '#80ed99', true);
      for(let k=0; k<8; k++){
        const ang = (k/8)*Math.PI*2;
        projectiles.push({ vfxKey:'sunstone', shape:'swarm', x:f.x+Math.cos(ang)*70, y:FLOOR-145+Math.sin(ang)*55, vx:(500+Math.cos(ang)*150)*dir, vy:Math.sin(ang)*190, dmg:5, r:19, color:k%2?'#80ed99':'#ffd166', glyph:'草', owner:f, life:2.1, waveMove:true, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'dickinson_hope_feathers'){
      f.hp = Math.min(f.maxHp, f.hp + 10); f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'HOPE WITH FEATHERS', '希望是有羽毛的東西', '#e0fbfc', true);
      for(let k=0; k<8; k++){
        projectiles.push({ vfxKey:'crane', shape:'swarm', x:f.x+dir*(36+k*30), y:FLOOR-85-(k%4)*58, vx:(550+k*42)*dir, vy:(k%2?1:-1)*70, dmg:5, r:19, color:k%2?'#e0fbfc':'#ffd166', glyph:'羽', owner:f, life:2.15, waveMove:true, moveObj:sm });
      }
      closeHit(15, -420);
    } else if(st === 'rilke_duino_angels'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'DUINO ELEGIES', '杜伊諾哀歌・天使降臨', '#ffd700', true);
      for(let k=0; k<7; k++){
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:clamp(150+k*150, 90, W-90), y:50+(k%2)*30, vx:160*dir, vy:500, dmg:5, r:20, color:k%2?'#ffd700':'#9bf6ff', glyph:'翼', owner:f, life:2.0, spin:15, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'eliot_waste_land_thunder'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'WHAT THE THUNDER SAID', '荒原・DATTA · DAYADHVAM · DAMYATA', '#5ce1e6', true);
      ['DATTA', 'DAYADHVAM', 'DAMYATA'].forEach((t, idx) => {
        projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:t, x:f.x+dir*(48+idx*72), y:FLOOR-95-idx*52, vx:(580+idx*85)*dir, vy:0, dmg:9, r:34, grow:true, color:idx===1?'#ffd166':'#5ce1e6', owner:f, life:2.2, moveObj:sm });
      });
      closeHit(16, -430);
    } else if(st === 'neruda_canto_general'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'CANTO GENERAL', '漫歌・太平洋潮汐', '#2ec4b6', true);
      for(let k=0; k<8; k++){
        projectiles.push({ vfxKey:'saxwave', shape:'swarm', x:f.x+dir*(38+k*30), y:FLOOR-75-(k%4)*58, vx:(560+k*48)*dir, vy:(k%2?1:-1)*75, dmg:5, r:21, color:k%2?'#2ec4b6':'#ffd166', glyph:'海', owner:f, life:2.15, waveMove:true, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'celan_todesfuge_meridian'){
      f.invuln = 0.85;
      spawnPopup(f.x, f.y - 220, 'TODESFUGE · MERIDIAN', '死亡賦格・子午線', '#e0fbfc', true);
      for(let k=0; k<8; k++){
        const ang = (k/8)*Math.PI*2;
        projectiles.push({ vfxKey:'ice', shape:'prism', x:W/2+Math.cos(ang)*120, y:FLOOR-165+Math.sin(ang)*75, vx:Math.cos(ang)*460, vy:Math.sin(ang)*360, dmg:5, r:19, color:k%2?'#e0fbfc':'#5ce1e6', glyph:'線', owner:f, life:2.0, spin:18, moveObj:sm });
      }
      closeHit(16, -430);
    } else if(st === 'jacky_full_moon_ashes'){
      f.hp = Math.min(f.maxHp, f.hp + 12); f.invuln = 0.85; f.buffDmg = Math.max(f.buffDmg, 1.30); f.buffTime = 6.0; f.buffColor = '#80ed99';
      spawnPopup(f.x, f.y - 220, '骨將鳴——致 Zeyar Lynn', '月圓之夜 · 骨灰被點燃 · 血永遠流動', '#ffd166', true);
      // 8 incandescent emerald-gold ash embers spiralling out across the moonlit arena
      for(let k=0; k<8; k++){
        const ang = (k / 8) * Math.PI * 2;
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:f.x + Math.cos(ang)*70, y:FLOOR - 145 + Math.sin(ang)*55, vx:(460 + (k%3)*75)*dir + Math.cos(ang)*140, vy:Math.sin(ang)*180 - 30, dmg:5, r:19, color:k%2?'#ffd166':'#2ec4b6', glyph:'鳴', owner:f, life:2.1, spin:16, moveObj:sm });
      }
      // Twin luminous verse waves
      ['骨將鳴', '血永遠流動'].forEach((t, idx) => {
        projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:t, x:f.x + dir*(48 + idx*68), y:FLOOR - 110 - idx*52, vx:(600 + idx*90)*dir, vy:0, dmg:9, r:34, grow:true, color:idx?'#ffd166':'#80ed99', owner:f, life:2.2, moveObj:sm });
      });
      closeHit(16, -440);
    } else if(st === 'global_echo'){
      [0, 1, 2].forEach(k=>{
        projectiles.push({ vfxKey:'saxwave', shape:'textwave', text:sm.name.toUpperCase()+'!', x:f.x+dir*(45+k*70), y:FLOOR-100-k*42, vx:(560+k*105)*dir, vy:k*24, dmg:9, r:34, grow:true, color:col, owner:f, life:2.25, moveObj:sm });
      });
      closeHit(15, -420);
    } else if(st === 'solar_constellation'){
      f.buffDmg = Math.max(f.buffDmg, 1.32); f.buffTime = 6.5; f.buffColor = col;
      for(let k=0; k<7; k++){
        const ang = k/7*Math.PI*2;
        projectiles.push({ vfxKey:'sunstone', shape:'prism', x:f.x+Math.cos(ang)*80, y:FLOOR-145+Math.sin(ang)*65, vx:Math.cos(ang)*440, vy:Math.sin(ang)*360, dmg:6, r:20, color:col, owner:f, life:2.0, spin:15, moveObj:sm });
      }
      closeHit(15, -410);
    } else if(window.KOP_VFX && window.KOP_VFX.fireSuper(st, { f, o, sm, dir, col, projectiles, spawnPopup, closeHit, superFX, clamp, W, FLOOR, sfx })) {
      // handled by modular KOP_VFX registry
    } else {
      // aleph_singularity (Borges Final Boss) + fallback
      const cx = (f.x + (o ? o.x : W/2)) / 2;
      if(superFX){ superFX.pullCenter = cx; }
      for(let a=0; a<8; a++){
        const ang = (a/8) * Math.PI * 2;
        projectiles.push({ vfxKey:'aleph', shape:'prism', x:cx, y:FLOOR-145, vx:Math.cos(ang)*520, vy:Math.sin(ang)*420, dmg:6, r:20, color:col, owner:f, life:1.9, spin:14, moveObj:sm });
      }
      closeHit(16, -430);
    }

    if(currentStage.gimmickId === 'echo' && o){
      gState.echoZones.push({ x: o.x, color: col, life: 12 });
    }
    spawnParticles(o ? o.x : W/2, FLOOR-120, 48, col, 480, 1.1, sm.glyph || '極');
    shake(24, 0.7);
  }

  function doAttack(f, o, kind){
    if(!f || !o || f.state === 'ko' || f.hitstun > 0 || f.rollT > 0 || fightPhase !== 'fight') return;

    // Chain Cancel rules! Light -> Heavy/Sweep/Special/Super; Heavy/Sweep -> Special/Super
    if(f.attack){
      const a = f.attack;
      if(!a.fired) return;
      const canLightCancel = a.kind === 'light' && (kind === 'heavy' || kind === 'sweep' || kind === 'special' || kind === 'special2' || kind === 'super');
      const canHeavyCancel = (a.kind === 'heavy' || a.kind === 'sweep') && (kind === 'special' || kind === 'special2' || kind === 'super');
      if(!canLightCancel && !canHeavyCancel) return;
    }

    if(kind === 'light'){
      const m = f.char.moves.light;
      f.attack = { kind:'light', t:0, startup:m.startup, active:m.active, recovery:m.recovery, fired:false, hit:false, melee:true, m };
      f.vx *= 0.3;
    } else if(kind === 'heavy'){
      const m = f.char.moves.heavy;
      f.attack = { kind:'heavy', t:0, startup:m.startup, active:m.active, recovery:m.recovery, fired:false, hit:false, melee:true, m };
      f.vx *= 0.2;
    } else if(kind === 'sweep'){
      const m = f.char.moves.heavy;
      f.attack = { kind:'sweep', t:0, startup:0.11, active:0.10, recovery:0.24, fired:false, hit:false, melee:true, isLow:true, launch:-310, m };
      f.vx = f.facing * 120;
    } else if(kind === 'special'){
      const m = f.char.moves.special;
      f.attack = buildSpecialAction(f, o, m);
      spawnMoveEffect(f, o, false);
      const ef1 = window.POET_EFFECTS && window.POET_EFFECT ? window.POET_EFFECTS[window.POET_EFFECT[f.char.id]] : null;
      spawnPopup(f.x, f.y - 188, m.name, ef1 ? `${m.nameZh} · ${ef1.nameZh}` : m.nameZh, m.color || f.char.accentCol, true);
    } else if(kind === 'special2'){
      const m = f.char.moves.special2;
      f.attack = buildSpecialAction(f, o, m);
      spawnMoveEffect(f, o, false);
      const ef2 = window.POET_EFFECTS && window.POET_EFFECT ? window.POET_EFFECTS[window.POET_EFFECT[f.char.id]] : null;
      spawnPopup(f.x, f.y - 188, m.name, ef2 ? `${m.nameZh} · ${ef2.nameZh}` : m.nameZh, m.color || f.char.accentCol, true);
    } else if(kind === 'super'){
      if(f.meter < 100){ sfx.deny(); return; }
      f.meter = 0;
      const sm = f.char.moves.super;
      f.attack = {
        kind:'super', t:0, startup:0.24, active:0.14, recovery:0.46, fired:false, hit:false, m: sm,
        onFire(f, o){ fireUniqueSuper(f, o, sm); }
      };
      spawnMoveEffect(f, o, true);
      const fq = f.char.quote || null;
      cine = { t:2.2, max:2.2, age:0, f, line:sm.poem, lineZh:sm.poemZh, name:sm.name, nameZh:sm.nameZh, effect:sm.effectDesc||'', effectZh:sm.effectDescZh||'',
        quoteZh: fq ? fq.quoteZh : sm.poemZh, quoteEn: fq ? fq.quoteEn : sm.poem,
        quoteSrc: fq ? fq.source : (sm.src || ''), burst: [] };
      for(let i=0;i<150;i++){
        const a=Math.random()*Math.PI*2, sp=140+Math.random()*760;
        cine.burst.push({ x:W/2, y:H/2-30, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp*0.72-60,
          life:0.7+Math.random()*1.3, max:2.0, sz:3+Math.random()*9,
          col:[f.char.accentCol,'#ffd166','#ffffff','#ff8fa3','#5ce1e6'][i%5],
          glyph: Math.random()<0.22 ? (sm.glyph||'詩') : null, rot:Math.random()*Math.PI });
      }
      superFX = { id:f.char.id, superType:sm.superType||'onion_tsunami', f, o, t:0, dur:2.3, color: sm.color || f.char.accentCol };
      sfx.super(); shake(26, 1.0);
      sayPoetVerse(f.char, cine.quoteEn, cine.quoteZh);
      poemCard = { title:sm.name.toUpperCase(), titleZh:sm.nameZh, line:cine.quoteEn, lineZh:cine.quoteZh, src:cine.quoteSrc || sm.src, t:4.4, color: sm.color || f.char.accentCol };
    }
  }

  // === STAGE GIMMICKS & MUSE ORBS ===
  function updateStageGimmick(dt){
    if(fightPhase !== 'fight') return;

    // 1. Isla Negra Pacific Tide (with 1.5s tidal warning)
    if(currentStage.gimmickId === 'tide'){
      if(!gState.tideActive){
        gState.tideTimer -= dt;
        if(gState.tideTimer <= 1.5 && !gState.tideWarned){
          gState.tideWarned = true;
          spawnPopup(W/2, 230, 'WAVE INCOMING · JUMP!', '太平洋海浪將至，跳躍閃避！', '#5ce1e6', true);
        }
        if(gState.tideTimer <= 0){
          gState.tideActive = true; gState.tideWarned = false;
          gState.tideDir = Math.random() < 0.5 ? 1 : -1;
          gState.tideX = gState.tideDir > 0 ? -90 : W + 90;
          gState.tideHitP1 = gState.tideHitP2 = false;
          ann('PACIFIC TIDE! · 太平洋浪湧', 1.0, 'JUMP OVER THE WAVE!');
        }
      } else {
        gState.tideX += gState.tideDir * 590 * dt;
        [[p1,'tideHitP1'],[p2,'tideHitP2']].forEach(([f, flag])=>{
          if(f && !gState[flag] && f.onGround && Math.abs(f.x - gState.tideX) < 68){
            gState[flag] = true;
            f.vx = gState.tideDir * 480; f.vy = -240; f.onGround = false;
            spawnPopup(f.x, f.y - 150, 'TIDE PUSH! 海浪擊飛', '', '#5ce1e6', false);
          }
        });
        if(gState.tideX < -130 || gState.tideX > W + 130){
          gState.tideActive = false; gState.tideTimer = 9.5;
        }
      }
    }

    // 2. Six Gallery Jazz Beat Pulse (5s loop, 1.8s hot beat window)
    if(currentStage.gimmickId === 'jazzbeat'){
      gState.jazzTimer = (gState.jazzTimer + dt) % 5.0;
      gState.jazzPulse = gState.jazzTimer > 3.2;
    }

    // 3. Harlem Apollo Spotlight (+8 POW/s & +1.8 HP/s heal inside beam!)
    if(currentStage.gimmickId === 'spotlight'){
      gState.spotX += gState.spotDir * 155 * dt;
      if(gState.spotX > W - 180){ gState.spotX = W - 180; gState.spotDir = -1; }
      if(gState.spotX < 180){ gState.spotX = 180; gState.spotDir = 1; }
      [p1, p2].forEach(f=>{
        if(f && f.state !== 'ko' && Math.abs(f.x - gState.spotX) < 120){
          f.meter = Math.min(100, f.meter + 8.0 * dt);
          f.hp = Math.min(f.maxHp, f.hp + 1.8 * dt);
        }
      });
    }

    // 4. Kraków Clockwork Orb Surge + 3.5s Surreal Zero-G Float!
    if(currentStage.gimmickId === 'clockwork'){
      if(gState.zeroG > 0) gState.zeroG -= dt;
      gState.clockTimer -= dt;
      if(gState.clockTimer <= 0){
        gState.clockTimer = 11.5;
        gState.zeroG = 3.5;
        spawnMuseOrb(); spawnMuseOrb();
        spawnPopup(W/2, 220, 'ZERO-G CHIME! ×2 ORBS', '時鐘雙鳴 · 超現實低重力＋雙倍靈感！', '#9bf6ff', true);
      }
    }

    // 5. Mossbawn Periodic Peat Earth Geyser
    if(currentStage.gimmickId === 'bogtremor'){
      gState.bogTimer -= dt;
      if(gState.bogTimer <= 0){
        gState.bogTimer = 8.5;
        const bx = clamp(240 + Math.random()*(W - 480), LEFT_WALL+60, RIGHT_WALL-60);
        hazards.push({ type:'pillar', x:bx, y:FLOOR, t:-0.35, life:1.1, owner:null, dmg:6, color:'#e0b370', hit:false, fromStage:true });
        spawnPopup(bx, FLOOR - 170, 'PEAT ERUPTION!', '泥炭地脈噴發！', '#e0b370', false);
      }
    }

    // 6. Coyoacán Sunstone Venus Gold Phase (+25% Specials + periodic Solar Ray drop!)
    if(currentStage.gimmickId === 'sunstone'){
      gState.solarTimer = (gState.solarTimer + dt) % 9.5;
      gState.solarPhase = gState.solarTimer > 5.5;
      if(gState.solarPhase){
        gState.solarRayCd -= dt;
        if(gState.solarRayCd <= 0){
          gState.solarRayCd = 1.6;
          const sx = 240 + Math.random()*(W - 480);
          projectiles.push({ vfxKey:'sunstone', shape:'orb', x:sx, y:70, vx:0, vy:440, dmg:5, r:19, color:'#ff9f43', owner:null, life:1.5, spin:14 });
        }
      }
    }

    // 7. Victoria Harbour Alternating Typhoon Wind
    if(currentStage.gimmickId === 'typhoon'){
      gState.windTimer -= dt;
      if(gState.windTimer <= 0){
        gState.windTimer = 7.5;
        gState.windDir = -(gState.windDir || 1);
        spawnPopup(W/2, 220, gState.windDir > 0 ? 'TYPHOON WIND EAST ▶' : '◀ TYPHOON WIND WEST', '維港風向轉換！', '#70d6ff', true);
      }
    }

    // 8. Seoul Snow Catchable Crimson Camellia Petals (+8 HP heal + clean burn)
    if(currentStage.gimmickId === 'whitesnow'){
      gState.petalTimer -= dt;
      if(gState.petalTimer <= 0 && gState.petals.length < 2){
        gState.petalTimer = 4.2;
        gState.petals.push({ x: 180 + Math.random()*(W - 360), y: 120, vy: 65, life: 10 });
      }
      for(let i = gState.petals.length - 1; i >= 0; i--){
        const pt = gState.petals[i];
        pt.life -= dt;
        pt.y = Math.min(FLOOR - 42, pt.y + pt.vy * dt);
        pt.x += Math.sin(time * 2.5 + i) * 28 * dt;
        for(const f of [p1, p2]){
          if(f && f.state !== 'ko' && Math.abs(f.x - pt.x) < 48 && Math.abs((f.y - 75) - pt.y) < 68){
            f.hp = Math.min(f.maxHp, f.hp + 8); f.burnT = 0; f.invuln = Math.max(f.invuln, 0.55);
            sfx.orb();
            spawnParticles(pt.x, pt.y, 16, '#ff4d6d', 220, 0.45, '花');
            spawnPopup(f.x, f.y - 175, '+8 HP CAMELLIA! 山茶治癒', '', '#ff8fa3', true);
            gState.petals.splice(i, 1);
            break;
          }
        }
        if(gState.petals[i] && pt.life <= 0) gState.petals.splice(i, 1);
      }
    }

    // 9. Wasteland Echo Runes & Super Halos
    if(currentStage.gimmickId === 'echo'){
      gState.runeTimer -= dt;
      if(gState.runeTimer <= 0 && gState.runes.length < 2){
        gState.runeTimer = 5.5;
        gState.runes.push({ x: 220 + Math.random()*(W - 440), life: 9 });
      }
      for(let i = gState.runes.length - 1; i >= 0; i--){
        const rn = gState.runes[i];
        rn.life -= dt;
        for(const f of [p1, p2]){
          if(f && f.state !== 'ko' && Math.abs(f.x - rn.x) < 52 && f.onGround){
            f.meter = Math.min(100, f.meter + 12);
            f.buffSpeed = Math.max(f.buffSpeed, 1.26); f.buffTime = Math.max(f.buffTime, 4.0); f.buffColor = '#ffd166';
            sfx.orb();
            spawnParticles(rn.x, FLOOR - 25, 16, '#ffd166', 240, 0.45, '韻');
            spawnPopup(f.x, f.y - 175, 'VERSE RUNE! +12% POW & SPD', '觸發暮光詩韻符陣！', '#ffd166', true);
            gState.runes.splice(i, 1);
            break;
          }
        }
        if(gState.runes[i] && rn.life <= 0) gState.runes.splice(i, 1);
      }
    }
    if(gState.echoZones && gState.echoZones.length){
      for(let i=gState.echoZones.length-1; i>=0; i--){
        const z = gState.echoZones[i];
        z.life -= dt;
        [p1, p2].forEach(f=>{
          if(f && Math.abs(f.x - z.x) < 110){ f.buffSpeed = Math.max(f.buffSpeed, 1.22); }
        });
        if(z.life <= 0) gState.echoZones.splice(i, 1);
      }
    }

    // 10. Yau Ma Tei Dim Sum Steam (2.2s telegraphed floor vent -> +6 HP, cleanse burn & launch boost!)
    if(currentStage.gimmickId === 'teasteam'){
      if(gState.steamBurst > 0) gState.steamBurst = Math.max(0, gState.steamBurst - dt);
      if(gState.steamWarn > 0){
        gState.steamWarn -= dt;
        if(gState.steamWarn <= 0){
          gState.steamBurst = 1.2; gState.steamUp = true;
          [p1, p2].forEach(f=>{
            if(f && f.state !== 'ko' && Math.abs(f.x - gState.steamX) < 125){
              f.hp = Math.min(f.maxHp, f.hp + 6); f.burnT = 0; f.vy = -540; f.onGround = false;
              spawnParticles(f.x, FLOOR - 20, 18, '#80ed99', 260, 0.55, '茶');
              spawnPopup(f.x, f.y - 175, '+6 HP TEA STEAM! 茶霧回血淨化', '', '#80ed99', true);
            }
          });
        }
      } else {
        gState.steamTimer -= dt;
        if(gState.steamTimer <= 0){
          gState.steamTimer = 7.5; gState.steamWarn = 2.2; gState.steamUp = true;
          gState.steamX = 240 + Math.random()*(W - 480);
        }
      }
    }

    // 11. Qinghai Wheatfield Dawn (sweeping sunrise wave: +5% POW & +6 HP bloom below 45 HP)
    if(currentStage.gimmickId === 'wheatdawn'){
      if(gState.wheatFlash > 0) gState.wheatFlash = Math.max(0, gState.wheatFlash - dt * 0.9);
      gState.wheatTimer -= dt;
      if(gState.wheatTimer <= 0){
        gState.wheatTimer = 8.0; gState.wheatFlash = 1.0;
        [p1, p2].forEach(f=>{
          if(f && f.state !== 'ko'){
            f.meter = Math.min(100, f.meter + 6);
            if(f.hp < 45){
              f.hp = Math.min(f.maxHp, f.hp + 6);
              spawnParticles(f.x, f.y - 110, 14, '#ffd166', 240, 0.55, '麥');
              spawnPopup(f.x, f.y-175, '+6 HP SPRING BLOOM!', '春暖花開靈風回血！', '#ffd166', true);
            }
          }
        });
      }
    }

    // 12. Stockholm Baltic Piano Stasis (slows projectiles + restores +15% Guard + floating piano keys)
    if(currentStage.gimmickId === 'pianostill'){
      if(gState.pianoFreeze > 0) gState.pianoFreeze -= dt;
      gState.pianoTimer -= dt;
      if(gState.pianoTimer <= 0){
        gState.pianoTimer = 10.0; gState.pianoFreeze = 2.2;
        projectiles.forEach(pr => { pr.vx *= 0.22; pr.vy *= 0.22; });
        [p1, p2].forEach(f=>{ if(f && f.state !== 'ko') f.guardHp = Math.min(100, (f.guardHp || 100) + 15); });
        spawnPopup(W/2, 225, 'BLACK POSTCARD STASIS!', '黑明信片琴韻凝結飛彈＋護盾', '#9bf6ff', true);
      }
    }

    // 13. St. Petersburg Neva Cathedral Bells (corner-escape resonance push + frees hitstun + +8% POW)
    if(currentStage.gimmickId === 'nevabells'){
      if(gState.bellWave > 0) gState.bellWave = Math.max(0, gState.bellWave - dt * 1.3);
      gState.bellTimer -= dt;
      if(gState.bellTimer <= 0){
        gState.bellTimer = 9.0; gState.bellWave = 1.0;
        [p1, p2].forEach(f=>{
          if(f && f.state !== 'ko'){
            f.meter = Math.min(100, f.meter + 8); f.hitstun = 0;
            if(f.x < 190) f.vx += 240;
            else if(f.x > W - 190) f.vx -= 240;
          }
        });
        spawnPopup(W/2, 225, 'NEVA CATHEDRAL BELLS! +8% POW', '涅瓦鐘鳴共振解圍！', '#e8c87d', true);
      }
    }

    // 14. Lvov Sunlit Center Sanctuary (king-of-the-hill sunlit heal + guard restore)
    if(currentStage.gimmickId === 'mutilatedsun'){
      if(gState.lvovPopCd > 0) gState.lvovPopCd -= dt;
      [p1, p2].forEach(f=>{
        if(f && f.state !== 'ko' && Math.abs(f.x - W/2) < 140){
          f.guardHp = Math.min(100, (f.guardHp || 100) + 20 * dt);
          if(!f.attack){
            f.hp = Math.min(f.maxHp, f.hp + 2.0 * dt);
            if(gState.lvovPopCd <= 0){
              gState.lvovPopCd = 3.2;
              spawnParticles(f.x, f.y - 110, 8, '#f4d35e', 160, 0.45, '光');
              spawnPopup(f.x, f.y - 190, 'SUNLIT SANCTUARY · 陽光撫慰', '', '#f4d35e', false);
            }
          }
        }
      });
    }

    // 15. Taipei Stone Chamber & Driftwood Ink Orbs (monolith + drifting bursting ink orb!)
    if(currentStage.gimmickId === 'driftwood'){
      gState.driftTimer -= dt;
      if(gState.driftTimer <= 0){
        gState.driftTimer = 8.5;
        const wx = clamp(220 + Math.random()*(W - 440), 140, W-140);
        hazards.push({ type:'wall', x:wx, y:FLOOR, t:0, life:3.5, owner:null, dmg:5, color:'#b8b8ff', cd:0 });
        gState.inkOrbs.push({ x: clamp(W - wx, 180, W - 180), y: FLOOR - 125, vx: (Math.random() < 0.5 ? 1 : -1) * 95, life: 6.5 });
        spawnPopup(W/2, 220, 'SURREAL INK MONOLITH & ORB!', '石室超現實墨碑與水墨球浮現！', '#d5b8ff', true);
      }
      for(let i=gState.inkOrbs.length-1; i>=0; i--){
        const ob = gState.inkOrbs[i];
        ob.x += ob.vx * dt; ob.life -= dt;
        if(ob.x < 120 || ob.x > W - 120) ob.vx *= -1;
        let hitF = null;
        for(const f of [p1, p2]){
          if(f && f.state !== 'ko' && Math.abs(f.x - ob.x) < 48 && Math.abs((f.y - 110) - ob.y) < 75){ hitF = f; break; }
        }
        if(hitF){
          const opp = hitF === p1 ? p2 : p1;
          hitF.meter = Math.min(100, hitF.meter + 14);
          if(opp && opp.state !== 'ko'){
            const dir = opp.x >= ob.x ? 1 : -1;
            projectiles.push({ shape:'orb', x:ob.x, y:ob.y, vx:dir*520, vy:-90, dmg:7, r:19, color:'#d5b8ff', glyph:'墨', owner:hitF, life:1.5 });
          }
          spawnParticles(ob.x, ob.y, 18, '#d5b8ff', 280, 0.5, '墨');
          spawnPopup(ob.x, ob.y - 40, 'INK ORB BURST! +14% POW', '墨球爆裂追擊！', '#d5b8ff', false);
          gState.inkOrbs.splice(i, 1);
        } else if(ob.life <= 0){ gState.inkOrbs.splice(i, 1); }
      }
    }

    // 16. Lima & Paris Thursday Rain (extinguishes burn + 1.3s telegraphed lightning pillar!)
    if(currentStage.gimmickId === 'thursdayrain'){
      [p1, p2].forEach(f=>{ if(f && f.burnT > 0) f.burnT = Math.max(0, f.burnT - 2.2 * dt); });
      if(gState.rainWarn > 0){
        gState.rainWarn -= dt;
        if(gState.rainWarn <= 0){
          const lx = gState.rainStrikeX || W/2;
          hazards.push({ type:'pillar', x:lx, y:FLOOR, t:0.05, life:1.05, owner:null, dmg:8, color:'#70d6ff', hit:false, fromStage:true });
          spawnPopup(lx, FLOOR - 175, 'THURSDAY LIGHTNING!', '星期四巴黎落雷！', '#70d6ff', true);
          shake(10, 0.25);
        }
      } else {
        gState.rainTimer -= dt;
        if(gState.rainTimer <= 0){
          gState.rainTimer = 9.0; gState.rainWarn = 1.3;
          const target = Math.random() < 0.5 ? p1 : p2;
          gState.rainStrikeX = clamp((target ? target.x : W/2) + (Math.random()-0.5)*140, 150, W-150);
        }
      }
    }

    // 17. Damascus Phoenix Braziers (damage buff + coats weapon in Phoenix Burn flame!)
    if(currentStage.gimmickId === 'mihyarfire'){
      [p1, p2].forEach(f=>{
        if(f && f.state !== 'ko' && (Math.abs(f.x - 240) < 55 || Math.abs(f.x - (W - 240)) < 55)){
          const wasCoated = f.phoenixCoat > 1.0;
          f.buffDmg = Math.max(f.buffDmg, 1.25); f.buffTime = Math.max(f.buffTime, 3.0); f.buffColor = '#ffb703';
          f.phoenixCoat = 5.0;
          if(!wasCoated) spawnPopup(f.x, f.y - 190, 'PHOENIX FLAME COAT!', '煉金火盆鳳火附魔！', '#ffb703', false);
        }
      });
    }

    // 18. Lisbon 72 Heteronym Tram Shift (Caeiro / Campos / Reis bilingual stance shift!)
    if(currentStage.gimmickId === 'heteronym'){
      gState.heteroTimer -= dt;
      if(gState.heteroTimer <= 0){
        gState.heteroTimer = 9.0;
        const modes = ['power', 'speed', 'meter'];
        gState.heteroMode = modes[Math.floor(Math.random()*modes.length)];
        const zhName = gState.heteroMode === 'power' ? '卡埃羅·力量+25%' : (gState.heteroMode === 'speed' ? '坎波斯·疾風+22%' : '雷斯·靈感+15%');
        [p1, p2].forEach(f=>{
          if(!f || f.state==='ko') return;
          if(gState.heteroMode === 'power'){ f.buffDmg = Math.max(f.buffDmg, 1.25); f.buffTime = 5; f.buffColor = '#ffd166'; }
          else if(gState.heteroMode === 'speed'){ f.buffSpeed = Math.max(f.buffSpeed, 1.22); f.buffTime = 5; f.buffColor = '#80ed99'; }
          else { f.meter = Math.min(100, f.meter + 15); }
        });
        spawnPopup(W/2, 220, `HETERONYM SHIFT · ${zhName}`, '里斯本異名電車換陣！', '#ffd166', true);
      }
    }

    // 19. Granada Duende Emerald Moon
    if(currentStage.gimmickId === 'duendemoon'){
      gState.duendeTimer = (gState.duendeTimer + dt) % 10.0;
      gState.duendeGreen = gState.duendeTimer > 5.5;
    }

    // 20. Shantiniketan Lotus Monsoon (drifting catchable Golden Lotus Blossoms!)
    if(currentStage.gimmickId === 'lotusmonsoon'){
      gState.lotusTimer -= dt;
      if(gState.lotusTimer <= 0 && gState.lotuses.length < 2){
        gState.lotusTimer = 6.5;
        gState.lotuses.push({ x: 200 + Math.random()*(W - 400), y: 120, vy: 58, life: 9.5 });
      }
      for(let i=gState.lotuses.length-1; i>=0; i--){
        const lt = gState.lotuses[i];
        lt.y += lt.vy * dt; lt.x += Math.sin(time * 2.5 + i) * 32 * dt; lt.life -= dt;
        if(lt.y > FLOOR - 26) lt.vy = 0;
        let caught = null;
        for(const f of [p1, p2]){
          if(f && f.state !== 'ko' && Math.abs(f.x - lt.x) < 52 && Math.abs((f.y - 85) - lt.y) < 76){ caught = f; break; }
        }
        if(caught){
          caught.guardHp = Math.min(100, (caught.guardHp || 100) + 16);
          caught.meter = Math.min(100, caught.meter + 12);
          caught.hp = Math.min(caught.maxHp, caught.hp + 5);
          sfx.orb();
          spawnParticles(lt.x, lt.y, 16, '#fcbf49', 240, 0.5, '蓮');
          spawnPopup(caught.x, caught.y - 185, 'GOLDEN LOTUS! +5HP +12%POW', '蓮池詩頌祈福！', '#fcbf49', true);
          gState.lotuses.splice(i, 1);
        } else if(lt.life <= 0){ gState.lotuses.splice(i, 1); }
      }
    }

    // 21. Chang'an Celestial Wine & Sword Qi (+25% POW & 2.5s Sword-Qi Super Armor!)
    if(currentStage.gimmickId === 'celestialwine'){
      gState.wineTimer -= dt;
      if(gState.wineTimer <= 0){
        gState.wineTimer = 7.5;
        museOrbs.push({ tpl: { id:'celestial_wine', label:'IMMORTAL WINE 仙酒劍氣', col:'#70d6ff', desc:'+25% POW & 2.5s ARMOR!' }, x: 240 + Math.random()*(W-480), baseY: FLOOR - 110, y: FLOOR - 110, t:0, life:9 });
        spawnPopup(W/2, 220, 'MILKY WAY WINE GOURD!', '長安銀河仙酒降臨！', '#70d6ff', true);
      }
    }

    // Muse Word Orbs spawning (faster in Final Climax!)
    gState.orbTimer -= dt * (gState.climaxTriggered ? 1.65 : 1);
    if(gState.orbTimer <= 0 && museOrbs.length < 3){
      gState.orbTimer = 9.0 + Math.random()*3.0;
      spawnMuseOrb();
    }
    for(let i=museOrbs.length-1; i>=0; i--){
      const ob = museOrbs[i];
      ob.t += dt; ob.life -= dt;
      ob.y = ob.baseY + Math.sin(ob.t * 3.5) * 14;
      for(const f of [p1, p2]){
        if(f && f.state !== 'ko' && Math.abs(f.x - ob.x) < 48 && Math.abs((f.y - 75) - ob.y) < 68){
          applyMuseOrb(f, ob);
          museOrbs.splice(i, 1);
          break;
        }
      }
      if(museOrbs[i] && ob.life <= 0) museOrbs.splice(i, 1);
    }
  }

  function spawnMuseOrb(){
    const tpl = D.MUSE_ORBS[Math.floor(Math.random()*D.MUSE_ORBS.length)];
    museOrbs.push({
      tpl, x: 240 + Math.random()*(W - 480),
      baseY: FLOOR - 85 - Math.random()*110, y: FLOOR - 120,
      t: 0, life: 11
    });
  }

  function applyMuseOrb(f, ob){
    const tp = ob.tpl;
    sfx.orb();
    spawnParticles(ob.x, ob.y, 20, tp.col, 260, 0.5, '靈');
    spawnPopup(f.x, f.y - 175, tp.label + ' · ' + tp.desc, '', tp.col, true);
    if(tp.id === 'meter') f.meter = Math.min(100, f.meter + 35);
    else if(tp.id === 'celestial_wine'){ f.meter = Math.min(100, f.meter + 25); f.armorT = Math.max(f.armorT || 0, 2.5); f.buffColor = '#70d6ff'; }
    else if(tp.id === 'power'){ f.buffDmg = Math.max(f.buffDmg, 1.35); f.buffTime = 6.0; f.buffColor = tp.col; }
    else if(tp.id === 'speed'){ f.buffSpeed = Math.max(f.buffSpeed, 1.25); f.buffTime = 6.0; f.buffColor = tp.col; }
    else if(tp.id === 'heal'){ f.hp = Math.min(f.maxHp, f.hp + 14); }
    f.museCount = (f.museCount || 0) + 1;
    if(f.museCount >= 3){
      f.museCount = 0;
      f.hp = Math.min(f.maxHp, f.hp + 8);
      f.meter = Math.min(100, f.meter + 35);
      f.buffDmg = Math.max(f.buffDmg, 1.25); f.buffTime = Math.max(f.buffTime, 5.5); f.buffColor = '#ffd166';
      sfx.super();
      spawnSpark(f.x, f.y - 130, '#ffd166', true, false);
      spawnPopup(f.x, f.y - 220, 'POETIC EPIPHANY! 3×ORBS', '靈感大爆發！攻血氣全滿', '#ffd166', true);
    }
  }

  // === FIGHTER UPDATE & AI ===
  function updateFighter(f, o, dt){
    f.anim += dt;
    f.displayHp += (f.hp - f.displayHp) * Math.min(1, dt * 8);
    if(f.comboTimer > 0){ f.comboTimer -= dt; if(f.comboTimer <= 0){ f.combo = 0; f.wordIdx = 0; } }
    if(f.enjabGlow > 0) f.enjabGlow -= dt;

    if(f.state === 'ko'){
      f.vy += 1950*dt; f.y += f.vy*dt; f.x += f.vx*dt; f.vx *= 0.96;
      if(f.y >= FLOOR){ f.y = FLOOR; f.vy = 0; f.vx *= 0.8; }
      f.x = clamp(f.x, LEFT_WALL, RIGHT_WALL);
      return;
    }

    if(f.hitstun > 0) f.hitstun -= dt;
    if(f.invuln > 0)  f.invuln  -= dt;
    if(f.counter > 0) f.counter -= dt;
    if(f.rollT > 0){
      f.rollT -= dt;
      f.trail.push({ x:f.x, y:f.y, t:0.18 });
      if(f.rollT <= 0) f.vx = 0;
    }
    if(f.dashT > 0){
      f.dashT -= dt;
      f.vx = f.dashDir * 680;
      f.trail.push({ x:f.x, y:f.y, t:0.16 });
      if(f.dashT <= 0) f.vx *= 0.3;
    }
    if(f.buffTime > 0){
      f.buffTime -= dt;
      if(f.buffTime <= 0){ f.buffDmg = 1; f.buffSpeed = 1; f.buffColor = null; }
    }
    if(f.factionBuffT > 0) f.factionBuffT -= dt;
    if(f.armorT > 0) f.armorT = Math.max(0, f.armorT - dt);
    if(f.phoenixCoat > 0) f.phoenixCoat = Math.max(0, f.phoenixCoat - dt);
    if(f.burnT > 0){
      f.burnT -= dt;
      f.burnAcc = (f.burnAcc || 0) + dt;
      if(f.burnAcc >= 0.45){
        f.burnAcc = 0;
        if(f.hp > 1) f.hp = Math.max(1, f.hp - 1);
        spawnParticles(f.x, f.y - 120, 4, '#ff595e', 120, 0.35, '焰');
      }
    }
    if(!f.blocking && (f.guardHp || 100) < 100){
      const guardRate = f.char.movement === 'european' ? 18 : 12;
      f.guardHp = Math.min(100, (f.guardHp || 100) + guardRate * dt);
    }

    if(f.attack){
      const a = f.attack;
      a.t += dt;
      if(!a.fired && a.t >= a.startup){
        a.fired = true;
        if(a.onFire) a.onFire(f, o);
        else if(a.melee) sfx.whiff();
      }
      if(a.melee && !a.hit && a.t >= a.startup && a.t < a.startup + a.active){
        if(inMeleeRange(f, o, a.kind === 'sweep' ? 128 : a.m.range)){
          a.hit = true;
          const dmg = a.kind === 'sweep' ? 12 : a.m.dmg;
          const kb  = a.kind === 'sweep' ? 180 : a.m.kb;
          applyHit(f, o, dmg, kb, { stun: 0.34, isLow: a.isLow, launch: a.launch, moveObj: a.m });
        }
      }
      if(a.dash && a.fired){
        if(!a.dashHit && inMeleeRange(f, o, 110)){
          a.dashHit = true;
          applyHit(f, o, a.dashDmg, 280, { stun:0.46, launch:-240, showPoem:true, isSpecial:true, moveObj:a.m });
          spawnParticles(o.x, o.y - 110, 22, f.char.accentCol, 340, 0.55, '閃');
          shake(12, 0.25);
        }
        if(a.t > a.startup + a.dashTime) f.vx *= 0.5;
      }
      if(a.t >= a.startup + a.active + a.recovery) f.attack = null;
    }

    // Hold Back OR Hold Down (S) to block!
    const holdingBack = (f.facing > 0 && f.in.left) || (f.facing < 0 && f.in.right);
    const threatNear = o && (o.attack || projectiles.some(p => p.owner === o && Math.abs(p.x - f.x) < 230));
    const autoBackBlock = holdingBack && threatNear && f.onGround;

    if(f.hitstun > 0){
      f.vx *= Math.pow(0.02, dt); f.state = 'hit'; f.blocking = false; f.wasBlocking = false; f.crouching = false;
    } else if(f.rollT <= 0){
      f.crouching = f.in.down && f.onGround && !f.attack;
      const nowBlock = (f.in.block || autoBackBlock) && f.onGround && !f.attack;
      if(nowBlock && !f.wasBlocking) f.blockStartT = time;
      f.wasBlocking = nowBlock;
      f.blocking = nowBlock;

      if(!f.attack && f.dashT <= 0){
        let move = 0;
        if(!f.crouching && !f.in.block){
          if(f.in.left) move -= 1;
          if(f.in.right) move += 1;
        }
        const feverSpd = (currentStage.gimmickId === 'fever4am' && f.hp <= 40) ? 1.18 : 1;
        const beatOverSpd = (f.char.movement === 'beat' && f.hp <= 45) ? 1.15 : 1;
        const pianoSlow = (gState.pianoFreeze > 0) ? 0.62 : 1;
        const spd = 310 * f.buffSpeed * feverSpd * beatOverSpd * pianoSlow * (0.88 + f.char.stats[1]*0.06);
        if(f.onGround){
          if(move !== 0){ f.vx = move*spd; f.state = 'walk'; }
          else { f.vx *= Math.pow(0.001, dt); if(Math.abs(f.vx)<6) f.vx=0; f.state = f.blocking ? 'block' : 'idle'; }
        } else {
          if(move !== 0) f.vx = move*spd*0.88;
        }

        if(f.act.jump && f.onGround && !f.in.block){
          f.vy = currentStage.gimmickId === 'typhoon' ? -920 : -830;
          f.onGround = false; f.state = 'jump'; sfx.jump();
        }
      }

      if(f.act.roll) doRollOrBreak(f);
      else if(f.act.throw) doThrow(f, o);
      else if(f.act.striker) callStrikerOrBurst(f, o, f === p1);
      else if(f.act.super) doAttack(f, o, 'super');
      else if(f.act.special2 || (f.in.down && f.act.special)) doAttack(f, o, 'special2');
      else if(f.act.special) doAttack(f, o, 'special');
      else if(f.act.heavy && f.in.down && f.onGround) doAttack(f, o, 'sweep');
      else if(f.act.heavy) doAttack(f, o, 'heavy');
      else if(f.act.light) doAttack(f, o, 'light');
    }

    f.act.light = f.act.heavy = f.act.special = f.act.special2 = f.act.super = f.act.jump = f.act.throw = f.act.roll = f.act.striker = false;

    // Gravitational Aleph pull during Borges Super + Victoria wind breeze + Zero-G clockwork!
    if(superFX && superFX.pullCenter !== undefined && f === superFX.o && superFX.t < 1.1){
      f.x += Math.sign(superFX.pullCenter - f.x) * 260 * dt;
    }
    if(currentStage.gimmickId === 'typhoon' && f.hitstun <= 0 && f.rollT <= 0){
      f.x += (gState.windDir || 1) * 52 * dt;
    }
    if(f.portalCd > 0) f.portalCd -= dt;

    const grav = (gState.zeroG > 0) ? 1050 : (currentStage.gimmickId === 'typhoon' ? 1660 : 2020);
    f.vy += grav * dt;
    f.y  += f.vy * dt;
    f.x  += f.vx * dt;

    if(f.y >= FLOOR){
      if(!f.onGround){ sfx.land(); spawnParticles(f.x, FLOOR, 6, '#d9ccb8', 110, 0.25); }
      f.y = FLOOR; f.vy = 0; f.onGround = true;
      if(f.state === 'jump') f.state = 'idle';
    } else {
      f.onGround = false;
      if(f.state === 'idle' || f.state === 'walk') f.state = 'jump';
    }

    // Babel Stage Walkable Edge Mirror Portals!
    if(currentStage.gimmickId === 'mirrors' && f.portalCd <= 0 && !f.attack){
      if(f.x <= LEFT_WALL + 8 && f.in.left){
        f.x = RIGHT_WALL - 24; f.portalCd = 2.0; sfx.roll();
        spawnParticles(f.x, f.y - 100, 18, '#9bf6ff', 240, 0.45, '鏡');
        spawnPopup(f.x, f.y - 175, 'MIRROR WARP! 鏡門瞬移', '', '#9bf6ff', true);
      } else if(f.x >= RIGHT_WALL - 8 && f.in.right){
        f.x = LEFT_WALL + 24; f.portalCd = 2.0; sfx.roll();
        spawnParticles(f.x, f.y - 100, 18, '#9bf6ff', 240, 0.45, '鏡');
        spawnPopup(f.x, f.y - 175, 'MIRROR WARP! 鏡門瞬移', '', '#9bf6ff', true);
      }
    }

    f.x = clamp(f.x, LEFT_WALL, RIGHT_WALL);
    if(!f.attack && f.hitstun <= 0 && f.rollT <= 0 && Math.abs(o.x - f.x) > 14){
      f.facing = (o.x > f.x) ? 1 : -1;
    }

    if((f.attack && f.attack.dash && f.attack.fired) || f.buffTime > 0 || f.enjabGlow > 0){
      f.trail.push({ x:f.x, y:f.y, t:0.18 });
      if(f.trail.length > 7) f.trail.shift();
    }
    for(let i=f.trail.length-1; i>=0; i--){
      f.trail[i].t -= dt;
      if(f.trail[i].t <= 0) f.trail.splice(i, 1);
    }
  }

  function updateAI(f, o, dt){
    if(!o || f.state==='ko' || o.state==='ko' || f.hitstun>0 || f.rollT>0) return;
    f.aiTimer -= dt;
    const dist = Math.abs(o.x - f.x);
    const dir = (o.x > f.x) ? 1 : -1;
    const react = aiDiff === 'HARD' ? 0.14 : (aiDiff === 'EASY' ? 0.42 : 0.28);
    const aggro = aiDiff === 'HARD' ? 0.80 : (aiDiff === 'EASY' ? 0.32 : 0.52);

    if(f.aiTimer <= 0){
      f.aiTimer = react + Math.random()*0.14;
      const r = Math.random();

      if(o.attack && dist < 160 && Math.random() < aggro){
        f.aiPlan = Math.random() < 0.7 ? 'block' : 'roll';
      } else if(dist > 340){
        if(r < 0.25 && f.meter >= 100) f.aiPlan = 'super';
        else if(r < 0.52) f.aiPlan = 'special';
        else if(r < 0.65 && f.meter >= 40) f.aiPlan = 'striker';
        else f.aiPlan = 'approach';
      } else if(dist > 145){
        if(r < 0.22 && f.meter >= 100) f.aiPlan = 'super';
        else if(r < 0.45) f.aiPlan = Math.random()<0.5 ? 'special' : 'special2';
        else if(r < 0.58) f.aiPlan = 'jump';
        else f.aiPlan = 'approach';
      } else {
        if(o.blocking && r < 0.4) f.aiPlan = 'throw';
        else if(r < 0.30) f.aiPlan = 'light';
        else if(r < 0.52) f.aiPlan = 'heavy';
        else if(r < 0.65) f.aiPlan = 'sweep';
        else if(r < 0.80) f.aiPlan = Math.random()<0.5 ? 'special' : 'special2';
        else if(r < 0.90 && f.meter >= 100) f.aiPlan = 'super';
        else f.aiPlan = 'block';
      }
    }

    f.in.left = f.in.right = f.in.down = f.in.block = false;
    switch(f.aiPlan){
      case 'approach': f.in[dir>0?'right':'left'] = true; break;
      case 'jump':     if(f.onGround) f.act.jump = true; f.in[dir>0?'right':'left'] = true; break;
      case 'block':    f.in.block = true; f.in.down = true; break;
      case 'roll':     f.act.roll = true; f.aiPlan = 'light'; break;
      case 'throw':    f.act.throw = true; f.aiPlan = 'approach'; break;
      case 'striker':  f.act.striker = true; f.aiPlan = 'approach'; break;
      case 'light':    f.act.light = true; f.aiPlan = Math.random() < aggro ? 'heavy' : 'approach'; break;
      case 'heavy':    f.act.heavy = true; f.aiPlan = Math.random() < aggro ? 'special' : 'approach'; break;
      case 'sweep':    f.in.down = true; f.act.heavy = true; f.aiPlan = 'approach'; break;
      case 'special':  f.act.special = true; f.aiPlan = 'approach'; break;
      case 'special2': f.act.special2 = true; f.aiPlan = 'approach'; break;
      case 'super':    f.act.super = true; f.aiPlan = 'approach'; break;
    }
  }

  function updateProjectilesAndHazards(dt){
    for(let i=projectiles.length-1; i>=0; i--){
      const p = projectiles[i];
      p.life -= dt;
      if(p.boomerang) p.vx += p.accel*dt;
      if(p.waveMove) p.vy = Math.sin(time*18 + i)*150;
      if(p.spiral) p.vy = Math.sin(time*14 + (p.spiralPhase || 0)) * 270;
      if(p.splitT > 0){
        p.splitT -= dt;
        if(p.splitT <= 0){
          [-1, 0, 1].forEach(k => {
            projectiles.push({
              vfxKey: p.vfxKey, shape:'prism', x:p.x, y:p.y, vx:p.vx*1.05, vy:k*165,
              dmg:Math.max(4, Math.ceil(p.dmg*0.48)), r:Math.max(14, p.r*0.72), color:p.color,
              glyph:p.glyph, owner:p.owner, life:1.25, spin:14, moveObj:p.moveObj
            });
          });
          spawnParticles(p.x, p.y, 12, p.color, 240, 0.35, p.glyph || '✦');
          projectiles.splice(i, 1);
          continue;
        }
      }
      const target = (p.owner === p1) ? p2 : ((p.owner === p2) ? p1 : null);
      if(p.homing && target && target.state !== 'ko'){
        const dx = target.x - p.x, dy = (target.y - 115) - p.y;
        const dist = Math.hypot(dx, dy) || 1;
        p.vx += (dx / dist) * 1150 * dt;
        p.vy += (dy / dist) * 1150 * dt;
        const spd = Math.hypot(p.vx, p.vy);
        if(spd > 620){ p.vx *= 620/spd; p.vy *= 620/spd; }
      }
      if(currentStage.gimmickId === 'typhoon'){
        p.vx += (gState.windDir || 1) * 180 * dt;
      }
      p.vy += (p.g || 0)*dt;
      p.x += p.vx*dt; p.y += p.vy*dt;
      if(p.bounce && p.y >= FLOOR - p.r){ p.y = FLOOR - p.r; p.vy = -Math.abs(p.vy)*0.78; sfx.land(); }
      if(p.spin) p.rot = (p.rot || 0) + p.spin*dt;
      if(p.grow) p.r += 16*dt;

      // Babel Stage Mirror Portals! Reflect & accelerate projectiles!
      if(currentStage.gimmickId === 'mirrors' && !p.reflected && p.owner){
        if(p.x < 110 || p.x > W - 110){
          p.vx = -p.vx * 1.22; p.reflected = true; p.owner = (p.owner === p1) ? p2 : p1;
          spawnParticles(p.x, p.y, 12, '#9bf6ff', 220, 0.4, '鏡');
          sfx.block();
        }
      }

      const targets = target ? [target] : [p1, p2].filter(Boolean);
      let consumed = false;
      for(const tg of targets){
        if(tg && tg.state !== 'ko' && Math.abs(p.x - tg.x) < 48 + p.r && Math.abs(p.y - (tg.y - 125)) < 115){
          if(p.owner){
            applyHit(p.owner, tg, p.dmg, 185, { stun:0.38, showPoem:true, isSpecial:true, moveObj:p.moveObj });
          } else {
            tg.hp = clamp(tg.hp - p.dmg, 1, tg.maxHp);
            spawnSpark(tg.x, tg.y - 120, '#ff9f43', false, false);
            spawnPopup(tg.x, tg.y - 210, 'SOLAR BEAM -' + p.dmg, '太陽石射線！', '#ff9f43', false);
          }
          if(p.slow){ tg.buffSpeed = 0.62; tg.buffTime = Math.max(tg.buffTime, 2.2); tg.buffColor = '#9fd8ff'; }
          spawnParticles(p.x, p.y, 18, p.color, 290, 0.5, p.glyph || '✦');
          projectiles.splice(i, 1);
          consumed = true;
          break;
        }
      }
      if(consumed) continue;
      if(p.life <= 0 || p.x < -80 || p.x > W + 80 || p.y > FLOOR + 55) projectiles.splice(i, 1);
    }

    // Projectile vs Projectile VERSE CLASH!
    for(let i = projectiles.length - 1; i >= 0; i--){
      const a = projectiles[i]; if(!a) continue;
      for(let j = i - 1; j >= 0; j--){
        const b = projectiles[j]; if(!b || !a.owner || !b.owner || a.owner === b.owner) continue;
        if(Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 22){
          const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
          spawnSpark(cx, cy, '#ffd166', true, true);
          spawnParticles(cx, cy, 24, '#ffd166', 320, 0.55, '鋒');
          spawnPopup(cx, cy - 60, 'VERSE CLASH! +15% POW', '詩行交鋒抵銷！', '#ffd166', true);
          if(a.owner) a.owner.meter = Math.min(100, a.owner.meter + 15);
          if(b.owner) b.owner.meter = Math.min(100, b.owner.meter + 15);
          if(museOrbs.length < 3){
            museOrbs.push({ tpl: D.MUSE_ORBS[0], x: clamp(cx, 180, W-180), baseY: FLOOR - 115, y: FLOOR - 115, t: 0, life: 10 });
          }
          hitStop = Math.max(hitStop, 0.12); sfx.block(); shake(10, 0.22);
          projectiles.splice(i, 1);
          projectiles.splice(j, 1);
          i--;
          break;
        }
      }
    }

    for(let i=hazards.length-1; i>=0; i--){
      const h = hazards[i];
      h.t += dt; h.life -= dt;
      if(h.cd > 0) h.cd -= dt;
      const target = h.owner ? ((h.owner === p1) ? p2 : p1) : null;

      if(h.type === 'pillar'){
        if(h.t > 0.14 && !h.hit){
          const checkList = target ? [target] : [p1, p2].filter(Boolean);
          for(const tg of checkList){
            if(tg.state !== 'ko' && Math.abs(tg.x - h.x) < 88){
              h.hit = true;
              if(h.owner){
                applyHit(h.owner, tg, h.dmg, 280, { unblockable:true, stun:0.75, launch:-450, showPoem:true, isSpecial:true, fromStage:h.fromStage, moveObj:h.moveObj });
              } else {
                tg.hp = clamp(tg.hp - h.dmg, 1, tg.maxHp);
                tg.vy = -440; tg.onGround = false; tg.hitstun = Math.max(tg.hitstun, 0.45);
                spawnPopup(tg.x, tg.y - 210, 'PEAT ERUPTION! -' + h.dmg, '泥炭地脈爆擊！', '#e0b370', false);
              }
              spawnParticles(h.x, FLOOR, 30, h.color, 380, 0.9, '巔');
              shake(16, 0.4);
              break;
            }
          }
        }
      } else if(h.type === 'wall'){
        const checkList = target ? [target] : [p1, p2].filter(Boolean);
        if(h.cd <= 0){
          for(const tg of checkList){
            if(tg.state !== 'ko' && Math.abs(tg.x - h.x) < 58){
              h.cd = 0.55;
              if(h.owner){
                applyHit(h.owner, tg, h.dmg, 160, { stun:0.25, isSpecial:true, moveObj:h.moveObj });
              } else {
                tg.hp = clamp(tg.hp - h.dmg, 1, tg.maxHp);
                tg.hitstun = Math.max(tg.hitstun, 0.25);
                tg.vx = Math.sign(tg.x - h.x || 1) * 160;
                spawnParticles(tg.x, tg.y - 120, 10, h.color || '#b8b8ff', 220, 0.4, '碑');
                spawnPopup(tg.x, tg.y - 210, 'MONOLITH! -' + h.dmg, '超現實墨碑震盪！', '#d5b8ff', false);
              }
              break;
            }
          }
        }
      } else if(h.type === 'bog'){
        if(target && Math.abs(target.x - h.x) < 96 && target.onGround && h.cd <= 0 && target.state !== 'ko'){
          h.cd = 0.6;
          target.hp = Math.max(0, target.hp - h.dmg);
          spawnParticles(target.x, FLOOR - 8, 6, h.color, 110, 0.35, '泥');
          checkKO(target, h.owner);
        }
        if(target && Math.abs(target.x - h.x) < 96) target.buffSpeed = Math.min(target.buffSpeed, 0.66);
      }
      if(h.life <= 0) hazards.splice(i, 1);
    }

    if(striker){
      striker.t += dt;
      striker.x += striker.vx*dt; striker.y += striker.vy*dt;
      if(striker.y >= FLOOR){
        striker.y = FLOOR; striker.vy = 0; striker.vx = 0;
        if(striker.phase === 'enter'){
          striker.phase = 'attack';
          const dummy = { char: striker.char, x: striker.x, y: striker.y, facing: striker.facing, hp:100, maxHp:100, vx:0, buffDmg:1, buffSpeed:1, combo:0, wordIdx:0, meter:0 };
          const sp = buildSpecialAction(dummy, striker.target, striker.char.moves.special);
          if(sp.onFire) sp.onFire(dummy, striker.target);
          if(Math.abs(striker.target.x - striker.x) < 175){
            applyHit(striker.owner, striker.target, 12, 260, { stun:0.5, launch:-300, showPoem:true, moveObj: striker.char.moves.special });
          }
          spawnParticles(striker.x, striker.y - 100, 28, striker.char.accentCol, 340, 0.65, '援');
        }
      }
      if(striker.t > 1.05) striker = null;
    }
  }

  function updateParticles(dt){
    for(let i=particles.length-1; i>=0; i--){
      const p = particles[i];
      p.life -= dt; p.vy += 880*dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vx *= Math.pow(0.22, dt);
      if(p.life <= 0 || p.y > FLOOR + 35) particles.splice(i, 1);
    }
    for(let i=popups.length-1; i>=0; i--){
      const pp = popups[i];
      pp.life -= dt; pp.y += pp.vy*dt; pp.vy *= 0.92;
      if(pp.life <= 0) popups.splice(i, 1);
    }
    for(let i=hitSparks.length-1; i>=0; i--){
      hitSparks[i].t += dt;
      if(hitSparks[i].t >= hitSparks[i].dur) hitSparks.splice(i, 1);
    }
    for(let i=moveEffects.length-1; i>=0; i--){
      moveEffects[i].t += dt;
      if(moveEffects[i].t >= moveEffects[i].dur) moveEffects.splice(i, 1);
    }
    if(superFX){ superFX.t += dt; if(superFX.t >= superFX.dur) superFX = null; }
  }

  function activeThemeForScene(){
    if(scene === 'title') return 'arcade';
    if(scene !== 'fight' || !p1) return 'charselect';
    if((p2 && p2.char.id === 'borges') || (gameMode === 'tower' && towerFloor >= 5)) return 'babel_boss';
    return themeForChar(p1.char.id);
  }

  // === MAIN UPDATE LOOP ===
  function update(dt){
    time += dt;
    const lowHp = p1 && p2 && (p1.hp < 30 || p2.hp < 30 || gState.climaxTriggered) && scene === 'fight';
    SND.updateBGM(dt, lowHp, activeThemeForScene());

    if(isTouchDevice && !touchManualOverride){
      const shouldShow = (scene === 'fight' && fightPhase !== 'over');
      if(touchPad.classList.contains('hidden') === shouldShow) setTouchPadVisible(shouldShow);
    }
    coverTimer += dt;
    if(coverTimer > 5.5){ coverTimer = 0; coverIdx = (coverIdx + 1) % D.CHARS.length; }
    if(shakeT > 0){ shakeT -= dt; if(shakeT <= 0) shakeMag = 0; }
    if(announce.t > 0) announce.t -= dt;
    if(poemCard){ poemCard.t -= dt; if(poemCard.t <= 0) poemCard = null; }
    if(affinityBanner){ affinityBanner.t -= dt; if(affinityBanner.t <= 0) affinityBanner = null; }
    if(factionBanner){ factionBanner.t -= dt; if(factionBanner.t <= 0) factionBanner = null; }
    if(cine){
      cine.t -= dt; cine.age = (cine.age||0) + dt;
      for(const b of cine.burst||[]){ b.x+=b.vx*dt; b.y+=b.vy*dt; b.vy+=340*dt; b.vx*=0.985; b.life-=dt; b.rot+=dt*4; }
      if(cine.age > 0.45 && (pressed['KeyJ']||pressed['KeyK']||pressed['KeyL']||pressed['Space']||pressed['Enter'])) cine.t = Math.min(cine.t, 0.18);
      if(cine.t <= 0) cine = null;
    }

    if(!modalOverlay.classList.contains('hidden')){
      for(const k in pressed) delete pressed[k];
      return;
    }

    if(scene === 'loading'){
      if(loadingGate){
        loadingGate.t += dt;
        const ready = loadingGate.imgs.every(im => im.complete && im.naturalWidth > 0);
        if(ready || loadingGate.t > 4){
          const args = loadingGate.args;
          loadingGate = null;
          loadingBypass = true; // proceed even if some art timed out (silhouette fallback)
          startMatch(args[0], args[1], args[2], args[3]);
        }
      } else scene = 'title';
      for(const k in pressed) delete pressed[k];
      return;
    }

    if(scene === 'title'){
      if(pressed['ArrowRight'] || pressed['KeyD']){ coverIdx = (coverIdx+1)%D.CHARS.length; coverTimer=0; sfx.move(); }
      if(pressed['ArrowLeft']  || pressed['KeyA']){ coverIdx = (coverIdx+D.CHARS.length-1)%D.CHARS.length; coverTimer=0; sfx.move(); }
      if(pressed['Enter'] || pressed['Space']){
        sfx.select(); gameMode = 'team3v3'; p1Team = []; p2Team = []; enterCharacterSelect();
      }
      if(pressed['KeyC']){ sfx.select(); scene = 'codex'; codexIdx = coverIdx; }
      if(pressed['KeyV']){ sfx.select(); scene = 'vault'; vaultPage = 0; }
      if(pressed['KeyG']){ sfx.select(); mapReturn = 'title'; scene = 'worldMap'; }
      for(const k in pressed) delete pressed[k];
      return;
    }

    if(scene === 'vault'){
      if(pressed['Escape'] || pressed['KeyV']){ sfx.select(); scene = 'title'; }
      if(pressed['Tab'] || pressed['KeyQ']){ vaultTab = vaultTab === 'verses' ? 'upgrades' : 'verses'; vaultPage = 0; sfx.move(); }
      if(pressed['ArrowRight'] || pressed['KeyD']){ vaultPage++; sfx.move(); }
      if(pressed['ArrowLeft']  || pressed['KeyA']){ vaultPage = Math.max(0, vaultPage - 1); sfx.move(); }
      for(const k in pressed) delete pressed[k];
      return;
    }

    if(scene === 'codex'){
      if(pressed['Escape'] || pressed['KeyC']){ sfx.select(); scene = 'title'; }
      if(pressed['Tab'] || pressed['KeyQ']){
        codexTab = codexTab === 'profile' ? 'moves' : (codexTab === 'moves' ? 'stage' : 'profile');
        sfx.move();
      }
      if(pressed['ArrowRight'] || pressed['KeyD']){ codexIdx = (codexIdx + 1) % D.CHARS.length; sfx.move(); }
      if(pressed['ArrowLeft']  || pressed['KeyA']){ codexIdx = (codexIdx + D.CHARS.length - 1) % D.CHARS.length; sfx.move(); }
      for(const k in pressed) delete pressed[k];
      return;
    }

    if(scene === 'worldMap'){
      if(pressed['ArrowRight'] || pressed['KeyD']){ mapEra = Math.min(MAP_PERIODS.length - 1, mapEra + 1); sfx.move(); }
      if(pressed['ArrowLeft'] || pressed['KeyA']){ mapEra = Math.max(0, mapEra - 1); sfx.move(); }
      if(pressed['ArrowDown'] || pressed['KeyS'] || pressed['ArrowUp'] || pressed['KeyW']){
        const dir = (pressed['ArrowDown'] || pressed['KeyS']) ? 1 : -1;
        const ri = MAP_REGIONS.findIndex(r => r.id === mapRegion);
        mapRegion = MAP_REGIONS[(ri + dir + MAP_REGIONS.length) % MAP_REGIONS.length].id;
        sfx.move();
      }
      if(pressed['Escape']){ scene = mapReturn; sfx.select(); }
      if((pressed['Enter'] || pressed['Space']) && mapSel) chooseFromMap(mapSel);
      for(const k in pressed) delete pressed[k];
      return;
    }
    if(scene === 'select'){
      const list = filteredChars();
      cursor = clamp(cursor, 0, Math.max(0, list.length - 1));
      const totalPages = Math.max(1, Math.ceil(list.length / 24));
      selectPage = clamp(selectPage, 0, totalPages - 1);
      const COLS = 6;
      if(pressed['BracketRight'] || pressed['PageDown']){ selectPage = (selectPage + 1) % totalPages; cursor = selectPage * 24; sfx.move(); }
      if(pressed['BracketLeft']  || pressed['PageUp']){ selectPage = (selectPage + totalPages - 1) % totalPages; cursor = selectPage * 24; sfx.move(); }
      if(pressed['ArrowRight'] || pressed['KeyD']){ cursor = (cursor + 1) % list.length; selectPage = Math.floor(cursor / 24); sfx.move(); }
      if(pressed['ArrowLeft']  || pressed['KeyA']){ cursor = (cursor + list.length - 1) % list.length; selectPage = Math.floor(cursor / 24); sfx.move(); }
      if(pressed['ArrowDown']  || pressed['KeyS']){ cursor = (cursor + COLS) % list.length; selectPage = Math.floor(cursor / 24); sfx.move(); }
      if(pressed['ArrowUp']    || pressed['KeyW']){ cursor = (cursor + list.length - COLS) % list.length; selectPage = Math.floor(cursor / 24); sfx.move(); }
      if((pressed['Enter'] || pressed['Space'] || pressed[KEYBINDS.p1.light] || pressed[KEYBINDS.p2.light]) && list[cursor]) pickPoetFromSelect(list[cursor]);
      if(pressed['Escape']){
        if(p2Team.length > 0){ p2Team.pop(); sfx.deny(); }
        else if(p1Team.length > 0){ p1Team.pop(); sfx.deny(); }
        else { scene = 'title'; sfx.select(); }
      }
      for(const k in pressed) delete pressed[k];
      return;
    }

    if(scene === 'stageSelect'){
      const COLS = 4;
      const sList = filteredStageIndices();
      let sPos = Math.max(0, sList.indexOf(stageCursor));
      if(pressed['ArrowRight'] || pressed['KeyD']){ sPos = (sPos + 1) % sList.length; sfx.move(); }
      if(pressed['ArrowLeft']  || pressed['KeyA']){ sPos = (sPos + sList.length - 1) % sList.length; sfx.move(); }
      if(pressed['ArrowDown']  || pressed['KeyS']){ sPos = (sPos + COLS) % sList.length; sfx.move(); }
      if(pressed['ArrowUp']    || pressed['KeyW']){ sPos = (sPos + sList.length - COLS) % sList.length; sfx.move(); }
      if(sList[sPos] !== undefined) stageCursor = sList[sPos];
      stagePage = Math.floor(sPos / 12);
      if(pressed['Enter'] || pressed['Space'] || pressed[KEYBINDS.p1.light] || pressed[KEYBINDS.p2.light]){
        sfx.select(); revealStage(D.STAGES[stageCursor]);
        startMatch(p1Team, p2Team, stageCursor, gameMode);
      }
      if(pressed['Escape']){ scene = 'select'; p1Team.pop(); sfx.select(); }
      for(const k in pressed) delete pressed[k];
      return;
    }

    if(scene === 'fight'){
      if(paused){
        for(const k in pressed) delete pressed[k];
        return;
      }
      if(hitStop > 0){
        hitStop -= dt; updateParticles(dt*0.25);
        for(const k in pressed) delete pressed[k];
        return;
      }

      if(fightPhase === 'intro'){
        phaseTimer -= dt;
        if(phaseTimer <= 0.85 && !p1.introDone){
          p1.introDone = p2.introDone = true;
          ann('POETIC DUEL · BEGIN!', 0.85, currentStage.gimmick.split('(')[0]);
          sfx.annVoice('fight'); sfx.select();
        }
        if(phaseTimer <= 0) fightPhase = 'fight';
      } else if(fightPhase === 'fight'){
        roundTimer -= dt;
        if(roundTimer <= 35 && !gState.climaxTriggered){
          gState.climaxTriggered = true;
          ann('FINAL STANZA CLIMAX!', 1.25, '終章高潮 · +30% 集氣與靈感加快！');
          spawnMuseOrb();
          sfx.round();
        }
        if(roundTimer <= 0){
          if(Math.abs(p1.hp - p2.hp) < 0.5 && !gState.suddenDeath){
            gState.suddenDeath = true;
            roundTimer = 12;
            p1.meter = 100; p2.meter = 100;
            ann('SUDDEN DEATH VERSE! +12s', 1.5, '平局延長戰 · 雙方 MAX 氣滿！');
            sfx.annVoice('sudden_death');
            sfx.super();
          } else {
            roundTimer = 0;
            koWinner = (p1.hp >= p2.hp) ? p1 : p2;
            fightPhase = 'ko'; phaseTimer = 1.8;
            ann('TIME OVER · 詩鐘已盡', 1.6);
            sfx.annVoice('time');
          }
        }
      } else if(fightPhase === 'ko'){
        phaseTimer -= dt;
        if(phaseTimer <= 0){
          if(gameMode === 'tower'){
            if(koWinner === p1){
              const healAmt = 14 + (towerRelics.includes('camellia') ? 10 : 0);
              towerCarryHp = Math.min(towerMaxHp, Math.max(20, Math.round(p1.hp + healAmt)));
              towerClearedReward = awardMatchEnd(true, true);
              towerRelicChoices = pickTowerRelicChoices();
              matchWinner = p1;
              fightPhase = 'over';
              sfx.annVoice('you_win');
            } else {
              towerClearedReward = awardMatchEnd(false, true);
              matchWinner = p2;
              fightPhase = 'over';
              sfx.annVoice('you_lose');
            }
          } else if(gameMode === 'team3v3'){
            if(koWinner === p1) p2Idx++; else p1Idx++;
            if(p1Idx >= p1Team.length || p2Idx >= p2Team.length){
              matchWinner = (p2Idx >= p2Team.length) ? p1 : p2;
              towerClearedReward = awardMatchEnd(matchWinner === p1, false);
              fightPhase = 'over';
              sfx.annVoice(matchWinner === p1 ? 'you_win' : 'you_lose');
            } else { round++; spawnActiveFighters(); }
          } else {
            if(koWinner === p1) p1Wins++; else p2Wins++;
            if(p1Wins >= 2 || p2Wins >= 2){
              if(gameMode === 'arcade1v1' && p1Wins >= 2 && arcadeStageNum < 3){
                arcadeStageNum++;
                round = 1; p1Wins = 0; p2Wins = 0;
                buildArcadeOpponent(arcadeStageNum);
              } else {
                matchWinner = (p1Wins >= 2) ? p1 : p2;
                towerClearedReward = awardMatchEnd(matchWinner === p1, false);
                fightPhase = 'over';
                sfx.annVoice(matchWinner === p1 ? 'you_win' : 'you_lose');
              }
            } else { round++; spawnActiveFighters(); }
          }
        }
      } else if(fightPhase === 'over'){
        if(pressed['Escape']){ scene = 'title'; sfx.select(); }
        else if(pressed['Enter'] || pressed['Space']){
          if(gameMode === 'tower' && matchWinner === p1 && towerRelicChoices && towerRelicChoices.length){
            const rel = towerRelicChoices[0];
            if(!towerRelics.includes(rel.id)) towerRelics.push(rel.id);
            if(rel.id === 'camellia'){ towerMaxHp += 10; towerCarryHp = Math.min(towerMaxHp, towerCarryHp + 28); }
            sfx.super();
            startTowerFloor(towerFloor + 1);
          } else {
            scene = 'title'; sfx.select();
          }
        }
      }

      const sdt = cine ? dt*0.16 : dt;

      if(fightPhase === 'fight' && p1.state !== 'ko'){
        p1.in.left  = !!keys[KEYBINDS.p1.left];
        p1.in.right = !!keys[KEYBINDS.p1.right];
        p1.in.down  = !!keys[KEYBINDS.p1.down];
        p1.in.block = !!keys[KEYBINDS.p1.down];
        if(pressed[KEYBINDS.p1.jump]) p1.act.jump = true;
        if(pressed[KEYBINDS.p1.light]) p1.act.light = true;
        if(pressed[KEYBINDS.p1.heavy]) p1.act.heavy = true;
        if(pressed[KEYBINDS.p1.special]) p1.act.special = true;
        if(pressed[KEYBINDS.p1.special2]) p1.act.special2 = true;
        if(pressed[KEYBINDS.p1.throw]) p1.act.throw = true;
        if(pressed[KEYBINDS.p1.roll]) p1.act.roll = true;
        if(pressed[KEYBINDS.p1.striker]) p1.act.striker = true;
        if(pressed[KEYBINDS.p1.super]) p1.act.super = true;
      } else { p1.in.left = p1.in.right = p1.in.down = p1.in.block = false; }

      if(fightPhase === 'fight' && p2.state !== 'ko'){
        if(vsHuman){
          p2.in.left  = p2Down('left');
          p2.in.right = p2Down('right');
          p2.in.down  = p2Down('down');
          p2.in.block = p2Down('down');
          if(p2Pressed('jump')) p2.act.jump = true;
          if(p2Pressed('light')) p2.act.light = true;
          if(p2Pressed('heavy')) p2.act.heavy = true;
          if(p2Pressed('special')) p2.act.special = true;
          if(p2Pressed('special2')) p2.act.special2 = true;
          if(p2Pressed('throw')) p2.act.throw = true;
          if(p2Pressed('roll')) p2.act.roll = true;
          if(p2Pressed('striker')) p2.act.striker = true;
          if(p2Pressed('super')) p2.act.super = true;
        } else {
          updateAI(p2, p1, sdt);
        }
      }

      updateFighter(p1, p2, sdt);
      updateFighter(p2, p1, sdt);
      updateStageGimmick(sdt);

      // Simultaneous Melee Poem Clash!
      if(p1.attack && p2.attack && p1.attack.melee && p2.attack.melee && !p1.attack.hit && !p2.attack.hit &&
         p1.attack.t >= p1.attack.startup && p2.attack.t >= p2.attack.startup && Math.abs(p1.x - p2.x) < 118){
        p1.attack.hit = true; p2.attack.hit = true;
        p1.vx = -p1.facing * 260; p2.vx = -p2.facing * 260;
        p1.meter = Math.min(100, p1.meter + 12); p2.meter = Math.min(100, p2.meter + 12);
        const mx = (p1.x + p2.x) / 2;
        spawnSpark(mx, FLOOR - 135, '#ffd166', true, true);
        spawnPopup(mx, FLOOR - 235, 'MELEE CLASH! +12% POW', '兵刃詩行交鋒！', '#ffd166', true);
        hitStop = 0.14; sfx.block(); shake(10, 0.22);
      }

      // Pushbox collision
      if(p1.state !== 'ko' && p2.state !== 'ko' && p1.rollT <= 0 && p2.rollT <= 0){
        const dx = p2.x - p1.x, minD = 68;
        if(Math.abs(dx) < minD){
          const push = (minD - Math.abs(dx)) / 2 * Math.sign(dx || 1);
          p1.x = clamp(p1.x - push, LEFT_WALL, RIGHT_WALL);
          p2.x = clamp(p2.x + push, LEFT_WALL, RIGHT_WALL);
        }
      }

      updateProjectilesAndHazards(sdt);
      updateParticles(dt);
      for(const k in pressed) delete pressed[k];
    }
  }

  function pickPoetFromSelect(chosen){
    if(!chosen) return;
    if(!isPoetUnlocked(chosen)){ sfx.deny(); return; }
    const manualP2 = vsHuman || cpuPickMode === 'manual';
    if(gameMode === 'team3v3'){
      if(p1Team.length < 3){
        if(p1Team.includes(chosen.id)){ sfx.deny(); return; }
        p1Team.push(chosen.id);
        sfx.select(); sayPoetName(chosen);
        if(p1Team.length === 3 && !manualP2){
          p2Team = [];
          const leadOpp = previewOpponent();
          if(leadOpp && !p1Team.includes(leadOpp.id)) p2Team.push(leadOpp.id);
          const pool = D.CHARS.filter(c => isPoetUnlocked(c) && !p1Team.includes(c.id) && !p2Team.includes(c.id)).map(c => c.id);
          while(p2Team.length < 3 && pool.length > 0){
            p2Team.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
          }
          stageCursor = D.charById(p1Team[0]).homeStage || 0;
          stagePage = Math.floor(stageCursor / 12);
          scene = 'stageSelect';
        }
      } else if(manualP2 && p2Team.length < 3){
        if(p2Team.includes(chosen.id)){ sfx.deny(); return; }
        p2Team.push(chosen.id);
        sfx.select(); sayPoetName(chosen);
        if(p2Team.length === 3){
          stageCursor = D.charById(p1Team[0]).homeStage || 0;
          stagePage = Math.floor(stageCursor / 12);
          scene = 'stageSelect';
        }
      }
    } else if(gameMode === 'arcade1v1'){
      if(p1Team.length === 0){
        p1Team = [chosen.id];
        arcadeStageNum = 0;
        sfx.select(); sayPoetName(chosen);
        if(!manualP2){
          buildArcadeOpponent(0);
        }
      } else if(manualP2){
        p2Team = [chosen.id];
        sfx.select(); sayPoetName(chosen);
        stageCursor = D.charById(p1Team[0]).homeStage || 0;
        stagePage = Math.floor(stageCursor / 12);
        scene = 'stageSelect';
      }
    } else if(gameMode === 'tower'){
      p1Team = [chosen.id];
      const rank = getMasteryRank(chosen.id);
      towerMaxHp = 100 + rank.hpBonus;
      towerCarryHp = towerMaxHp;
      towerRelics = [];
      sfx.select(); sayPoetName(chosen);
      startTowerFloor(1);
    } else {
      // Quick 1v1
      if(p1Team.length === 0){
        p1Team = [chosen.id]; sfx.select(); sayPoetName(chosen);
        if(!manualP2){
          let opp = previewOpponent();
          if(opp.id === chosen.id) opp = rerollPreviewOpponent([chosen.id]);
          p2Team = [opp.id];
          stageCursor = chosen.homeStage || 0;
          stagePage = Math.floor(stageCursor / 12);
          scene = 'stageSelect';
        }
      } else {
        p2Team = [chosen.id]; sfx.select(); sayPoetName(chosen);
        stageCursor = D.charById(p1Team[0]).homeStage || 0;
        stagePage = Math.floor(stageCursor / 12);
        scene = 'stageSelect';
      }
    }
  }

  // === UI DRAWING HELPERS ===
  function addBtn(x, y, w, h, label, sub, col, onClick, active, lightBg){
    const hovered = mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
    hitBoxes.push({ x, y, w, h, onClick });
    ctx.save();
    ctx.fillStyle = lightBg
      ? (active ? '#4a2f16' : (hovered ? 'rgba(255,252,240,0.96)' : 'rgba(255,248,230,0.88)'))
      : (active ? 'rgba(255, 190, 60, 0.25)' : (hovered ? 'rgba(255, 255, 255, 0.16)' : 'rgba(11, 17, 36, 0.88)'));
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = hovered || active ? '#ffd166' : (col || 'rgba(255,255,255,0.28)');
    ctx.lineWidth = hovered || active ? 3 : 2;
    ctx.stroke();

    const labelFont = (h <= 30 ? 'bold 14px ' : (h <= 42 ? 'bold 16px ' : 'bold 18px ')) + '"Segoe UI", "Noto Sans TC", sans-serif';
    drawFittedText(label, x + w/2, y + (sub ? Math.min(h*0.44, h - 17) : h*0.62), w - 12, labelFont,
      lightBg ? (active ? '#ffe8a3' : '#3a2a18') : (hovered || active ? '#ffd166' : '#ffffff'), 'center', 9);
    if(sub){
      drawFittedText(sub, x + w/2, y + h - 5, w - 12, '12.5px "Segoe UI", "Noto Sans TC", sans-serif',
        lightBg ? (active ? '#f5d9a8' : '#6b543a') : '#a8b8d0', 'center', 9);
    }
    ctx.restore();
  }

  function drawPanel(x, y, w, h, bg, border){
    ctx.save();
    ctx.fillStyle = bg || 'rgba(10, 15, 32, 0.88)';
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
    ctx.strokeStyle = border || 'rgba(255, 194, 71, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }

  function drawOutlinedText(txt, x, y, font, fill, stroke, align, maxW){
    ctx.save();
    if(maxW){
      const m = font.match(/(\d+(?:\.\d+)?)px/);
      if(m){
        let size = parseFloat(m[1]); ctx.font = font;
        while(size > 10 && ctx.measureText(txt).width > maxW){
          size -= 0.5; font = font.replace(m[0], size + 'px'); ctx.font = font;
        }
      }
    }
    ctx.font = font; ctx.textAlign = align || 'left';
    ctx.strokeStyle = stroke || '#000';
    const fsMatch = /([0-9.]+)px/.exec(font || '');
    ctx.lineWidth = Math.max(5, (fsMatch ? parseFloat(fsMatch[1]) : 20) * 0.11); ctx.lineJoin = 'round';
    ctx.strokeText(txt, x, y);
    ctx.fillStyle = fill || '#fff';
    ctx.fillText(txt, x, y);
    ctx.restore();
  }

  // === SCENE RENDERERS ===
  function renderTitle(){
    const feat = D.CHARS[coverIdx];
    const stg = D.STAGES[feat.homeStage || 0];
    STAGES_API.drawStage(ctx, stg, time, gState);

    // Showcase poet standing dynamically on right side
    const demo = { char: feat, x: 965, y: FLOOR, facing: -1, state:'idle', anim:time, crouching:false, blocking:false, attack:null, buffTime:0, counter:0, enjabGlow:0, rollT:0, hitstun:0, trail:[], onGround:true };
    SPRITES.drawFighter(ctx, demo, time, FLOOR);

    // Cinematic dark vignette over left side only so right stage & fighter shine vividly
    const vg = ctx.createLinearGradient(0, 0, W, 0);
    vg.addColorStop(0, 'rgba(6, 9, 22, 0.92)');
    vg.addColorStop(0.57, 'rgba(6, 9, 22, 0.66)');
    vg.addColorStop(0.78, 'rgba(6, 9, 22, 0)');
    vg.addColorStop(1, 'rgba(6, 9, 22, 0)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

    // Top-Right Persistent Save Profile Ribbon
    const verseCnt = Object.keys(SAVE.verses || {}).length;
    const unlCnt = D.CHARS.filter(c => c.unlockReq && isPoetUnlocked(c)).length;
    drawPanel(782, 16, 474, 40, 'rgba(8, 13, 28, 0.88)', '#ffd166');
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd166'; ctx.font = 'bold 14.5px "Segoe UI", "Noto Sans TC", sans-serif';
    ctx.fillText(`墨韻 INK: ${SAVE.ink}  |  詩句: ${verseCnt}  |  詩塔: ${SAVE.bestTower || 0}F  |  全 ${D.CHARS.length} 詩人開放`, 1019, 41);

    // Title Logo
    drawOutlinedText('THE KING OF POETS', 56, 86, 'italic 900 54px "Impact", "Segoe UI", sans-serif', '#ffd166', '#050710');
    drawOutlinedText(`當代詩皇爭霸戰 · ${D.CHARS.length} POETS & ${D.STAGES.length} STAGES`, 58, 120, 'bold 17.5px "Segoe UI", "Noto Sans TC", sans-serif', '#5ce1e6', '#050710');

    // Mode Buttons (2 Rows x 3 Columns, crisp & spacious!)
    addBtn(56, 142, 208, 58, '3v3 KOF TEAM', '三人接力 · 隊友援護 [ENTER]', '#ffd166', ()=>{
      sfx.select(); gameMode='team3v3'; p1Team=[]; p2Team=[]; enterCharacterSelect();
    }, true);
    addBtn(276, 142, 208, 58, '1P ARCADE', '單人街機四戰 · 挑戰詩皇', '#ff9f43', ()=>{
      sfx.select(); gameMode='arcade1v1'; vsHuman=false; syncTopBar(); p1Team=[]; p2Team=[]; enterCharacterSelect();
    });
    addBtn(496, 142, 218, 58, 'ENDLESS TOWER · 詩塔', '無盡爬塔 · 詩魔聖物加成', '#ff6b9d', ()=>{
      sfx.select(); gameMode='tower'; vsHuman=false; syncTopBar(); p1Team=[]; p2Team=[]; enterCharacterSelect();
    });

    addBtn(56, 210, 208, 54, 'QUICK 1v1 VERSUS', vsHuman ? '1P vs 2P 雙人同機對決' : '1P vs CPU 自由單挑選關', '#5ce1e6', ()=>{
      sfx.select(); gameMode='quick1v1'; p1Team=[]; p2Team=[]; enterCharacterSelect();
    });
    addBtn(276, 210, 208, 54, 'POETRY CODEX · 圖鑑', `${D.CHARS.length}位世界詩人檔案 [C]`, '#d5b8ff', ()=>{
      sfx.select(); scene='codex'; codexIdx=coverIdx;
    });
    addBtn(496, 210, 218, 54, 'VAULT & UPGRADES', `詩集典藏 · 升階解鎖 [V]`, '#80ed99', ()=>{
      sfx.select(); scene='vault'; vaultPage=0;
    });

    addBtn(56, 272, 324, 34, '🌍 WORLD MAP · 世界詩人地圖 [G]', '', '#80ed99', ()=>{
      sfx.select(); mapReturn = 'title'; scene = 'worldMap';
    });
    addBtn(392, 272, 324, 34, '📖 STORY MODE · 詩歌故事模式（3 大篇章）', '', '#ffd166', ()=>{
      sfx.select(); if(window.StoryMode) window.StoryMode.open();
    });
    // Featured Contemporary Poet Card
    drawPanel(56, 314, 660, 358, 'rgba(8, 13, 28, 0.91)', feat.accentCol);
    SPRITES.drawPortrait(ctx, feat, 76, 330, 148, 168, false, 'idle');

    const lockTag = (feat.unlockReq && !isPoetUnlocked(feat)) ? ' 🔒 HIDDEN' : '';
    ctx.textAlign = 'left';
    drawFittedText(`${feat.country} · ${feat.years} · ${feat.archetype}${lockTag}`, 240, 348, 455,
      'bold 14px monospace', feat.accentCol, 'left', 10);
    drawFittedText(displayTitle(feat), 240, 378, 455,
      'bold 23px "Segoe UI", "Noto Sans TC", sans-serif', '#ffffff', 'left', 13);

    const firstEn = (feat.bio.match(/^.*?[.!?](?=\s|$)/) || [feat.bio])[0];
    ctx.fillStyle = '#d9e4f5'; ctx.font = '15px Georgia, serif';
    let ny = wrapText(firstEn, 240, 398, 455, 18, 3);
    ctx.fillStyle = '#ffe8a3'; ctx.font = '15px "Segoe UI", "Noto Sans TC", sans-serif';
    ny = wrapText(firstSentenceZh(feat.bioZh), 240, ny + 2, 455, 18, 3);

    ctx.fillStyle = '#5ce1e6'; ctx.font = 'italic bold 14.5px Georgia, "Noto Sans TC", serif';
    let ky = wrapText(feat.quote ? `❝ ${feat.quote.quoteEn} ${feat.quote.quoteZh} — ${feat.quote.source}` : `✦ ${feat.knowledgeZh}`, 76, Math.max(520, ny + 6), 620, 18, 3);
    drawFittedText(`★ Specials 特技: ${feat.moves.special.name} (${feat.moves.special.nameZh}) & ${feat.moves.special2.name} (${feat.moves.special2.nameZh})`,
      76, ky + 8, 620, 'bold 14px "Segoe UI", "Noto Sans TC", sans-serif', '#ff8fa3', 'left', 10);
    drawFittedText(`★ MAX Super 大絕: ${feat.moves.super.name} (${feat.moves.super.nameZh})`,
      76, ky + 28, 620, 'bold 14px "Segoe UI", "Noto Sans TC", sans-serif', '#ffd166', 'left', 10);

    addBtn(76, 632, 150, 30, '◀ PREV POET 上位', '', feat.accentCol, ()=>{ coverIdx=(coverIdx+D.CHARS.length-1)%D.CHARS.length; coverTimer=0; sfx.move(); });
    addBtn(238, 632, 150, 30, 'NEXT POET 下位 ▶', '', feat.accentCol, ()=>{ coverIdx=(coverIdx+1)%D.CHARS.length; coverTimer=0; sfx.move(); });
    ctx.fillStyle = '#9aa8c4'; ctx.font = '14px monospace'; ctx.textAlign = 'right';
    ctx.fillText(`FEATURED ${coverIdx+1} / ${D.CHARS.length}`, 696, 650);
  }

  function renderSelect(){
    const list = filteredChars();
    cursor = clamp(cursor, 0, Math.max(0, list.length - 1));
    const totalPages = Math.max(1, Math.ceil(list.length / 24));
    selectPage = clamp(selectPage, 0, totalPages - 1);
    const pageStart = selectPage * 24;
    const pageList = list.slice(pageStart, pageStart + 24);
    const hasSel = list.length > 0;
    const sel = list[cursor] || D.CHARS[0];
    const selUnlocked = isPoetUnlocked(sel);
    const selRank = getMasteryRank(sel.id);
    const p2Preview = D.charById('plath');

    // KOF XIII Deep Royal Navy Cyber-Ring Backdrop
    const bg = ctx.createRadialGradient(W/2, H/2, 40, W/2, H/2, 760);
    bg.addColorStop(0, '#0a225c'); bg.addColorStop(0.55, '#040c29'); bg.addColorStop(1, '#020412');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.strokeStyle = 'rgba(92, 225, 230, 0.16)'; ctx.lineWidth = 2;
    [175, 255, 345].forEach(r => { ctx.beginPath(); ctx.arc(W/2, 340, r, 0, Math.PI*2); ctx.stroke(); });
    ctx.restore();

    // Top KOF XIII Header Bars
    addBtn(18, 14, 92, 34, '◀ BACK', '', '#ff6b6b', ()=>{
      if(p1Team.length > 0){ p1Team.pop(); sfx.deny(); } else { scene='title'; sfx.select(); }
    });
    const p1G = ctx.createLinearGradient(120, 0, 440, 0);
    p1G.addColorStop(0, '#c90016'); p1G.addColorStop(1, '#ff4d6d');
    ctx.fillStyle = p1G; ctx.fillRect(120, 22, 310, 32);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.strokeRect(120, 22, 310, 32);
    drawOutlinedText('PLAYER 1', 275, 45, 'bold 21px Georgia, serif', '#ffffff', '#000', 'center');

    const p2G = ctx.createLinearGradient(W-430, 0, W-120, 0);
    p2G.addColorStop(0, '#00b4d8'); p2G.addColorStop(1, '#00509e');
    ctx.fillStyle = p2G; ctx.fillRect(W - 430, 22, 310, 32);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.strokeRect(W - 430, 22, 310, 32);
    const needSlots = gameMode === 'team3v3' ? 3 : 1;
    const manualP2 = vsHuman || (cpuPickMode === 'manual' && gameMode !== 'tower');
    const pickingP2 = manualP2 && p1Team.length >= needSlots;
    const leftC = (pickingP2 && p1Team[0]) ? D.charById(p1Team[0]) : sel;
    const rightHeader = vsHuman
      ? (pickingP2 ? 'PLAYER 2 · 請 2P 選角' : 'PLAYER 2')
      : (gameMode === 'tower' ? 'TOWER GAUNTLET' : (pickingP2 ? '手動選擇 AI 對手' : (cpuPickMode === 'manual' ? 'CPU · 1P 選完後自選 AI' : 'CPU · 隨機對手（已鎖定）')));
    drawOutlinedText(rightHeader, W - 275, 45, 'bold 18px Georgia, "Noto Sans TC", serif', '#ffffff', '#000', 'center', 298);

    drawOutlinedText(pickingP2 ? (vsHuman ? '2P SELECT' : 'AI SELECT') : 'MEMBER SELECT', W/2, 54, '900 38px Georgia, "Times New Roman", serif', pickingP2 ? '#5ce1e6' : '#f5f2eb', '#001233', 'center');

    // LEFT HUGE KOF XIII 1P PORTRAIT + MASTERY BADGE
    drawPanel(36, 72, 328, 396, 'rgba(6, 12, 32, 0.85)', (hasSel && leftC.hallOfFame) ? '#ffd700' : (selUnlocked ? '#ff4d6d' : '#ffd166'));
    if(hasSel) SPRITES.drawPortrait(ctx, leftC, 42, 78, 316, 340, false, 'attack');
    if(hasSel && leftC.hallOfFame){
      ctx.save();
      ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 4; ctx.shadowColor = '#ffd700'; ctx.shadowBlur = 14;
      ctx.strokeRect(36, 72, 328, 396);
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 215, 0, 0.94)'; ctx.fillRect(198, 86, 154, 24);
      ctx.fillStyle = '#241500'; ctx.font = 'bold 12px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('★ 殿堂詩人 HALL OF FAME', 275, 102);
      ctx.restore();
    }
    else if(!hasSel) {
      ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 17px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
      wrapText('無符合篩選的詩人', 200, 240, 280, 22, 2);
      ctx.fillStyle = '#a8b8d0'; ctx.font = '14px "Noto Sans TC", sans-serif';
      wrapText('點按「全部」重設所有篩選', 200, 286, 280, 19, 2);
      ctx.textAlign = 'left';
    }
    ctx.font = 'bold 12px monospace';
    const regionTxt = `REGION · ${regionLabel(sel)}`;
    const regionW = Math.min(300, ctx.measureText(regionTxt).width + 16);
    ctx.fillStyle = 'rgba(3, 8, 24, 0.88)';
    ctx.fillRect(50, 88, regionW, 22);
    ctx.strokeStyle = 'rgba(255,209,102,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(50, 88, regionW, 22);
    drawFittedText(regionTxt, 58, 104, regionW - 12, 'bold 12px monospace', '#ffd166', 'left', 9);
    ctx.textAlign = 'left';
    // Prominent MBTI/zodiac banner across portrait bottom
    const selPers = hasSel ? personalityOf(sel.id) : null;
    if(selPers){
      const el = ZODIAC_ELEMENT[selPers.zodiac];
      ctx.fillStyle = 'rgba(10, 6, 28, 0.92)'; ctx.fillRect(42, 424, 316, 38);
      ctx.strokeStyle = el ? ELEMENT_COLOR[el] : '#d5b8ff'; ctx.lineWidth = 2; ctx.strokeRect(42, 424, 316, 38);
      drawOutlinedText(personalityBigLabel(sel.id), 200, 450, '900 21px "Noto Sans TC", sans-serif', el ? ELEMENT_COLOR[el] : '#d5b8ff', '#000', 'center', 304);
    }
    if(hasSel && !selUnlocked){
      ctx.fillStyle = 'rgba(8, 6, 20, 0.62)'; ctx.fillRect(42, 78, 316, 340);
      drawOutlinedText('🔒 HIDDEN ARCHON', 200, 260, 'bold 22px Impact, sans-serif', '#ffd166', '#000', 'center');
      ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 14px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
      wrapText(sel.unlockReq.label, 200, 290, 280, 17, 2);
    }
    drawPanel(36, 474, 328, 44, '#140818', '#ffffff');
    drawOutlinedText(hasSel ? displayTitle(leftC) : '— 無符合詩人 —', 200, 502, 'bold 17px Georgia, "Noto Sans TC", sans-serif', '#ffffff', '#000', 'center', 312);

    // 1P 3-Slot Team Boxes (Bottom Left)
    const slotCount = gameMode === 'team3v3' ? 3 : 1;
    for(let s=0; s<3; s++){
      const sx = 36 + s*112, sy = 526;
      const filled = p1Team[s] ? D.charById(p1Team[s]) : null;
      drawPanel(sx, sy, 102, 104, '#1c0914', filled ? '#ffd166' : (s < slotCount ? '#c90016' : '#24293d'));
      if(filled){
        SPRITES.drawPortrait(ctx, filled, sx+4, sy+4, 94, 78, false, 'idle');
        ctx.fillStyle = '#ffd166'; ctx.font = 'bold 13px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(shortNameZh(filled), sx+51, sy+96);
      } else {
        drawOutlinedText(s < slotCount ? `I${'I'.repeat(s)}` : '—', sx+51, sy+64, 'bold 34px Georgia, serif', s < slotCount ? '#ff4d6d' : '#3a425c', '#000', 'center');
      }
    }
    if(hasSel){
      drawFittedText(`[${formatKeyCode(KEYBINDS.p1.special)}] ${leftC.moves.special.nameZh} · [${formatKeyCode(KEYBINDS.p1.special2)}] ${leftC.moves.special2.nameZh}`, 36, 648, 328, 'bold 13px "Noto Sans TC", sans-serif', '#80ed99', 'left', 10);
      drawFittedText(`[${formatKeyCode(KEYBINDS.p1.super)}] ${leftC.moves.super.nameZh}  |  Lv.${selRank.lv} ${selRank.zh}`, 36, 667, 328, 'bold 13px "Noto Sans TC", sans-serif', '#ffd166', 'left', 10);
    }
    if(hasSel && selUnlocked){
      addBtn(36, 676, 196, 26, `TRAIN +120 EXP (100墨)`, '', '#80ed99', ()=>{ trainPoetWithInk(sel); });
      ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 13.5px monospace'; ctx.textAlign = 'right';
      ctx.fillText(`INK 墨韻: ${SAVE.ink}`, 364, 694);
    }

    // RIGHT HUGE KOF XIII 2P / RIVAL PORTRAIT
    const rightC = pickingP2 ? sel : (p2Team[0] ? D.charById(p2Team[0]) : previewOpponent());
    drawPanel(W - 364, 72, 328, 396, 'rgba(6, 12, 32, 0.85)', rightC.hallOfFame ? '#ffd700' : '#5ce1e6');
    SPRITES.drawPortrait(ctx, rightC, W - 358, 78, 316, 340, true, 'idle');
    if(rightC && rightC.hallOfFame){
      ctx.save();
      ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 4; ctx.shadowColor = '#ffd700'; ctx.shadowBlur = 14;
      ctx.strokeRect(W - 364, 72, 328, 396);
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 215, 0, 0.94)'; ctx.fillRect(W - 352, 86, 154, 24);
      ctx.fillStyle = '#241500'; ctx.font = 'bold 12px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('★ 殿堂詩人 HALL OF FAME', W - 275, 102);
      ctx.restore();
    }
    const cpuPers = personalityOf(rightC.id);
    if(cpuPers){
      const cel = ZODIAC_ELEMENT[cpuPers.zodiac];
      ctx.fillStyle = 'rgba(10, 6, 28, 0.92)'; ctx.fillRect(W - 358, 424, 316, 38);
      ctx.strokeStyle = cel ? ELEMENT_COLOR[cel] : '#d5b8ff'; ctx.lineWidth = 2; ctx.strokeRect(W - 358, 424, 316, 38);
      drawOutlinedText(personalityBigLabel(rightC.id), W - 200, 450, '900 21px "Noto Sans TC", sans-serif', cel ? ELEMENT_COLOR[cel] : '#d5b8ff', '#000', 'center', 304);
    }
    drawPanel(W - 364, 474, 328, 44, '#081428', '#ffffff');
    drawOutlinedText(displayTitle(rightC), W - 200, 502, 'bold 17px Georgia, "Noto Sans TC", sans-serif', '#ffffff', '#000', 'center', 308);

    // 2P / CPU 3-Slot Team Boxes (Bottom Right)
    for(let s=0; s<3; s++){
      const sx = W - 364 + s*112, sy = 526;
      const filled2 = p2Team[s] ? D.charById(p2Team[s]) : null;
      drawPanel(sx, sy, 102, 104, '#09182e', filled2 ? '#ffd166' : (s < slotCount ? '#00b4d8' : '#24293d'));
      if(filled2){
        SPRITES.drawPortrait(ctx, filled2, sx+4, sy+4, 94, 78, true, 'idle');
        ctx.fillStyle = '#5ce1e6'; ctx.font = 'bold 13px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(shortNameZh(filled2), sx+51, sy+96);
      } else {
        drawOutlinedText(s < slotCount ? `I${'I'.repeat(s)}` : '—', sx+51, sy+64, 'bold 34px Georgia, serif', s < slotCount ? '#5ce1e6' : '#3a425c', '#000', 'center');
      }
    }
    if(!vsHuman && gameMode !== 'tower'){
      addBtn(W - 364, 636, 158, 26, '🎲 AI 隨機選角', '', '#5ce1e6', ()=>{
        cpuPickMode = 'random';
        p2Team = [];
        sfx.select();
      }, cpuPickMode === 'random');
      addBtn(W - 196, 636, 160, 26, '👆 手動選 AI 角色', '', '#ffd166', ()=>{
        cpuPickMode = 'manual';
        p2Team = [];
        sfx.select();
      }, cpuPickMode === 'manual');
      if(cpuPickMode === 'random'){
        addBtn(W - 364, 668, 158, 24, '🔄 換隨機對手', '', '#80ed99', ()=>{
          rerollPreviewOpponent(p1Team);
          sfx.move();
        });
        drawFittedText(`流派：${factionLabel(rightC.id)}`, W - 36, 684, 162, 'bold 12.5px "Noto Sans TC", sans-serif', '#80ed99', 'right', 10);
      } else {
        drawFittedText(pickingP2 ? '請點選 AI 角色（ESC 退回）' : '1P 選完後即由你挑選 AI', W - 36, 684, 328, 'bold 13px "Noto Sans TC", sans-serif', '#ffd166', 'right', 10);
      }
      drawFittedText(`♫ ${BGM_THEMES[themeForChar(leftC.id)].label}`, W - 36, 704, 328, '12.5px "Noto Sans TC", sans-serif', '#ffe8a3', 'right', 10);
    } else {
      const pas = MOV_PASSIVES[leftC.movement];
      drawFittedText(`2P 流派：${factionLabel(rightC.id)}`, W - 36, 646, 328, 'bold 13.5px "Noto Sans TC", sans-serif', '#80ed99', 'right', 10);
      drawFittedText(D.getSynergy(p1Team).name, W - 36, 664, 328, 'bold 13.5px "Noto Sans TC", sans-serif', '#a8b8d0', 'right', 10);
      drawFittedText(pas ? pas.name : leftC.archetype, W - 36, 682, 328, 'bold 13px "Noto Sans TC", sans-serif', '#5ce1e6', 'right', 10);
      drawFittedText(`♫ ${BGM_THEMES[themeForChar(leftC.id)].label}`, W - 36, 700, 328, '13px "Noto Sans TC", sans-serif', '#ffe8a3', 'right', 10);
    }

    // CENTRAL ICON GRID (6x4 per page, y=100..363; y=66..94 reserved for dropdown bar)
    const cols = 6, cw = 74, ch = 62, gap = 5;
    const gridW = cols*cw + (cols-1)*gap; // 469px centered!
    const gx = Math.floor((W - gridW) / 2), gy = 100;
    pageList.forEach((c, idx)=>{
      const absIdx = pageStart + idx;
      const col = idx % cols, row = Math.floor(idx / cols);
      const x = gx + col*(cw + gap), y = gy + row*(ch + gap);
      const isCur = (absIdx === cursor);
      const unlocked = isPoetUnlocked(c);
      const pickedIdx = p1Team.indexOf(c.id);
      const hovered = mouseX >= x && mouseX <= x + cw && mouseY >= y && mouseY <= y + ch;
      hitBoxes.push({ x, y, w:cw, h:ch, onClick: ()=>{ cursor = absIdx; if(unlocked) pickPoetFromSelect(c); else unlockWithInk(c); } });
      if(hovered && cursor !== absIdx) cursor = absIdx;

      ctx.save();
      ctx.fillStyle = pickedIdx >= 0 ? '#1d4d32' : (isCur ? '#ff9f1c' : (unlocked ? '#3a1a08' : '#1b1132'));
      ctx.fillRect(x - 2, y - 2, cw + 4, ch + 4);
      SPRITES.drawPortrait(ctx, c, x, y, cw, ch, false, isCur ? 'attack' : 'idle');
      if(!unlocked){
        ctx.fillStyle = 'rgba(10, 8, 26, 0.62)'; ctx.fillRect(x, y, cw, ch);
      }
      if(c.hallOfFame){
        ctx.save();
        ctx.shadowColor = '#ffd700'; ctx.shadowBlur = isCur ? 14 : 8;
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = isCur ? 4 : 3.2;
        ctx.strokeRect(x - 1, y - 1, cw + 2, ch + 2);
        ctx.shadowBlur = 0;
        ctx.strokeStyle = isCur ? '#ffffff' : '#fff3b0';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(x + 2, y + 2, cw - 4, ch - 4);
        ctx.restore();
      } else {
        ctx.strokeStyle = isCur ? '#ffffff' : (pickedIdx >= 0 ? '#80ed99' : (unlocked ? '#ff7b00' : '#d5b8ff'));
        ctx.lineWidth = isCur ? 3.5 : 2;
        ctx.strokeRect(x, y, cw, ch);
      }

      ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(x, y + ch - 16, cw, 16);
      ctx.save(); ctx.beginPath(); ctx.rect(x, y + ch - 16, cw, 16); ctx.clip();
      drawFittedText((unlocked ? '' : '🔒') + shortNameZh(c), x + cw/2, y + ch - 4, cw - 4,
        'bold 11.5px "Noto Sans TC", sans-serif', isCur ? '#ffd166' : (unlocked ? '#ffffff' : '#d5b8ff'), 'center', 8);
      ctx.restore();
      if(isCur){
        ctx.fillStyle = pickingP2 ? (vsHuman ? '#0077b6' : '#d4a024') : '#c90016';
        ctx.fillRect(x, y, 26, 15);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 11.5px monospace';
        ctx.fillText(pickingP2 ? (vsHuman ? 'P-2' : 'AI') : 'P-1', x+13, y+11);
      }
      if(c.hallOfFame && pickedIdx < 0){
        ctx.fillStyle = 'rgba(255, 215, 0, 0.92)'; ctx.fillRect(x + cw - 17, y, 17, 14);
        ctx.fillStyle = '#231600'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('★', x + cw - 8.5, y + 11);
      }
      if(pickedIdx >= 0){
        ctx.fillStyle = '#80ed99'; ctx.fillRect(x + cw - 22, y, 22, 15);
        ctx.fillStyle = '#000'; ctx.font = 'bold 11.5px monospace'; ctx.fillText(`#${pickedIdx+1}`, x+cw-11, y+11);
      }
      ctx.restore();
    });

    // Clean Prev / Page Indicator / Next Strip (y=370..394)
    addBtn(gx, 370, 114, 24, '◀ 上一頁', '', '#5ce1e6', ()=>{
      selectPage = (selectPage + totalPages - 1) % totalPages;
      cursor = Math.min(selectPage * 24, Math.max(0, list.length - 1));
      sfx.move();
    });
    drawPanel(gx + 120, 370, gridW - 240, 24, 'rgba(10, 18, 42, 0.90)', 'rgba(255,209,102,0.55)');
    ctx.fillStyle = '#ffd166'; ctx.font = 'bold 12px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`第 ${selectPage + 1} / ${totalPages} 頁 · 共 ${list.length} 位`, gx + gridW / 2, 386);
    ctx.textAlign = 'left';
    addBtn(gx + gridW - 114, 370, 114, 24, '下一頁 ▶', '', '#5ce1e6', ()=>{
      selectPage = (selectPage + 1) % totalPages;
      cursor = Math.min(selectPage * 24, Math.max(0, list.length - 1));
      sfx.move();
    });

    // 8 regional filters in 2 neat rows of 4 (y=408 & y=438)
    REGION_FILTERS.forEach((region, idx)=>{
      const col = idx % 4, row = Math.floor(idx / 4);
      const bw = 114, bx = gx + col * 120, by = 400 + row * 26;
      const hovered = mouseX >= bx && mouseX <= bx + bw && mouseY >= by && mouseY <= by + 26;
      const count = region.id === 'all' ? D.CHARS.length : D.CHARS.filter(c => regionForChar(c) === region.id).length;
      const label = `${region.labelZh} ${count}`;
      hitBoxes.push({ x:bx, y:by, w:bw, h:22, onClick:()=>{ filterRegion = region.id; if(region.id === 'all'){ filterZodiac = 'all'; filterMbti = 'all'; filterElement = 'all'; filterFaction = 'all'; } cursor = 0; selectPage = 0; sfx.move(); } });
      ctx.save();
      ctx.fillStyle = filterRegion === region.id ? 'rgba(255,190,60,0.28)' : (hovered ? 'rgba(255,255,255,0.14)' : 'rgba(11,17,36,0.88)');
      ctx.beginPath(); ctx.roundRect(bx, by, bw, 22, 5); ctx.fill();
      ctx.strokeStyle = hovered || filterRegion === region.id ? '#ffd166' : region.color; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = filterRegion === region.id ? '#ffd166' : '#fff'; ctx.font = 'bold 12px "Segoe UI", "Noto Sans TC", sans-serif';
      ctx.fillText(label, bx + bw/2, by + 15);
      ctx.restore();
    });

    // Zodiac / MBTI / element filters + world map (y=452), faction row (y=476)
    const fBtns = [
      [`星座：${filterZodiac === 'all' ? '全部' : filterZodiac}`, ()=>cycleFilter('zodiac')],
      [`MBTI：${filterMbti === 'all' ? '全部' : filterMbti}`, ()=>cycleFilter('mbti')],
      [`元素：${filterElement === 'all' ? '全部' : filterElement}`, ()=>cycleFilter('element')],
      ['🌍 地圖選詩人', ()=>{ mapReturn = 'select'; scene = 'worldMap'; sfx.select(); }]
    ];
    fBtns.forEach(([label, fn], idx)=>{
      addBtn(gx + idx * 120, 452, 114, 22, label, '', '#d5b8ff', fn,
        (idx === 0 && filterZodiac !== 'all') || (idx === 1 && filterMbti !== 'all') || (idx === 2 && filterElement !== 'all'));
    });
    const factionCount = filterFaction === 'all' ? D.CHARS.length
      : D.CHARS.filter(c => { const f = factionOf(c.id); return f && (f.primary === filterFaction || f.secondary === filterFaction); }).length;
    addBtn(gx, 476, gridW, 22,
      `流派 FACTION：${filterFaction === 'all' ? '全部' : filterFaction}（${factionCount} 位）· 點按切換 [F]`,
      '', '#80ed99', ()=>cycleFilter('faction'), filterFaction !== 'all');
    if(list.length === 0){
      ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 16px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('無符合篩選的詩人 — 點按上方篩選掣切換', W/2, 240);
    }
    // Select OR Unlock Button (y=502)
    if(!hasSel){
      addBtn(gx + 24, 502, gridW - 48, 32, '重設所有篩選 · 全部', 'RESET ALL FILTERS', '#ffd166', ()=>{
        filterRegion = 'all'; filterEra = 'all'; filterZodiac = 'all'; filterMbti = 'all'; filterElement = 'all'; filterFaction = 'all';
        cursor = 0; selectPage = 0; sfx.move();
      }, true);
    } else if(!selUnlocked){
      const cost = sel.unlockReq.inkCost || 300;
      addBtn(gx + 24, 502, gridW - 48, 32, `🔒 UNLOCK ${shortNameZh(sel)} · 消耗 ${cost} 墨韻解鎖`,
        `或達成: ${sel.unlockReq.label}`, '#d5b8ff', ()=>unlockWithInk(sel), SAVE.ink >= cost);
    } else {
      const pickSub = gameMode === 'team3v3'
        ? (p1Team.length < 3 ? `1P 還需挑選 ${3 - p1Team.length} 位` : `2P 還需挑選 ${3 - p2Team.length} 位`)
        : (gameMode === 'tower' ? '進入無盡詩塔 Tower Floor 1' : '前往選擇舞台 Stage Select');
      addBtn(gx, 500, gridW - 144, 36, `▶ SELECT [ENTER] · 選取 ${shortNameZh(sel)}`, pickSub, '#ffd166', ()=>pickPoetFromSelect(sel), true);
      addBtn(gx + gridW - 138, 500, 138, 36, '🎲 隨機 [R]', 'RANDOM PICK', '#5ce1e6', ()=>{
        const pool = list.filter(c => isPoetUnlocked(c) && !(gameMode === 'team3v3' && p1Team.length < 3 && p1Team.includes(c.id)) && !(gameMode === 'team3v3' && p1Team.length === 3 && p2Team.includes(c.id)));
        const pickPool = pool.length ? pool : D.CHARS.filter(c => isPoetUnlocked(c));
        if(pickPool.length){
          const rnd = pickPool[Math.floor(Math.random() * pickPool.length)];
          const idxR = list.indexOf(rnd);
          if(idxR >= 0){ cursor = idxR; selectPage = Math.floor(idxR / 24); }
          pickPoetFromSelect(rnd);
        }
      });
    }

    drawPanel(gx, 540, gridW, 162, 'rgba(6, 12, 32, 0.90)', 'rgba(92,225,230,0.45)');
    ctx.textAlign = 'left';
    if(hasSel){
      let sy = 560;
      const selFaction = factionOf(sel.id);
      if(selFaction){
        const mateSyn = p1Team.map(id => factionSynergy(sel.id, id)).find(x => x.level > 0);
        // Clicking the faction line filters select to that primary faction.
        hitBoxes.push({ x: gx + 10, y: sy - 14, w: gridW - 20, h: 20, onClick: ()=>{
          filterFaction = selFaction.primary; cursor = 0; selectPage = 0; sfx.move();
        } });
        drawFittedText(`流派：${selFaction.primary}${selFaction.secondary ? ' · ' + selFaction.secondary : ''}（點按篩選）` +
          (mateSyn ? `　★ 同流派援護【${mateSyn.name}】攻擊 +${Math.round((mateSyn.dmgMult - 1) * 1000) / 10}% · 分數 ×${mateSyn.scoreMult}` : ''),
          gx + 14, sy, gridW - 28, 'bold 14.5px "Noto Sans TC", sans-serif', '#80ed99', 'left', 10.5);
        sy += 20;
      }
      if(selPers && selPers.relationZh && selPers.relationZh.trim()){
        ctx.fillStyle = '#f2e9ff'; ctx.font = '13.5px "Noto Sans TC", sans-serif';
        sy = wrapText(selPers.relationZh, gx + 14, sy + 2, gridW - 28, 16, 2);
      }
      ctx.fillStyle = '#ffe8a3'; ctx.font = '13px "Noto Sans TC", sans-serif';
      sy = wrapText(firstSentenceZh(sel.bioZh), gx + 14, sy + 2, gridW - 28, 15, 2);
      drawFittedText(sel.quote ? `❝ ${sel.quote.quoteZh} — ${sel.quote.source}` : `✦ ${sel.knowledgeZh}`,
        gx + 14, Math.min(sy + 13, 692), gridW - 28, 'bold 13px "Noto Sans TC", sans-serif', '#5ce1e6', 'left', 10);
    }
  }

  function renderStageSelect(){
    const stg = D.STAGES[stageCursor];
    STAGES_API.drawStage(ctx, stg, time, gState);
    ctx.fillStyle = 'rgba(6, 9, 20, 0.65)'; ctx.fillRect(0, 0, W, H);

    addBtn(24, 16, 110, 40, '◀ BACK', '', '#ff6b6b', ()=>{ scene='select'; p1Team.pop(); sfx.select(); });
    drawOutlinedText(`STAGE SELECT · 戰場選擇 (${stageCursor+1}/${D.STAGES.length})`, 470, 46, 'bold 25px "Segoe UI", "Noto Sans TC", sans-serif', '#ffd166', '#000', 'center');
    [['all','全部'],['region','同地區'],['era','同年代'],['poet','雙方主場']].forEach(([id,label],idx)=>{
      addBtn(742 + idx*86, 16, 80, 34, label, '', '#5ce1e6', ()=>{
        stageFilter = id;
        const list = filteredStageIndices();
        if(list.length && !list.includes(stageCursor)) stageCursor = list[0];
        stagePage = Math.max(0, Math.floor(Math.max(0, list.indexOf(stageCursor)) / 12)); sfx.move();
      }, stageFilter === id);
    });
    addBtn(1096, 16, 160, 34, '🌍 地圖選戰場', '', '#80ed99', ()=>{ mapReturn = 'stageSelect'; scene = 'worldMap'; sfx.select(); });

    const masked = stageMasked(stg);
    drawPanel(24, 68, W-48, 152, 'rgba(10, 15, 32, 0.92)', stg.accent);
    if(masked){
      ctx.fillStyle = '#0a0f20'; ctx.fillRect(936, 76, 296, 128);
      ctx.strokeStyle = stg.accent; ctx.strokeRect(936, 76, 296, 128);
      ctx.fillStyle = stg.accent; ctx.font = 'bold 44px monospace'; ctx.textAlign = 'center';
      ctx.fillText('???', 1084, 152); ctx.textAlign = 'left';
    } else {
      STAGES_API.drawStageThumbnail(ctx, stg, 936, 76, 296, 128, time);
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = stg.accent; ctx.font = 'bold 21px "Noto Sans TC", sans-serif';
    drawFittedText(masked ? `${stageCursor+1}. ??? 隱藏地圖 HIDDEN STAGE` : `${stageCursor+1}. ${stg.nameZh}`, 46, 96, 868, 'bold 21px "Noto Sans TC", sans-serif', stg.accent, 'left', 13);
    ctx.fillStyle = '#d9e4f5'; ctx.font = 'bold 14px monospace';
    drawFittedText(masked ? '??? · 開戰即解鎖 PLAY TO REVEAL' : stg.name, 46, 118, 868, 'bold 14px monospace', '#d9e4f5', 'left', 10);
    ctx.fillStyle = '#ffd166'; ctx.font = 'bold 14.5px "Noto Sans TC", sans-serif';
    drawFittedText(masked ? '代表詩人: ???   |   ⚙ ???' : `代表詩人: ${stg.poet}   |   ⚙ ${stg.gimmick.split('(')[0]}`, 46, 140, 868, 'bold 14.5px "Noto Sans TC", sans-serif', '#ffd166', 'left', 10);
    ctx.fillStyle = '#ffe8a3'; ctx.font = '15px "Noto Sans TC", sans-serif';
    const ly = wrapText(masked ? '一座被時間封存的城市。踏上擂台，謎底自會揭曉。' : stg.loreZh, 46, 162, 868, 18, 2);
    ctx.fillStyle = '#d9e4f5'; ctx.font = '14px Georgia, serif';
    wrapText(masked ? 'A city sealed in time. Step onto the stage and the secret reveals itself.' : stg.lore, 46, ly + 1, 868, 16, 2);

    // Clean Pager Controls (Right side x=760..1256; Left x=24..748 holds HTML dropdown bar)
    const stageList = filteredStageIndices();
    const stagePageCount = Math.max(1, Math.ceil(stageList.length / 12));
    stagePage = clamp(stagePage, 0, stagePageCount - 1);
    addBtn(760, 224, 118, 28, '◀ 上一頁', '', '#5ce1e6', ()=>{
      stagePage = (stagePage + stagePageCount - 1) % stagePageCount;
      if(stageList[stagePage * 12] !== undefined) stageCursor = stageList[stagePage * 12];
      sfx.move();
    });
    drawPanel(884, 224, 248, 28, 'rgba(10, 18, 42, 0.90)', 'rgba(255,209,102,0.55)');
    ctx.fillStyle = '#ffd166'; ctx.font = 'bold 13px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`第 ${stagePage + 1} / ${stagePageCount} 頁 · ${stageList.length} 戰場`, 1008, 243);
    ctx.textAlign = 'left';
    addBtn(1138, 224, 118, 28, '下一頁 ▶', '', '#5ce1e6', ()=>{
      stagePage = (stagePage + 1) % stagePageCount;
      if(stageList[stagePage * 12] !== undefined) stageCursor = stageList[stagePage * 12];
      sfx.move();
    });

    const cols = 4, gx = 24, gy = 258, cw = 302, ch = 120, gap = 8;
    const pageIndices = stageList.slice(stagePage * 12, stagePage * 12 + 12);
    pageIndices.forEach((i, localIdx)=>{
      const s = D.STAGES[i];
      const col = localIdx % cols, row = Math.floor(localIdx / cols);
      const x = gx + col*(cw+gap), y = gy + row*(ch+gap);
      const act = (i === stageCursor);
      const hovered = mouseX >= x && mouseX <= x + cw && mouseY >= y && mouseY <= y + ch;
      // Hover only highlights: it must never change the chosen stage, or
      // moving the mouse down to FIGHT would silently swap the arena.
      hitBoxes.push({ x, y, w:cw, h:ch, onClick: ()=>{
        if(stageCursor === i){ sfx.select(); revealStage(s); startMatch(p1Team, p2Team, i, gameMode); }
        else { stageCursor = i; sfx.move(); }
      } });

      drawPanel(x, y, cw, ch, act ? '#243563' : (hovered ? 'rgba(28, 38, 74, 0.95)' : 'rgba(10, 16, 36, 0.90)'), act ? '#ffd166' : (hovered ? '#ffffff' : 'rgba(255,255,255,0.18)'));
      const cardMasked = stageMasked(s);
      if(cardMasked){
        ctx.fillStyle = '#0a0f20'; ctx.fillRect(x+8, y+8, 118, 106);
        ctx.strokeStyle = s.accent; ctx.strokeRect(x+8, y+8, 118, 106);
        ctx.fillStyle = s.accent; ctx.font = 'bold 34px monospace'; ctx.textAlign = 'center';
        ctx.fillText('???', x+67, y+72); ctx.textAlign = 'left';
      } else {
        STAGES_API.drawStageThumbnail(ctx, s, x+8, y+8, 118, 106, time);
      }
      ctx.textAlign = 'left';
      ctx.fillStyle = act ? '#ffd166' : '#ffffff'; ctx.font = 'bold 15.5px "Noto Sans TC", sans-serif';
      wrapText(cardMasked ? `${i+1}. ??? 隱藏地圖` : `${i+1}. ${s.nameZh}`, x+136, y+26, cw - 148, 19, 2);
      drawFittedText(cardMasked ? 'HIDDEN STAGE' : s.poet, x+136, y+72, cw - 148, '13.5px "Noto Sans TC", sans-serif', '#a8b8d0', 'left', 9.5);
      drawFittedText(cardMasked ? '' : s.name, x+136, y+86, cw - 148, '10.5px monospace', '#7f93b5', 'left', 8.5);
      ctx.fillStyle = '#80ed99'; ctx.font = 'bold 13px "Noto Sans TC", sans-serif';
      wrapText(cardMasked ? '開戰即解鎖 · PLAY TO REVEAL' : s.gimmick.split('(')[0], x+136, y+102, cw - 148, 15, 1);
    });

    const fightIdx = stageCursor, fightStage = stg;
    addBtn(W/2 - 260, 654, 520, 48, `FIGHT · 開戰：${stageMasked(fightStage) ? '??? 隱藏地圖' : fightStage.nameZh} [ENTER]`, '', '#ffd166', ()=>{
      sfx.select(); revealStage(fightStage); startMatch(p1Team, p2Team, fightIdx, gameMode);
    }, true);
  }

  // === WORLD MAP: ERA / DECADE TIMELINE + REGIONAL ZOOM ===
  // Painted backgrounds: assets/maps/era_*.jpg (global, style shifts with
  // period) and assets/maps/region_*.jpg (regional zoom). Poets are shown
  // only when alive in the selected period, projected by lat/lon within
  // the selected region's bounds. Labels and dots are both clickable;
  // hover only highlights — selection changes on click alone.
  const MAP_PERIODS = [
    { id:'ancient',      label:'古代',     range:'公元前–500', from:-1000, to:500,  img:'era_ancient',      ocean:'#d9c49a', land:'#b89b62', ink:'#5a4632', accent:'#8a5a2b', dark:false },
    { id:'medieval',     label:'中世紀',   range:'500–1400',   from:500,   to:1400, img:'era_medieval',     ocean:'#cbb489', land:'#a8895a', ink:'#4a3826', accent:'#7a4a21', dark:false },
    { id:'renaissance',  label:'文藝復興', range:'1400–1700',  from:1400,  to:1700, img:'era_renaissance',  ocean:'#b7c9c0', land:'#8fae94', ink:'#33473a', accent:'#b8860b', dark:false },
    { id:'romantic',     label:'浪漫主義', range:'1700–1800',  from:1700,  to:1800, img:'era_romantic',     ocean:'#a8c4d4', land:'#7fa37a', ink:'#2c4438', accent:'#c0392b', dark:false },
    { id:'1800s',        label:'1800s',    range:'1800–1899',  from:1800,  to:1899, img:'era_romantic',     ocean:'#a8c4d4', land:'#7fa37a', ink:'#2c4438', accent:'#c0392b', dark:false },
    ...Array.from({ length: 13 }, (_, i) => {
      const d = 1900 + i * 10;
      const modern = d < 1970;
      return {
        id: `${d}s`, label: `${d}s`, range: `${d}–${d + 9}`, from: d, to: d + 9,
        img: modern ? 'era_modern' : 'era_contemporary',
        ocean: modern ? '#7fb2d9' : '#0b2a4a', land: modern ? '#6f9e6a' : '#1d5c4d',
        ink: modern ? '#1d3557' : '#d9f2ff', accent: modern ? '#e63946' : '#5ce1e6',
        dark: !modern
      };
    }),
    { id:'all_eras', label:'全時代', range:'古今全部', from:-1000, to:2100, img:'era_contemporary', ocean:'#0b2a4a', land:'#1d5c4d', ink:'#d9f2ff', accent:'#ffd166', dark:true }
  ];
  const MAP_REGIONS = [
    { id:'global',       label:'全球',       img:null,                            lon:[-180, 180], lat:[-58, 82] },
    { id:'china',        label:'中原中國',   img:'region_china',                  lon:[73, 136],   lat:[17, 54] },
    { id:'europe',       label:'歐洲',       img:'region_europe',                 lon:[-12, 45],   lat:[35, 71] },
    { id:'eastasia',     label:'東亞',       img:'region_eastasia',               lon:[100, 147],  lat:[20, 47] },
    { id:'americas',     label:'美洲',       img:'region_americas',               lon:[-170, -30], lat:[-56, 72] },
    { id:'middleeast',   label:'中東中亞',   img:'region_middleeast_centralasia', lon:[25, 90],    lat:[12, 45] },
    { id:'africa_oceania', label:'非洲大洋洲', img:'region_africa_oceania',       lon:[-20, 180],  lat:[-50, 38] }
  ];
  const MAP_IMGS = {};
  function mapImg(name){
    if(!name) return null;
    let im = MAP_IMGS[name];
    if(!im){
      im = new Image();
      im.decoding = 'async';
      im.src = `assets/maps/${name}.jpg?v=20270118`;
      MAP_IMGS[name] = im;
    }
    return (im.complete && im.naturalWidth > 0) ? im : null;
  }
  // Stylised continents as [lon,lat] polygons (recognisable, not survey-grade)
  const CONTINENTS = [
    [[-168,66],[-140,70],[-125,72],[-110,68],[-95,70],[-85,66],[-80,62],[-78,58],[-65,50],[-60,46],[-70,42],[-74,39],[-76,35],[-80,32],[-81,26],[-84,30],[-90,29],[-97,26],[-97,22],[-94,18],[-90,14],[-83,9],[-79,9],[-83,15],[-87,21],[-90,21],[-97,16],[-102,18],[-105,20],[-110,24],[-114,29],[-117,33],[-122,37],[-124,46],[-130,54],[-145,60],[-160,58],[-168,66]],
    [[-79,9],[-75,11],[-64,10],[-52,5],[-44,-3],[-35,-8],[-39,-15],[-40,-22],[-48,-26],[-52,-33],[-58,-39],[-65,-41],[-65,-45],[-68,-50],[-68,-55],[-71,-54],[-73,-44],[-73,-37],[-71,-30],[-70,-20],[-70,-18],[-75,-15],[-79,-8],[-80,-4],[-77,4],[-79,9]],
    [[-17,15],[-10,31],[0,36],[10,37],[20,32],[30,31],[35,28],[40,20],[43,12],[51,12],[51,10],[42,-2],[40,-10],[36,-20],[33,-26],[28,-33],[20,-35],[17,-32],[14,-22],[12,-15],[13,-5],[9,4],[-8,4],[-13,8],[-17,15]],
    [[-9,43],[-2,49],[0,51],[5,53],[8,55],[8,57],[18,56],[21,60],[25,66],[30,70],[45,68],[60,69],[75,72],[95,76],[115,73],[135,72],[155,70],[170,67],[178,65],[162,60],[156,51],[142,50],[140,40],[129,33],[122,31],[120,25],[108,12],[104,8],[100,6],[98,10],[94,17],[92,21],[88,22],[80,13],[77,8],[72,20],[66,25],[57,27],[52,26],[50,29],[48,30],[44,29],[42,15],[43,12],[39,21],[35,28],[34,31],[36,36],[30,36],[27,37],[22,37],[19,40],[15,38],[12,44],[7,44],[3,43],[0,39],[-2,37],[-9,37],[-9,43]],
    [[113,-22],[114,-28],[115,-34],[118,-35],[124,-33],[130,-32],[136,-35],[140,-38],[145,-38],[150,-37],[153,-27],[153,-22],[146,-19],[142,-11],[136,-12],[132,-11],[126,-14],[122,-17],[117,-20],[113,-22]],
    [[167,-45],[172,-41],[174,-37],[176,-38],[174,-41],[169,-46],[167,-45]],
    [[130,31],[133,34],[137,35],[140,36],[141,40],[142,44],[140,45],[139,40],[136,35],[132,33],[130,31]],
    [[-5,50],[-3,53],[-5,56],[-3,58],[-1,57],[0,53],[1,51],[-5,50]],
    [[95,5],[100,0],[105,-5],[110,-7],[115,-8],[120,-9],[125,-9],[120,-5],[110,-2],[100,2],[95,5]]
  ];
  function fitMapBounds(region, w, h){
    const lon0 = region.lon[0], lon1 = region.lon[1];
    const lat0 = region.lat[0], lat1 = region.lat[1];
    const midLat = (lat0 + lat1) * 0.5;
    const cosLat = region.id === 'global' ? 0.85 : Math.max(0.45, Math.cos(midLat * Math.PI / 180));
    const geoW = (lon1 - lon0) * cosLat;
    const geoH = (lat1 - lat0);
    const boxRatio = w / h;
    const geoRatio = geoW / geoH;
    let fLon0 = lon0, fLon1 = lon1, fLat0 = lat0, fLat1 = lat1;
    if(geoRatio < boxRatio){
      const extraLon = ((geoH * boxRatio) / cosLat - (lon1 - lon0)) * 0.5;
      fLon0 -= extraLon; fLon1 += extraLon;
    } else {
      const extraLat = ((geoW / boxRatio) - geoH) * 0.5;
      fLat0 -= extraLat; fLat1 += extraLat;
    }
    return { lon0: fLon0, lon1: fLon1, lat0: fLat0, lat1: fLat1 };
  }
  function mapProject(lon, lat, region, x, y, w, h){
    const b = fitMapBounds(region, w, h);
    return [
      x + (lon - b.lon0) / (b.lon1 - b.lon0) * w,
      y + (b.lat1 - lat) / (b.lat1 - b.lat0) * h
    ];
  }
  function poetsInPeriod(period){
    return D.CHARS.filter(c => c.geo && poetBirth(c) <= period.to && poetDeath(c) >= period.from);
  }
  function poetInMapRegion(c, region){
    if(region.id === 'global') return true;
    const { lon, lat } = c.geo;
    const inBounds = lon >= region.lon[0] && lon <= region.lon[1] && lat >= region.lat[0] && lat <= region.lat[1];
    if(!inBounds) return false;
    const txt = `${c.country || ''} ${c.nameZh || ''}`.toUpperCase();
    if(region.id === 'china'){
      if(/JAPAN|KOREA|TAIWAN|HONG KONG|VIETNAM|MONGOL/.test(txt)) return false;
      return lon <= 124.5;
    }
    if(region.id === 'eastasia') return true;
    if(region.id === 'africa_oceania'){
      if(/INDIA|PAKISTAN|BANGLADESH|NEPAL|SRI LANKA|IRAN|IRAQ|TURKEY|SYRIA|LEBANON|ISRAEL|PALESTINE|SAUDI|YEMEN|OMAN|GREECE|ITALY|SPAIN|PORTUGAL/.test(txt)) return false;
      return true;
    }
    return true; // europe / americas / middleeast: geographic bounds decide
  }
  function renderWorldMap(){
    const period = MAP_PERIODS[clamp(mapEra, 0, MAP_PERIODS.length - 1)];
    const region = MAP_REGIONS.find(r => r.id === mapRegion) || MAP_REGIONS[0];
    ctx.fillStyle = period.dark ? '#06182e' : period.ocean; ctx.fillRect(0, 0, W, H);
    const mx = 40, my = 86, mw = W - 80, mh = 450;
    // Accurate Natural Earth cartographic vector map with true aspect-preserving projection (zero distortion)
    ctx.save();
    ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
    const oceanGrad = ctx.createLinearGradient(mx, my, mx, my + mh);
    if(period.dark){
      oceanGrad.addColorStop(0, '#071b33'); oceanGrad.addColorStop(0.5, '#0b2a4a'); oceanGrad.addColorStop(1, '#061528');
    } else {
      oceanGrad.addColorStop(0, period.ocean); oceanGrad.addColorStop(1, period.ocean);
    }
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(mx, my, mw, mh);
    // True latitude / longitude graticule
    const fb = fitMapBounds(region, mw, mh);
    const step = region.id === 'global' ? 30 : 10;
    ctx.strokeStyle = period.dark ? 'rgba(160,220,255,0.13)' : 'rgba(60,40,20,0.12)';
    ctx.lineWidth = 1;
    for(let lon = Math.ceil(fb.lon0 / step) * step; lon <= fb.lon1; lon += step){
      const [gx] = mapProject(lon, 0, region, mx, my, mw, mh);
      ctx.beginPath(); ctx.moveTo(gx, my); ctx.lineTo(gx, my + mh); ctx.stroke();
    }
    for(let lat = Math.ceil(fb.lat0 / step) * step; lat <= fb.lat1; lat += step){
      const [, gy] = mapProject(0, lat, region, mx, my, mw, mh);
      ctx.beginPath(); ctx.moveTo(mx, gy); ctx.lineTo(mx + mw, gy); ctx.stroke();
    }
    // Landmass polygons (Natural Earth 110m if loaded, fallback CONTINENTS)
    const atlas = window.WORLD_ATLAS;
    const landPolys = (atlas && atlas.land) ? atlas.land : CONTINENTS;
    ctx.fillStyle = period.land;
    ctx.strokeStyle = period.dark ? 'rgba(120,220,235,0.55)' : period.ink;
    ctx.lineWidth = region.id === 'global' ? 1.1 : 1.4;
    ctx.lineJoin = 'round';
    for(const poly of landPolys){
      ctx.beginPath();
      for(let i = 0; i < poly.length; i++){
        const [px, py] = mapProject(poly[i][0], poly[i][1], region, mx, my, mw, mh);
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Country borders
    if(atlas && atlas.borders){
      ctx.strokeStyle = period.dark ? 'rgba(200,240,255,0.22)' : 'rgba(60,40,20,0.22)';
      ctx.lineWidth = 0.8;
      for(const line of atlas.borders){
        ctx.beginPath();
        for(let i = 0; i < line.length; i++){
          const [px, py] = mapProject(line[i][0], line[i][1], region, mx, my, mw, mh);
          i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
    ctx.strokeStyle = period.accent; ctx.lineWidth = 2.5; ctx.strokeRect(mx, my, mw, mh);

    addBtn(24, 14, 120, 36, '◀ BACK 返回', '', '#ff6b6b', ()=>{ scene = mapReturn; sfx.select(); });
    drawOutlinedText(`🌍 世界詩人地圖 · ${period.label}（${period.range}）· ${region.label}`,
      W/2, 44, 'bold 26px "Noto Sans TC", sans-serif',
      period.dark ? '#5ce1e6' : '#3a2a18', period.dark ? '#000' : 'rgba(255,248,230,0.9)', 'center', 920);
    const alive = poetsInPeriod(period).filter(c => poetInMapRegion(c, region));
    if(mapSel && !alive.includes(mapSel)) mapSel = null;
    ctx.fillStyle = period.ink; ctx.font = 'bold 14.5px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`此時段此地區詩人 ${alive.length} 位 — 點按名字選擇（再點一次確認）· ←→ 時段 · ↑↓ 地區${region.id === 'global' && alive.length > 40 ? ' · 人多擠迫：點下方地區掣放大歐洲／東亞' : ''}`, W/2, 74);

    // Markers (same-coordinate poets jittered apart) + decluttered labels
    const coordSeen = {};
    const markers = alive.map(c => {
      let [px, py] = mapProject(c.geo.lon, c.geo.lat, region, mx, my, mw, mh);
      const key = `${c.geo.lon.toFixed(1)},${c.geo.lat.toFixed(1)}`;
      const dup = coordSeen[key] = (coordSeen[key] || 0) + 1;
      if(dup > 1){
        const ang = (dup - 1) * 2.4, rad = 8 * Math.sqrt(dup - 1);
        px += Math.cos(ang) * rad; py += Math.sin(ang) * rad;
      }
      px = clamp(px, mx + 8, mx + mw - 8); py = clamp(py, my + 8, my + mh - 8);
      return { c, px, py, label: shortNameZh(c) };
    });
    ctx.font = 'bold 11px "Noto Sans TC", sans-serif';
    for(const m of markers){
      m.lw = Math.ceil(ctx.measureText(m.label).width) + 8;
      m.lh = 16;
      m.density = markers.filter(o => o !== m && Math.abs(o.px - m.px) < 90 && Math.abs(o.py - m.py) < 40).length;
    }
    const placed = [];
    const overlaps = (r, self) => placed.reduce((acc, q) => {
      const ox = Math.min(r.x + r.w, q.x + q.w) - Math.max(r.x, q.x);
      const oy = Math.min(r.y + r.h, q.y + q.h) - Math.max(r.y, q.y);
      return acc + (ox > 0 && oy > 0 ? ox * oy : 0);
    }, 0) + markers.reduce((acc, o) => acc +
      (o !== self && o.px > r.x - 3 && o.px < r.x + r.w + 3 && o.py > r.y - 3 && o.py < r.y + r.h + 3 ? 260 : 0), 0);
    const candidates = [];
    for(const d of [8, 14, 20, 27, 35, 44, 54, 66, 80, 96, 114, 134, 156, 180]){
      candidates.push([d, -8], [-d, -8], [0, -8 - d], [0, 8 + d],
        [d * 0.75, -8 - d * 0.6], [-d * 0.75, -8 - d * 0.6],
        [d * 0.75, 8 + d * 0.6], [-d * 0.75, 8 + d * 0.6]);
    }
    for(const m of [...markers].sort((a, b) => b.density - a.density)){
      let best = null;
      for(const [dx, dy] of candidates){
        let lx = dx >= 0 ? m.px + dx : m.px + dx - m.lw;
        if(dx === 0) lx = m.px - m.lw / 2;
        let ly = m.py + dy - (dy > 0 ? 0 : m.lh / 2);
        lx = clamp(lx, mx + 2, mx + mw - m.lw - 2);
        ly = clamp(ly, my + 2, my + mh - m.lh - 2);
        const rect = { x: lx, y: ly, w: m.lw, h: m.lh };
        const dist = Math.hypot(lx + m.lw / 2 - m.px, ly + m.lh / 2 - m.py);
        const score = overlaps(rect, m) * 6 + dist * 0.7;
        if(!best || score < best.score) best = { rect, score, dist };
        if(score <= 12) break;
      }
      m.rect = best.rect; m.leader = best.dist > 26;
      placed.push(best.rect);
    }
    // Relaxation: push any remaining overlapping labels apart (dense
    // Europe / East Asia in global view), clamped inside the map.
    for(let iter = 0; iter < 90; iter++){
      let moved = false;
      for(let i = 0; i < markers.length; i++) for(let j = i + 1; j < markers.length; j++){
        const a = markers[i].rect, b = markers[j].rect;
        const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
        const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
        if(ox <= 0 || oy <= 0) continue;
        moved = true;
        if(oy <= ox){
          const push = oy / 2 + 0.6, dir = (a.y + a.h / 2 <= b.y + b.h / 2) ? 1 : -1;
          a.y = clamp(a.y - push * dir, my + 2, my + mh - a.h - 2);
          b.y = clamp(b.y + push * dir, my + 2, my + mh - b.h - 2);
        } else {
          const push = ox / 2 + 0.6, dir = (a.x + a.w / 2 <= b.x + b.w / 2) ? 1 : -1;
          a.x = clamp(a.x - push * dir, mx + 2, mx + mw - a.w - 2);
          b.x = clamp(b.x + push * dir, mx + 2, mx + mw - b.w - 2);
        }
      }
      if(!moved) break;
    }
    for(const m of markers){
      m.leader = Math.hypot(m.rect.x + m.rect.w / 2 - m.px, m.rect.y + m.rect.h / 2 - m.py) > 26;
    }
    // Hover highlights only; it never changes the selection.
    let hoverM = null, hoverD = 1e9;
    for(const m of markers){
      const inLabel = mouseX >= m.rect.x && mouseX <= m.rect.x + m.rect.w && mouseY >= m.rect.y && mouseY <= m.rect.y + m.rect.h;
      const d = inLabel ? 0 : Math.hypot(mouseX - m.px, mouseY - m.py);
      if((inLabel || d < 16) && d < hoverD){ hoverD = d; hoverM = m; }
    }
    mapHover = hoverM ? hoverM.c : null;
    for(const m of markers){
      const { c, px, py, rect } = m;
      const isSel = mapSel && mapSel.id === c.id;
      const isHover = mapHover && mapHover.id === c.id;
      const pick = ()=>{
        if(mapSel && mapSel.id === c.id) chooseFromMap(c); // second click confirms
        else { mapSel = c; sfx.move(); }
      };
      hitBoxes.push({ x: px - 10, y: py - 10, w: 20, h: 20, onClick: pick });
      hitBoxes.push({ x: rect.x, y: rect.y, w: rect.w, h: rect.h, onClick: pick });
      ctx.save();
      if(m.leader){
        ctx.strokeStyle = period.dark ? 'rgba(160,220,255,0.65)' : 'rgba(90,70,50,0.65)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, py);
        ctx.lineTo(clamp(px, rect.x, rect.x + rect.w), clamp(py, rect.y, rect.y + rect.h));
        ctx.stroke();
      }
      if(isHover && !isSel){
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(px, py, 11, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = isSel ? '#ffd166' : c.accentCol;
      ctx.beginPath(); ctx.arc(px, py, isSel ? 7 : 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = isSel ? 'rgba(255,209,102,0.97)'
        : (isHover ? 'rgba(255,255,255,0.97)' : (period.dark ? 'rgba(4,16,34,0.82)' : 'rgba(255,248,230,0.90)'));
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
      ctx.strokeStyle = isSel ? '#8a5a2b' : (isHover ? '#ffffff' : 'rgba(0,0,0,0.30)');
      ctx.lineWidth = isSel || isHover ? 1.8 : 1;
      ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
      ctx.font = `${isSel ? '900' : 'bold'} 11px "Noto Sans TC", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = isSel ? '#4a2f16' : (period.dark && !isHover ? '#d9f2ff' : period.ink);
      if(isHover && !isSel) ctx.fillStyle = '#1d3557';
      ctx.fillText(m.label, rect.x + rect.w / 2, rect.y + 12.5);
      ctx.restore();
    }

    // City Cluster Roster Sidebar when selected poet shares a city with >= 2 others
    if(mapSel && mapSel.geo){
      const sameCity = alive.filter(o => Math.abs(o.geo.lon - mapSel.geo.lon) < 0.25 && Math.abs(o.geo.lat - mapSel.geo.lat) < 0.25);
      if(sameCity.length > 1){
        const sx = mx + mw - 238, sy = my + 10, sw = 228, sh = Math.min(mh - 20, 44 + sameCity.length * 22);
        drawPanel(sx, sy, sw, sh, 'rgba(6, 12, 28, 0.90)', '#ffd166');
        ctx.fillStyle = '#ffd166'; ctx.font = 'bold 12px "Noto Sans TC", sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(`📍 ${mapSel.geo.placeZh || '同城詩人'}（${sameCity.length} 位）`, sx + 10, sy + 20);
        const maxShow = Math.floor((sh - 34) / 22);
        sameCity.slice(0, maxShow).forEach((po, idx) => {
          const ry = sy + 30 + idx * 22;
          const active = po.id === mapSel.id;
          addBtn(sx + 8, ry, sw - 16, 20, `${shortNameZh(po)} (${po.years || ''})`, '', active ? '#ffd166' : '#5ce1e6', ()=>{
            if(active) chooseFromMap(po); else { mapSel = po; sfx.move(); }
          }, active);
        });
      }
    }

    // Timeline stepper: ◀ era/decade ticks ▶ (1900s–2020s + earlier eras)
    addBtn(40, 544, 44, 34, '◀', '', period.accent, ()=>{ mapEra = Math.max(0, mapEra - 1); sfx.move(); }, false, !period.dark);
    addBtn(W - 84, 544, 44, 34, '▶', '', period.accent, ()=>{ mapEra = Math.min(MAP_PERIODS.length - 1, mapEra + 1); sfx.move(); }, false, !period.dark);
    const tickX = 92, tickW = (W - 92 - 92) / MAP_PERIODS.length;
    MAP_PERIODS.forEach((per, i)=>{
      const x = tickX + i * tickW;
      const active = i === mapEra;
      const hovered = mouseX >= x && mouseX <= x + tickW - 3 && mouseY >= 544 && mouseY <= 578;
      hitBoxes.push({ x, y: 544, w: tickW - 3, h: 34, onClick: ()=>{ mapEra = i; sfx.move(); } });
      ctx.save();
      ctx.fillStyle = active ? period.accent : (period.dark ? 'rgba(10,30,55,0.90)' : 'rgba(255,248,230,0.88)');
      ctx.beginPath(); ctx.roundRect(x, 544, tickW - 3, 34, 5); ctx.fill();
      ctx.strokeStyle = hovered || active ? '#ffd166' : 'rgba(0,0,0,0.30)'; ctx.lineWidth = active ? 2.5 : 1.2; ctx.stroke();
      drawFittedText(per.label, x + (tickW - 3) / 2, 566, tickW - 9,
        `${active ? '900' : 'bold'} 12px "Noto Sans TC", sans-serif`,
        active ? '#ffffff' : period.ink, 'center', 9);
      ctx.restore();
    });

    // Regional zoom buttons
    const regW = (mw - (MAP_REGIONS.length - 1) * 8) / MAP_REGIONS.length;
    MAP_REGIONS.forEach((reg, i)=>{
      addBtn(mx + i * (regW + 8), 584, regW, 34, reg.label, '', period.accent,
        ()=>{ mapRegion = reg.id; sfx.move(); }, reg.id === mapRegion, !period.dark);
    });

    // Selected poet card (selection only — hover never rewrites this)
    const sel = mapSel;
    drawPanel(40, 626, W - 80, 78, 'rgba(8,13,28,0.94)', sel ? sel.accentCol : 'rgba(255,209,102,0.55)');
    if(sel){
      SPRITES.drawPortrait(ctx, sel, 52, 634, 62, 62, false, 'idle');
      ctx.textAlign = 'left';
      drawFittedText(`${displayTitle(sel)} · ${sel.years}`,
        126, 648, 820, 'bold 19px "Noto Sans TC", sans-serif', '#ffffff', 'left', 12);
      drawFittedText(`${sel.geo.placeZh} · ${personalityBigLabel(sel.id)} · 流派：${factionLabel(sel.id)}`,
        126, 668, 820, 'bold 14px "Noto Sans TC", sans-serif', '#80ed99', 'left', 10);
      ctx.fillStyle = '#ffe8a3'; ctx.font = '13.5px "Noto Sans TC", sans-serif';
      wrapText(firstSentenceZh(sel.bioZh), 126, 686, 820, 15, 1);
      addBtn(W - 300, 640, 248, 50, mapReturn === 'stageSelect' ? '以其主場開戰 ▶' : '選擇此詩人 ▶', '', '#ffd166', ()=>chooseFromMap(sel), true);
    } else {
      ctx.textAlign = 'left';
      drawFittedText('尚未選擇詩人 — 點按地圖上的名字或圓點選擇，再點一次或按右方按鈕確認',
        60, 660, 860, 'bold 16px "Noto Sans TC", sans-serif', '#ffe8a3', 'left', 11);
      drawFittedText(mapReturn === 'stageSelect' ? '選擇詩人後將以其主場舞台直接開戰' : '選擇後進入選角／對戰流程',
        60, 686, 860, '14px "Noto Sans TC", sans-serif', '#a8b8d0', 'left', 11);
      addBtn(W - 300, 640, 248, 50, '點選名字選擇', '', '#a8b8d0', ()=>sfx.deny(), false);
    }
  }
  function chooseFromMap(sel){
    if(!sel) return;
    sfx.select();
    if(mapReturn === 'stageSelect'){
      // Start the fight directly on the chosen poet's exact home stage.
      stageCursor = (typeof sel.homeStage === 'number') ? sel.homeStage : 0;
      stagePage = Math.floor(stageCursor / 12);
      revealStage(D.STAGES[stageCursor]);
      startMatch(p1Team, p2Team, stageCursor, gameMode);
      return;
    }
    if(mapReturn === 'title'){ gameMode = 'quick1v1'; p1Team = []; p2Team = []; }
    filterRegion = 'all'; filterEra = 'all'; filterZodiac = 'all'; filterMbti = 'all'; filterElement = 'all'; filterFaction = 'all';
    const idx = D.CHARS.indexOf(sel);
    cursor = idx; selectPage = Math.floor(idx / 24);
    scene = 'select';
    pickPoetFromSelect(sel);
  }
  function stageRegionId(s){
    if(!s) return 'europe';
    if(s.region) return s.region;
    const resident = s.poetId ? D.charById(s.poetId) : null;
    return resident ? regionForChar(resident) : 'europe';
  }
  function isHkNostalgiaStage(s){
    return !!(s && (s.id.startsWith('hk_') || s.id === 'hongkong_1950' || s.id === 'hongkong_1980'));
  }
  function filteredStageIndices(){
    const p1c = p1Team.length ? D.charById(p1Team[0]) : null;
    return D.STAGES.map((s, i) => i).filter(i => {
      const s = D.STAGES[i];
      if(stageRegionFilter === 'hk_nostalgia'){
        if(!isHkNostalgiaStage(s)) return false;
      } else if(stageRegionFilter !== 'all' && stageRegionId(s) !== stageRegionFilter){
        return false;
      }
      if(stageFilter === 'all') return true;
      if(s.hidden && stageRegionFilter !== 'hk_nostalgia' && stageRegionFilter !== 'hidden') return false;
      if(stageFilter === 'region'){
        if(!p1c) return true;
        return stageRegionId(s) === regionForChar(p1c) || (regionForChar(p1c) === 'eastasia' && isHkNostalgiaStage(s));
      }
      const resident = s.poetId ? D.charById(s.poetId) : null;
      if(!resident || !p1c) return stageFilter !== 'poet';
      if(stageFilter === 'era'){
        // 同年代: lifetimes overlap, or birth years within 60 years.
        // (e.g. Goethe 1749–1832 excludes Borges/Eliot/Lorca.)
        const aBirth = poetBirth(resident), bBirth = poetBirth(p1c);
        if(aBirth === null || bBirth === null) return false;
        const overlap = aBirth <= poetDeath(p1c) && bBirth <= poetDeath(resident);
        return overlap || Math.abs(aBirth - bBirth) <= 60;
      }
      if(stageFilter === 'poet') return p1Team.includes(s.poetId) || p2Team.includes(s.poetId);
      return true;
    });
  }

  function renderVault(){
    STAGES_API.drawStage(ctx, D.STAGES[12], time, gState);
    ctx.fillStyle = 'rgba(6, 9, 22, 0.90)'; ctx.fillRect(0, 0, W, H);

    addBtn(24, 16, 120, 40, '◀ TITLE 返回', '', '#ff6b6b', ()=>{ scene='title'; sfx.select(); });
    drawOutlinedText('POETRY VAULT & MASTERY · 詩集典藏室與詩人升階', W/2, 46, 'bold 26px "Segoe UI", "Noto Sans TC", sans-serif', '#ffd166', '#000', 'center');

    const verseList = Object.values(SAVE.verses || {});
    drawPanel(960, 16, 296, 40, 'rgba(12, 18, 42, 0.95)', '#5ce1e6');
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffd166'; ctx.font = 'bold 14.5px monospace';
    ctx.fillText(`INK 墨韻: ${SAVE.ink} | MAX COMBO: ${SAVE.maxCombo||0} | TOWER: ${SAVE.bestTower||0}F`, 1108, 41);

    // Tabs
    addBtn(24, 68, 280, 38, `📖 VERSES 詩句 (${verseList.length})`, '對戰收集的雙語詩句 [TAB]', '#5ce1e6', ()=>{
      vaultTab = 'verses'; vaultPage = 0; sfx.move();
    }, vaultTab === 'verses');
    addBtn(316, 68, 290, 38, `⚒ MASTERY · 詩人升階 (${D.CHARS.length})`, '全角色已開放 · 消耗墨韻升階 Lv.1–5', '#ffd166', ()=>{
      vaultTab = 'upgrades'; vaultPage = 0; sfx.move();
    }, vaultTab === 'upgrades');

    if(vaultTab === 'verses'){
      const perPage = 6;
      const totalP = Math.max(1, Math.ceil(verseList.length / perPage));
      vaultPage = clamp(vaultPage, 0, totalP - 1);
      addBtn(W-280, 68, 120, 36, '◀ PREV', '', '#5ce1e6', ()=>{ vaultPage = (vaultPage + totalP - 1) % totalP; sfx.move(); });
      addBtn(W-148, 68, 124, 36, 'NEXT ▶', '', '#ffd166', ()=>{ vaultPage = (vaultPage + 1) % totalP; sfx.move(); });

      // Secret Archon Milestone Bar
      drawPanel(24, 114, W-48, 48, 'rgba(16, 22, 48, 0.92)', '#d5b8ff');
      ctx.textAlign = 'left'; ctx.fillStyle = '#d5b8ff'; ctx.font = 'bold 14px "Noto Sans TC", sans-serif';
      ctx.fillText(fitText(`★ 全部 ${D.CHARS.length} 位詩人已直接開放使用！可消耗墨韻（INK）提升任意詩人的 Mastery 熟練度等級（Lv.1–5）。`, W - 80), 40, 143);

      if(verseList.length === 0){
        drawPanel(24, 174, W-48, 510, 'rgba(10, 16, 36, 0.90)', '#5ce1e6');
        ctx.textAlign = 'center'; ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 20px "Noto Sans TC", sans-serif';
        ctx.fillText('尚無已收集詩句 — 在對戰中命中重擊、必殺技或大絕招即可自動收錄！', W/2, 390);
        ctx.fillStyle = '#a8b8d0'; ctx.font = '15px Georgia, serif';
        ctx.fillText('No verses collected yet — Land Heavy, Special, or Super moves to earn +10 Ink!', W/2, 428);
      } else {
        const slice = verseList.slice(vaultPage * perPage, vaultPage * perPage + perPage);
        slice.forEach((v, idx)=>{
          const col = idx % 2, row = Math.floor(idx / 2);
          const x = 24 + col * 620, y = 174 + row * 170, w = 608, h = 158;
          drawPanel(x, y, w, h, 'rgba(10, 16, 36, 0.92)', 'rgba(255, 209, 102, 0.45)');
          ctx.textAlign = 'left';
          ctx.fillStyle = '#ffd166'; ctx.font = 'bold 15.5px "Noto Sans TC", sans-serif';
          ctx.fillText(fitText(`✦ ${v.name} · ${v.nameZh}`, w - 28), x + 16, y + 26);
          ctx.fillStyle = '#ffffff'; ctx.font = 'italic 15px Georgia, serif';
          const ey = wrapText(v.poem, x + 16, y + 48, w - 32, 17, 3);
          ctx.fillStyle = '#ffe8a3'; ctx.font = '15.5px "Noto Sans TC", sans-serif';
          wrapText(v.poemZh, x + 16, ey + 3, w - 32, 17, 3);
          ctx.fillStyle = '#5ce1e6'; ctx.font = 'bold 13px monospace';
          ctx.fillText(fitText(`${v.src || ''}`, w - 28), x + 16, y + 142);
        });
      }
      ctx.textAlign = 'center'; ctx.fillStyle = '#a8b8d0'; ctx.font = 'bold 14px monospace';
      ctx.fillText(`PAGE ${vaultPage + 1} / ${totalP}`, W/2, 704);
    } else {
      const perPage = 12;
      const totalP = Math.ceil(D.CHARS.length / perPage);
      vaultPage = clamp(vaultPage, 0, totalP - 1);
      addBtn(W-280, 68, 120, 36, '◀ PREV 12', '', '#5ce1e6', ()=>{ vaultPage = (vaultPage + totalP - 1) % totalP; sfx.move(); });
      addBtn(W-148, 68, 124, 36, 'NEXT 12 ▶', '', '#ffd166', ()=>{ vaultPage = (vaultPage + 1) % totalP; sfx.move(); });

      const slice = D.CHARS.slice(vaultPage * perPage, vaultPage * perPage + perPage);
      slice.forEach((c, idx)=>{
        const col = idx % 3, row = Math.floor(idx / 3);
        const x = 24 + col * 414, y = 120 + row * 144, w = 402, h = 132;
        const unlocked = isPoetUnlocked(c);
        const rank = getMasteryRank(c.id);
        drawPanel(x, y, w, h, 'rgba(10, 16, 36, 0.94)', unlocked ? c.accentCol : '#d5b8ff');
        SPRITES.drawPortrait(ctx, c, x + 10, y + 10, 88, 112, false, 'idle');
        if(!unlocked){ ctx.fillStyle='rgba(8,6,22,0.58)'; ctx.fillRect(x+10,y+10,88,112); }

        ctx.textAlign = 'left';
        drawFittedText(displayTitle(c), x + 108, y + 26, 282, 'bold 15.5px "Noto Sans TC", sans-serif', c.accentCol, 'left', 10);
        drawFittedText(unlocked ? `Mastery Lv.${rank.lv} ${rank.zh} · ${rank.en} (${getPoetExp(c.id)} EXP)` : `🔒 SECRET ARCHON`,
          x + 108, y + 48, 282, 'bold 14px monospace', '#ffd166', 'left', 9.5);
        drawFittedText(unlocked ? `+${rank.hpBonus} HP · ×${rank.dmgMult.toFixed(2)} DMG · Start ${rank.meterStart}% POW` : c.unlockReq.label,
          x + 108, y + 68, 282, '13px "Noto Sans TC", sans-serif', '#a8b8d0', 'left', 9.5);

        if(unlocked){
          addBtn(x + 108, y + 84, 276, 36, 'TRAIN +120 EXP (100 INK 墨韻)', '', '#80ed99', ()=>{ trainPoetWithInk(c); });
        } else {
          const cost = c.unlockReq.inkCost || 300;
          addBtn(x + 108, y + 84, 276, 36, `🔓 UNLOCK NOW (${cost} INK)`, '', '#d5b8ff', ()=>{ unlockWithInk(c); });
        }
      });
      ctx.textAlign = 'center'; ctx.fillStyle = '#a8b8d0'; ctx.font = 'bold 14px monospace';
      ctx.fillText(`POETS PAGE ${vaultPage + 1} / ${totalP} (${D.CHARS.length} POETS)`, W/2, 706);
    }
  }

  function renderCodex(){
    const c = D.CHARS[codexIdx];
    const unlocked = isPoetUnlocked(c);
    const rank = getMasteryRank(c.id);
    const stage = D.STAGES[c.homeStage || 0];
    STAGES_API.drawStage(ctx, D.STAGES[c.homeStage || 0], time, gState);
    ctx.fillStyle = 'rgba(6, 9, 20, 0.86)'; ctx.fillRect(0, 0, W, H);

    addBtn(24, 16, 120, 40, '◀ TITLE 返回', '', '#ff6b6b', ()=>{ scene='title'; sfx.select(); });
    drawOutlinedText(`WORLD POETRY CODEX · 世界詩人全圖鑑 (${codexIdx+1}/${D.CHARS.length})`, W/2, 46, 'bold 25px "Segoe UI", "Noto Sans TC", sans-serif', '#ffd166', '#000', 'center');

    addBtn(24, 68, 150, 36, '◀ PREV 上一位', '', c.accentCol, ()=>{ codexIdx=(codexIdx+D.CHARS.length-1)%D.CHARS.length; sfx.move(); });
    addBtn(184, 68, 130, 36, '◀◀ JUMP -8', '', '#5ce1e6', ()=>{ codexIdx=(codexIdx+D.CHARS.length-8)%D.CHARS.length; sfx.move(); });
    addBtn(W-314, 68, 130, 36, 'JUMP +8 ▶▶', '', '#5ce1e6', ()=>{ codexIdx=(codexIdx+8)%D.CHARS.length; sfx.move(); });
    addBtn(W-174, 68, 150, 36, 'NEXT 下一位 ▶', '', c.accentCol, ()=>{ codexIdx=(codexIdx+1)%D.CHARS.length; sfx.move(); });

    drawPanel(24, 116, W-48, 574, 'rgba(10, 16, 36, 0.94)', c.accentCol);
    const tabs = [
      ['profile', 'PROFILE · 詩人檔案'],
      ['moves', 'MOVES · 招式解說'],
      ['stage', 'STAGE · 舞台導覽']
    ];
    tabs.forEach(([id, label], index)=>{
      addBtn(40 + index*176, 126, 164, 34, label, '', id === codexTab ? '#ffd166' : '#5ce1e6', ()=>{
        codexTab = id; sfx.move();
      }, id === codexTab);
    });
    ctx.textAlign = 'left';
    ctx.fillStyle = c.accentCol; ctx.font = 'bold 26px "Segoe UI", "Noto Sans TC", sans-serif';
    drawFittedText(displayTitle(c) + (unlocked ? '' : '  🔒 HIDDEN'), 568, 152, 654, 'bold 26px "Segoe UI", "Noto Sans TC", sans-serif', c.accentCol, 'left', 15);
    ctx.fillStyle = '#5ce1e6'; ctx.font = 'bold 15.5px monospace';
    drawFittedText(`${c.country} (${c.years}) · ${c.archetype} · Mastery Lv.${rank.lv} ${rank.zh}`, 568, 176, 654, 'bold 15.5px monospace', '#5ce1e6', 'left', 9);
    const pers = personalityOf(c.id);
    if(pers){
      const el = ZODIAC_ELEMENT[pers.zodiac];
      const elCol = el ? ELEMENT_COLOR[el] : '#d5b8ff';
      drawFittedText(personalityBigLabel(c.id), 568, 202, 300, '900 22px "Noto Sans TC", sans-serif', elCol, 'left', 14);
      drawFittedText(pers.zodiacBasis, 1222, 202, 340, '13.5px "Noto Sans TC", sans-serif', '#a8b8d0', 'right', 10);
    }

    SPRITES.drawPortrait(ctx, c, 48, 174, 220, 255, false, 'idle');
    const demo = { char: c, x: 158, y: 668, facing:1, state:'idle', anim:time, crouching:false, blocking:false, attack:null, buffTime:0, counter:0, enjabGlow:0, rollT:0, hitstun:0, trail:[], onGround:true };
    ctx.save();
    ctx.translate(158, 668); ctx.scale(0.60, 0.60); ctx.translate(-158, -668);
    SPRITES.drawFighter(ctx, demo, time, 668);
    ctx.restore();

    if(codexTab === 'profile'){
      let cy = 214;
      const codexFaction = factionOf(c.id);
      if(codexFaction){
        drawFittedText(`流派 FACTION：${codexFaction.primary}${codexFaction.secondary ? ' · ' + codexFaction.secondary : ''}（同流派援護攻擊 +5% · 分數 ×1.25）`,
          568, cy + 10, 654, 'bold 14.5px "Noto Sans TC", sans-serif', '#80ed99', 'left', 10);
        cy += 18;
      }
      if(pers && pers.relationZh && pers.relationZh.trim()){
        ctx.fillStyle = '#f2e9ff'; ctx.font = '14px "Noto Sans TC", sans-serif';
        cy = wrapText(pers.relationZh, 568, cy + 8, 654, 18, 2);
      }
      // Full bilingual bios: line budgets + wrapText font-shrink keep the
      // complete text above the quote box (no ellipsis truncation).
      ctx.fillStyle = '#ffe8a3'; ctx.font = '14px "Noto Sans TC", sans-serif';
      cy = wrapText(c.bioZh, 568, cy + 3, 654, 17, 4);
      ctx.fillStyle = '#ffffff'; ctx.font = '13px Georgia, serif';
      cy = wrapText(c.bio, 568, cy + 1, 654, 15, 6);
      ctx.fillStyle = '#5ce1e6'; ctx.font = 'bold 13.5px "Noto Sans TC", sans-serif';
      cy = wrapText(`✦ ${c.knowledgeZh}${c.geo ? ` · 主要活動地：${c.geo.placeZh}` : ''}`, 568, cy + 3, 654, 16, 2);
      // Authentic quotation (original line / published translation) — kept
      // distinct from the original battle captions used for moves.
      if(c.quote){
        const qy = 522; // text block above ends <=512; quote box 522-626
        drawPanel(568, qy, 654, 104, 'rgba(255,209,102,0.08)', '#ffd166');
        drawFittedText(`❝ 原詩句 AUTHENTIC LINE · ${c.quote.langNote}`, 584, qy + 22, 622, 'bold 14px "Noto Sans TC", sans-serif', '#ffd166', 'left', 10);
        ctx.fillStyle = '#ffffff'; ctx.font = 'italic 15.5px Georgia, "Noto Sans TC", serif';
        let qy2 = wrapText(c.quote.quoteEn, 584, qy + 44, 622, 19, 2);
        ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 16px "Noto Sans TC", sans-serif';
        qy2 = wrapText(c.quote.quoteZh, 584, qy2 + 2, 622, 20, 1);
        drawFittedText(`— ${c.quote.source}`, 584, qy + 96, 622, '13px "Segoe UI", "Noto Sans TC", sans-serif', '#a8b8d0', 'left', 10);
      }
      if(pers){
        drawFittedText(`MBTI ${pers.mbti}（詮釋性歸屬）：${pers.mbtiNoteZh}`, 568, 642, 654, '13.5px "Noto Sans TC", sans-serif', '#d5b8ff', 'left', 10);
      }
      drawFittedText(`♫ 主題音樂：${BGM_THEMES[themeForChar(c.id)].label}`, 568, 660, 654, '14px "Segoe UI", "Noto Sans TC", sans-serif', '#d9e4f5', 'left', 10);
      drawFittedText(`主場舞台：${stage.nameZh} · ${c.style} · ${c.prop}意象`, 568, 678, 654, '14px "Segoe UI", "Noto Sans TC", sans-serif', '#a8b8d0', 'left', 10);
    } else if(codexTab === 'moves'){
      const moves = [
        ['[J] LIGHT', c.moves.light],
        ['[K] HEAVY', c.moves.heavy],
        ['[L] SPECIAL 1', c.moves.special],
        ['[;] SPECIAL 2', c.moves.special2]
      ];
      moves.forEach(([tag, move], index)=>{
        const col = index % 2, row = Math.floor(index / 2);
        const x = 568 + col*330, y = 202 + row*198, w = 312, h = 190;
        drawPanel(x, y, w, h, 'rgba(255,255,255,0.04)', index >= 2 ? '#ffd166' : c.accentCol);
        ctx.fillStyle = index >= 2 ? '#ffd166' : c.accentCol; ctx.font = 'bold 15px "Segoe UI", "Noto Sans TC", sans-serif';
        drawFittedText(`${tag} · ${move.name} · ${move.nameZh}`, x+12, y+22, w-24, 'bold 15px "Segoe UI", "Noto Sans TC", sans-serif', index >= 2 ? '#ffd166' : c.accentCol, 'left', 10);
        ctx.fillStyle = '#d9e4f5'; ctx.font = 'italic 13.5px Georgia, serif';
        let my = wrapText(move.explanation, x+12, y+46, w-24, 17, 4);
        ctx.fillStyle = '#ffe8a3'; ctx.font = '13.5px "Noto Sans TC", sans-serif';
        my = wrapText(move.explanationZh, x+12, my+4, w-24, 17, 4);
        ctx.fillStyle = '#80ed99'; ctx.font = 'bold 12.5px monospace';
        drawFittedText(`${move.src}`, x+12, y+180, w-24, 'bold 12.5px monospace', '#80ed99', 'left', 9.5);
      });
      const superMove = c.moves.super;
      drawPanel(568, 598, 654, 76, 'rgba(255,209,102,0.09)', '#ffd166');
      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 15px "Segoe UI", "Noto Sans TC", sans-serif';
      drawFittedText(`[SPACE] ${superMove.name} · ${superMove.nameZh}`, 580, 620, 630, 'bold 15px "Segoe UI", "Noto Sans TC", sans-serif', '#ffd166', 'left', 10);
      ctx.fillStyle = '#d9e4f5'; ctx.font = '13.5px "Segoe UI", "Noto Sans TC", sans-serif';
      wrapText(`${superMove.explanationZh}`, 580, 644, 630, 18, 2);
    } else {
      // Stage tour: scene thumbnail first, then the poet-linked lore.
      drawPanel(568, 196, 654, 492, 'rgba(255,255,255,0.04)', stage.accent);
      ctx.fillStyle = stage.accent; ctx.font = 'bold 21px "Segoe UI", "Noto Sans TC", sans-serif';
      drawFittedText(`${stage.nameZh}`, 582, 226, 626, 'bold 21px "Segoe UI", "Noto Sans TC", sans-serif', stage.accent, 'left', 12);
      ctx.fillStyle = '#d9e4f5'; ctx.font = 'bold 14px monospace';
      drawFittedText(stage.name, 582, 248, 626, 'bold 14px monospace', '#d9e4f5', 'left', 10);
      STAGES_API.drawStageThumbnail(ctx, stage, 582, 260, 626, 220, time);
      if(!STAGES_API.hasPaintedStage(stage)){
        ctx.fillStyle = 'rgba(6,9,20,0.72)'; ctx.fillRect(582, 452, 626, 28);
        ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 13.5px "Noto Sans TC", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('場景縮圖（程式繪景預覽）· 正式背景圖生成後自動取代', 582 + 313, 471);
        ctx.textAlign = 'left';
      }
      ctx.fillStyle = '#ffe8a3'; ctx.font = '15.5px "Noto Sans TC", sans-serif';
      let sy = wrapText(stage.loreZh, 582, 506, 626, 21, 3);
      ctx.fillStyle = '#ffffff'; ctx.font = '14.5px Georgia, serif';
      sy = wrapText(stage.lore, 582, sy + 4, 626, 19, 3);
      ctx.fillStyle = '#5ce1e6'; ctx.font = 'bold 14px "Noto Sans TC", sans-serif';
      wrapText(`⚙ ${stage.gimmick}`, 582, sy + 6, 626, 18, 2);
      ctx.fillStyle = '#a8b8d0'; ctx.font = '13.5px monospace';
      drawFittedText(`Stage ${c.homeStage+1} / ${D.STAGES.length} · ${stage.poet} · ♫ ${BGM_THEMES[themeForChar(c.id)].label}`, 582, 674, 626, '13.5px monospace', '#a8b8d0', 'left', 9.5);
    }
  }

  function drawPoetProjectileMotif(pid, p, sz, t){
    const col = p.color || '#ffd166';
    const r = sz * 0.44;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = 2.4;

    if(pid === 'libai'){
      // Tang Spirit Sword cross-star & celestial slash trail
      ctx.rotate(t * 7);
      for(let k=0; k<4; k++){
        ctx.rotate(Math.PI * 0.5);
        ctx.beginPath(); ctx.moveTo(0, -r*1.25); ctx.lineTo(5, -r*0.25); ctx.lineTo(-5, -r*0.25); ctx.closePath(); ctx.fill();
      }
    } else if(pid === 'sushi' || pid === 'lofu'){
      // Calligraphic ink brush ring + 3 ink droplets
      ctx.lineWidth = 4; ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.arc(0, 0, r*0.95, t*4, t*4 + Math.PI*1.55); ctx.stroke();
      for(let k=0; k<3; k++){
        const a = t*5 + k*2.1;
        ctx.beginPath(); ctx.arc(Math.cos(a)*r*1.08, Math.sin(a)*r*1.08, 4.5, 0, Math.PI*2); ctx.fill();
      }
    } else if(pid === 'liaowei'){
      // Leica camera shutter aperture blades
      ctx.globalAlpha = 0.82;
      ctx.strokeRect(-r*0.92, -r*0.72, r*1.84, r*1.44);
      for(let k=0; k<6; k++){
        const a = (k/6)*Math.PI*2 + t*3;
        ctx.beginPath(); ctx.moveTo(Math.cos(a)*r*0.28, Math.sin(a)*r*0.28); ctx.lineTo(Math.cos(a+0.4)*r*0.85, Math.sin(a+0.4)*r*0.85); ctx.stroke();
      }
    } else if(pid === 'transtromer'){
      // Floating glowing piano keys & stave
      ctx.globalAlpha = 0.78;
      for(let k=-2; k<=2; k++){
        ctx.strokeRect(k*9 - 4, -r*0.95, 7, 14);
      }
    } else if(pid === 'pessoa' || pid === 'eliot' || pid === 'adonis'){
      // Rotating twin heteronym squares / Damascus 8-point mirror star
      ctx.globalAlpha = 0.75;
      ctx.rotate(t * 3.2);
      ctx.strokeRect(-r*0.72, -r*0.72, r*1.44, r*1.44);
      ctx.rotate(Math.PI * 0.25);
      ctx.strokeRect(-r*0.72, -r*0.72, r*1.44, r*1.44);
    } else if(pid === 'lorca'){
      // Green Duende crescent moon + guitar string rays
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(0, 0, r*0.95, -Math.PI*0.65, Math.PI*0.65); ctx.stroke();
      for(let s=-1; s<=1; s++){ ctx.beginPath(); ctx.moveTo(-r*0.7, s*8); ctx.lineTo(r*0.7, s*8); ctx.stroke(); }
    } else if(pid === 'haizi' || pid === 'whitman' || pid === 'zhengchouyu'){
      // Radiating golden wheat / prairie grass / willow rays
      ctx.globalAlpha = 0.76;
      for(let k=0; k<8; k++){
        const a = (k/8)*Math.PI*2 + t*2.5;
        ctx.beginPath(); ctx.moveTo(Math.cos(a)*r*0.55, Math.sin(a)*r*0.55); ctx.lineTo(Math.cos(a)*r*1.15, Math.sin(a)*r*1.15); ctx.stroke();
      }
    } else if(pid === 'basho' || pid === 'yeshi' || pid === 'yugwongchung'){
      // Concentric Zen pond / tea steam / jade ripples
      ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.ellipse(0, 0, r*1.05, r*0.45, 0, 0, Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, r*0.68, r*0.28, 0, 0, Math.PI*2); ctx.stroke();
    } else if(pid === 'vallejo' || pid === 'mandelstam' || pid === 'akhmatova'){
      // Jagged storm lightning / hexagonal ice crystal
      ctx.globalAlpha = 0.82;
      ctx.beginPath();
      for(let k=0; k<6; k++){
        const a = (k/6)*Math.PI*2 + t*2.2;
        const px = Math.cos(a)*r*0.95, py = Math.sin(a)*r*0.95;
        if(k===0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
    } else if(pid === 'dickinson' || pid === 'rilke' || pid === 'zagajewski'){
      // Twin luminous angel / swift / hope wing arcs
      ctx.globalAlpha = 0.80;
      [-1, 1].forEach(d => {
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(d*r*0.8, -r*0.95, d*r*1.2, -r*0.2); ctx.stroke();
      });
    } else if(pid === 'baudelaire' || pid === 'hankang' || pid === 'beidao'){
      // Blooming 5-petal rose / camellia outline
      ctx.globalAlpha = 0.78;
      for(let k=0; k<5; k++){
        const a = (k/5)*Math.PI*2 + t*2;
        ctx.beginPath(); ctx.ellipse(Math.cos(a)*r*0.65, Math.sin(a)*r*0.65, r*0.36, r*0.18, a, 0, Math.PI*2); ctx.stroke();
      }
    } else if(pid === 'tagore' || pid === 'rimbaud'){
      // Orbiting lotus/starlight dots
      ctx.globalAlpha = 0.82;
      for(let k=0; k<6; k++){
        const a = (k/6)*Math.PI*2 + t*4.5;
        ctx.beginPath(); ctx.arc(Math.cos(a)*r*0.98, Math.sin(a)*r*0.98, 3.8, 0, Math.PI*2); ctx.fill();
      }
    } else {
      const theme = (D.charById(pid).visualTheme || { id:1, shape:'orbit', trail:'ember' });
      const phase = t * (2.4 + (theme.id % 7) * 0.18) + theme.id * 0.31;
      ctx.globalAlpha = 0.78;
      ctx.rotate(phase * 0.18);
      ctx.beginPath();
      if(theme.shape === 'diamond'){
        ctx.moveTo(0,-r); ctx.lineTo(r*0.72,0); ctx.lineTo(0,r); ctx.lineTo(-r*0.72,0); ctx.closePath();
      } else if(theme.shape === 'triangle'){
        ctx.moveTo(0,-r); ctx.lineTo(r*0.88,r*0.72); ctx.lineTo(-r*0.88,r*0.72); ctx.closePath();
      } else if(theme.shape === 'hexagon'){
        for(let k=0;k<6;k++){ const a=k*Math.PI/3-Math.PI/2; const x=Math.cos(a)*r,y=Math.sin(a)*r; k?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.closePath();
      } else if(theme.shape === 'cross'){
        ctx.moveTo(-r*0.22,-r); ctx.lineTo(r*0.22,-r); ctx.lineTo(r*0.22,-r*0.22); ctx.lineTo(r,-r*0.22); ctx.lineTo(r,r*0.22); ctx.lineTo(r*0.22,r*0.22); ctx.lineTo(r*0.22,r); ctx.lineTo(-r*0.22,r); ctx.lineTo(-r*0.22,r*0.22); ctx.lineTo(-r,r*0.22); ctx.lineTo(-r,-r*0.22); ctx.lineTo(-r*0.22,-r*0.22); ctx.closePath();
      } else if(theme.shape === 'star'){
        for(let k=0;k<10;k++){ const a=k*Math.PI/5-Math.PI/2; const rr=k%2?r:r*0.42; const x=Math.cos(a)*rr,y=Math.sin(a)*rr; k?ctx.lineTo(x,y):ctx.moveTo(x,y); } ctx.closePath();
      } else if(theme.shape === 'crescent'){
        ctx.arc(0,0,r,0,Math.PI*2); ctx.arc(r*0.34,-r*0.12,r*0.72,0,Math.PI*2,true);
      } else if(theme.shape === 'spiral'){
        for(let k=0;k<80;k++){ const a=k*0.23; const rr=r*k/79; const x=Math.cos(a)*rr,y=Math.sin(a)*rr; k?ctx.lineTo(x,y):ctx.moveTo(x,y); }
      } else if(theme.shape === 'square'){
        ctx.rect(-r*0.72,-r*0.72,r*1.44,r*1.44);
      } else if(theme.shape === 'petal'){
        for(let k=0;k<6;k++){ const a=k*Math.PI/3; ctx.save(); ctx.rotate(a); ctx.ellipse(0,-r*0.52,r*0.28,r*0.58,0,0,Math.PI*2); ctx.restore(); }
      } else if(theme.shape === 'rune'){
        ctx.moveTo(-r*0.72,-r*0.72); ctx.lineTo(r*0.72,r*0.72); ctx.moveTo(r*0.72,-r*0.72); ctx.lineTo(-r*0.72,r*0.72); ctx.moveTo(0,-r); ctx.lineTo(0,r);
      } else if(theme.shape === 'wave'){
        ctx.moveTo(-r,r*0.25); ctx.bezierCurveTo(-r*0.5,-r*0.75,r*0.5,r*0.75,r,r*0.25);
      } else {
        ctx.arc(0,0,r*0.82,0,Math.PI*2);
      }
      ctx.stroke();
      ctx.setLineDash(theme.trail === 'echo' ? [7,5] : []);
      ctx.beginPath(); ctx.arc(0,0,r*(theme.trail==='pulse'?1.16:1.02),phase,phase+Math.PI*(theme.trail==='mist'?1.2:1.75)); ctx.stroke();
      ctx.setLineDash([]);
      const dots = theme.trail === 'prism' ? 6 : theme.trail === 'leaf' ? 4 : 3;
      for(let k=0;k<dots;k++){
        const a=phase+k*Math.PI*2/dots;
        const rr=r*(1.05+(theme.id%3)*0.08);
        ctx.beginPath();
        if(theme.trail==='ink') ctx.ellipse(Math.cos(a)*rr,Math.sin(a)*rr,5,9,a,0,Math.PI*2);
        else ctx.arc(Math.cos(a)*rr,Math.sin(a)*rr,theme.trail==='spark'?4.5:3.2,0,Math.PI*2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function renderFight(){
    const p1Bench = gameMode === 'team3v3' ? p1Team.filter((_, i)=>i!==p1Idx).map(D.charById) : [];
    const p2Bench = gameMode === 'team3v3' ? p2Team.filter((_, i)=>i!==p2Idx).map(D.charById) : [];

    STAGES_API.drawStage(ctx, currentStage, time, gState, p1Bench, p2Bench);

    // Draw Wasteland Echo Zones
    if(gState.echoZones){
      gState.echoZones.forEach(z=>{
        ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = z.color;
        ctx.beginPath(); ctx.ellipse(z.x, FLOOR+4, 110, 14, 0, 0, Math.PI*2); ctx.fill(); ctx.restore();
      });
    }

    // Draw Hazards (Illustrated VFX sprites: lightning pillars, calligraphy steles, peat eruptions, wild iris)
    for(const h of hazards){
      if(h.type === 'pillar'){
        if(h.t <= 0){
          ctx.save();
          ctx.strokeStyle = h.color || '#ffd166'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.ellipse(h.x, FLOOR, 54, 14, 0, 0, Math.PI*2); ctx.stroke();
          ctx.restore();
          continue;
        }
        const rise = Math.min(1, Math.max(0, h.t / 0.16));
        const oid = h.owner && h.owner.char ? h.owner.char.id : '';
        const im = (currentStage.gimmickId === 'bogtremor' || oid === 'heaney') ? VFX_IMGS.bogpillar : VFX_IMGS.pillar;
        if(im && im.complete && im.naturalWidth > 0 && rise > 0){
          ctx.save();
          ctx.globalAlpha = Math.min(1, h.life * 1.4);
          const pw = 180, ph = 330 * rise;
          ctx.drawImage(im, h.x - pw*0.5, FLOOR - ph + 8, pw, ph);
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha *= 0.45;
          ctx.drawImage(im, h.x - pw*0.55, FLOOR - ph + 8, pw*1.1, ph);
          ctx.restore();
        }
      } else if(h.type === 'wall'){
        const im = VFX_IMGS.stele;
        if(im && im.complete && im.naturalWidth > 0){
          ctx.save();
          ctx.globalAlpha = Math.min(1, h.life * 1.2);
          ctx.drawImage(im, h.x - 76, FLOOR - 196, 152, 200);
          ctx.restore();
        }
      } else if(h.type === 'bog'){
        const oid = h.owner && h.owner.char ? h.owner.char.id : '';
        const im = oid === 'gluck' ? VFX_IMGS.iris : VFX_IMGS.bogpillar;
        if(im && im.complete && im.naturalWidth > 0){
          ctx.save();
          ctx.globalAlpha = Math.min(1, h.life * 1.1);
          if(oid === 'gluck'){
            const s = 155 + Math.sin(time*6)*8;
            ctx.drawImage(im, h.x - s*0.5, FLOOR - s*0.82, s, s);
          } else {
            ctx.drawImage(im, h.x - 102, FLOOR - 192, 204, 200);
          }
          ctx.restore();
        }
      }
    }

    // Draw Floating Muse Word Orbs (Illustrated Aleph / Crane Spirits)
    for(const ob of museOrbs){
      ctx.save();
      ctx.translate(ob.x, ob.y);
      const im = ob.tpl.id === 'speed' ? VFX_IMGS.crane : VFX_IMGS.aleph;
      if(im && im.complete && im.naturalWidth > 0){
        ctx.save();
        ctx.rotate(Math.sin(ob.t*2.4)*0.12);
        ctx.drawImage(im, -38, -38, 76, 76);
        ctx.restore();
      }
      drawOutlinedText(ob.tpl.label, 0, -40, 'bold 14px "Noto Sans TC", sans-serif', '#ffd166', '#000', 'center');
      ctx.restore();
    }

    // Fighters + Striker
    if(p2) SPRITES.drawFighter(ctx, p2, time, FLOOR);
    if(p1) SPRITES.drawFighter(ctx, p1, time, FLOOR);
    if(striker){
      SPRITES.drawFighter(ctx, { char: striker.char, x: striker.x, y: striker.y, facing: striker.facing, state:'jump', anim:time, crouching:false, blocking:false, attack:null, buffTime:0, counter:0, enjabGlow:0, rollT:0, hitstun:0, trail:[], onGround:false }, time, FLOOR);
    }

    // Illustrated 2000s KOF/SF3 Raster Projectiles
    for(const p of projectiles){
      const key = pickProjectileVfx(p);
      const im = VFX_IMGS[key];
      const sz = key === 'saxwave' ? Math.max(118, p.r*3.0) : Math.max(88, p.r*3.7);
      ctx.save();
      ctx.translate(p.x, p.y);
      if(p.spin && key !== 'desk' && key !== 'saxwave') ctx.rotate(p.rot || 0);
      else if(Math.abs(p.vx) > 10) ctx.scale(Math.sign(p.vx), 1);

      if(im && im.complete && im.naturalWidth > 0){
        ctx.drawImage(im, -sz*0.5, -sz*0.5, sz, sz);
        // Additive energy glow pass
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.28;
        ctx.drawImage(im, -sz*0.56, -sz*0.56, sz*1.12, sz*1.12);
      } else {
        ctx.fillStyle = p.color || '#ffd166';
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI*2); ctx.fill();
      }
      // Signature Poet Motif Aura & Floating Glyph around projectiles
      const pid = p.owner && p.owner.char ? p.owner.char.id : '';
      drawPoetProjectileMotif(pid, p, sz, time);
      if(p.glyph && p.shape !== 'textwave'){
        ctx.restore();
        ctx.save();
        ctx.translate(p.x, p.y);
        drawOutlinedText(p.glyph, 0, 6, 'bold 18px "Noto Sans TC", sans-serif', '#ffffff', p.color || '#000', 'center');
      }
      if(p.shape === 'textwave' && p.text){
        ctx.restore();
        ctx.save();
        ctx.translate(p.x, p.y - sz*0.42);
        drawOutlinedText(p.text, 0, 0, 'italic 900 17px "Impact", "Noto Sans TC", sans-serif', '#ffffff', '#120a24', 'center');
      }
      ctx.restore();
    }

    // Particles
    for(const p of particles){
      ctx.save(); ctx.globalAlpha = clamp(p.life/p.max, 0, 1);
      if(p.glyph){ drawOutlinedText(p.glyph, p.x, p.y, 'bold 18px "Noto Sans TC", sans-serif', p.color, '#000', 'center'); }
      else { ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, p.sz, p.sz); }
      ctx.restore();
    }

    // Illustrated KOF Flame & Cyan Guard Hit-Sparks
    for(const sp of hitSparks){
      const prog = sp.t / sp.dur;
      const alpha = Math.max(0, 1 - prog);
      const sz = (sp.big ? 230 : 155) * (0.45 + prog * 0.85);
      const im = sp.isGuard ? VFX_IMGS.guardspark : VFX_IMGS.hitspark;
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.rotate(sp.rot);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha;
      if(im && im.complete && im.naturalWidth > 0){
        ctx.drawImage(im, -sz*0.5, -sz*0.5, sz, sz);
      }
      ctx.restore();
    }

    // 60 per-poet move-effect images (special / super bursts)
    for(const ef of moveEffects){
      const im = effectImg(ef.id);
      if(!im) continue;
      const prog = ef.t / ef.dur;
      const sz = (ef.big ? 460 : 300) * (0.55 + prog * 0.75);
      ctx.save();
      ctx.translate(ef.x, ef.y);
      ctx.rotate(ef.rot + prog * 0.25);
      if(ef.flip) ctx.scale(-1, 1);
      ctx.globalAlpha = Math.max(0, (1 - prog * 0.85));
      ctx.shadowColor = 'rgba(255,220,120,0.95)'; ctx.shadowBlur = 34;
      ctx.drawImage(im, -sz * 0.5, -sz * 0.5, sz, sz);
      ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= 0.55;
      ctx.drawImage(im, -sz * 0.5, -sz * 0.5, sz, sz);
      ctx.restore();
    }

    for(const pp of popups){
      ctx.save(); ctx.globalAlpha = clamp(pp.life/pp.max, 0, 1);
      let lbl = pp.textZh ? `${pp.textEn} ${pp.textZh}` : pp.textEn;
      let fontPx = pp.big ? 22 : 15;
      ctx.font = `italic 900 ${fontPx}px "Impact", "Segoe UI", "Noto Sans TC", sans-serif`;
      while(fontPx > 13 && ctx.measureText(lbl).width > W - 48){
        fontPx -= 1;
        ctx.font = `italic 900 ${fontPx}px "Impact", "Segoe UI", "Noto Sans TC", sans-serif`;
      }
      lbl = fitText(lbl, W - 48);
      const fontStr = ctx.font;
      const tw = ctx.measureText(lbl).width;
      const px = clamp(pp.x, 18 + tw/2, W - 18 - tw/2);
      const py = Math.max(122, pp.y);
      drawOutlinedText(lbl, px, py, fontStr, pp.color, '#000', 'center');
      ctx.restore();
    }

    // Illustrated MAX Super Spectacle (Distinct choreography per Super Type!)
    if(superFX){
      const p = 1 - (superFX.t / superFX.dur);
      const st = superFX.superType || 'onion_tsunami';
      const ox = superFX.o ? superFX.o.x : W/2;
      const fxPos = superFX.f ? superFX.f.x : W/2;
      const sKey = pickSuperVfx(superFX.id);
      const sIm = VFX_IMGS[sKey];
      const pIm = VFX_IMGS.pillar;
      ctx.save();
      if(st === 'crow_eclipse' || st === 'aleph_singularity' || st === 'chronos_freeze' || st === 'baltic_piano_stasis' || st === 'death_stone_void' || st === 'neva_requiem_ice' || st === 'albatross_abyss' || st === 'drunken_boat_maelstrom'){
        ctx.fillStyle = (st === 'chronos_freeze' || st === 'baltic_piano_stasis' || st === 'neva_requiem_ice') ? `rgba(120, 225, 255, ${0.26 * p})` : `rgba(8, 4, 24, ${0.50 * p})`;
        ctx.fillRect(0, 0, W, FLOOR);
      }
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = clamp(p * 0.92, 0, 0.92);
      if(st === 'golden_shockwave' || st === 'hawk_brass' || st === 'sonic_howl' || st === 'barbaric_yawp_cosmos' || st === 'jade_gourd_nostalgia' || st === 'haiku_frog_ripple'){
        const rad = 110 + superFX.t * 440;
        ctx.strokeStyle = superFX.color; ctx.lineWidth = 8 * p;
        ctx.beginPath(); ctx.arc(fxPos, FLOOR - 135, rad, 0, Math.PI*2); ctx.stroke();
        ctx.beginPath(); ctx.arc(fxPos, FLOOR - 135, rad * 0.65, 0, Math.PI*2); ctx.stroke();
        if(st === 'haiku_frog_ripple'){
          for(let r=0; r<4; r++){ ctx.beginPath(); ctx.ellipse(ox, FLOOR - 8, (rad*0.45) + r*65, ((rad*0.10) + r*15), 0, 0, Math.PI*2); ctx.stroke(); }
        } else if(st === 'barbaric_yawp_cosmos'){
          ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4.5 * p;
          for(let k=0; k<12; k++){ const a = (k/12)*Math.PI*2 + superFX.t*1.6; ctx.beginPath(); ctx.moveTo(fxPos + Math.cos(a)*45, FLOOR - 135 + Math.sin(a)*45); ctx.lineTo(fxPos + Math.cos(a)*rad*1.15, FLOOR - 135 + Math.sin(a)*rad*1.15); ctx.stroke(); }
        } else if(st === 'jade_gourd_nostalgia'){
          ctx.strokeStyle = '#80ed99'; ctx.lineWidth = 5 * p;
          for(let s=0; s<3; s++){ ctx.beginPath(); ctx.arc(fxPos, FLOOR - 145, 75 + s*55, superFX.t*4 + s, superFX.t*4 + s + Math.PI*1.3); ctx.stroke(); }
        }
      } else if(st === 'milky_way_sword_immortal' || st === 'red_cliff_ink_scroll' || st === 'feathered_hope_barrage' || st === 'mutilated_world_swifts'){
        ctx.strokeStyle = superFX.color; ctx.lineWidth = 6 * p;
        for(let k=-3; k<=3; k++){
          const sx = clamp(ox + k*95 - 110, 40, W-40), ex = clamp(ox + k*55 + 80, 40, W-40);
          ctx.beginPath(); ctx.moveTo(sx, 30); ctx.lineTo(ex, FLOOR); ctx.stroke();
          if(st === 'milky_way_sword_immortal'){
            // Luminous flying Tang spirit blades descending from above
            ctx.fillStyle = '#e0fbfc';
            ctx.beginPath(); ctx.moveTo(ex, FLOOR - 24); ctx.lineTo(ex - 9, FLOOR - 68); ctx.lineTo(ex + 9, FLOOR - 68); ctx.closePath(); ctx.fill();
          }
        }
        if(st === 'milky_way_sword_immortal'){
          ctx.fillStyle = `rgba(224, 251, 252, ${0.85*p})`; ctx.beginPath(); ctx.arc(W*0.5, 145, 58, 0, Math.PI*2); ctx.fill();
        }
        if(st === 'red_cliff_ink_scroll'){
          ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 10 * p;
          ctx.beginPath(); ctx.moveTo(60, FLOOR - 135); ctx.bezierCurveTo(W*0.35, FLOOR-220, W*0.65, FLOOR-50, W-60, FLOOR-135); ctx.stroke();
        } else if(st === 'mutilated_world_swifts'){
          ctx.strokeStyle = '#f4d35e'; ctx.lineWidth = 4 * p;
          for(let s=0; s<8; s++){
            const a = (s/8)*Math.PI*2 + superFX.t*3.2;
            const sx = ox + Math.cos(a)*165, sy = FLOOR - 180 + Math.sin(a)*85;
            ctx.beginPath(); ctx.moveTo(sx-18, sy-5); ctx.quadraticCurveTo(sx, sy+8, sx+18, sy-5); ctx.stroke();
          }
        } else if(st === 'feathered_hope_barrage'){
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5 * p;
          for(let d=0; d<6; d++){
            const dy = 150 + d*72;
            ctx.beginPath(); ctx.moveTo(ox - 190, dy); ctx.lineTo(ox - 110, dy); ctx.moveTo(ox + 110, dy); ctx.lineTo(ox + 190, dy); ctx.stroke();
          }
        }
      } else if(st === 'dante_divina_commedia'){
        // Three-realm vertical ascension: Inferno crimson flames -> Purgatorio terraces -> Paradiso golden rose
        const cx = W * 0.5, cy = 220;
        for(let r=0; r<6; r++){
          ctx.strokeStyle = r < 2 ? `rgba(255, 89, 94, ${0.75*p})` : (r < 4 ? `rgba(255, 209, 102, ${0.8*p})` : `rgba(255, 250, 220, ${0.9*p})`);
          ctx.lineWidth = (5.5 - r*0.5) * p;
          ctx.beginPath(); ctx.arc(cx, cy, 48 + r*46 + (1-p)*40, superFX.t*1.5 + r, superFX.t*1.5 + r + Math.PI*1.6); ctx.stroke();
        }
        for(let k=0; k<12; k++){
          const a = (k/12)*Math.PI*2 + superFX.t*1.2;
          ctx.strokeStyle = `rgba(255, 215, 0, ${0.7*p})`; ctx.lineWidth = 3 * p;
          ctx.beginPath(); ctx.moveTo(cx + Math.cos(a)*40, cy + Math.sin(a)*40); ctx.lineTo(cx + Math.cos(a)*260, cy + Math.sin(a)*260); ctx.stroke();
        }
      } else if(st === 'homer_wine_dark_sea'){
        // Wine-dark Aegean sea swells + golden Trojan sun arc
        ctx.strokeStyle = `rgba(157, 78, 221, ${0.75*p})`; ctx.lineWidth = 8 * p;
        for(let w=0; w<4; w++){
          ctx.beginPath();
          for(let x=0; x<=W; x+=40){
            const y = FLOOR - 90 - w*45 + Math.sin(x*0.014 + superFX.t*6 + w)*24;
            x===0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = `rgba(255, 214, 102, ${0.85*p})`; ctx.lineWidth = 4 * p;
        ctx.beginPath(); ctx.arc(W/2, FLOOR - 40, 280, Math.PI, Math.PI*2); ctx.stroke();
      } else if(st === 'shakespeare_tempest_globe'){
        // Globe Theatre twin stage spotlights + Tempest lightning + golden folio leaves
        ctx.fillStyle = `rgba(255, 215, 0, ${0.18*p})`;
        ctx.beginPath(); ctx.moveTo(160, 0); ctx.lineTo(ox - 110, FLOOR); ctx.lineTo(ox + 110, FLOOR); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(W - 160, 0); ctx.lineTo(ox - 110, FLOOR); ctx.lineTo(ox + 110, FLOOR); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = `rgba(92, 225, 230, ${0.85*p})`; ctx.lineWidth = 4.5 * p;
        for(let l=0; l<3; l++){
          const lx = ox + (l-1)*140;
          ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx - 35, 190); ctx.lineTo(lx + 25, 340); ctx.lineTo(lx - 15, FLOOR); ctx.stroke();
        }
      } else if(st === 'goethe_faust_spectrum'){
        // Goethe's 7-band Theory of Colours rainbow + alchemical golden hexagon
        const spec = ['#ff595e','#ff9f1c','#ffca3a','#8ac926','#1982c4','#6a4c93','#d5b8ff'];
        spec.forEach((c, i) => {
          ctx.strokeStyle = c; ctx.globalAlpha = 0.65 * p; ctx.lineWidth = 9 * p;
          ctx.beginPath(); ctx.arc(W/2, FLOOR, 210 + i*26, Math.PI, Math.PI*2); ctx.stroke();
        });
        ctx.globalAlpha = 1;
        ctx.strokeStyle = `rgba(255, 215, 0, ${0.85*p})`; ctx.lineWidth = 3.5 * p;
        ctx.beginPath();
        for(let k=0; k<=6; k++){
          const a = (k/6)*Math.PI*2 + superFX.t*1.8;
          const px = ox + Math.cos(a)*145, py = FLOOR - 170 + Math.sin(a)*145;
          k===0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();
      } else if(st === 'sappho_lesbos_lyre'){
        // Seven golden lyre strings resonating across the sky + rose-violet petals
        for(let s=0; s<7; s++){
          const sy = 135 + s*44;
          ctx.strokeStyle = s%2 ? `rgba(255, 143, 163, ${0.8*p})` : `rgba(255, 214, 102, ${0.85*p})`;
          ctx.lineWidth = 3.5 * p;
          ctx.beginPath(); ctx.moveTo(50, sy); ctx.quadraticCurveTo(W/2, sy + Math.sin(superFX.t*32 + s)*40*p, W-50, sy); ctx.stroke();
        }
      } else if(st === 'virgil_aeneid_laurel'){
        // Golden Roman laurel arcs & twin Mediterranean star-paths
        const cx = W/2, cy = FLOOR - 180;
        ctx.strokeStyle = `rgba(255, 215, 0, ${0.88*p})`; ctx.lineWidth = 5 * p;
        for(let k=0; k<10; k++){
          const a = -Math.PI*0.8 + k*0.18;
          ctx.beginPath(); ctx.ellipse(cx + Math.cos(a)*150, cy + Math.sin(a)*120, 26, 10, a + 0.5, 0, Math.PI*2); ctx.stroke();
        }
      } else if(st === 'quyuan_lisao_chariot'){
        // Celestial dragon-phoenix ribbons sweeping across Chu clouds
        for(let r=0; r<4; r++){
          ctx.strokeStyle = r%2 ? `rgba(92, 225, 230, ${0.85*p})` : `rgba(128, 237, 153, ${0.82*p})`;
          ctx.lineWidth = (7 - r) * p;
          ctx.beginPath();
          ctx.moveTo(40, 160 + r*75);
          ctx.bezierCurveTo(W*0.33, 60 + Math.sin(superFX.t*8+r)*90, W*0.66, 360 + Math.cos(superFX.t*8+r)*90, W-40, 190 + r*60);
          ctx.stroke();
        }
      } else if(st === 'pushkin_bronze_horseman'){
        // Neva River silver-blue flood surge + golden winter snow-sparks
        ctx.strokeStyle = `rgba(155, 246, 255, ${0.8*p})`; ctx.lineWidth = 7 * p;
        for(let w=0; w<3; w++){
          ctx.beginPath();
          for(let x=0; x<=W; x+=40){
            const y = FLOOR - 75 - w*42 + Math.sin(x*0.018 - superFX.t*7 + w)*22;
            x===0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(255, 215, 0, ${0.85*p})`;
        for(let s=0; s<28; s++){
          const sx = ((s*173 + superFX.t*140)%W), sy = ((s*97 + superFX.t*180)%FLOOR);
          ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI*2); ctx.fill();
        }
      } else if(st === 'blake_tyger_symmetry'){
        // Fearful Symmetry: mirrored amber-crimson solar fire mandalas
        [W*0.32, W*0.68].forEach((cx, side) => {
          for(let r=0; r<4; r++){
            ctx.strokeStyle = r%2 ? `rgba(255, 89, 94, ${0.85*p})` : `rgba(255, 209, 102, ${0.85*p})`;
            ctx.lineWidth = 4.5 * p;
            ctx.beginPath(); ctx.arc(cx, FLOOR - 180, 50 + r*36, superFX.t*(side?3:-3), superFX.t*(side?3:-3) + Math.PI*1.5); ctx.stroke();
          }
        });
      } else if(st === 'khayyam_rubaiyat_astrolabe'){
        // Rotating Persian brass astrolabe rings & radial star-lines
        const cx = W/2, cy = 220;
        ctx.strokeStyle = `rgba(255, 215, 0, ${0.88*p})`; ctx.lineWidth = 3.5 * p;
        [75, 130, 185, 240].forEach((rad, i) => {
          ctx.beginPath(); ctx.arc(cx, cy, rad, superFX.t*(i%2?2:-2), superFX.t*(i%2?2:-2) + Math.PI*1.75); ctx.stroke();
        });
        for(let k=0; k<16; k++){
          const a = (k/16)*Math.PI*2 + superFX.t*0.8;
          ctx.strokeStyle = `rgba(92, 225, 230, ${0.45*p})`; ctx.lineWidth = 1.8 * p;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a)*250, cy + Math.sin(a)*250); ctx.stroke();
        }
      } else if(st === 'dufu_autumn_gale'){
        // Endless Yangtze rolling waves + falling autumn leaves ("無邊落木蕭蕭下，不盡長江滾滾來")
        ctx.strokeStyle = `rgba(168, 218, 220, ${0.82*p})`; ctx.lineWidth = 7 * p;
        for(let w=0; w<3; w++){
          ctx.beginPath();
          for(let x=0; x<=W; x+=40){
            const y = FLOOR - 70 - w*42 + Math.sin(x*0.015 + superFX.t*6 + w)*22;
            x===0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        for(let l=0; l<24; l++){
          const lx = ((l*143 + superFX.t*190)%W), ly = ((l*89 + superFX.t*150)%(FLOOR-40));
          ctx.fillStyle = l%2 ? `rgba(255, 209, 102, ${0.85*p})` : `rgba(231, 111, 81, ${0.8*p})`;
          ctx.beginPath(); ctx.ellipse(lx, ly, 9, 4, superFX.t*4+l, 0, Math.PI*2); ctx.fill();
        }
      } else if(st === 'basho_old_pond_satori'){
        // Tranquil zen ink stillness + five expanding emerald pond ripples
        for(let r=0; r<5; r++){
          ctx.strokeStyle = r%2 ? `rgba(128, 237, 153, ${0.85*p})` : `rgba(216, 243, 220, ${0.75*p})`;
          ctx.lineWidth = (5.5 - r*0.7) * p;
          ctx.beginPath(); ctx.ellipse(ox, FLOOR - 14, 70 + r*75 + (1-p)*140, 18 + r*16 + (1-p)*28, 0, 0, Math.PI*2); ctx.stroke();
        }
      } else if(st === 'rumi_whirling_sun'){
        // Sufi whirling golden solar mandala & twin orbit spirals
        const cx = W/2, cy = 220;
        for(let r=0; r<4; r++){
          ctx.strokeStyle = r%2 ? `rgba(255, 215, 0, ${0.88*p})` : `rgba(255, 159, 28, ${0.8*p})`;
          ctx.lineWidth = 4 * p;
          ctx.beginPath(); ctx.arc(cx, cy, 55 + r*48, superFX.t*(r%2?3:-3), superFX.t*(r%2?3:-3) + Math.PI*1.65); ctx.stroke();
        }
        for(let k=0; k<12; k++){
          const a = (k/12)*Math.PI*2 + superFX.t*2.4;
          ctx.strokeStyle = `rgba(255, 243, 176, ${0.65*p})`; ctx.lineWidth = 2.5 * p;
          ctx.beginPath(); ctx.moveTo(cx + Math.cos(a)*45, cy + Math.sin(a)*45); ctx.lineTo(cx + Math.cos(a)*230, cy + Math.sin(a)*230); ctx.stroke();
        }
      } else if(st === 'hafiz_shiraz_divan'){
        // Shiraz rose garden crimson-gold petals + Persian arch glow
        ctx.strokeStyle = `rgba(255, 143, 163, ${0.8*p})`; ctx.lineWidth = 5 * p;
        ctx.beginPath(); ctx.arc(W/2, FLOOR - 60, 260, Math.PI, Math.PI*2); ctx.stroke();
        for(let l=0; l<28; l++){
          const rx = ((l*167 + superFX.t*120)%W), ry = ((l*79 + superFX.t*140)%(FLOOR-40));
          ctx.fillStyle = l%2 ? `rgba(255, 143, 163, ${0.88*p})` : `rgba(255, 209, 102, ${0.85*p})`;
          ctx.beginPath(); ctx.arc(rx, ry, 4.5, 0, Math.PI*2); ctx.fill();
        }
      } else if(st === 'tagore_gitanjali_lotus'){
        // Six descending golden Gitanjali sanctuary light pillars
        for(let k=0; k<6; k++){
          const lx = 140 + k*200;
          const g = ctx.createLinearGradient(lx, 0, lx, FLOOR);
          g.addColorStop(0, `rgba(252, 191, 73, ${0.55*p})`);
          g.addColorStop(1, `rgba(128, 237, 153, ${0.15*p})`);
          ctx.fillStyle = g;
          ctx.fillRect(lx - 26, 0, 52, FLOOR);
        }
      } else if(st === 'baudelaire_fleurs_du_mal'){
        // Giant Albatross wings spanning the misty violet Paris night
        const cx = W/2, cy = 210;
        ctx.strokeStyle = `rgba(157, 78, 221, ${0.88*p})`; ctx.lineWidth = 6 * p;
        ctx.beginPath();
        ctx.moveTo(cx, cy + 20); ctx.quadraticCurveTo(cx - 210, cy - 110, cx - 440, cy + 30);
        ctx.moveTo(cx, cy + 20); ctx.quadraticCurveTo(cx + 210, cy - 110, cx + 440, cy + 30);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 77, 109, ${0.75*p})`; ctx.lineWidth = 3.5 * p;
        for(let r=0; r<3; r++){ ctx.beginPath(); ctx.arc(cx, cy, 50 + r*38, 0, Math.PI*2); ctx.stroke(); }
      } else if(st === 'whitman_leaves_of_grass'){
        // Cosmic grass-blades & solar rays radiating across the open sky
        const cx = fxPos, cy = FLOOR - 150;
        for(let k=0; k<16; k++){
          const a = (k/16)*Math.PI*2 + superFX.t*1.1;
          ctx.strokeStyle = k%2 ? `rgba(128, 237, 153, ${0.82*p})` : `rgba(255, 209, 102, ${0.78*p})`;
          ctx.lineWidth = 4 * p;
          ctx.beginPath(); ctx.moveTo(cx + Math.cos(a)*40, cy + Math.sin(a)*40); ctx.lineTo(cx + Math.cos(a)*380, cy + Math.sin(a)*380); ctx.stroke();
        }
      } else if(st === 'dickinson_hope_feathers'){
        // Luminous white-gold feathered wings & floating manuscript dashes
        const cx = W/2, cy = 220;
        ctx.strokeStyle = `rgba(224, 251, 252, ${0.9*p})`; ctx.lineWidth = 4.5 * p;
        for(let f=0; f<5; f++){
          ctx.beginPath();
          ctx.moveTo(cx, cy + f*14); ctx.quadraticCurveTo(cx - 170, cy - 70 + f*22, cx - 340, cy + 20 + f*18);
          ctx.moveTo(cx, cy + f*14); ctx.quadraticCurveTo(cx + 170, cy - 70 + f*22, cx + 340, cy + 20 + f*18);
          ctx.stroke();
        }
      } else if(st === 'rilke_duino_angels'){
        // Towering golden Duino angel wings + Orpheus harp strings
        for(let s=0; s<6; s++){
          const sx = 240 + s*160;
          ctx.strokeStyle = s%2 ? `rgba(255, 215, 0, ${0.82*p})` : `rgba(155, 246, 255, ${0.75*p})`;
          ctx.lineWidth = 3.5 * p;
          ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, FLOOR); ctx.stroke();
        }
      } else if(st === 'eliot_waste_land_thunder'){
        // Jagged thunderbolts + concentric London fog time-wheel ("In my beginning is my end")
        ctx.strokeStyle = `rgba(92, 225, 230, ${0.88*p})`; ctx.lineWidth = 5 * p;
        for(let t=0; t<4; t++){
          const tx = 200 + t*290;
          ctx.beginPath(); ctx.moveTo(tx, 0); ctx.lineTo(tx-35, 180); ctx.lineTo(tx+25, 340); ctx.lineTo(tx-15, FLOOR); ctx.stroke();
        }
        ctx.strokeStyle = `rgba(255, 209, 102, ${0.75*p})`; ctx.lineWidth = 3.5 * p;
        ctx.beginPath(); ctx.arc(W/2, 240, 140, superFX.t*2, superFX.t*2 + Math.PI*1.8); ctx.stroke();
      } else if(st === 'neruda_canto_general'){
        // Pacific emerald swells + Andean golden peak geometry
        ctx.strokeStyle = `rgba(46, 196, 182, ${0.85*p})`; ctx.lineWidth = 8 * p;
        for(let w=0; w<4; w++){
          ctx.beginPath();
          for(let x=0; x<=W; x+=40){
            const y = FLOOR - 75 - w*40 + Math.sin(x*0.015 - superFX.t*6 + w)*24;
            x===0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if(st === 'celan_todesfuge_meridian'){
        // Meridian great-circle arcs + contrapuntal ice-crystal lines
        const cx = W/2, cy = 230;
        for(let r=0; r<4; r++){
          ctx.strokeStyle = r%2 ? `rgba(224, 251, 252, ${0.88*p})` : `rgba(92, 225, 230, ${0.82*p})`;
          ctx.lineWidth = 3.5 * p;
          ctx.beginPath(); ctx.ellipse(cx, cy, 240, 70 + r*36, superFX.t*1.2 + r*0.4, 0, Math.PI*2); ctx.stroke();
        }
      } else if(st === 'jacky_full_moon_ashes'){
        // Luminous full moon rising over midnight harbour + igniting golden-emerald ash embers + resonant rings
        const moonX = W * 0.5, moonY = 175, moonR = 92 + (1 - p) * 18;
        const mg = ctx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 2.4);
        mg.addColorStop(0, `rgba(255, 248, 210, ${0.92 * p})`);
        mg.addColorStop(0.38, `rgba(255, 214, 102, ${0.55 * p})`);
        mg.addColorStop(0.72, `rgba(46, 196, 182, ${0.26 * p})`);
        mg.addColorStop(1, 'rgba(10, 22, 32, 0)');
        ctx.fillStyle = mg;
        ctx.beginPath(); ctx.arc(moonX, moonY, moonR * 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255, 250, 228, ${0.92 * p})`;
        ctx.beginPath(); ctx.arc(moonX, moonY, moonR * 0.62, 0, Math.PI * 2); ctx.fill();
        // Expanding golden-emerald resonant sound rings ("骨將鳴")
        for(let r=0; r<5; r++){
          const rr = ((1 - p) * 520 + r * 95) % 620;
          ctx.strokeStyle = r % 2 ? `rgba(255, 209, 102, ${0.7 * p})` : `rgba(128, 237, 153, ${0.7 * p})`;
          ctx.lineWidth = (5 - r * 0.6) * p;
          ctx.beginPath(); ctx.arc(moonX, moonY, rr, 0, Math.PI * 2); ctx.stroke();
        }
        // Rising incandescent ash fireflies across the stage
        for(let e=0; e<36; e++){
          const ex = ((e * 137.5 + superFX.t * 110 * (e%2?1:-0.7)) % W + W) % W;
          const ey = FLOOR - (((e * 73 + superFX.t * (160 + (e%5)*35)) % (FLOOR - 40)));
          const er = 2.5 + (e % 4) * 1.4;
          ctx.fillStyle = e % 3 === 0 ? `rgba(255, 214, 102, ${0.9 * p})` : `rgba(128, 237, 153, ${0.85 * p})`;
          ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
        }
      } else if(window.KOP_VFX && window.KOP_VFX.drawSuper(st, { ctx, superFX, p, ox, fxPos, W, FLOOR })) {
        // handled by modular KOP_VFX registry
      } else if(st === 'tristia_violin_arch'){
        // Shimmering Neva marble arches + vibrating golden violin strings
        ctx.strokeStyle = '#e8c87d'; ctx.lineWidth = 4 * p;
        for(let s=0; s<4; s++){
          const sy = 190 + s*48;
          ctx.beginPath(); ctx.moveTo(80, sy); ctx.quadraticCurveTo(W/2, sy + Math.sin(superFX.t*28 + s)*36*p, W-80, sy); ctx.stroke();
        }
        ctx.strokeStyle = '#c8d6f0'; ctx.lineWidth = 6 * p;
        [-180, 0, 180].forEach(dx => {
          const ax = clamp(ox + dx, 110, W-110);
          ctx.beginPath(); ctx.arc(ax, FLOOR - 170, 74, Math.PI, 0); ctx.lineTo(ax + 74, FLOOR); ctx.moveTo(ax - 74, FLOOR - 170); ctx.lineTo(ax - 74, FLOOR); ctx.stroke();
        });
      } else if(st === 'thursday_black_rain'){
        // Diagonal obsidian storm rain + forked white-cyan Thursday thunderbolts
        ctx.fillStyle = `rgba(12, 24, 48, ${0.34 * p})`; ctx.fillRect(0, 0, W, FLOOR);
        ctx.strokeStyle = '#9bf6ff'; ctx.lineWidth = 5 * p;
        [-140, 0, 140].forEach((dx, idx) => {
          const bx = clamp(ox + dx, 100, W-100);
          ctx.beginPath(); ctx.moveTo(bx - 35, 20); ctx.lineTo(bx + 22, 210); ctx.lineTo(bx - 18, 390); ctx.lineTo(bx + 15, FLOOR); ctx.stroke();
        });
      } else if(st === 'mistake_hooves_gallop'){
        // Galloping golden hoof-spark arcs + drifting autumn willow petals
        ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6 * p;
        for(let h=0; h<5; h++){
          const hx = clamp(fxPos + (h - 2)*115, 90, W-90);
          ctx.beginPath(); ctx.arc(hx, FLOOR - 45, 58 * p, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
        }
        ctx.strokeStyle = '#ff9f43'; ctx.lineWidth = 3.5 * p;
        for(let w=0; w<9; w++){
          const a = (w/9)*Math.PI*2 + superFX.t*2.4;
          ctx.beginPath(); ctx.ellipse(ox + Math.cos(a)*145, FLOOR - 140 + Math.sin(a)*65, 24*p, 8*p, a, 0, Math.PI*2); ctx.stroke();
        }
      } else if(st === 'leica_night_shutter'){
        ctx.strokeStyle = '#ff6b9d'; ctx.lineWidth = 7 * p;
        ctx.strokeRect(ox - 165, 105, 330, 340);
        ctx.beginPath(); ctx.arc(ox, 275, 110 * p, 0, Math.PI*2); ctx.stroke();
        ctx.fillStyle = `rgba(255, 255, 255, ${0.34 * Math.max(0, 1 - superFX.t * 2.2)})`;
        ctx.fillRect(0, 0, W, FLOOR);
      } else if(st === 'green_moon_duende' || st === 'baltic_piano_stasis' || st === 'heteronym_quartet' || st === 'gitanjali_lotus_rain'){
        ctx.fillStyle = st === 'green_moon_duende' ? `rgba(128, 237, 153, ${0.24*p})` : (st === 'gitanjali_lotus_rain' ? `rgba(252, 191, 73, ${0.24*p})` : `rgba(155, 246, 255, ${0.22*p})`);
        ctx.fillRect(0, 0, W, FLOOR);
        if(st === 'baltic_piano_stasis'){
          ctx.strokeStyle = '#9bf6ff'; ctx.lineWidth = 3 * p;
          for(let l=0; l<5; l++){ ctx.beginPath(); ctx.moveTo(0, 200+l*24); ctx.lineTo(W, 200+l*24); ctx.stroke(); }
        } else if(st === 'green_moon_duende'){
          ctx.strokeStyle = '#80ed99'; ctx.lineWidth = 6 * p;
          ctx.beginPath(); ctx.arc(W*0.72, 175, 115, 0, Math.PI*2); ctx.stroke();
        } else if(st === 'gitanjali_lotus_rain'){
          ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4 * p;
          for(let pt=0; pt<12; pt++){
            const a = (pt/12)*Math.PI*2 + superFX.t*1.4;
            ctx.beginPath(); ctx.ellipse(ox + Math.cos(a)*85, FLOOR - 155 + Math.sin(a)*85, 38*p, 14*p, a, 0, Math.PI*2); ctx.stroke();
          }
        } else if(st === 'heteronym_quartet'){
          ctx.strokeStyle = '#70d6ff'; ctx.lineWidth = 4.5 * p;
          [-160, -55, 55, 160].forEach(dx => ctx.strokeRect(clamp(ox+dx-28, 30, W-90), 120, 56, 170));
        }
      } else if(st === 'bog_eruption' || st === 'dawn_beacon' || st === 'stele_fortress' || st === 'death_stone_void' || st === 'thunder_datta_triad' || st === 'tea_dimsum_feast' || st === 'drunken_boat_maelstrom'){
        if(pIm && pIm.complete && pIm.naturalWidth > 0){
          [-170, 0, 170].forEach(dx => ctx.drawImage(pIm, clamp(ox+dx, 100, W-100)-95, 0, 190, FLOOR));
        }
        if(st === 'drunken_boat_maelstrom'){
          ctx.strokeStyle = '#48bfe3'; ctx.lineWidth = 5 * p;
          for(let w=0; w<4; w++){ ctx.beginPath(); ctx.ellipse(ox, FLOOR - 45 - w*38, 120 + w*35, 34, 0, 0, Math.PI*2); ctx.stroke(); }
        } else if(st === 'death_stone_void'){
          ctx.strokeStyle = '#9d4edd'; ctx.lineWidth = 5 * p;
          for(let c=0; c<8; c++){ const a = (c/8)*Math.PI*2; ctx.beginPath(); ctx.moveTo(ox, FLOOR-140); ctx.lineTo(ox + Math.cos(a)*260*p, FLOOR-140 + Math.sin(a)*260*p); ctx.stroke(); }
        } else if(st === 'tea_dimsum_feast'){
          ctx.strokeStyle = '#80ed99'; ctx.lineWidth = 5 * p;
          for(let r=0; r<4; r++){ ctx.beginPath(); ctx.ellipse(ox, FLOOR - 40 - r*55, 110 + r*28, 26, 0, 0, Math.PI*2); ctx.stroke(); }
        } else if(st === 'thunder_datta_triad'){
          ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6 * p;
          [-135, 0, 135].forEach(dx => {
            const tx = clamp(ox + dx, 95, W-95);
            ctx.beginPath(); ctx.moveTo(tx - 16, 30); ctx.lineTo(tx + 24, 240); ctx.lineTo(tx - 20, 420); ctx.lineTo(tx + 12, FLOOR); ctx.stroke();
          });
        }
      } else if(st === 'iris_bloom' || st === 'worldtree_snow' || st === 'facing_sea_bloom' || st === 'duino_angel_chorus' || st === 'mihyar_phoenix_mirror' || st === 'albatross_abyss' || st === 'neva_requiem_ice'){
        ctx.fillStyle = st === 'worldtree_snow' ? `rgba(230, 255, 233, ${0.24*p})` : (st === 'facing_sea_bloom' || st === 'mihyar_phoenix_mirror' ? `rgba(255, 195, 80, ${0.25*p})` : `rgba(184, 184, 255, ${0.24*p})`);
        ctx.fillRect(0, 0, W, FLOOR);
        if(st === 'duino_angel_chorus' || st === 'albatross_abyss'){
          ctx.strokeStyle = st === 'duino_angel_chorus' ? '#ffd166' : '#ff4d6d'; ctx.lineWidth = 6 * p;
          [-1, 1].forEach(dir => {
            for(let f=0; f<5; f++){
              ctx.beginPath(); ctx.moveTo(fxPos, FLOOR - 150); ctx.quadraticCurveTo(fxPos + dir*(130+f*30), FLOOR - 280 + f*22, fxPos + dir*(220+f*25), FLOOR - 120 + f*18); ctx.stroke();
            }
          });
        } else if(st === 'facing_sea_bloom'){
          ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4 * p;
          for(let b=0; b<9; b++){ const a = (b/9)*Math.PI*2; ctx.beginPath(); ctx.ellipse(ox + Math.cos(a)*110, FLOOR - 150 + Math.sin(a)*70, 26*p, 12*p, a, 0, Math.PI*2); ctx.stroke(); }
        } else if(st === 'mihyar_phoenix_mirror'){
          ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 5.5 * p;
          for(let s=0; s<8; s++){
            const a = (s/8)*Math.PI*2 + superFX.t*1.8;
            const a2 = a + Math.PI*0.75;
            ctx.beginPath(); ctx.moveTo(ox + Math.cos(a)*155, FLOOR - 160 + Math.sin(a)*155); ctx.lineTo(ox + Math.cos(a2)*155, FLOOR - 160 + Math.sin(a2)*155); ctx.stroke();
          }
        }
      } else if(pIm && pIm.complete && pIm.naturalWidth > 0){
        ctx.drawImage(pIm, ox - 130, 0, 260, FLOOR);
      }

      if(sIm && sIm.complete && sIm.naturalWidth > 0){
        const cx = (st === 'aleph_singularity' || st === 'golden_shockwave') ? (superFX.pullCenter || fxPos) : ox;
        const scale = 250 + (superFX.t * 55);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = clamp(p * 1.15, 0, 1);
        ctx.save();
        ctx.translate(cx, FLOOR - 185);
        if(st === 'venus_laser' || st === 'cosmic_orbit' || st === 'aleph_singularity') ctx.rotate(superFX.t * 3.5);
        ctx.drawImage(sIm, -scale*0.5, -scale*0.5, scale, scale);
        ctx.restore();
      }
      ctx.restore();
    }

    drawFightHUD();
  }

  function drawFightHUD(){
    // Classic KOF '96/'98 Arcade Top HUD
    ctx.save();
    // Main Corner Portraits
    ctx.fillStyle = '#0028b8'; ctx.fillRect(20, 14, 88, 88);
    SPRITES.drawPortrait(ctx, p1.char, 23, 17, 82, 82, false, p1.attack ? 'attack' : 'idle');
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.strokeRect(20, 14, 88, 88);

    ctx.fillStyle = '#c91818'; ctx.fillRect(W - 108, 14, 88, 88);
    SPRITES.drawPortrait(ctx, p2.char, W - 105, 17, 82, 82, true, p2.attack ? 'attack' : 'idle');
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.strokeRect(W - 108, 14, 88, 88);

    // Small Square Teammate Icons Tucked Under Main Portraits (Exact KOF '98 Layout!)
    if(gameMode === 'team3v3'){
      const p1Subs = p1Team.map((id, i)=>({ id, i })).filter(x=>x.i !== p1Idx);
      p1Subs.forEach((sub, idx)=>{
        const bx = 20 + idx*46, by = 108;
        ctx.fillStyle = sub.i < p1Idx ? '#222' : '#0028b8'; ctx.fillRect(bx, by, 40, 40);
        SPRITES.drawPortrait(ctx, D.charById(sub.id), bx+2, by+2, 36, 36, false, 'idle');
        if(sub.i < p1Idx){ ctx.fillStyle='rgba(0,0,0,0.68)'; ctx.fillRect(bx,by,40,40); }
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.strokeRect(bx, by, 40, 40);
      });
      const p2Subs = p2Team.map((id, i)=>({ id, i })).filter(x=>x.i !== p2Idx);
      p2Subs.forEach((sub, idx)=>{
        const bx = W - 60 - idx*46, by = 108;
        ctx.fillStyle = sub.i < p2Idx ? '#222' : '#c91818'; ctx.fillRect(bx, by, 40, 40);
        SPRITES.drawPortrait(ctx, D.charById(sub.id), bx+2, by+2, 36, 36, true, 'idle');
        if(sub.i < p2Idx){ ctx.fillStyle='rgba(0,0,0,0.68)'; ctx.fillRect(bx,by,40,40); }
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.strokeRect(bx, by, 40, 40);
      });
    }

    // Golden-Bevel KOF HP Bars
    const hbW = 456, hbH = 26, hbY = 34;
    const p1X = 120, p2X = W - 120 - hbW;
    [[p1X, p1, true], [p2X, p2, false]].forEach(([bx, f, isLeft])=>{
      ctx.fillStyle = '#180c08'; ctx.fillRect(bx, hbY, hbW, hbH);
      const pct = clamp(f.hp/f.maxHp, 0, 1), disp = clamp(f.displayHp/f.maxHp, 0, 1);
      ctx.fillStyle = '#c91818';
      ctx.fillRect(isLeft ? bx + hbW*(1-disp) : bx, hbY, hbW*disp, hbH);
      const hg = ctx.createLinearGradient(0, hbY, 0, hbY + hbH);
      if(pct < 0.28){ hg.addColorStop(0, '#ff8fa3'); hg.addColorStop(1, '#d90429'); }
      else { hg.addColorStop(0, '#fff7ae'); hg.addColorStop(0.5, '#ffd166'); hg.addColorStop(1, '#e85d04'); }
      ctx.fillStyle = hg;
      ctx.fillRect(isLeft ? bx + hbW*(1-pct) : bx, hbY, hbW*pct, hbH);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.strokeRect(bx, hbY, hbW, hbH);
    });

    // Center Arcade TIME Counter, Gimmick & Cultural OST Pill
    drawOutlinedText('TIME', W/2, 26, 'bold 16px "Impact", sans-serif', '#fff3b0', '#000', 'center');
    drawOutlinedText(String(Math.ceil(roundTimer)).padStart(2,'0'), W/2, 72, '900 54px "Impact", sans-serif', gState.climaxTriggered ? '#ff4d6d' : '#ff9f1c', '#1a0600', 'center');
    drawPanel(W/2 - 195, 80, 390, 38, 'rgba(8,12,24,0.86)', currentStage.accent);
    ctx.textAlign = 'center'; ctx.fillStyle = currentStage.accent; ctx.font = 'bold 13px "Noto Sans TC", sans-serif';
    drawFittedText(`${currentStage.nameZh} · ${currentStage.gimmick.split('(')[0].trim()}`, W/2, 95, 372, 'bold 13px "Noto Sans TC", sans-serif', currentStage.accent, 'center', 9.5);
    const ostLabel = (BGM_THEMES[SND.curTheme] || BGM_THEMES.arcade).label;
    ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 12.5px "Noto Sans TC", sans-serif';
    drawFittedText(`♫ ${ostLabel}${gState.climaxTriggered ? ' · CLIMAX!' : ''}`, W/2, 111, 372, 'bold 12.5px "Noto Sans TC", sans-serif', '#ffe8a3', 'center', 9.5);

    // Classic Arcade Blue/Red Nameplates below HP Bar + Guard Gauge
    ctx.font = 'bold 17px "Impact", "Noto Sans TC", sans-serif';
    drawOutlinedText(`${p1.char.name} · ${p1.char.nameZh}`, 124, 78, 'bold 17px "Impact", "Noto Sans TC", sans-serif', '#9bf6ff', '#001233', 'left', 310);
    drawOutlinedText(`${p2.char.nameZh} · ${p2.char.name}`, W - 124, 78, 'bold 17px "Impact", "Noto Sans TC", sans-serif', '#ff8fa3', '#330000', 'right', 310);
    [[124, p1, true], [W - 124 - 92, p2, false]].forEach(([gx, f, isLeft])=>{
      const gp = clamp((f.guardHp || 100)/100, 0, 1);
      ctx.fillStyle = '#0d1526'; ctx.fillRect(gx, 88, 92, 6);
      ctx.fillStyle = gp < 0.3 ? '#ff4d6d' : '#5ce1e6';
      ctx.fillRect(isLeft ? gx : gx + 92*(1-gp), 88, 92*gp, 6);
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(gx, 88, 92, 6);
      const vLen = (f.verseLog && f.verseLog.length) || 0;
      ctx.fillStyle = vLen >= 4 ? '#ffd166' : '#80ed99';
      ctx.font = 'bold 13px "Segoe UI", "Noto Sans TC", sans-serif';
      ctx.textAlign = isLeft ? 'left' : 'right';
      ctx.fillText(`✎ 詩行 STANZA: ${Math.min(4, vLen)}/4`, isLeft ? gx : gx + 92, 110);
    });

    // Bottom Classic POW / MUSE Gauges
    const gy = H - 40;
    [[30, p1, true], [W - 350, p2, false]].forEach(([gx, f, isLeft])=>{
      const safeM = Number.isFinite(f.meter) ? clamp(f.meter, 0, 100) : 0;
      drawOutlinedText('POW', isLeft ? gx + 24 : gx + 296, gy + 16, 'italic 900 20px "Impact", sans-serif', '#ff4d4d', '#000', 'center');
      const bx = isLeft ? gx + 54 : gx + 10;
      ctx.fillStyle = '#0d111d'; ctx.fillRect(bx, gy, 180, 18);
      const mp = safeM / 100;
      ctx.fillStyle = safeM >= 100 ? (Math.sin(time*16)>0 ? '#fff3b0' : '#ff4d00') : '#ff8c00';
      ctx.fillRect(isLeft ? bx : bx + 180*(1-mp), gy, 180*mp, 18);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.strokeRect(bx, gy, 180, 18);
      const sx0 = isLeft ? bx + 188 : bx + 188;
      for(let s=0; s<3; s++){
        const px = isLeft ? bx + 188 + s*24 : gx + 10 + s*24;
        ctx.fillStyle = safeM >= (s+1)*33 ? '#80ed99' : '#182032';
        ctx.fillRect(px, gy, 20, 18);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.strokeRect(px, gy, 20, 18);
      }
      drawOutlinedText(safeM >= 100 ? 'MAX READY!' : `${Math.floor(safeM)}%`, bx + 90, gy + 13, 'bold 13px monospace', '#ffffff', '#000', 'center');
    });

    // Same-faction assist buff indicator (panel-backed, above POW gauge)
    [[p1, 24, 'left'], [p2, W - 24, 'right']].forEach(([f, hx, align])=>{
      if(f.factionBuffT > 0){
        const txt = `★ 同流派【${f.factionName}】攻擊 +${Math.round((f.factionDmgMult - 1) * 1000) / 10}% · 分數 ×${f.factionScoreMult} · ${f.factionBuffT.toFixed(1)}s`;
        ctx.font = 'bold 14px "Noto Sans TC", sans-serif';
        const tw = Math.min(348, ctx.measureText(txt).width + 20);
        drawPanel(align === 'left' ? hx : hx - tw, H - 74, tw, 26, 'rgba(20, 14, 4, 0.92)', '#ffd166');
        drawFittedText(txt, align === 'left' ? hx + 10 : hx - 10, H - 56, tw - 16,
          'bold 14px "Noto Sans TC", sans-serif', '#ffd166', align, 10);
      }
    });
    if(factionBanner && factionBanner.t > 0){
      drawPanel(W/2 - 360, 206, 720, 68, 'rgba(16, 12, 4, 0.94)', '#ffd166');
      drawFittedText(factionBanner.line1, W/2, 234, 692, '900 21px "Noto Sans TC", sans-serif', '#ffd166', 'center', 13);
      drawFittedText(factionBanner.line2, W/2, 260, 692, 'bold 16px "Noto Sans TC", sans-serif', '#80ed99', 'center', 11);
    }

    // Stanza Combo Counters
    if(p1.combo >= 2){
      const st = [...D.STANZA_FORMS].reverse().find(s=>p1.combo>=s.min);
      drawOutlinedText(`${p1.combo} HITS! ${st ? st.en + ' ' + st.zh : ''}`, 36, 178, 'italic 900 32px "Impact", "Noto Sans TC", sans-serif', st ? st.col : '#ffd166', '#2b0000', 'left');
    }
    if(p2.combo >= 2){
      const st = [...D.STANZA_FORMS].reverse().find(s=>p2.combo>=s.min);
      drawOutlinedText(`${p2.combo} HITS! ${st ? st.en + ' ' + st.zh : ''}`, W-36, 178, 'italic 900 32px "Impact", "Noto Sans TC", sans-serif', st ? st.col : '#ffd166', '#2b0000', 'right');
    }

    if(affinityBanner && affinityBanner.t > 0){
      drawPanel(W/2 - 440, 124, 880, 74, 'rgba(10, 8, 30, 0.92)', '#d5b8ff');
      drawFittedText(affinityBanner.line1, W/2, 148, 852, '900 19px "Noto Sans TC", sans-serif', '#f2e9ff', 'center', 12);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffd166'; ctx.font = 'bold 15px "Noto Sans TC", sans-serif';
      wrapText(affinityBanner.line2, W/2, 170, 852, 18, 2);
      ctx.textAlign = 'left';
    }
    // Non-intrusive Live Verse Toast (Centered neatly between left & right POW meters!)
    if(poemCard && !cine){
      drawPanel(W/2 - 282, H - 98, 564, 80, 'rgba(8, 12, 26, 0.92)', poemCard.color || '#ffae00');
      ctx.textAlign = 'left';
      ctx.fillStyle = poemCard.color || '#ffd166'; ctx.font = 'bold 13.5px monospace';
      ctx.fillText(fitText(`VERSE · ${poemCard.title} (${poemCard.titleZh}) — ${poemCard.src}`, 536), W/2 - 268, H - 77);
      ctx.fillStyle = '#ffffff'; ctx.font = 'italic 14.5px Georgia, serif';
      ctx.fillText(fitText(poemCard.line, 536), W/2 - 268, H - 56);
      ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 15px "Noto Sans TC", sans-serif';
      ctx.fillText(fitText(poemCard.lineZh, 536), W/2 - 268, H - 35);
    }

    // Center Round / KO Announce (clamped so long stage gimmick subtitles never clip off-screen!)
    if(announce.t > 0){
      ctx.font = 'italic 900 66px "Impact", "Noto Sans TC", sans-serif';
      drawOutlinedText(announce.text, W/2, 280, 'italic 900 66px "Impact", "Noto Sans TC", sans-serif', '#ffd166', '#000', 'center', 1160);
      if(announce.sub){
        ctx.font = 'bold 24px "Noto Sans TC", sans-serif';
        drawOutlinedText(announce.sub, W/2, 326, 'bold 24px "Noto Sans TC", sans-serif', '#ffffff', '#000', 'center', 1140);
      }
    }

    // MAX Super full-screen famous-line explosion (全版詩句大爆炸)
    if(cine){
      const age = cine.age || 0;
      const prog = clamp(age / cine.max, 0, 1);
      const fadeIn = clamp(age / 0.16, 0, 1);
      const fadeOut = clamp(cine.t / 0.28, 0, 1);
      const alpha = Math.min(fadeIn, fadeOut);
      const accent = cine.f.char.accentCol || '#ffd166';
      // Darkened backdrop + letterbox bars sliding in
      ctx.save(); ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(3,5,18,0.90)'; ctx.fillRect(0, 0, W, H);
      const barH = 86 * clamp(age/0.25, 0, 1);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, barH); ctx.fillRect(0, H-barH, W, barH);
      ctx.fillStyle = accent; ctx.fillRect(0, barH, W, 4); ctx.fillRect(0, H-barH-4, W, 4);
      // Opening white flash
      if(age < 0.35){ ctx.globalAlpha = alpha * (1 - age/0.35) * 0.9; ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,W,H); ctx.globalAlpha = alpha; }
      // Radiating speed lines from centre
      ctx.save(); ctx.translate(W/2, H/2 - 30);
      for(let i=0;i<64;i++){
        const ang=(i/64)*Math.PI*2 + age*1.6;
        ctx.strokeStyle = i%3===0 ? accent : '#ffffff';
        ctx.lineWidth = i%4===0 ? 5 : 2;
        ctx.globalAlpha = alpha * (0.55 - prog*0.3);
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang)*170, Math.sin(ang)*130);
        ctx.lineTo(Math.cos(ang)*1500, Math.sin(ang)*1100);
        ctx.stroke();
      }
      ctx.restore();
      // Shockwave rings
      for(let r=0;r<3;r++){
        const rp = clamp((age - r*0.18) / 1.15, 0, 1);
        if(rp<=0 || rp>=1) continue;
        ctx.save(); ctx.globalAlpha = alpha * (1-rp) * 0.9;
        ctx.strokeStyle = r===1 ? '#ffd166' : accent; ctx.lineWidth = 10 - rp*7;
        ctx.beginPath(); ctx.ellipse(W/2, H/2-30, 120+rp*760, 80+rp*470, 0, 0, Math.PI*2); ctx.stroke();
        ctx.restore();
      }
      // Poet effect image, huge, rotating, additive
      const efId = window.POET_EFFECT ? window.POET_EFFECT[cine.f.char.id] : null;
      const efIm = efId ? effectImg(efId) : null;
      if(efIm){
        const sz = 560 + prog*320;
        ctx.save(); ctx.translate(W/2, H/2-30); ctx.rotate(age*0.35);
        ctx.globalAlpha = alpha * 0.92;
        ctx.shadowColor = 'rgba(255,220,120,0.95)'; ctx.shadowBlur = 44;
        ctx.drawImage(efIm, -sz/2, -sz/2, sz, sz);
        ctx.restore();
      }
      // Explosion burst particles / confetti / glyphs
      for(const b of cine.burst || []){
        if(b.life <= 0) continue;
        ctx.save(); ctx.globalAlpha = alpha * clamp(b.life/0.8, 0, 1);
        ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        if(b.glyph){ drawOutlinedText(b.glyph, 0, 8, 'bold 26px "Noto Sans TC", sans-serif', b.col, '#000', 'center'); }
        else { ctx.fillStyle = b.col; ctx.fillRect(-b.sz/2, -b.sz/2, b.sz, b.sz*0.55); }
        ctx.restore();
      }
      // Portrait medallion, small in the corner so the quote owns the screen
      const pop = 1 + Math.max(0, 0.35 - age) * 1.1;
      ctx.save(); ctx.translate(96, 196); ctx.scale(pop, pop);
      drawPanel(-62, -96, 124, 192, 'rgba(8,12,28,0.94)', accent);
      SPRITES.drawPortrait(ctx, cine.f.char, -56, -90, 112, 180, false, 'super');
      ctx.restore();
      ctx.textAlign = 'center';
      drawOutlinedText('MAX SUPER · 超必殺詩篇', W/2, 128, 'italic 900 34px "Impact", "Noto Sans TC", sans-serif', accent, '#000', 'center');
      drawOutlinedText(fitText(`${displayTitle(cine.f.char)} — ${cine.name} · ${cine.nameZh}`, 1080), W/2, 168, 'bold 26px "Segoe UI", "Noto Sans TC", sans-serif', '#ffffff', '#000', 'center');
      // THE famous line, FULL-SCREEN huge: zh 118px down to 64px floor,
      // wrapping to 2 lines before ever shrinking small. Width up to 1180.
      const slam = age < 0.22 ? 1.6 - (age/0.22)*0.6 : 1 + Math.sin(age*7)*0.012;
      let qSize = 118, qLines = null;
      while(qSize >= 64){
        ctx.font = `900 ${qSize}px "Noto Sans TC", sans-serif`;
        qLines = wrapLinesFit(cine.quoteZh, 1180, 2);
        if(qLines) break;
        qSize -= 6;
      }
      if(!qLines){ qSize = 64; ctx.font = `900 ${qSize}px "Noto Sans TC", sans-serif`; qLines = wrapLinesFit(cine.quoteZh, 1180, 3) || [cine.quoteZh]; }
      const qLineH = qSize * 1.18;
      const qTopY = qLines.length > 1 ? 268 : 330;
      ctx.save(); ctx.translate(W/2, qTopY + (qLines.length-1)*qLineH/2); ctx.scale(slam, slam);
      ctx.shadowColor = accent; ctx.shadowBlur = 46;
      qLines.forEach((ln, i)=>{
        drawOutlinedText(ln, 0, (i - (qLines.length-1)/2) * qLineH + qSize*0.36,
          `900 ${qSize}px "Noto Sans TC", sans-serif`, '#ffffff', '#1a0533', 'center');
      });
      ctx.shadowBlur = 0;
      ctx.restore();
      // English line, also large: 44px down to 34px floor, wrapped to 2 lines
      const enY = qTopY + qLines.length * qLineH + 34;
      let eSize = 44, eLines = null;
      while(eSize >= 34){
        ctx.font = `italic bold ${eSize}px Georgia, serif`;
        eLines = wrapLinesFit(cine.quoteEn, 1140, 2);
        if(eLines) break;
        eSize -= 2;
      }
      if(!eLines){ eSize = 34; ctx.font = `italic bold ${eSize}px Georgia, serif`; eLines = wrapLinesFit(cine.quoteEn, 1140, 3) || [cine.quoteEn]; }
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 16;
      eLines.forEach((ln, i)=>{
        drawOutlinedText(ln, W/2, enY + i * eSize * 1.22, `italic bold ${eSize}px Georgia, serif`, '#ffe8a3', '#000', 'center');
      });
      ctx.restore();
      const srcY = enY + eLines.length * eSize * 1.22 + 16;
      if(cine.quoteSrc) drawOutlinedText(fitText(`❝ ${cine.quoteSrc}`, 1100), W/2, srcY, 'bold 22px "Segoe UI", "Noto Sans TC", sans-serif', '#a8e6ff', '#000', 'center');
      if(cine.effectZh) drawOutlinedText(fitText(`★ ${cine.effect} · ${cine.effectZh}`, 1100), W/2, srcY + 34, 'bold 20px "Segoe UI", "Noto Sans TC", sans-serif', '#5ce1e6', '#000', 'center');
      ctx.globalAlpha = alpha * 0.75;
      ctx.fillStyle = '#cdd8ee'; ctx.font = '14px "Segoe UI", "Noto Sans TC", sans-serif';
      ctx.fillText('按 J / K / L 跳過 · press to skip', W/2, H - 34);
      ctx.restore();
    }

    // Victory Screen with Battle-Composed Bilingual Poem Anthology!
    if(fightPhase === 'over' && matchWinner){
      ctx.fillStyle = 'rgba(5, 8, 18, 0.88)'; ctx.fillRect(0, 0, W, H);
      drawPanel(120, 56, W - 240, 610, '#0e162e', '#ffd166');
      SPRITES.drawPortrait(ctx, matchWinner.char, 154, 82, 165, 195, false, 'idle');

      ctx.textAlign = 'left';
      ctx.fillStyle = '#ffd166'; ctx.font = 'italic bold 34px "Impact", "Noto Sans TC", sans-serif';
      const titleBanner = (gameMode === 'tower' && matchWinner === p1)
        ? `TOWER FLOOR ${towerFloor}F CLEARED! · 登頂第 ${towerFloor} 層`
        : (matchWinner === p1 ? '1P VICTORY! · 詩壇桂冠誕生' : 'OPPONENT VICTORY! · 對手勝出');
      ctx.fillText(fitText(titleBanner, 770), 344, 120);
      const rewardTxt = towerClearedReward ? `  |  +${towerClearedReward.ink} INK 墨韻  +${towerClearedReward.exp} EXP` : '';
      ctx.fillStyle = '#5ce1e6'; ctx.font = 'bold 16.5px monospace';
      ctx.fillText(fitText(`WINNER: ${displayTitle(matchWinner.char)}  ·  SCORE: ${p1Score}${rewardTxt}`, 770), 344, 148);

      const winQuote = matchWinner.char.quote;
      ctx.fillStyle = '#ffffff'; ctx.font = 'italic 17px Georgia, "Noto Sans TC", serif';
      const vy1 = wrapText(winQuote ? winQuote.quoteEn : matchWinner.char.moves.super.poem, 344, 182, 770, 21, 2);
      ctx.fillStyle = '#ffe8a3'; ctx.font = 'bold 17px "Noto Sans TC", sans-serif';
      const vy2 = wrapText(winQuote ? winQuote.quoteZh : matchWinner.char.moves.super.poemZh, 344, vy1 + 2, 770, 22, 2);
      if(winQuote){
        ctx.fillStyle = '#a8b8d0'; ctx.font = '13.5px "Segoe UI", "Noto Sans TC", sans-serif';
        ctx.fillText(fitText(`❝ 原詩句 — ${winQuote.source}（${winQuote.langNote}）`, 770), 344, vy2 + 4);
      }

      if(gameMode === 'tower' && matchWinner === p1 && towerRelicChoices && towerRelicChoices.length){
        drawPanel(154, 292, W - 308, 290, 'rgba(255,255,255,0.04)', 'rgba(255, 209, 102, 0.55)');
        ctx.textAlign = 'center'; ctx.fillStyle = '#ffd166'; ctx.font = 'bold 16px "Segoe UI", "Noto Sans TC", sans-serif';
        ctx.fillText(`✦ CHOOSE A POETIC RELIC TO ASCEND TO FLOOR ${towerFloor + 1}F · 選擇詩魔聖物進發下一層`, W/2, 322);
        towerRelicChoices.forEach((rel, rIdx)=>{
          const rx = 174 + rIdx * 318, ry = 340, rw = 300, rh = 224;
          const hovered = mouseX >= rx && mouseX <= rx + rw && mouseY >= ry && mouseY <= ry + rh;
          hitBoxes.push({ x:rx, y:ry, w:rw, h:rh, onClick: ()=>{
            if(!towerRelics.includes(rel.id)) towerRelics.push(rel.id);
            if(rel.id === 'camellia'){ towerMaxHp += 10; towerCarryHp = Math.min(towerMaxHp, towerCarryHp + 28); }
            sfx.super();
            startTowerFloor(towerFloor + 1);
          }});
          drawPanel(rx, ry, rw, rh, hovered ? 'rgba(255, 209, 102, 0.16)' : 'rgba(12, 18, 42, 0.94)', hovered ? '#ffd166' : '#5ce1e6');
          ctx.textAlign = 'center';
          ctx.fillStyle = '#ffd166'; ctx.font = 'bold 15px "Noto Sans TC", sans-serif';
          ctx.fillText(fitText(rel.nameZh, rw - 24), rx + rw/2, ry + 38);
          ctx.fillStyle = '#5ce1e6'; ctx.font = 'bold 14px monospace';
          ctx.fillText(fitText(rel.name, rw - 24), rx + rw/2, ry + 62);
          ctx.fillStyle = '#d9e4f5'; ctx.font = '15px Georgia, serif';
          const ry2 = wrapText(rel.desc, rx + rw/2 - 125, ry + 96, 250, 18, 3);
          ctx.fillStyle = '#ffe8a3'; ctx.font = '15px "Noto Sans TC", sans-serif';
          wrapText(rel.descZh, rx + rw/2 - 125, ry2 + 4, 250, 19, 3);
          ctx.fillStyle = '#80ed99'; ctx.font = 'bold 14px monospace';
          ctx.fillText('[ CLICK TO EQUIP · 點擊裝備 ]', rx + rw/2, ry + 206);
        });
        addBtn(W/2 - 150, 596, 300, 48, 'SAVE & EXIT · 暫退主選單', '', '#ff6b6b', ()=>{
          sfx.select(); scene = 'title';
        });
      } else {
        // Composed Battle Stanza Box
        drawPanel(154, 294, W - 308, 286, 'rgba(255,255,255,0.04)', 'rgba(92,225,230,0.45)');
        ctx.textAlign = 'left'; ctx.fillStyle = '#80ed99'; ctx.font = 'bold 16px "Segoe UI", "Noto Sans TC", sans-serif';
        ctx.fillText('✎ COMPOSED VERSES · 本場詩句', 176, 322);

        const vLines = (matchWinner.verseLog && matchWinner.verseLog.length > 0)
          ? matchWinner.verseLog.slice(-4)
          : [
              { nameZh: matchWinner.char.moves.heavy.nameZh, poem: matchWinner.char.moves.heavy.poem, poemZh: matchWinner.char.moves.heavy.poemZh },
              { nameZh: matchWinner.char.moves.special.nameZh, poem: matchWinner.char.moves.special.poem, poemZh: matchWinner.char.moves.special.poemZh },
              { nameZh: matchWinner.char.moves.super.nameZh, poem: matchWinner.char.moves.super.poem, poemZh: matchWinner.char.moves.super.poemZh }
            ];
        let ly = 352;
        vLines.forEach((vl, idx)=>{
          const tagTxt = `Line ${idx+1} [${vl.nameZh}]:`;
          ctx.fillStyle = '#ffd166'; ctx.font = 'bold 14px "Segoe UI", "Noto Sans TC", sans-serif';
          ctx.fillText(tagTxt, 176, ly);
          const tagW = ctx.measureText(tagTxt).width;
          ctx.fillStyle = '#d9e4f5'; ctx.font = 'italic 14.5px Georgia, serif';
          ctx.fillText(fitText(vl.poem, 916 - tagW), 176 + tagW + 10, ly);
          ctx.fillStyle = '#ffe8a3'; ctx.font = '14.5px "Noto Sans TC", sans-serif';
          ctx.fillText(fitText(vl.poemZh, 920), 192, ly + 19);
          ly += 48;
        });

        addBtn(W/2 - 230, 594, 210, 52, 'REMATCH · 再戰 [ENTER]', '', '#80ed99', ()=>{
          sfx.select();
          if(gameMode === 'tower'){ towerCarryHp = towerMaxHp; towerRelics = []; startTowerFloor(1); }
          else { startMatch(p1Team, p2Team, stageCursor, gameMode); }
        });
        addBtn(W/2 + 20, 594, 210, 52, 'MAIN TITLE · 主選單', '', '#ffd166', ()=>{
          sfx.select(); scene = 'title';
        }, true);
      }
    }

    if(paused && modalOverlay.classList.contains('hidden')){
      ctx.fillStyle = 'rgba(5, 8, 18, 0.72)'; ctx.fillRect(0, 0, W, H);
      drawPanel(W/2 - 200, H/2 - 85, 400, 170, '#0e162e', '#ffd166');
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffd166'; ctx.font = 'italic bold 42px "Impact", sans-serif';
      ctx.fillText('PAUSED · 暫停', W/2, H/2 - 25);
      addBtn(W/2 - 165, H/2 + 12, 155, 44, 'RESUME [ESC]', '', '#80ed99', ()=>{ paused = false; });
      addBtn(W/2 + 10, H/2 + 12, 155, 44, 'QUIT TO TITLE', '', '#ff6b6b', ()=>{ paused = false; scene = 'title'; });
    }
    ctx.restore();
  }


  function renderLoading(){
    const bg = ctx.createRadialGradient(W/2, H/2, 40, W/2, H/2, 760);
    bg.addColorStop(0, '#0a1a44'); bg.addColorStop(0.6, '#040c29'); bg.addColorStop(1, '#020412');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const total = loadingGate ? loadingGate.imgs.length : 1;
    const done = loadingGate ? loadingGate.imgs.filter(im => im.complete && im.naturalWidth > 0).length : total;
    const prog = total ? done / total : 1;
    // Silhouette portraits of the two lead poets (or their art once ready)
    const args = loadingGate ? loadingGate.args : [[], []];
    const c1 = D.charById(args[0][0]), c2 = D.charById(args[1][0]);
    if(c1) SPRITES.drawPortrait(ctx, c1, W/2 - 330, 190, 240, 300, false, 'idle');
    if(c2) SPRITES.drawPortrait(ctx, c2, W/2 + 90, 190, 240, 300, true, 'idle');
    drawOutlinedText('VS', W/2, 355, 'italic 900 54px Georgia, serif', '#ffd166', '#000', 'center');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 30px "Noto Sans TC", sans-serif';
    ctx.fillText('載入中 LOADING…', W/2, 545);
    // Progress bar
    const bw = 520, bx = W/2 - bw/2, by = 565;
    ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(bx, by, bw, 12);
    ctx.fillStyle = '#ffd166'; ctx.fillRect(bx, by, bw * prog, 12);
    ctx.strokeStyle = 'rgba(255,209,102,0.7)'; ctx.lineWidth = 1.5; ctx.strokeRect(bx, by, bw, 12);
    ctx.fillStyle = '#a8b8d0'; ctx.font = '15px "Noto Sans TC", sans-serif';
    ctx.fillText(`${done} / ${total} · 詩人與舞台準備中`, W/2, 605);
  }


  // === HTML TEXT DROPDOWN OVERLAYS FOR CHARACTER & STAGE SELECT ===
  const selectOverlayEl = document.getElementById('select-overlay');
  const selEraEl = document.getElementById('sel-era');
  const selRegionEl = document.getElementById('sel-region');
  const selPoetEl = document.getElementById('sel-poet');
  const stageOverlayEl = document.getElementById('stage-overlay');
  const stgRegionEl = document.getElementById('stg-region');
  const stgSelectEl = document.getElementById('stg-select');
  let _lastSelectKey = '', _lastStageKey = '';

  function positionOverlayBar(el, cx, cy, cw, ch){
    if(!el || !cv) return;
    const wrap = cv.parentElement;
    if(!wrap) return;
    const cRect = cv.getBoundingClientRect();
    const wRect = wrap.getBoundingClientRect();
    if(!cRect.width || !cRect.height) return;
    const sx = cRect.width / W, sy = cRect.height / H;
    const left = ((cRect.left - wRect.left) + cx * sx).toFixed(1) + 'px';
    const top = ((cRect.top - wRect.top) + cy * sy).toFixed(1) + 'px';
    const width = (cw * sx).toFixed(1) + 'px';
    const height = (ch * sy).toFixed(1) + 'px';
    if(el.style.left !== left) el.style.left = left;
    if(el.style.top !== top) el.style.top = top;
    if(el.style.width !== width) el.style.width = width;
    if(el.style.height !== height) el.style.height = height;
  }

  if(selEraEl && selRegionEl && selPoetEl){
    selEraEl.addEventListener('change', ()=>{
      filterEra = selEraEl.value;
      cursor = 0; selectPage = 0; sfx.move();
      selEraEl.blur();
    });
    selRegionEl.addEventListener('change', ()=>{
      filterRegion = selRegionEl.value;
      cursor = 0; selectPage = 0; sfx.move();
      selRegionEl.blur();
    });
    selPoetEl.addEventListener('change', ()=>{
      const list = filteredChars();
      const idx = list.findIndex(c => c.id === selPoetEl.value);
      if(idx >= 0){
        cursor = idx;
        selectPage = Math.floor(idx / 24);
        sfx.move();
      }
      selPoetEl.blur();
    });
  }

  if(stgRegionEl && stgSelectEl){
    stgRegionEl.addEventListener('change', ()=>{
      stageRegionFilter = stgRegionEl.value;
      const sList = filteredStageIndices();
      if(sList.length && !sList.includes(stageCursor)) stageCursor = sList[0];
      stagePage = Math.max(0, Math.floor(Math.max(0, sList.indexOf(stageCursor)) / 12));
      sfx.move();
      stgRegionEl.blur();
    });
    stgSelectEl.addEventListener('change', ()=>{
      const idx = parseInt(stgSelectEl.value, 10);
      if(!Number.isNaN(idx) && D.STAGES[idx]){
        stageCursor = idx;
        const sList = filteredStageIndices();
        const pos = sList.indexOf(idx);
        if(pos >= 0) stagePage = Math.floor(pos / 12);
        sfx.move();
      }
      stgSelectEl.blur();
    });
  }

  function syncDropdownOverlays(){
    try {
      const modalOpen = modalOverlay && !modalOverlay.classList.contains('hidden');
      const eduEl = document.getElementById('edu-modal-overlay');
      const eduOpen = eduEl && !eduEl.classList.contains('hidden');
      if(modalOpen || eduOpen){
        if(selectOverlayEl) selectOverlayEl.classList.add('hidden');
        if(stageOverlayEl) stageOverlayEl.classList.add('hidden');
        return;
      }

      if(selectOverlayEl && selEraEl && selRegionEl && selPoetEl){
        if(scene === 'select'){
          selectOverlayEl.classList.remove('hidden');
          // Centered cleanly above the 6x4 portrait grid (grid starts at y=100, header ends at y=58)
          positionOverlayBar(selectOverlayEl, 405, 66, 470, 28);
          const list = filteredChars();
          const key = `${filterEra}|${filterRegion}|${filterZodiac}|${filterMbti}|${filterElement}|${filterFaction}|${list.length}`;
          if(key !== _lastSelectKey){
            _lastSelectKey = key;
            selEraEl.innerHTML = ERA_FILTERS.map(e =>
              `<option value="${e.id}"${e.id === filterEra ? ' selected' : ''}>${e.labelZh}</option>`
            ).join('');
            selRegionEl.innerHTML = REGION_FILTERS.map(r => {
              const cnt = r.id === 'all' ? D.CHARS.length : D.CHARS.filter(c => regionForChar(c) === r.id).length;
              return `<option value="${r.id}"${r.id === filterRegion ? ' selected' : ''}>${r.labelZh} (${cnt})</option>`;
            }).join('');
            const groups = new Map();
            list.forEach(c => {
              const gKey = `${regionLabel(c)} · ${eraLabelForChar(c)}`;
              if(!groups.has(gKey)) groups.set(gKey, []);
              groups.get(gKey).push(c);
            });
            let optsHtml = '';
            groups.forEach((items, gLabel) => {
              optsHtml += `<optgroup label="${gLabel} (${items.length})">`;
              items.forEach(c => {
                const b = poetBirth(c);
                const yr = (typeof b === 'number') ? (b < 0 ? `前${-b}` : `${b}`) : '';
                optsHtml += `<option value="${c.id}">${shortNameZh(c)}${yr ? ' (' + yr + ')' : ''} · ${c.name}</option>`;
              });
              optsHtml += `</optgroup>`;
            });
            selPoetEl.innerHTML = optsHtml || '<option value="">無符合詩人</option>';
          }
          const curChar = list[cursor];
          if(curChar && selPoetEl.value !== curChar.id && document.activeElement !== selPoetEl){
            selPoetEl.value = curChar.id;
          }
        } else {
          selectOverlayEl.classList.add('hidden');
        }
      }

      if(stageOverlayEl && stgRegionEl && stgSelectEl){
        if(scene === 'stageSelect'){
          stageOverlayEl.classList.remove('hidden');
          positionOverlayBar(stageOverlayEl, 24, 224, 724, 28);
          const sList = filteredStageIndices();
          const key = `${stageRegionFilter}|${stageFilter}|${sList.length}|${revealedHidden.size}`;
          if(key !== _lastStageKey){
            _lastStageKey = key;
            const hkCount = D.STAGES.filter(s => isHkNostalgiaStage(s)).length;
            const regOpts = [
              { id:'all', labelZh:`全部地區 (${D.STAGES.length})` },
              { id:'hk_nostalgia', labelZh:`香港懷舊舞台 (${hkCount})` },
              ...REGION_FILTERS.filter(r => r.id !== 'all').map(r => {
                const cnt = D.STAGES.filter(s => stageRegionId(s) === r.id).length;
                return { id:r.id, labelZh:`${r.labelZh} (${cnt})` };
              })
            ];
            stgRegionEl.innerHTML = regOpts.map(r =>
              `<option value="${r.id}"${r.id === stageRegionFilter ? ' selected' : ''}>${r.labelZh}</option>`
            ).join('');
            const groups = new Map();
            sList.forEach(idx => {
              const s = D.STAGES[idx];
              const rid = stageRegionId(s);
              const rLabel = rid === 'hidden' ? '隱藏舞台' : (REGION_LABELS[rid] || '世界');
              if(!groups.has(rLabel)) groups.set(rLabel, []);
              groups.get(rLabel).push({ idx, s });
            });
            let sHtml = '';
            groups.forEach((items, rLabel) => {
              sHtml += `<optgroup label="${rLabel} (${items.length})">`;
              items.forEach(({ idx, s }) => {
                const masked = stageMasked(s);
                const label = masked ? `${idx + 1}. ??? 隱藏地圖` : `${idx + 1}. ${s.nameZh} — ${s.poet}`;
                sHtml += `<option value="${idx}">${label}</option>`;
              });
              sHtml += `</optgroup>`;
            });
            stgSelectEl.innerHTML = sHtml || '<option value="">無符合戰場</option>';
          }
          if(document.activeElement !== stgSelectEl && String(stageCursor) !== stgSelectEl.value){
            stgSelectEl.value = String(stageCursor);
          }
        } else {
          stageOverlayEl.classList.add('hidden');
        }
      }
    } catch(err) {
      console.error('syncDropdownOverlays error:', err);
    }
  }

  function render(){
    hitBoxes = [];
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if(shakeT > 0){
      ctx.translate(Math.round((Math.random()-0.5)*shakeMag), Math.round((Math.random()-0.5)*shakeMag));
    }
    if(scene === 'title') renderTitle();
    else if(scene === 'select') renderSelect();
    else if(scene === 'stageSelect') renderStageSelect();
    else if(scene === 'codex') renderCodex();
    else if(scene === 'vault') renderVault();
    else if(scene === 'loading') renderLoading();
    else if(scene === 'worldMap') renderWorldMap();
    else if(scene === 'fight') renderFight();
    ctx.restore();
    syncDropdownOverlays();
  }

  let lastT = performance.now();
  function loop(now){
    if(externalSuspended){
      lastT = now;
      requestAnimationFrame(loop);
      return;
    }
    let dt = (now - lastT) / 1000;
    lastT = now;
    if(dt > 0.05) dt = 0.05;
    if(dt < 0) dt = 0;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  window.KOP_BRIDGE = {
    suspendForStory(flag){
      externalSuspended = !!flag;
      for(const k in keys) delete keys[k];
      for(const k in pressed) delete pressed[k];
      if(externalSuspended){
        if(SND.audioEl && !SND.audioEl.paused){
          try{ SND.audioEl.pause(); }catch(_){}
        }
      } else {
        paused = false;
        lastT = performance.now();
        if(SND.audioEl && SND.bgmOn && !SND.muted && SND.unlocked){
          try{ SND.audioEl.play().catch(()=>{}); }catch(_){}
        }
      }
    }
  };

  syncTopBar();
  requestAnimationFrame(loop);
})();
