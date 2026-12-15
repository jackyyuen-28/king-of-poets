/* ============================================================================
   THE KING OF POETS — Expansion Pack: Road-to-700 Batch 09 (road700-b09)
   12 Poets: Jiang Yan, Pi Rixiu, Bai Pu, Huang Jingren, Qin Zihao, Ma Lang,
             Abu al-Atahiya, Joachim du Bellay, Giovanni Pascoli,
             Rafael Alberti, Mark Strand, Rong Zi
   ============================================================================ */
'use strict';

(function(){
  // ── 1. Custom Modular VFX (KOP_VFX) ──
  if (window.KOP_VFX) {
    // ★ JIANG YAN — SUPER: 夢筆生花・黯然銷魂 (〈別賦〉)
    window.KOP_VFX.registerSuper('jiang_yan_five_color_brush', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.7;
        spawnPopup(f.x, f.y - 220, '別賦 · 夢筆生花', '黯然銷魂者，唯別而已矣！', '#c084fc', true);
        ['夢筆生花', '黯然銷魂'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (48 + idx * 75), y: FLOOR - 118 - idx * 55,
            vx: (600 + idx * 85) * dir, vy: 0,
            dmg: 10, r: 35, grow: true,
            color: idx ? '#f472b6' : '#a855f7', owner: f, life: 2.2, moveObj: sm
          });
        });
        const cols = ['#f472b6', '#fbbf24', '#34d399', '#38bdf8', '#c084fc'];
        for (let k = 0; k < 10; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 48, y: FLOOR - 165 + (k - 4.5) * 20,
            vx: (460 + (k % 3) * 85) * dir, vy: (k - 4.5) * 32,
            dmg: 4, r: 19, color: cols[k % 5],
            glyph: k % 2 ? '花' : '別', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -410);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        ctx.save();
        const bg = ctx.createLinearGradient(0, 0, W, FLOOR);
        bg.addColorStop(0, `rgba(88, 28, 135, ${0.38 * p})`);
        bg.addColorStop(0.5, `rgba(236, 72, 153, ${0.24 * p})`);
        bg.addColorStop(1, `rgba(56, 189, 248, ${0.32 * p})`);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, FLOOR);
        const cols = ['rgba(244,114,182,', 'rgba(251,191,36,', 'rgba(52,211,153,', 'rgba(56,189,248,', 'rgba(192,132,252,'];
        for (let i = 0; i < 5; i++) {
          ctx.strokeStyle = `${cols[i]}${0.72 * p})`;
          ctx.lineWidth = 6;
          ctx.beginPath();
          for (let x = 0; x <= W; x += 36) {
            const y = FLOOR * 0.48 + Math.sin(x * 0.008 + t * 5 + i * 1.1) * (55 + i * 16);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();
      }
    });

    // ★ QIN ZIHAO — SUPER: 藍星海洋・金色面具 (《海洋詩抄》)
    window.KOP_VFX.registerSuper('qin_zihao_blue_star_ocean', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.68;
        spawnPopup(f.x, f.y - 220, '藍星海洋 · 追求', '大海是我唯一的戀人！', '#38bdf8', true);
        ['藍星詩社', '海洋詩抄'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (48 + idx * 75), y: FLOOR - 120 - idx * 55,
            vx: (610 + idx * 85) * dir, vy: 0,
            dmg: 10, r: 36, grow: true,
            color: idx ? '#60a5fa' : '#38bdf8', owner: f, life: 2.2, moveObj: sm
          });
        });
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 45, y: FLOOR - 170 + k * 20,
            vx: (480 + (k % 3) * 80) * dir, vy: (k - 3.5) * 32,
            dmg: 4, r: 19, color: k % 2 ? '#38bdf8' : '#e0f2fe',
            glyph: k % 2 ? '星' : '海', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -410);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        ctx.save();
        ctx.fillStyle = `rgba(12, 26, 68, ${0.44 * p})`;
        ctx.fillRect(0, 0, W, FLOOR);
        for (let s = 0; s < 36; s++) {
          const sx = ((s * 131 + t * 40) % W);
          const sy = ((s * 67) % (FLOOR * 0.72));
          const r = 2 + (s % 4) * 1.3;
          ctx.fillStyle = `rgba(125, 211, 252, ${(0.55 + 0.4 * Math.sin(t * 7 + s)) * p})`;
          ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    });

    // ★ RONG ZI — SUPER: 永遠的青鳥 (《青鳥集》)
    window.KOP_VFX.registerSuper('rong_zi_eternal_bluebird', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.7;
        spawnPopup(f.x, f.y - 220, '青鳥集 · 永遠的青鳥', '我的妝鏡是一隻弓背的貓！', '#2dd4bf', true);
        ['永遠的青鳥', '七月的南方'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (48 + idx * 75), y: FLOOR - 120 - idx * 55,
            vx: (605 + idx * 85) * dir, vy: 0,
            dmg: 10, r: 35, grow: true,
            color: idx ? '#38bdf8' : '#2dd4bf', owner: f, life: 2.2, moveObj: sm
          });
        });
        for (let k = 0; k < 9; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 48, y: FLOOR - 175 + k * 20,
            vx: (480 + (k % 3) * 85) * dir, vy: (k - 4) * 28,
            dmg: 4, r: 19, color: k % 2 ? '#2dd4bf' : '#7dd3fc',
            glyph: k % 2 ? '鳥' : '青', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -405);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        const cx = W * 0.5, cy = FLOOR * 0.42;
        const flap = 0.65 + 0.35 * Math.sin(t * 9.5);
        ctx.save();
        ctx.fillStyle = `rgba(13, 45, 56, ${0.36 * p})`;
        ctx.fillRect(0, 0, W, FLOOR);
        ctx.translate(cx, cy);
        [-1, 1].forEach(side => {
          ctx.save();
          ctx.scale(side * flap, 1);
          const g = ctx.createLinearGradient(0, -130, 380, 60);
          g.addColorStop(0, `rgba(45, 212, 191, ${0.86 * p})`);
          g.addColorStop(0.55, `rgba(56, 189, 248, ${0.78 * p})`);
          g.addColorStop(1, `rgba(165, 243, 252, ${0.72 * p})`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(110, -165, 320, -145, 420, -45);
          ctx.bezierCurveTo(320, 35, 190, 50, 0, 24);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
        ctx.restore();
      }
    });
  }

  // ── 2. Register Batch 9 (12 Poets & 12 Stages) ──
  if (window.KOP_PACKS && typeof window.KOP_PACKS.registerPack === 'function') {
    window.KOP_PACKS.registerPack({
      id: 'road700-b09',
      title: 'Road to 700 — Batch 09 (697 Poets)',
      poets: [
        // 1. 江淹
        {
          id: 'jiang_yan',
          name: 'JIANG YAN', fullName: 'JIANG YAN 江淹', nameZh: '江淹',
          country: 'CHINA (SOUTHERN DYNASTIES)', flag: '🇨🇳', years: '444–505',
          region: 'china', era: 'classic', movement: 'chinese_classical',
          hasPortrait: true, hasSprite: true,
          archetype: 'FIVE-COLOR BRUSH · 南朝夢筆生花才子', style: 'FIVE-COLOR BRUSH, PARTING RHAPSODY',
          topCol: '#6d28d9', accentCol: '#c084fc', pantsCol: '#1e1b4b', skin: '#e8c4a4', hair: '#141414',
          outfit: 'hanfu', stats: [4, 4, 5, 4],
          words: ['黯然銷魂者，唯別而已矣！', '夢筆生花！'],
          bio: 'Jiang Yan (444–505), courtesy name Wentong, was the preeminent prose-poet of the Southern Dynasties. His masterpieces "Rhapsody on Parting" (別賦) and "Rhapsody on Regret" (恨賦) defined classical Chinese lyric elegance, while legends of his dream-gifted five-colored brush gave rise to the idioms "flowers blooming from a dream brush" (夢筆生花) and "Jiang Lang’s talent exhausted" (江郎才盡).',
          bioZh: '江淹（444－505），字文通，歷仕宋、齊、梁三朝，南朝辭賦與詩歌大家。代表作〈別賦〉「黯然銷魂者，唯別而已矣」與〈恨賦〉哀感頑豔，傳世千古；其「夢筆生花」與「江郎才盡」典故更成為中華文學史最著名的創作神話。',
          knowledge: 'Author of "Rhapsody on Parting" (別賦) and source of both idioms 夢筆生花 and 江郎才盡.',
          knowledgeZh: '〈別賦〉開篇「黯然銷魂者，唯別而已矣」被譽為古今寫別離第一名句。',
          quote: {
            quoteZh: '黯然銷魂者，唯別而已矣！',
            quoteEn: 'What truly darkens the spirit and melts the soul is nothing other than parting!',
            source: '〈別賦〉', langNote: '南朝抒情小賦巔峰名句'
          },
          geo: { lat: 32.06, lon: 118.79, placeZh: '建康（南京・南朝）', birth: 444, death: 505 },
          faction: { primary: '南朝辭賦大家', secondary: '魏晉南北朝抒情詩脈' },
          moves: {
            light: { name: 'Five-Color Brush Jab', nameZh: '五色筆點', src: '夢筆生花', poem: 'A swift stroke of the dream-gifted five-colored brush.', poemZh: '五色神筆輕點，花落繽紛。', dmg: 6, range: 108, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'Nanpu Ink Sweep', nameZh: '南浦揮毫', src: '〈別賦〉', poem: 'Green spring grass and emerald waves send the traveler off at Nanpu.', poemZh: '春草碧色，春水淥波，送君南浦，傷如之何！', dmg: 13, range: 130, startup: 0.14, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Blossoming Brush', nameZh: '夢筆生花', src: '《南史》', poem: 'Luminous blossoms burst forth from the tip of the five-colored brush!', poemZh: '夢筆生花，彩華滿空！', spType: 'fast_proj', dmg: 12, color: '#c084fc', glyph: '花' },
            special2: { name: 'Rhapsody on Regret', nameZh: '恨賦長波', src: '〈恨賦〉', poem: 'From antiquity to now, all mortal grief gathers like a tide.', poemZh: '試望平原，蔓草榮骨，拱木斂魂。', spType: 'antiair_pillar', dmg: 13, color: '#818cf8', glyph: '別' },
            super: { name: 'Soul-Melting Parting', nameZh: '別賦・黯然銷魂五色陣', src: '〈別賦〉', poem: 'What truly darkens the spirit and melts the soul is nothing other than parting!', poemZh: '黯然銷魂者，唯別而已矣！', superType: 'jiang_yan_five_color_brush', dmg: 23, color: '#c084fc' }
          },
          stage: {
            id: 'jiang_yan_south_bank_parting_pavilion', name: 'NANPU PARTING PAVILION', nameZh: '南浦送別・夢筆生花亭',
            region: 'china', hasArt: true, poet: 'JIANG YAN 江淹',
            sky: ['#312e81', '#a855f7', '#fbbf24'], accent: '#c084fc', floorCol: '#64748b',
            gimmickId: 'wheatdawn', gimmick: 'FIVE-COLOR BLOSSOMS · 夢筆生花',
            lore: 'The willow-lined Nanpu riverside parting pavilion at lavender-amber twilight with five-colored petals drifting across the water.',
            loreZh: '紫金暮色下的南浦臨江送別亭，垂柳拂水，五色花瓣隨晚風飄落春波。'
          }
        },

        // 2. 皮日休
        {
          id: 'pi_rixiu',
          name: 'PI RIXIU', fullName: 'PI RIXIU 皮日休', nameZh: '皮日休',
          country: 'CHINA (LATE TANG)', flag: '🇨🇳', years: 'c. 834–c. 883',
          region: 'china', era: 'classic', movement: 'chinese_classical',
          hasPortrait: true, hasSprite: true,
          archetype: 'LATE TANG SATIRIST · 晚唐「皮陸」諷諭詩人', style: 'IRON BRUSH, SHARP SATIRE',
          topCol: '#0f766e', accentCol: '#f59e0b', pantsCol: '#292524', skin: '#dfb28c', hair: '#141414',
          outfit: 'tang_scholar', stats: [5, 4, 4, 4],
          words: ['盡道隋亡為此河，至今千里賴通波！', '玉箸雙垂！'],
          bio: 'Pi Rixiu (c. 834–c. 883), Late Tang poet, essayist, and social critic paired with Lu Guimeng as "Pi and Lu" (皮陸), carried forward Bai Juyi’s New Yuefu realism with sharp, fearless critiques of corruption and vivid historical insight in poems like "Bian River Sentiments" (汴河懷古).',
          bioZh: '皮日休（約834－約883），字襲美，晚唐著名現實主義詩人與散文家，與陸龜蒙並稱「皮陸」。繼承白居易新樂府精神，筆鋒犀利直刺時弊，〈汴河懷古〉以宏闊史識評大運河功過，〈橡媼嘆〉深刻同情底層民生。',
          knowledge: 'Paired with Lu Guimeng as "Pi-Lu" (皮陸); his "Bian River Sentiments" brilliantly reassesses the Grand Canal.',
          knowledgeZh: '與陸龜蒙並稱「皮陸」，〈汴河懷古〉「若無水殿龍舟事，共禹論功不較多」史識卓絕。',
          quote: {
            quoteZh: '盡道隋亡為此河，至今千里賴通波。若無水殿龍舟事，共禹論功不較多。',
            quoteEn: 'All say the Sui Dynasty fell because of this canal, yet a thousand miles still rely on its flowing waters; without the lavish dragon barges, its merit might rival Yu the Great.',
            source: '〈汴河懷古・其二〉', langNote: '晚唐詠史七絕名篇'
          },
          geo: { lat: 31.30, lon: 120.58, placeZh: '襄陽・蘇州松陵（晚唐）', birth: 834, death: 883 },
          faction: { primary: '晚唐現實主義「皮陸」派', secondary: '新樂府諷諭詩脈' },
          moves: {
            light: { name: 'Iron-Brush Jab', nameZh: '鐵筆直刺', src: '《文藪》', poem: 'A fearless brush stabs straight at corrupt hypocrisy.', poemZh: '筆如刀劍，直刺時弊！', dmg: 6, range: 106, startup: 0.06, active: 0.08, recovery: 0.12, kb: 78 },
            heavy: { name: 'Bamboo-Slip Smash', nameZh: '松陵卷擊', src: '《松陵集》', poem: 'Heavy bamboo slips strike with righteous weight.', poemZh: '松陵唱和，筆力千鈞！', dmg: 14, range: 128, startup: 0.15, active: 0.11, recovery: 0.22, kb: 220 },
            special: { name: 'Grand Canal Surge', nameZh: '汴河通波', src: '〈汴河懷古〉', poem: 'A thousand miles of flowing canal water rush forward!', poemZh: '至今千里賴通波！', spType: 'fast_proj', dmg: 12, color: '#14b8a6', glyph: '波' },
            special2: { name: 'Acorn Gatherer’s Cry', nameZh: '橡媼驚雷', src: '〈橡媼嘆〉', poem: 'Righteous indignation for the poor erupts like thunder!', poemZh: '願得化為霜，盡殺苛政吏！', spType: 'antiair_pillar', dmg: 13, color: '#f59e0b', glyph: '諷' },
            super: { name: 'Bian River Historical Verdict', nameZh: '汴河懷古・千里通波論功', src: '〈汴河懷古〉', poem: 'All say the Sui Dynasty fell because of this canal, yet a thousand miles still rely on its flowing waters.', poemZh: '盡道隋亡為此河，至今千里賴通波。若無水殿龍舟事，共禹論功不較多。', superType: 'global_echo', dmg: 22, color: '#f59e0b' }
          },
          stage: {
            id: 'pi_rixiu_suzhou_songling_canal', name: 'SUZHOU SONGLING STORMY CANAL', nameZh: '蘇州松陵・晚唐煙雨石橋',
            region: 'china', hasArt: true, poet: 'PI RIXIU 皮日休',
            sky: ['#1e293b', '#92400e', '#fbbf24'], accent: '#f59e0b', floorCol: '#57534e',
            gimmickId: 'tide', gimmick: 'SONGLING CANAL RAIN · 松陵煙雨',
            lore: 'A rain-slicked Late Tang canal embankment and arched stone bridge in Suzhou beneath brooding amber storm clouds.',
            loreZh: '晚唐蘇州松陵運河石橋與煙雨碼頭，翻湧琥珀烏雲下舟燈微明。'
          }
        },

        // 3. 白樸
        {
          id: 'bai_pu',
          name: 'BAI PU', fullName: 'BAI PU 白樸', nameZh: '白樸',
          country: 'CHINA (YUAN)', flag: '🇨🇳', years: '1226–c. 1306',
          region: 'china', era: 'classic', movement: 'chinese_classical',
          hasPortrait: true, hasSprite: true,
          archetype: 'YUAN QU MASTER · 元曲四大家（梧桐秋雨）', style: 'FOLDING FAN, AUTUMN FLUTE',
          topCol: '#92400e', accentCol: '#f59e0b', pantsCol: '#292524', skin: '#e6be98', hair: '#18181b',
          outfit: 'yuan_scholar', stats: [4, 5, 4, 4],
          words: ['孤村落日殘霞，輕煙老樹寒鴉！', '梧桐更兼細雨！'],
          bio: 'Bai Pu (1226–c. 1306), courtesy name Renfu, stands among the "Four Great Yuan Dramatists" (元曲四大家) alongside Guan Hanqing, Ma Zhiyuan, and Zheng Guangzu. His zaju masterpiece "Rain on the Wutong Trees" (梧桐雨) and his luminous sanqu lyric "Autumn" (天淨沙・秋) painted autumn melancholy in vivid jewel-like strokes.',
          bioZh: '白樸（1226－約1306），字仁甫，號蘭谷，與關漢卿、馬致遠、鄭光祖並稱「元曲四大家」。經歷金元易代，終生不仕，戲劇《梧桐雨》《牆頭馬上》與散曲〈天淨沙・秋〉「孤村落日殘霞，輕煙老樹寒鴉」俱為元曲絕唱。',
          knowledge: 'One of the Four Great Yuan Dramatists; his "Tianjingsha · Autumn" rivals Ma Zhiyuan’s famous autumn tune.',
          knowledgeZh: '元曲四大家之一，〈天淨沙・秋〉「青山綠水，白草紅葉黃花」色彩斑斕，與馬致遠〈秋思〉並稱雙璧。',
          quote: {
            quoteZh: '孤村落日殘霞，輕煙老樹寒鴉，一點飛鴻影下。青山綠水，白草紅葉黃花。',
            quoteEn: 'Lonely village, setting sun, lingering glow; light mist, old trees, chilly crows; a single wild goose glides down—green hills and emerald waters, white grass, crimson leaves, golden blooms.',
            source: '〈天淨沙・秋〉', langNote: '元代散曲色彩絕唱'
          },
          geo: { lat: 38.14, lon: 114.57, placeZh: '真定（河北正定）・金陵（元）', birth: 1226, death: 1306 },
          faction: { primary: '元曲四大家', secondary: '元代散曲與雜劇巨匠' },
          moves: {
            light: { name: 'Sanqu Fan Flick', nameZh: '折扇點拍', src: '〈天淨沙・秋〉', poem: 'A crisp flick of the bamboo-painted folding fan.', poemZh: '輕搖折扇，點出元曲清韻。', dmg: 6, range: 104, startup: 0.05, active: 0.08, recovery: 0.11, kb: 74 },
            heavy: { name: 'Wutong Flute Sweep', nameZh: '梧桐橫笛', src: '《梧桐雨》', poem: 'Autumn rain patters on the parasol trees as the flute sweeps wide!', poemZh: '一聲聲點滴梧桐，秋雨敲窗！', dmg: 13, range: 128, startup: 0.14, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Autumn Crows & Geese', nameZh: '飛鴻寒鴉', src: '〈天淨沙・秋〉', poem: 'A single wild goose glides through mist and sunset glow.', poemZh: '一點飛鴻影下！', spType: 'fast_proj', dmg: 12, color: '#f59e0b', glyph: '秋' },
            special2: { name: 'Five Hues of Autumn', nameZh: '白草紅葉黃花', src: '〈天淨沙・秋〉', poem: 'White grass, crimson maple leaves, and golden blossoms swirl skyward!', poemZh: '青山綠水，白草紅葉黃花！', spType: 'antiair_pillar', dmg: 13, color: '#dc2626', glyph: '楓' },
            super: { name: 'Rain on the Wutong Trees', nameZh: '天淨沙・孤村落日殘霞', src: '〈天淨沙・秋〉', poem: 'Lonely village, setting sun, lingering glow; light mist, old trees, chilly crows.', poemZh: '孤村落日殘霞，輕煙老樹寒鴉，一點飛鴻影下。青山綠水，白草紅葉黃花。', superType: 'global_echo', dmg: 22, color: '#f59e0b' }
          },
          stage: {
            id: 'bai_pu_wutong_autumn_rain_court', name: 'WUTONG AUTUMN VILLAGE TWILIGHT', nameZh: '梧桐秋雨・孤村落日殘霞',
            region: 'china', hasArt: true, poet: 'BAI PU 白樸',
            sky: ['#451a03', '#d97706', '#f97316'], accent: '#f59e0b', floorCol: '#78716c',
            gimmickId: 'wheatdawn', gimmick: 'AUTUMN FIVE HUES · 紅葉黃花',
            lore: 'A quiet Yuan-era autumn village courtyard beside a stone bridge, framed by golden wutong trees, red maples, and sunset crows.',
            loreZh: '元代孤村石橋與秋日庭院，梧桐落葉與赤楓紛飛，晚霞中寒鴉掠空。'
          }
        },

        // 4. 黃景仁
        {
          id: 'huang_jingren',
          name: 'HUANG JINGREN', fullName: 'HUANG JINGREN 黃景仁', nameZh: '黃景仁',
          country: 'CHINA (QING)', flag: '🇨🇳', years: '1749–1783',
          region: 'china', era: 'early_modern', movement: 'chinese_classical',
          hasPortrait: true, hasSprite: true,
          archetype: 'QING ROMANTIC REBEL · 清代「百無一用是書生」奇才', style: 'PASSIONATE KICK, SNOWY WINE',
          topCol: '#93c5fd', accentCol: '#f97316', pantsCol: '#1f2937', skin: '#e8c4a4', hair: '#141414',
          outfit: 'qing_scholar', stats: [5, 5, 4, 3],
          words: ['十有九人堪白眼，百無一用是書生！', '似此星辰非昨夜！'],
          bio: 'Huang Jingren (1749–1783), courtesy name Zhongze, was the brightest and most tempestuous romantic genius of the Qing Dynasty. Dying poor at 34, he poured fierce pride, heartbreak, and existential solitude into unforgettable lines like "Nine out of ten deserve a cold stare; most useless of all is a scholar" and "Tonight’s stars are no longer last night’s."',
          bioZh: '黃景仁（1749－1783），字仲則，江蘇武進（常州）人，清代乾隆年間最富浪漫氣質的天才詩人，年僅三十五歲客死他鄉。詩風清俊激越、情感熾烈，〈雜感〉「十有九人堪白眼，百無一用是書生」與〈綺懷〉「似此星辰非昨夜，為誰風露立中宵」千古傳誦。',
          knowledge: 'His poems "Miscellaneous Feelings" (雜感) and "Tender Memories" (綺懷) are among the most quoted verses of the Qing Dynasty.',
          knowledgeZh: '〈雜感〉與〈綺懷〉並稱清詩雙璧，魯迅、郁達夫皆極推崇其傲骨深情。',
          quote: {
            quoteZh: '十有九人堪白眼，百無一用是書生。',
            quoteEn: 'Nine people out of ten deserve only a cold stare; of all useless things in the world, most useless is a scholar.',
            source: '〈雜感〉', langNote: '清代浪漫悲歌名句'
          },
          geo: { lat: 31.81, lon: 119.97, placeZh: '江蘇常州・北京（清）', birth: 1749, death: 1783 },
          faction: { primary: '清代性靈與浪漫詩人', secondary: '毘陵七子' },
          moves: {
            light: { name: 'Scroll Jab', nameZh: '傲骨卷刺', src: '〈雜感〉', poem: 'A proud scholar refuses to bow his head to power.', poemZh: '仙佛茫茫兩未成，只知獨夜不平鳴！', dmg: 6, range: 102, startup: 0.05, active: 0.08, recovery: 0.11, kb: 76 },
            heavy: { name: 'Snowy Night Flying Kick', nameZh: '風露凌空踢', src: '〈綺懷〉', poem: 'Standing through midnight wind and dew beneath changed stars!', poemZh: '為誰風露立中宵！', dmg: 14, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 222 },
            special: { name: 'Not Last Night’s Stars', nameZh: '星辰非昨夜', src: '〈綺懷〉', poem: 'Stars like these are not the stars of last night.', poemZh: '似此星辰非昨夜！', spType: 'fast_proj', dmg: 12, color: '#93c5fd', glyph: '星' },
            special2: { name: 'New Year’s Eve Snow', nameZh: '都門秋雪', src: '〈癸巳除夕偶成〉', poem: 'Thousand families laugh behind warm doors while I stand alone in snow.', poemZh: '千家笑語漏遲遲，憂患潛從物外知。', spType: 'antiair_pillar', dmg: 13, color: '#f97316', glyph: '傲' },
            super: { name: 'Useless Scholar’s Cry', nameZh: '雜感・百無一用是書生', src: '〈雜感〉', poem: 'Nine people out of ten deserve only a cold stare; most useless of all is a scholar.', poemZh: '十有九人堪白眼，百無一用是書生。', superType: 'global_echo', dmg: 23, color: '#93c5fd' }
          },
          stage: {
            id: 'huang_jingren_changzhou_snow_lantern', name: 'CHANGZHOU SNOWY LANTERN ALLEY', nameZh: '常州雪夜・孤燈詩酒巷',
            region: 'china', hasArt: true, poet: 'HUANG JINGREN 黃景仁',
            sky: ['#0f172a', '#1e3a8a', '#f97316'], accent: '#93c5fd', floorCol: '#475569',
            gimmickId: 'whitesnow', gimmick: 'NEW YEAR EVE SNOW · 除夕孤燈雪',
            lore: 'A snowy Qing Dynasty alley in Changzhou glowing with warm paper tavern lanterns beneath indigo winter skies.',
            loreZh: '清代常州雪夜青石巷，朱紅酒家燈籠在紛飛大雪與黛瓦白牆間閃耀微光。'
          }
        },

        // 5. 覃子豪
        {
          id: 'qin_zihao',
          name: 'QIN ZIHAO', fullName: 'QIN ZIHAO 覃子豪', nameZh: '覃子豪',
          country: 'TAIWAN', flag: '🇹🇼', years: '1912–1963',
          region: 'eastasia', era: 'modern', movement: 'hk_tw_modern',
          hasPortrait: true, hasSprite: true,
          archetype: 'BLUE STAR FOUNDER · 台灣「藍星詩社」創辦人', style: 'BLUE STARLIGHT, OCEAN LYRICISM',
          topCol: '#1e3a8a', accentCol: '#38bdf8', pantsCol: '#111827', skin: '#e2b890', hair: '#18181b',
          outfit: 'modern', stats: [4, 4, 5, 4],
          words: ['大海是我唯一的戀人！', '追求永恆的藍星！'],
          bio: 'Qin Zihao (1912–1963), born in Sichuan and educated in Tokyo before moving to Taiwan, co-founded the landmark Blue Star Poetry Society (藍星詩社, 1954) with Yu Guangzhong and Zhong Dingwen. Bridging French Symbolism and modern Chinese lyricism in "Poems of the Ocean" (海洋詩抄) and "The Bottle" (瓶之存在), he shaped generations of Taiwanese modern poets.',
          bioZh: '覃子豪（1912－1963），四川廣漢人，1954 年於台北與余光中、鍾鼎文等創辦影響深遠的「藍星詩社」，與現代派展開著名詩壇論戰。著有《海洋詩抄》《向日葵》《畫廊》，以浪漫抒情與象徵意象奠定台灣現代詩重要脈絡。',
          knowledge: 'Founder of Taiwan’s iconic Blue Star Poetry Society (藍星詩社, 1954) and mentor to many post-war poets.',
          knowledgeZh: '台灣「藍星詩社」靈魂人物，〈追求〉〈金色面具〉〈瓶之存在〉為台灣現代詩史經典。',
          quote: {
            quoteZh: '大海是我唯一的戀人，我向著藍色的無窮走去。',
            quoteEn: 'The ocean is my sole beloved; I walk onward toward the infinite blue.',
            source: '《海洋詩抄》・〈追求〉', langNote: '台灣藍星詩社現代抒情詩'
          },
          geo: { lat: 25.03, lon: 121.56, placeZh: '台北（台灣）／四川廣漢', birth: 1912, death: 1963 },
          faction: { primary: '台灣藍星詩社', secondary: '華語現代主義詩壇' },
          moves: {
            light: { name: 'Blue Star Jab', nameZh: '藍星直拳', src: '《海洋詩抄》', poem: 'A crisp modern strike guided by ocean starlight.', poemZh: '向著大海與藍星揮出的果決直拳。', dmg: 6, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'Pacific Surge Palm', nameZh: '海洋詩抄重掌', src: '〈追求〉', poem: 'Ocean tides surge through the poet’s palm!', poemZh: '太平洋浪潮化作澎湃掌力！', dmg: 14, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 218 },
            special: { name: 'Golden Mask Beam', nameZh: '金色面具', src: '〈金色面具〉', poem: 'A symbolist shimmer cuts through illusion.', poemZh: '摘下金色面具，直視靈魂之海！', spType: 'fast_proj', dmg: 12, color: '#38bdf8', glyph: '星' },
            special2: { name: 'Sunflower Ascent', nameZh: '向日葵升騰', src: '《向日葵》', poem: 'Sunflowers turn fiercely toward the high blue sky!', poemZh: '向日葵向著高空燃燒！', spType: 'antiair_pillar', dmg: 13, color: '#fbbf24', glyph: '海' },
            super: { name: 'Blue Star Pacific Horizon', nameZh: '藍星海洋・向無窮走去', src: '《海洋詩抄》', poem: 'The ocean is my sole beloved; I walk onward toward the infinite blue.', poemZh: '大海是我唯一的戀人，我向著藍色的無窮走去。', superType: 'qin_zihao_blue_star_ocean', dmg: 23, color: '#38bdf8' }
          },
          stage: {
            id: 'qin_zihao_taipei_blue_star_coast', name: 'PACIFIC BLUE STAR CLIFF COAST', nameZh: '台灣藍星・太平洋星海崖',
            region: 'eastasia', hasArt: true, poet: 'QIN ZIHAO 覃子豪',
            sky: ['#090d1a', '#1e3a8a', '#38bdf8'], accent: '#38bdf8', floorCol: '#334155',
            gimmickId: 'tide', gimmick: 'BLUE STAR OCEAN · 藍星海潮',
            lore: 'A dramatic Taiwanese Pacific cliff coast bathed in sapphire starlight and rolling white ocean surf.',
            loreZh: '湛藍星海與銀河下的台灣太平洋岩岸，燈塔光束掃過翻湧白浪。'
          }
        },

        // 6. 馬朗
        {
          id: 'ma_lang',
          name: 'MA LANG', fullName: 'MA LANG 馬朗', nameZh: '馬朗',
          country: 'HONG KONG', flag: '🇭🇰', years: '1933–2022',
          region: 'eastasia', era: 'modern', movement: 'hk_tw_modern',
          hasPortrait: true, hasSprite: true,
          archetype: 'HK MODERNIST PIONEER · 香港《文藝新潮》現代主義先驅', style: 'TRENCH COAT, HARBOUR NOIR',
          topCol: '#374151', accentCol: '#f59e0b', pantsCol: '#111827', skin: '#e6be98', hair: '#141414',
          outfit: 'trenchcoat', stats: [4, 5, 4, 4],
          words: ['北角之夜，海風吹起現代詩潮！', '焚琴的浪子！'],
          bio: 'Ma Lang (Ronald Mar / Ma Boliang, 1933–2022), pioneering Hong Kong modernist poet, editor, and filmmaker, founded the legendary journal "Literary Current" (文藝新潮, 1956), introducing existentialism and Western modernism to Chinese literature. His celebrated poems "Midnight at North Point" (北角之夜) and "The Lute-Burning Wanderer" (焚琴的浪子) captured postwar Hong Kong’s electric urban pulse.',
          bioZh: '馬朗（本名馬博良，1933－2022），香港現代主義文學最重要拓荒者。1956 年在港創辦《文藝新潮》，引介存在主義與西方現代詩潮，開啟香港現代詩新紀元；代表作〈北角之夜〉《焚琴的浪子》以電影蒙太奇般的筆法書寫戰後香港都會孤獨與激情。',
          knowledge: 'Founder of Hong Kong’s landmark modernist magazine "Literary Current" (文藝新潮, 1956).',
          knowledgeZh: '創辦《文藝新潮》引領 1950 年代香港現代主義浪潮，〈北角之夜〉為香港都會現代詩里程碑。',
          quote: {
            quoteZh: '在維多利亞港的夜霧裡，我們以焚琴的火光，照亮一座嶄新的城市。',
            quoteEn: 'In the night mist of Victoria Harbour, we light up a brand-new city with the flames of a burning lute.',
            source: '《焚琴的浪子》・〈北角之夜〉', langNote: '香港 1950 年代現代主義詩潮'
          },
          geo: { lat: 22.29, lon: 114.20, placeZh: '香港（北角／維多利亞港）', birth: 1933, death: 2022 },
          faction: { primary: '香港《文藝新潮》現代派', secondary: '香港都會現代詩先驅' },
          moves: {
            light: { name: 'Editorial Pen Jab', nameZh: '新潮墨點', src: '《文藝新潮》', poem: 'Sharp modernist wit cuts through stale conventions.', poemZh: '以《文藝新潮》的筆鋒劃開時代。', dmg: 6, range: 104, startup: 0.05, active: 0.08, recovery: 0.11, kb: 74 },
            heavy: { name: 'Harbour Noir High Kick', nameZh: '北角夜踢', src: '〈北角之夜〉', poem: 'A stylish cinematic high kick along the twilight pier!', poemZh: '1950 年代香港碼頭的俐落高踢！', dmg: 14, range: 128, startup: 0.14, active: 0.11, recovery: 0.22, kb: 220 },
            special: { name: 'Burning Lute Sparks', nameZh: '焚琴星火', src: '《焚琴的浪子》', poem: 'Embers of a burning lute flare against the harbour wind!', poemZh: '焚琴浪子的熾熱詩火！', spType: 'fast_proj', dmg: 12, color: '#f59e0b', glyph: '琴' },
            special2: { name: 'Literary Current Tide', nameZh: '文藝新潮', src: '《文藝新潮》', poem: 'A surging wave of Hong Kong modernism rises from the harbour!', poemZh: '維港湧起的現代主義詩潮！', spType: 'antiair_pillar', dmg: 13, color: '#818cf8', glyph: '潮' },
            super: { name: 'The Lute-Burning Wanderer', nameZh: '焚琴的浪子・維港新潮夜', src: '《焚琴的浪子》', poem: 'In the night mist of Victoria Harbour, we light up a brand-new city with the flames of a burning lute.', poemZh: '在維多利亞港的夜霧裡，我們以焚琴的火光，照亮一座嶄新的城市。', superType: 'global_echo', dmg: 22, color: '#f59e0b' }
          },
          stage: {
            id: 'ma_lang_hk_1950s_harbour_promenade', name: '1950S VICTORIA HARBOUR PIER', nameZh: '1950s 香港維港・文藝新潮碼頭',
            region: 'eastasia', hasArt: true, poet: 'MA LANG 馬朗',
            sky: ['#1e1b4b', '#9d174d', '#f59e0b'], accent: '#f59e0b', floorCol: '#57534e',
            gimmickId: 'tide', gimmick: '1950S HK HARBOUR · 維港夕照',
            lore: 'A nostalgic 1950s Hong Kong Victoria Harbour stone pier at sunset with classic Star Ferry, wooden junks, and Peak lights.',
            loreZh: '1950 年代香港維多利亞港石砌碼頭，天星小輪與帆船在紫金黃昏中穿梭，對岸太平山華燈初上。'
          }
        },

        // 7. 阿布·阿塔希亞
        {
          id: 'abu_al_atahiya',
          name: 'ABU AL-ATAHIYA', fullName: 'ABU AL-ATAHIYA 阿布·阿塔希亞', nameZh: '阿布·阿塔希亞',
          country: 'IRAQ (ABBASID BAGHDAD)', flag: '🇮🇶', years: '748–826',
          region: 'mena', era: 'classic', movement: 'mena',
          hasPortrait: true, hasSprite: true,
          archetype: 'BAGHDAD ASCETIC SAGE · 阿拔斯王朝苦行哲理詩人', style: 'ASCETIC STAFF, DESERT WISDOM',
          topCol: '#f5f5f4', accentCol: '#d97706', pantsCol: '#1e3a8a', skin: '#c68642', hair: '#374151',
          outfit: 'arab_robe', stats: [4, 3, 5, 5],
          words: ['一切榮華終歸塵土！', 'Get ready, for time never sleeps!'],
          bio: 'Abu al-Atahiya (748–826), master Arab poet of Golden Age Abbasid Baghdad, transformed classical Arabic verse by pioneering zuhdiyyat (ascetic and philosophical poetry) in crystal-clear, accessible language that meditated on mortality, humility, and spiritual clarity.',
          bioZh: '阿布·阿塔希亞（748－826），阿拉伯阿拔斯王朝巴格達黃金時代著名詩人，苦行詩（Zuhdiyyat）與哲理詩奠基者。捨棄宮廷浮華，以平易雋永的格言體詩句沉思生老病死與世事無常，在阿拉伯文學史享有崇高地位。',
          knowledge: 'Pioneer of Arabic philosophical and ascetic poetry (zuhdiyyat) in 8th-century Abbasid Baghdad.',
          knowledgeZh: '開創阿拉伯古典「苦行哲理詩」傳統，詩風清簡明澈，箴言警句流傳千年。',
          quote: {
            quoteZh: '世間萬物皆在流逝，唯有清醒的靈魂在星月下長存。',
            quoteEn: 'All earthly splendour passes like wind across the dunes; only an awakened spirit endures beneath the stars.',
            source: '《苦行詩集》(Zuhdiyyat)', langNote: '阿拔斯王朝阿拉伯哲理詩'
          },
          geo: { lat: 33.31, lon: 44.36, placeZh: '巴格達／庫法（阿拔斯王朝）', birth: 748, death: 826 },
          faction: { primary: '阿拉伯古典黃金時代詩人', secondary: '阿拔斯苦行哲理詩派' },
          moves: {
            light: { name: 'Ascetic Staff Thrust', nameZh: '苦行木杖刺', src: 'Zuhdiyyat', poem: 'A simple wooden staff cuts through worldly illusions.', poemZh: '樸素木杖一擊，破除虛妄。', dmg: 6, range: 112, startup: 0.06, active: 0.08, recovery: 0.12, kb: 76 },
            heavy: { name: 'Baghdad Staff Sweep', nameZh: '巴格達杖掃', src: 'Zuhdiyyat', poem: 'Time sweeps over kings and beggars alike!', poemZh: '時間對帝王與平民一視同仁！', dmg: 13, range: 132, startup: 0.15, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Crescent Wisdom Wave', nameZh: '新月箴言', src: 'Zuhdiyyat', poem: 'Clear philosophical verse resonates across the starry courtyard.', poemZh: '明澈箴言在巴格達星夜迴盪！', spType: 'fast_proj', dmg: 12, color: '#f59e0b', glyph: '智' },
            special2: { name: 'Sands of Impermanence', nameZh: '無常沙柱', src: 'Zuhdiyyat', poem: 'Golden desert wind lifts the dust of vanished empires.', poemZh: '流沙捲起往昔帝國的浮華。', spType: 'antiair_pillar', dmg: 13, color: '#38bdf8', glyph: '月' },
            super: { name: 'Song of the Awakened Spirit', nameZh: '巴格達苦行詩・星月澄明', src: 'Zuhdiyyat', poem: 'All earthly splendour passes like wind across the dunes; only an awakened spirit endures beneath the stars.', poemZh: '世間萬物皆在流逝，唯有清醒的靈魂在星月下長存。', superType: 'global_echo', dmg: 22, color: '#f59e0b' }
          },
          stage: {
            id: 'abu_al_atahiya_baghdad_crescent_courtyard', name: 'ABBASID BAGHDAD CRESCENT GARDEN', nameZh: '巴格達阿拔斯・星月哲思庭院',
            region: 'mena', hasArt: true, poet: 'ABU AL-ATAHIYA 阿布·阿塔希亞',
            sky: ['#0f172a', '#312e81', '#d97706'], accent: '#f59e0b', floorCol: '#a8a29e',
            gimmickId: 'nevabells', gimmick: 'BAGHDAD STARLIGHT · 巴格達星月',
            lore: 'A starry 8th-century Abbasid Baghdad courtyard with golden dome, horseshoe arches, date palms, and tranquil fountain.',
            loreZh: '八世紀巴格達金色圓頂宮苑與馬蹄拱廊，噴泉倒映新月與璀璨大漠星空。'
          }
        },

        // 8. 杜·貝萊
        {
          id: 'joachim_du_bellay',
          name: 'JOACHIM DU BELLAY', fullName: 'JOACHIM DU BELLAY 杜·貝萊', nameZh: '杜·貝萊',
          country: 'FRANCE', flag: '🇫🇷', years: 'c. 1522–1560',
          region: 'europe', era: 'early_modern', movement: 'european',
          hasPortrait: true, hasSprite: true,
          archetype: 'PLÉIADE SONNETEER · 法國七星詩社思鄉巨匠', style: 'QUILL GRACE, LOIRE NOSTALGIA',
          topCol: '#881337', accentCol: '#f59e0b', pantsCol: '#1f2937', skin: '#f0cdb8', hair: '#451a03',
          outfit: 'renaissance', stats: [4, 4, 5, 4],
          words: ['Heureux qui, comme Ulysse, a fait un beau voyage!', '像尤利西斯般滿載歸鄉！'],
          bio: 'Joachim du Bellay (c. 1522–1560), co-founder of France’s Renaissance Pléiade alongside Ronsard, penned "The Defence and Illustration of the French Language" (1549) and the deeply moving sonnet sequences "Les Regrets" and "Antiquities of Rome"—giving French poetry the immortal line "Happy is he who, like Ulysses, has made a fine voyage."',
          bioZh: '約阿希姆·杜·貝萊（約1522－1560），法國文藝復興「七星詩社」核心詩人與理論家，著有法語宣言《保衛與發揚法蘭西語言》。旅居羅馬期間寫成十四行詩集《悔恨集》與《羅馬古蹟》，「幸福如尤利西斯，歷盡壯遊終返故鄉」乃法語詩不朽名篇。',
          knowledge: 'His sonnet "Heureux qui, comme Ulysse" (Les Regrets, 1558) is one of the most famous poems in the French language.',
          knowledgeZh: '《悔恨集》第 31 首〈幸福如尤利西斯〉思念故鄉羅亞爾河谷，為法國中學生必背經典。',
          quote: {
            quoteZh: '幸福啊，像尤利西斯那樣完成了一趟壯麗遠行，滿載閱歷與智慧重返故鄉的人！',
            quoteEn: 'Happy is he who, like Ulysses, has made a fine voyage, and returns full of experience and reason to live among his own.',
            source: 'Les Regrets, Sonnet 31 (1558)', langNote: '法國文藝復興七星詩社名句'
          },
          geo: { lat: 47.37, lon: -1.03, placeZh: '安茹羅亞爾河谷／羅馬（法國）', birth: 1522, death: 1560 },
          faction: { primary: '法國文藝復興七星詩社', secondary: '歐洲十四行詩巨匠' },
          moves: {
            light: { name: 'Pléiade Quill Strike', nameZh: '七星羽筆刺', src: 'Défense et Illustration', poem: 'A gleaming white quill defends the music of the French tongue.', poemZh: '以羽筆捍衛法蘭西語言之光輝。', dmg: 6, range: 104, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'Scroll of Rome Sweep', nameZh: '羅馬古卷掃', src: 'Les Antiquités de Rome', poem: 'The marble majesty of ancient Rome sweeps forward.', poemZh: '古羅馬大理石廢墟的蒼涼迴響！', dmg: 13, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Anjou Slate & Mist', nameZh: '安茹故鄉霧', src: 'Les Regrets', poem: 'Sweet Loire Valley mist outshines Roman marble.', poemZh: '勝過羅馬大理石的故鄉小河與炊煙！', spType: 'fast_proj', dmg: 12, color: '#fb7185', glyph: '歸' },
            special2: { name: 'Ulysses Voyage Arc', nameZh: '尤利西斯歸帆', src: 'Les Regrets', poem: 'After every distant sea, the heart turns homeward.', poemZh: '歷盡壯遊，重返摯愛故土！', spType: 'antiair_pillar', dmg: 13, color: '#eab308', glyph: '星' },
            super: { name: 'Happy Who Like Ulysses', nameZh: '悔恨集・幸福如尤利西斯', src: 'Les Regrets, Sonnet 31', poem: 'Happy is he who, like Ulysses, has made a fine voyage.', poemZh: '幸福啊，像尤利西斯那樣完成了一趟壯麗遠行，滿載閱歷與智慧重返故鄉的人！', superType: 'global_echo', dmg: 22, color: '#fb7185' }
          },
          stage: {
            id: 'joachim_du_bellay_loire_roman_terrace', name: 'LOIRE VALLEY & ROMAN RUINS TERRACE', nameZh: '羅亞爾河谷・古羅馬殘垣露台',
            region: 'europe', hasArt: true, poet: 'JOACHIM DU BELLAY 杜·貝萊',
            sky: ['#4c1d95', '#fb923c', '#fde68a'], accent: '#fb7185', floorCol: '#78716c',
            gimmickId: 'echo', gimmick: 'LOIRE & ROME · 羅亞爾與羅馬',
            lore: 'A Renaissance cobblestone terrace bridging the misty chateaux of the Loire Valley and the sunlit marble ruins of ancient Rome.',
            loreZh: '文藝復興古堡石砌露台，一側是羅亞爾河谷薄霧城堡，遠方映現夕陽下的古羅馬大理石拱廊。'
          }
        },

        // 9. 喬瓦尼·帕斯科利
        {
          id: 'giovanni_pascoli',
          name: 'GIOVANNI PASCOLI', fullName: 'GIOVANNI PASCOLI 喬瓦尼·帕斯科利', nameZh: '喬瓦尼·帕斯科利',
          country: 'ITALY', flag: '🇮🇹', years: '1855–1912',
          region: 'europe', era: 'modern', movement: 'european',
          hasPortrait: true, hasSprite: true,
          archetype: 'IL FANCIULLINO · 意大利象徵派「小男孩詩學」大師', style: 'HAWTHORN & SWALLOWS, INTIMATE MUSIC',
          topCol: '#374151', accentCol: '#f59e0b', pantsCol: '#1f2937', skin: '#f0cdb8', hair: '#451a03',
          outfit: 'victorian', stats: [3, 4, 5, 5],
          words: ['每個人心中都住著一個小男孩！', '聖羅倫佐之夜的流星！'],
          bio: 'Giovanni Pascoli (1855–1912), Italian classical scholar and revolutionary lyric poet, pioneered modern Italian Symbolism with his poetics of "Il Fanciullino" (The Little Child)—discovering cosmic mystery inside birdcalls, hawthorn blossoms, and shooting stars in collections like "Myricae" and "Canti di Castelvecchio".',
          bioZh: '喬瓦尼·帕斯科利（1855－1912），意大利現代詩歌重要先驅與古典學者。提出著名的「小男孩詩學」（Il Fanciullino），主張以赤子般的驚奇傾聽鳥鳴、山楂花與流星，代表作《檉柳集》（Myricae）與〈八月十日〉開創意大利象徵主義細膩新聲。',
          knowledge: 'Author of "Il Fanciullino" (The Little Child) and "X Agosto" (August 10th), foundational to 20th-century Italian poetry.',
          knowledgeZh: '〈八月十日〉將英仙座流星雨比作蒼穹的淚滴，為意大利現代象徵主義不朽名篇。',
          quote: {
            quoteZh: '聖羅倫佐之夜，我知道為何如此繁多的星辰在澄淨的夜空中燃燒並墜落。',
            quoteEn: 'San Lorenzo, I know why so many stars burn and fall through the tranquil air of night.',
            source: 'X Agosto (〈八月十日〉, 1896)', langNote: '意大利象徵主義經典詩句'
          },
          geo: { lat: 44.07, lon: 10.45, placeZh: '托斯卡納卡斯泰爾韋基奧／博洛尼亞（意大利）', birth: 1855, death: 1912 },
          faction: { primary: '意大利象徵主義與現代詩先驅', secondary: '歐洲世紀末抒情詩' },
          moves: {
            light: { name: 'Hawthorn Palm', nameZh: '山楂輕拂', src: 'Myricae', poem: 'Small white hawthorn petals shiver in the twilight breeze.', poemZh: '暮風中微顫的白色山楂花瓣。', dmg: 6, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 72 },
            heavy: { name: 'Notebook Sweep', nameZh: '檉柳詩卷擊', src: 'Canti di Castelvecchio', poem: 'Swallows dart across the Tuscan hill with luminous grace.', poemZh: '托斯卡納暮色中掠過的歸燕弧光！', dmg: 13, range: 124, startup: 0.14, active: 0.11, recovery: 0.22, kb: 210 },
            special: { name: 'Tears of San Lorenzo', nameZh: '八月十日流星', src: 'X Agosto', poem: 'Falling Perseid stars shine like tears across the summer sky.', poemZh: '八月十日夜空墜落的燦爛流星淚滴！', spType: 'fast_proj', dmg: 12, color: '#fbbf24', glyph: '星' },
            special2: { name: 'Voice of the Child', nameZh: '赤子心聲', src: 'Il Fanciullino', poem: 'The eternal child within sees wonder in every leaf and wing.', poemZh: '內心永恆的小男孩看見萬物奇蹟！', spType: 'antiair_pillar', dmg: 13, color: '#34d399', glyph: '燕' },
            super: { name: 'Night of August Tenth', nameZh: '八月十日・聖羅倫佐星雨', src: 'X Agosto (1896)', poem: 'San Lorenzo, I know why so many stars burn and fall through the tranquil air of night.', poemZh: '聖羅倫佐之夜，我知道為何如此繁多的星辰在澄淨的夜空中燃燒並墜落。', superType: 'global_echo', dmg: 22, color: '#fbbf24' }
          },
          stage: {
            id: 'giovanni_pascoli_castelvecchio_twilight', name: 'CASTELVECCHIO TUSCAN TWILIGHT', nameZh: '托斯卡納山居・山楂與飛燕黃昏',
            region: 'europe', hasArt: true, poet: 'GIOVANNI PASCOLI 喬瓦尼·帕斯科利',
            sky: ['#7c2d12', '#f59e0b', '#fde68a'], accent: '#fbbf24', floorCol: '#a8a29e',
            gimmickId: 'wheatdawn', gimmick: 'TUSCAN SWALLOWS · 托斯卡納飛燕',
            lore: 'Pascoli’s hillside stone house in Castelvecchio, Tuscany, framed by white hawthorn hedges, cypresses, and evening swallows.',
            loreZh: '意大利托斯卡納山坡石屋庭院，白山楂花與絲柏樹映照金黃夕陽，群燕歸巢。'
          }
        },

        // 10. 拉斐爾·阿爾貝蒂
        {
          id: 'rafael_alberti',
          name: 'RAFAEL ALBERTI', fullName: 'RAFAEL ALBERTI 拉斐爾·阿爾貝蒂', nameZh: '拉斐爾·阿爾貝蒂',
          country: 'SPAIN', flag: '🇪🇸', years: '1902–1999',
          region: 'europe', era: 'modern', movement: 'european',
          hasPortrait: true, hasSprite: true,
          archetype: 'SAILOR ON LAND · 西班牙「二七一代」海灣畫筆詩人', style: 'PAINTBRUSH WAVE, ANDALUSIAN SEA',
          topCol: '#1d4ed8', accentCol: '#38bdf8', pantsCol: '#1e293b', skin: '#e8c2a0', hair: '#18181b',
          outfit: 'sailor', stats: [4, 5, 4, 4],
          words: ['Si mi voz muriera en tierra, llevadla al nivel del mar!', '把我的聲音帶到海平面吧！'],
          bio: 'Rafael Alberti (1902–1999), painter-poet of Spain’s legendary Generation of ’27 alongside Lorca and Aleixandre, won Spain’s National Prize for Literature at 22 with "Marinero en tierra" (Sailor on Land) and later the Cervantes Prize (1983). His luminous verses fuse Andalusian sea-song, surrealist angels, and lifelong freedom.',
          bioZh: '拉斐爾·阿爾貝蒂（1902－1999），西班牙「二七一代」與洛爾迦齊名的詩人與畫家，1983 年塞萬提斯文學獎得主。22 歲即憑處女作《陸上的水手》（Marinero en tierra）奪得西班牙國家文學獎，詩作交織安達盧西亞海風、繪畫色彩與超現實天使意象。',
          knowledge: 'Won the 1983 Cervantes Prize; his "Sailor on Land" (Marinero en tierra) is a cornerstone of 20th-century Spanish poetry.',
          knowledgeZh: '塞萬提斯獎得主，名句「如果我的聲音死在陸地上，請把它帶到海平面」深植西語詩壇。',
          quote: {
            quoteZh: '如果我的聲音死在陸地上，請把它帶到海平面，留在岸邊。',
            quoteEn: 'If my voice dies on land, carry it down to sea level and leave it on the shore.',
            source: 'Marinero en tierra (《陸上的水手》, 1924)', langNote: '西班牙「二七一代」經典名句'
          },
          geo: { lat: 36.59, lon: -6.23, placeZh: '加的斯聖瑪麗亞港（西班牙）', birth: 1902, death: 1999 },
          faction: { primary: '西班牙「二七一代」', secondary: '西語現代主義與超現實詩脈' },
          moves: {
            light: { name: 'Azure Brush Slash', nameZh: '蔚藍畫筆斬', src: 'Marinero en tierra', poem: 'A spirited stroke of Mediterranean sea-blue paint!', poemZh: '揮灑加的斯海灣的蔚藍畫筆！', dmg: 6, range: 108, startup: 0.05, active: 0.08, recovery: 0.11, kb: 76 },
            heavy: { name: 'Sailor’s Leap Sweep', nameZh: '水手飛躍掃', src: 'Marinero en tierra', poem: 'Leaping like a white crest across the Bay of Cadiz!', poemZh: '如加的斯海浪般騰空揮灑！', dmg: 14, range: 128, startup: 0.14, active: 0.11, recovery: 0.22, kb: 218 },
            special: { name: 'Cadiz Sea-Spray', nameZh: '加的斯海浪', src: 'Marinero en tierra', poem: 'Carry my voice down to sea level and set it free!', poemZh: '把我的聲音帶到海平面！', spType: 'fast_proj', dmg: 12, color: '#38bdf8', glyph: '海' },
            special2: { name: 'Concerning the Angels', nameZh: '天使羽翼', src: 'Sobre los ángeles', poem: 'Surrealist angels of light and ash rise from the horizon!', poemZh: '超現實的光明天使自地平線升起！', spType: 'antiair_pillar', dmg: 13, color: '#fbbf24', glyph: '翼' },
            super: { name: 'Sailor on Land', nameZh: '陸上的水手・海平面之聲', src: 'Marinero en tierra (1924)', poem: 'If my voice dies on land, carry it down to sea level and leave it on the shore.', poemZh: '如果我的聲音死在陸地上，請把它帶到海平面，留在岸邊。', superType: 'global_echo', dmg: 22, color: '#38bdf8' }
          },
          stage: {
            id: 'rafael_alberti_cadiz_sailor_shore', name: 'BAY OF CADIZ WHITEWASHED SHORE', nameZh: '加的斯白城・陸上水手海灣',
            region: 'europe', hasArt: true, poet: 'RAFAEL ALBERTI 拉斐爾·阿爾貝蒂',
            sky: ['#0284c7', '#38bdf8', '#fef3c7'], accent: '#38bdf8', floorCol: '#d6d3d1',
            gimmickId: 'tide', gimmick: 'CADIZ SEA BREEZE · 加的斯海風',
            lore: 'The sunlit whitewashed seawall promenade of Cadiz, Spain, overlooking sparkling turquoise Atlantic waves and white sails.',
            loreZh: '西班牙南部加的斯陽光白城海濱長廊，碧藍大西洋浪花與白帆閃耀晴空。'
          }
        },

        // 11. 馬克·斯特蘭德
        {
          id: 'mark_strand',
          name: 'MARK STRAND', fullName: 'MARK STRAND 馬克·斯特蘭德', nameZh: '馬克·斯特蘭德',
          country: 'UNITED STATES', flag: '🇺🇸', years: '1934–2014',
          region: 'americas', era: 'modern', movement: 'americas',
          hasPortrait: true, hasSprite: true,
          archetype: 'POET OF ABSENCE · 美國前桂冠詩人（極簡超現實）', style: 'QUIET STILLNESS, LUMINOUS ABSENCE',
          topCol: '#27272a', accentCol: '#e2e8f0', pantsCol: '#09090b', skin: '#f0cdb8', hair: '#e5e7eb',
          outfit: 'modern', stats: [4, 4, 5, 4],
          words: ['In a field I am the absence of field!', '當我行走，我分開空氣！'],
          bio: 'Mark Strand (1934–2014), U.S. Poet Laureate (1990–91) and 1999 Pulitzer Prize winner for "Blizzard of One", crafted haunting, crystalline poems of solitude, shadows, and quiet surrealism. His signature lyric "Keeping Things Whole" ("In a field I am the absence of field") is one of the most celebrated poems of contemporary American literature.',
          bioZh: '馬克·斯特蘭德（1934－2014），美國前桂冠詩人、1999 年普立茲詩歌獎得主（《一個人的暴風雪》）。詩風極簡冷峻而富超現實哲思，善寫缺席、陰影與存在感，名作〈保持完整〉（「在田野裡，我是田野的缺席」）為當代美詩必讀經典。',
          knowledge: 'Won the 1999 Pulitzer Prize for "Blizzard of One"; famous for "Keeping Things Whole".',
          knowledgeZh: '憑《一個人的暴風雪》獲普立茲詩歌獎，〈保持完整〉以極簡語言寫出深刻存在主義意境。',
          quote: {
            quoteZh: '在田野裡，我是田野的缺席。無論我去哪裡，我總是那裡所缺少的。',
            quoteEn: 'In a field I am the absence of field. Wherever I am, I am what is missing.',
            source: 'Keeping Things Whole (〈保持完整〉, 1964)', langNote: '當代美國極簡超現實名句'
          },
          geo: { lat: 40.71, lon: -74.01, placeZh: '紐約／猶他（美國）', birth: 1934, death: 2014 },
          faction: { primary: '美國當代桂冠與極簡超現實詩脈', secondary: '二十世紀末美國抒情詩' },
          moves: {
            light: { name: 'Parting the Air', nameZh: '分開空氣', src: 'Keeping Things Whole', poem: 'When I walk I part the air, and always the air moves in.', poemZh: '當我行走，我分開空氣。', dmg: 6, range: 104, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'White Book Arc', nameZh: '白色詩卷弧', src: 'Blizzard of One', poem: 'A clean white arc of silence sweeps across the dusk.', poemZh: '純白詩卷劃開暮色的寂靜！', dmg: 13, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 212 },
            special: { name: 'Blizzard of One', nameZh: '一人暴雪', src: 'Blizzard of One', poem: 'A quiet blizzard of luminous pages drifts forward.', poemZh: '屬於一個人的靜謐暴風雪！', spType: 'fast_proj', dmg: 12, color: '#e2e8f0', glyph: '白' },
            special2: { name: 'Luminous Doorway', nameZh: '暮色光門', src: 'The Continuous Life', poem: 'A solitary doorway of amber light opens in the twilight field.', poemZh: '原野盡頭敞開的微光之門！', spType: 'antiair_pillar', dmg: 13, color: '#fbbf24', glyph: '門' },
            super: { name: 'Keeping Things Whole', nameZh: '保持完整・田野的缺席', src: 'Keeping Things Whole (1964)', poem: 'In a field I am the absence of field. Wherever I am, I am what is missing.', poemZh: '在田野裡，我是田野的缺席。無論我去哪裡，我總是那裡所缺少的。', superType: 'global_echo', dmg: 22, color: '#e2e8f0' }
          },
          stage: {
            id: 'mark_strand_minimalist_horizon_field', name: 'KEEPING THINGS WHOLE TWILIGHT FIELD', nameZh: '保持完整・極簡暮色原野',
            region: 'americas', hasArt: true, poet: 'MARK STRAND 馬克·斯特蘭德',
            sky: ['#1e1b4b', '#6366f1', '#fbbf24'], accent: '#e2e8f0', floorCol: '#94a3b8',
            gimmickId: 'echo', gimmick: 'ABSENCE OF FIELD · 極簡暮野',
            lore: 'A quiet minimalist twilight meadow with swaying silver grass and a solitary glowing doorway on the distant horizon.',
            loreZh: '極簡超現實暮色原野，銀草輕搖，遠方地平線佇立著一扇散發暖光的孤獨之門。'
          }
        },

        // 12. 蓉子
        {
          id: 'rong_zi',
          name: 'RONG ZI', fullName: 'RONG ZI 蓉子', nameZh: '蓉子',
          country: 'TAIWAN', flag: '🇹🇼', years: '1922–2021',
          region: 'eastasia', era: 'modern', movement: 'hk_tw_modern',
          hasPortrait: true, hasSprite: true,
          archetype: 'ETERNAL BLUEBIRD · 台灣現代詩「永遠的青鳥」', style: 'BLUEBIRD FLIGHT, SILK GRACE',
          topCol: '#0d9488', accentCol: '#2dd4bf', pantsCol: '#1e293b', skin: '#f5d0b5', hair: '#18181b',
          outfit: 'qipao', stats: [3, 5, 5, 4],
          words: ['我的妝鏡是一隻弓背的貓！', '永遠的青鳥！'],
          bio: 'Rong Zi (Wang Rongzhi, 1922–2021), cherished as the "Eternal Bluebird" of Taiwanese modern poetry, published "The Bluebird Collection" (青鳥集, 1953)—Taiwan’s first postwar women’s modern poetry volume—and became a pillar of the Blue Star Poetry Society alongside her husband Luo Men. Her poised, crystalline verses like "My Dressing Mirror" (我的妝鏡是一隻弓背的貓) pioneered modern Chinese women’s poetic consciousness.',
          bioZh: '蓉子（本名王蓉芷，1922－2021），被余光中譽為「詩壇永遠的青鳥」，1953 年出版戰後台灣首部女性現代詩集《青鳥集》，並與夫婿羅門同為藍星詩社核心成員。〈我的妝鏡是一隻弓背的貓〉〈七月的南方〉〈傘〉以溫婉澄澈而敏銳的現代女性視角享譽華語詩壇。',
          knowledge: 'Published Taiwan’s first postwar women’s modern poetry collection "The Bluebird Collection" (青鳥集, 1953).',
          knowledgeZh: '台灣首位以現代詩集《青鳥集》聞名的女性詩人，〈我的妝鏡是一隻弓背的貓〉為華語現代詩經典。',
          quote: {
            quoteZh: '我的妝鏡是一隻弓背的貓，不住地變換它底瞳孔，致令我的形象變異如水流。',
            quoteEn: 'My dressing mirror is an arch-backed cat, endlessly shifting its pupils, making my reflection alter like flowing water.',
            source: '〈我的妝鏡是一隻弓背的貓〉(1955)', langNote: '台灣現代女性詩歌經典'
          },
          geo: { lat: 25.03, lon: 121.56, placeZh: '台北（台灣）／江蘇漣水', birth: 1922, death: 2021 },
          faction: { primary: '台灣藍星詩社', secondary: '華語現代女性詩歌先驅' },
          moves: {
            light: { name: 'Bluebird Palm', nameZh: '青鳥拂袖', src: '《青鳥集》', poem: 'A turquoise bluebird darts forward with effortless grace.', poemZh: '靈動青鳥隨掌風輕掠而出。', dmg: 6, range: 104, startup: 0.05, active: 0.08, recovery: 0.11, kb: 74 },
            heavy: { name: 'Spinning Silk Arc', nameZh: '傘下青光旋', src: '〈傘〉', poem: 'An emerald umbrella spins open a bright sheltered sky!', poemZh: '鳥翅初撲，一傘撐開明朗天地！', dmg: 13, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Arch-Backed Mirror Cat', nameZh: '妝鏡流影', src: '〈我的妝鏡是一隻弓背的貓〉', poem: 'My reflection shifts like flowing turquoise water.', poemZh: '致令我的形象變異如水流！', spType: 'fast_proj', dmg: 12, color: '#2dd4bf', glyph: '鏡' },
            special2: { name: 'July in the South', nameZh: '七月的南方', src: '〈七月的南方〉', poem: 'Radiant bluebird feathers ascend into the warm southern sky!', poemZh: '七月的南方，羽光扶搖直上！', spType: 'antiair_pillar', dmg: 13, color: '#38bdf8', glyph: '鳥' },
            super: { name: 'Eternal Bluebird', nameZh: '青鳥集・永遠的青鳥', src: '《青鳥集》', poem: 'My dressing mirror is an arch-backed cat, endlessly shifting its pupils.', poemZh: '我的妝鏡是一隻弓背的貓，不住地變換它底瞳孔，致令我的形象變異如水流。', superType: 'rong_zi_eternal_bluebird', dmg: 22, color: '#2dd4bf' }
          },
          stage: {
            id: 'rong_zi_taipei_bluebird_garden', name: 'TAIPEI ETERNAL BLUEBIRD GARDEN', nameZh: '台北青鳥庭園・月色竹影',
            region: 'eastasia', hasArt: true, poet: 'RONG ZI 蓉子',
            sky: ['#134e4a', '#0284c7', '#fbbf24'], accent: '#2dd4bf', floorCol: '#64748b',
            gimmickId: 'wheatdawn', gimmick: 'ETERNAL BLUEBIRD · 青鳥竹影',
            lore: 'A serene Taiwanese garden pavilion framed by emerald bamboo, white jasmine, stone lanterns, and soaring turquoise bluebirds.',
            loreZh: '翠竹與白茉莉環繞的台北古雅庭園，石燈微暖，兩隻碧藍青鳥掠過金青暮空。'
          }
        }
      ]
    });
  }
})();
