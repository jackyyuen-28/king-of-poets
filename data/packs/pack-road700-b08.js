/* ============================================================================
   THE KING OF POETS — Expansion Pack: Road-to-700 Batch 08 (road700-b08)
   12 Poets: Ban Jieyu, Yang Jiong, Fan Chengda, Yang Shen, He Qifang,
             Poon Yuen-leung, Seo Jeong-ju, Sir Philip Sidney,
             Siegfried Sassoon, Stefan George, Robinson Jeffers, Robert Hayden
   ============================================================================ */
'use strict';

(function(){
  // ── 1. Register Custom Modular VFX (KOP_VFX) ──
  if (window.KOP_VFX) {
    // ★ YANG SHEN — SUPER: 滾滾長江東逝水 (〈臨江仙〉)
    window.KOP_VFX.registerSuper('yang_shen_yangtze_waves', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.7;
        spawnPopup(f.x, f.y - 220, '臨江仙 · 滾滾長江東逝水', '青山依舊在，幾度夕陽紅！', '#f59e0b', true);
        ['滾滾長江', '幾度夕陽紅'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (45 + idx * 75), y: FLOOR - 110 - idx * 55,
            vx: (600 + idx * 90) * dir, vy: 0,
            dmg: 10, r: 36, grow: true,
            color: idx ? '#f97316' : '#38bdf8', owner: f, life: 2.3, moveObj: sm
          });
        });
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 50, y: FLOOR - 80 - k * 24,
            vx: (460 + (k % 3) * 85) * dir, vy: -90 + (k % 4) * 45,
            dmg: 4, r: 20, color: k % 2 ? '#38bdf8' : '#fb923c',
            glyph: k % 2 ? '浪' : '江', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        ctx.save();
        const sky = ctx.createLinearGradient(0, 0, 0, FLOOR);
        sky.addColorStop(0, `rgba(124, 45, 18, ${0.42 * p})`);
        sky.addColorStop(0.55, `rgba(245, 158, 11, ${0.28 * p})`);
        sky.addColorStop(1, `rgba(14, 116, 144, ${0.46 * p})`);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, FLOOR);
        for (let w = 0; w < 4; w++) {
          ctx.beginPath();
          const baseY = FLOOR - 40 - w * 48;
          ctx.moveTo(0, FLOOR);
          for (let x = 0; x <= W; x += 40) {
            const y = baseY + Math.sin(x * 0.012 + t * (6 + w * 1.4) + w) * (18 + w * 4);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(W, FLOOR);
          ctx.closePath();
          ctx.fillStyle = w % 2 ? `rgba(56, 189, 248, ${0.26 * p})` : `rgba(251, 146, 60, ${0.22 * p})`;
          ctx.fill();
        }
        ctx.restore();
      }
    });

    // ★ POON YUEN-LEUNG — SUPER: 雨夜霓虹詞海 (〈最愛是誰〉)
    window.KOP_VFX.registerSuper('poon_yuen_leung_neon_rain', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.65;
        spawnPopup(f.x, f.y - 220, '最愛是誰 · 霓虹雨夜', '在世間尋覓愛侶，尋獲了但求共聚！', '#38bdf8', true);
        ['最愛是誰', '緣分由人'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (48 + idx * 72), y: FLOOR - 125 - idx * 54,
            vx: (610 + idx * 80) * dir, vy: 0,
            dmg: 10, r: 34, grow: true,
            color: idx ? '#f43f5e' : '#38bdf8', owner: f, life: 2.2, moveObj: sm
          });
        });
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 48, y: FLOOR - 180 + k * 22,
            vx: (480 + (k % 3) * 80) * dir, vy: (k - 3.5) * 35,
            dmg: 4, r: 19, color: k % 3 === 0 ? '#f43f5e' : (k % 3 === 1 ? '#38bdf8' : '#fbbf24'),
            glyph: k % 2 ? '愛' : '雨', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -400);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        ctx.save();
        ctx.fillStyle = `rgba(10, 18, 36, ${0.42 * p})`;
        ctx.fillRect(0, 0, W, FLOOR);
        for (let i = 0; i < 42; i++) {
          const rx = ((i * 97 + t * 280) % W);
          const ry = ((i * 73 + t * 620) % FLOOR);
          ctx.strokeStyle = i % 3 === 0 ? `rgba(244, 63, 94, ${0.58 * p})` : (i % 3 === 1 ? `rgba(56, 189, 248, ${0.58 * p})` : `rgba(251, 191, 36, ${0.55 * p})`);
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 12, ry + 34);
          ctx.stroke();
        }
        ctx.restore();
      }
    });

    // ★ ROBINSON JEFFERS — SUPER: 傷鷹展翼・大蘇爾海崖 (Hurt Hawks)
    window.KOP_VFX.registerSuper('robinson_jeffers_hawk_tower', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.7;
        spawnPopup(f.x, f.y - 220, 'HURT HAWKS · 大蘇爾紅尾鷹', 'Wild God of the World!', '#f97316', true);
        ['HURT HAWKS', 'BIG SUR'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (50 + idx * 75), y: FLOOR - 120 - idx * 58,
            vx: (630 + idx * 85) * dir, vy: 0,
            dmg: 10, r: 36, grow: true,
            color: idx ? '#f97316' : '#38bdf8', owner: f, life: 2.2, moveObj: sm
          });
        });
        for (let k = 0; k < 7; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 45, y: FLOOR - 170 + k * 22,
            vx: (510 + (k % 3) * 90) * dir, vy: -80 + k * 28,
            dmg: 4, r: 20, color: k % 2 ? '#fb923c' : '#cbd5e1',
            glyph: k % 2 ? '鷹' : '崖', owner: f, life: 2.0, waveMove: true, moveObj: sm
          });
        }
        closeHit(17, -430);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        const cx = W * 0.5, cy = FLOOR * 0.4;
        const flap = 0.68 + 0.32 * Math.sin(t * 9);
        ctx.save();
        ctx.fillStyle = `rgba(30, 20, 16, ${0.34 * p})`;
        ctx.fillRect(0, 0, W, FLOOR);
        ctx.translate(cx, cy);
        [-1, 1].forEach(side => {
          ctx.save();
          ctx.scale(side * flap, 1);
          const wg = ctx.createLinearGradient(0, -140, 440, 60);
          wg.addColorStop(0, `rgba(251, 146, 60, ${0.85 * p})`);
          wg.addColorStop(0.55, `rgba(180, 83, 9, ${0.78 * p})`);
          wg.addColorStop(1, `rgba(51, 65, 85, ${0.72 * p})`);
          ctx.fillStyle = wg;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(140, -190, 360, -165, 470, -60);
          ctx.bezierCurveTo(370, 25, 220, 50, 0, 28);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });
        ctx.restore();
      }
    });
  }

  // ── 2. Register Batch 8 (12 Poets & 12 Stages) ──
  if (window.KOP_PACKS && typeof window.KOP_PACKS.registerPack === 'function') {
    window.KOP_PACKS.registerPack({
      id: 'road700-b08',
      title: 'Road to 700 — Batch 08 (685 Poets)',
      poets: [
        // 1. 班婕妤
        {
          id: 'ban_jieyu',
          name: 'BAN JIEYU', fullName: 'BAN JIEYU 班婕妤', nameZh: '班婕妤',
          country: 'CHINA (WESTERN HAN)', flag: '🇨🇳', years: 'c. 48 BC–c. 2 AD',
          region: 'china', era: 'classic', movement: 'chinese_classical',
          hasPortrait: true, hasSprite: true,
          archetype: 'AUTUMN SILK FAN · 西漢長信宮女詩人', style: 'SILK FAN GRACE, HAN PALACE ELEGY',
          topCol: '#f1f5f9', accentCol: '#dc2626', pantsCol: '#94a3b8', skin: '#f5d0b5', hair: '#141414',
          outfit: 'hanfu', stats: [3, 5, 4, 5],
          words: ['新裂齊紈素，鮮潔如霜雪！', '常恐秋節至，涼飆奪炎熱！'],
          bio: 'Ban Jieyu (c. 48 BC–c. 2 AD), brilliant Western Han court scholar-poetess and great-aunt of historian Ban Gu, is famed for her poise, learning, and the immortal five-syllable lyric "Song of Resentment" (怨歌行), which turned the discarded autumn silk fan into one of Chinese literature’s most enduring metaphors.',
          bioZh: '班婕妤（約前48－前2），西漢著名才女、辭賦家與詩人，史學家班固之姑祖母。博通詩書、氣度端莊，曾以「辭輦」見稱於史。晚年自請退居長信宮，傳世名作〈怨歌行〉以「秋扇見捐」比喻失寵孤清，為五言詩早期經典。',
          knowledge: 'Her "Song of Resentment" (怨歌行) coined the classic Chinese literary motif of the "abandoned autumn fan" (秋扇見捐).',
          knowledgeZh: '〈怨歌行〉開「秋扇見捐」千古典故，與〈自悼賦〉同為漢代女性文學高峰。',
          quote: {
            quoteZh: '常恐秋節至，涼飆奪炎熱。棄捐篋笥中，恩情中道絕。',
            quoteEn: 'Ever I dread the coming of autumn, when cool winds steal away the summer heat, and the silk fan lies cast aside in its box, affection broken mid-course.',
            source: '〈怨歌行〉（團扇詩）', langNote: '西漢五言樂府經典'
          },
          geo: { lat: 34.27, lon: 108.95, placeZh: '長安・長信宮（西漢）', birth: -48, death: -2 },
          faction: { primary: '兩漢辭賦與樂府詩人', secondary: '古代傑出女性詩人' },
          moves: {
            light: { name: 'Silk Fan Flick', nameZh: '齊紈輕扇', src: '〈怨歌行〉', poem: 'Newly cut white silk of Qi, fresh and pure as frost and snow.', poemZh: '新裂齊紈素，鮮潔如霜雪。', dmg: 6, range: 104, startup: 0.05, active: 0.08, recovery: 0.11, kb: 74 },
            heavy: { name: 'Bright Moon Fan Arc', nameZh: '合歡團扇舞', src: '〈怨歌行〉', poem: 'Shaped into a fan of joy, round and bright as the full moon.', poemZh: '裁為合歡扇，團團似明月。', dmg: 13, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 212 },
            special: { name: 'Autumn Chill Breeze', nameZh: '涼飆秋風', src: '〈怨歌行〉', poem: 'Cool autumn gusts sweep away the lingering summer heat.', poemZh: '常恐秋節至，涼飆奪炎熱。', spType: 'fast_proj', dmg: 12, color: '#e2e8f0', glyph: '扇' },
            special2: { name: 'Changxin Palace Mist', nameZh: '長信孤月', src: '〈自悼賦〉', poem: 'Quiet moonlight rises over the silent halls of Changxin Palace.', poemZh: '華殿塵兮玉階苔，中庭萋兮綠草生。', spType: 'antiair_pillar', dmg: 13, color: '#f87171', glyph: '秋' },
            super: { name: 'Song of the Autumn Silk Fan', nameZh: '怨歌行・霜雪團扇陣', src: '〈怨歌行〉', poem: 'Ever I dread the coming of autumn, when cool winds steal away the summer heat.', poemZh: '常恐秋節至，涼飆奪炎熱。棄捐篋笥中，恩情中道絕。', superType: 'global_echo', dmg: 22, color: '#f87171' }
          },
          stage: {
            id: 'ban_jieyu_changxin_autumn_palace', name: 'CHANGXIN PALACE AUTUMN MOON', nameZh: '長信宮・西漢秋月庭院',
            region: 'china', hasArt: true, poet: 'BAN JIEYU 班婕妤',
            sky: ['#0f172a', '#312e81', '#f59e0b'], accent: '#f87171', floorCol: '#475569',
            gimmickId: 'nevabells', gimmick: 'AUTUMN SILK MOON · 長信秋月',
            lore: 'The vermilion colonnade and moonlit stone courtyard of Western Han Changxin Palace draped in drifting autumn leaves.',
            loreZh: '西漢長信宮朱紅迴廊與石砌庭院，明月高懸，桂花與秋楓在宮燈微光中飄落。'
          }
        },

        // 2. 楊炯
        {
          id: 'yang_jiong',
          name: 'YANG JIONG', fullName: 'YANG JIONG 楊炯', nameZh: '楊炯',
          country: 'CHINA (EARLY TANG)', flag: '🇨🇳', years: '650–c. 693',
          region: 'china', era: 'classic', movement: 'chinese_classical',
          hasPortrait: true, hasSprite: true,
          archetype: 'EARLY TANG PARAGON · 初唐四傑邊塞劍客', style: 'FRONTIER SWORD, HEROIC RHYTHM',
          topCol: '#991b1b', accentCol: '#f59e0b', pantsCol: '#1f2937', skin: '#e0b48c', hair: '#141414',
          outfit: 'tang_official', stats: [5, 4, 4, 4],
          words: ['寧為百夫長，勝作一書生！', '烽火照西京！'],
          bio: 'Yang Jiong (650–c. 693), one of the "Four Paragons of Early Tang" alongside Wang Bo, Lu Zhaolin, and Luo Binwang, shattered ornate palace verse with martial vigour. His celebrated poem "Going on Campaign" (從軍行) pioneered the heroic spirit of Tang frontier poetry.',
          bioZh: '楊炯（650－約693），弘農華陰人，「初唐四傑」之一，十歲舉神童。反對齊梁靡麗宮體，詩風氣骨剛健、慷慨激昂。代表作〈從軍行〉以「寧為百夫長，勝作一書生」開創唐代邊塞詩豪壯先聲。',
          knowledge: 'Together with Wang Bo, Lu Zhaolin, and Luo Binwang, he completed the "Four Paragons of Early Tang" (初唐四傑).',
          knowledgeZh: '與王勃、盧照鄰、駱賓王並稱「初唐四傑」，〈從軍行〉為五言邊塞律詩開山名篇。',
          quote: {
            quoteZh: '寧為百夫長，勝作一書生。',
            quoteEn: 'Better to command a hundred soldiers on the frontier than to remain a mere bookish scholar.',
            source: '〈從軍行〉', langNote: '初唐邊塞五言律詩名句'
          },
          geo: { lat: 34.56, lon: 110.09, placeZh: '華陰・長安（初唐）', birth: 650, death: 693 },
          faction: { primary: '初唐四傑', secondary: '唐代邊塞詩先驅' },
          moves: {
            light: { name: 'Frontier Blade Slash', nameZh: '牙璋劍斬', src: '〈從軍行〉', poem: 'Beacon fires illuminate the western capital; my heart cannot stay still.', poemZh: '烽火照西京，心中自不平。', dmg: 6, range: 108, startup: 0.06, active: 0.08, recovery: 0.12, kb: 78 },
            heavy: { name: 'Iron Cavalry Thrust', nameZh: '鐵騎破圍', src: '〈從軍行〉', poem: 'Snow darkens the banners; wind carries the roar of war drums.', poemZh: '雪暗凋旗畫，風多雜鼓聲。', dmg: 14, range: 132, startup: 0.15, active: 0.11, recovery: 0.22, kb: 222 },
            special: { name: 'Beacon Fire Wave', nameZh: '烽火西京', src: '〈從軍行〉', poem: 'Imperial tallies leave the Phoenix City as iron horsemen surround Dragon Fortress.', poemZh: '牙璋辭鳳闕，鐵騎繞龍城。', spType: 'fast_proj', dmg: 12, color: '#f97316', glyph: '烽' },
            special2: { name: 'Dragon City Pillar', nameZh: '龍城風雪', src: '〈從軍行〉', poem: 'Blizzard and war-drums surge skyward over the frontier wall.', poemZh: '雪暗凋旗畫，風多雜鼓聲。', spType: 'antiair_pillar', dmg: 13, color: '#dc2626', glyph: '劍' },
            super: { name: 'Commander of a Hundred', nameZh: '從軍行・寧為百夫長', src: '〈從軍行〉', poem: 'Better to command a hundred soldiers on the frontier than to remain a mere bookish scholar.', poemZh: '寧為百夫長，勝作一書生。', superType: 'global_echo', dmg: 23, color: '#f59e0b' }
          },
          stage: {
            id: 'yang_jiong_frontier_beacon_tower', name: 'EARLY TANG FRONTIER BEACON TOWER', nameZh: '初唐邊關・烽火長城',
            region: 'china', hasArt: true, poet: 'YANG JIONG 楊炯',
            sky: ['#450a0a', '#b91c1c', '#f59e0b'], accent: '#f59e0b', floorCol: '#78716c',
            gimmickId: 'bonfire', gimmick: 'FRONTIER BEACON · 邊關烽火',
            lore: 'An Early Tang fortress rampart overlooking the desert frontier, where beacon smoke rises against a burning sunset.',
            loreZh: '初唐塞外烽火台與石砌城垛，遠方狼煙與赤金夕陽映照大漠山巒。'
          }
        },

        // 3. 范成大
        {
          id: 'fan_chengda',
          name: 'FAN CHENGDA', fullName: 'FAN CHENGDA 范成大', nameZh: '范成大',
          country: 'CHINA (SOUTHERN SONG)', flag: '🇨🇳', years: '1126–1193',
          region: 'china', era: 'classic', movement: 'chinese_classical',
          hasPortrait: true, hasSprite: true,
          archetype: 'FOUR-SEASON PASTORAL MASTER · 南宋中興四大詩人', style: 'PASTORAL BRUSH, PLUM BLOSSOM',
          topCol: '#3f6212', accentCol: '#f472b6', pantsCol: '#1f2937', skin: '#e2b690', hair: '#1f2937',
          outfit: 'song_scholar', stats: [4, 4, 4, 5],
          words: ['晝出耘田夜績麻！', '梅子金黃杏子肥！'],
          bio: 'Fan Chengda (1126–1193), one of the "Four Masters of Southern Song Poetry" alongside Lu You, Yang Wanli, and You Mao, served as courageous diplomat to the Jurchen Jin court before retiring to Shihu Lake in Suzhou, where he composed the 60-poem masterpiece "Four Seasons in the Fields and Gardens" (四時田園雜興).',
          bioZh: '范成大（1126－1193），號石湖居士，蘇州吳縣人，與陸游、楊萬里、尤袤並稱「南宋中興四大詩人」。曾出使金國不辱使命，晚年退居蘇州石湖，撰〈四時田園雜興〉六十首，將中國田園詩推向新高峰。',
          knowledge: 'His 60-quatrain cycle "Four Seasons in the Fields and Gardens" (四時田園雜興) vividly portrays Jiangnan rural life across the entire year.',
          knowledgeZh: '〈四時田園雜興〉六十首細膩描繪江南農事與四季風物，被譽為古代田園詩集大成之作。',
          quote: {
            quoteZh: '晝出耘田夜績麻，村莊兒女各當家。童孫未解供耕織，也傍桑陰學種瓜。',
            quoteEn: 'By day they weed the fields, by night they twist hemp; village sons and daughters each bear their share. Even young grandchildren, too small for plow or loom, learn to plant melons in the mulberry shade.',
            source: '〈四時田園雜興・其三十一〉', langNote: '南宋田園七絕巔峰'
          },
          geo: { lat: 31.26, lon: 120.59, placeZh: '蘇州・石湖（南宋）', birth: 1126, death: 1193 },
          faction: { primary: '南宋中興四大詩人', secondary: '古典田園詩集大成者' },
          moves: {
            light: { name: 'Shihu Brush Flick', nameZh: '石湖點墨', src: '〈四時田園雜興〉', poem: 'Golden plums and plump apricots ripen beside white wheat flowers.', poemZh: '梅子金黃杏子肥，麥花雪白菜花稀。', dmg: 6, range: 104, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'Plum-Branch Sweep', nameZh: '梅譜揮毫', src: '《范村梅譜》', poem: 'Fragrant plum petals sweep across the misty stone bridge.', poemZh: '日長籬落無人過，惟有蜻蜓蛺蝶飛。', dmg: 13, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 212 },
            special: { name: 'Four Seasons Petals', nameZh: '四時飛花', src: '〈四時田園雜興〉', poem: 'Only dragonflies and butterflies dance along the sunlit hedges.', poemZh: '惟有蜻蜓蛺蝶飛！', spType: 'fast_proj', dmg: 12, color: '#f472b6', glyph: '梅' },
            special2: { name: 'Mulberry Shade Surge', nameZh: '桑陰種瓜', src: '〈四時田園雜興〉', poem: 'Children learn to plant melons beneath the cool mulberry shade.', poemZh: '也傍桑陰學種瓜！', spType: 'antiair_pillar', dmg: 13, color: '#4ade80', glyph: '田' },
            super: { name: 'Four Seasons of Shihu', nameZh: '四時田園雜興・江南長卷', src: '〈四時田園雜興〉', poem: 'By day they weed the fields, by night they twist hemp; village sons and daughters each bear their share.', poemZh: '晝出耘田夜績麻，村莊兒女各當家。童孫未解供耕織，也傍桑陰學種瓜。', superType: 'global_echo', dmg: 22, color: '#4ade80' }
          },
          stage: {
            id: 'fan_chengda_shihu_four_seasons', name: 'SUZHOU SHIHU FOUR SEASONS', nameZh: '蘇州石湖・四時田園',
            region: 'china', hasArt: true, poet: 'FAN CHENGDA 范成大',
            sky: ['#38bdf8', '#fde68a', '#86efac'], accent: '#4ade80', floorCol: '#78716c',
            gimmickId: 'wheatdawn', gimmick: 'SHIHU PASTORAL · 石湖田園',
            lore: 'Fan Chengda’s beloved Shihu Lake embankment in Suzhou with arched stone bridge, plum blossoms, and misty terraced paddies.',
            loreZh: '蘇州石湖石砌堤岸與拱橋，春梅與桃花夾岸盛開，遠處江南白牆黛瓦映照翠綠梯田。'
          }
        },

        // 4. 楊慎
        {
          id: 'yang_shen',
          name: 'YANG SHEN', fullName: 'YANG SHEN 楊慎', nameZh: '楊慎',
          country: 'CHINA (MING)', flag: '🇨🇳', years: '1488–1559',
          region: 'china', era: 'classic', movement: 'chinese_classical',
          hasPortrait: true, hasSprite: true,
          archetype: 'YANGTZE IMMORTAL · 明代三大才子之首', style: 'WINE GOURD, SURGING YANGTZE',
          topCol: '#1e3a8a', accentCol: '#f59e0b', pantsCol: '#1e293b', skin: '#dfb28c', hair: '#4b5563',
          outfit: 'ming_scholar', stats: [4, 4, 5, 4],
          words: ['滾滾長江東逝水！', '古今多少事，都付笑談中！'],
          bio: 'Yang Shen (1488–1559), courtesy name Yongxiu and sobriquet Sheng’an, topped the Ming imperial examinations and is hailed as the foremost of the "Three Great Talents of the Ming Dynasty". Exiled to Yunnan for over thirty years, he authored more than 400 works—including the immortal ci lyric "Immortal by the River" (臨江仙), placed as the opening poem of Romance of the Three Kingdoms.',
          bioZh: '楊慎（1488－1559），號升庵，四川新都人，明正德六年狀元，位列「明代三大才子」之首。因「大禮議」觸怒嘉靖帝，長謫雲南三十餘載仍著述四百餘種。其〈臨江仙・滾滾長江東逝水〉被毛宗崗置於《三國演義》卷首，傳誦千古。',
          knowledge: 'His lyric "Immortal by the River" (滾滾長江東逝水) opens the classic novel Romance of the Three Kingdoms (三國演義).',
          knowledgeZh: '〈臨江仙〉「滾滾長江東逝水，浪花淘盡英雄」成為《三國演義》開篇詞，氣魄雄渾豁達。',
          quote: {
            quoteZh: '滾滾長江東逝水，浪花淘盡英雄。是非成敗轉頭空。青山依舊在，幾度夕陽紅。',
            quoteEn: 'The surging Yangtze rolls eastward forever; its whitecaps wash away all heroes. Right and wrong, triumph and defeat turn empty in a glance; only the green hills remain beneath how many crimson sunsets.',
            source: '〈臨江仙〉（《廿一史彈詞》）', langNote: '明詞千古絕唱'
          },
          geo: { lat: 30.82, lon: 104.16, placeZh: '四川新都・雲南永昌（明）', birth: 1488, death: 1559 },
          faction: { primary: '明代三大才子', secondary: '豪放詠史詞宗師' },
          moves: {
            light: { name: 'Scroll Strike', nameZh: '升庵卷擊', src: '《廿一史彈詞》', poem: 'Right and wrong, triumph and defeat vanish in a single turn of the head.', poemZh: '是非成敗轉頭空。', dmg: 6, range: 104, startup: 0.06, active: 0.08, recovery: 0.12, kb: 76 },
            heavy: { name: 'Turbid Wine Gourd', nameZh: '濁酒喜相逢', src: '〈臨江仙〉', poem: 'A jar of rustic wine greets an old friend with laughter!', poemZh: '一壺濁酒喜相逢！', dmg: 14, range: 128, startup: 0.15, active: 0.11, recovery: 0.22, kb: 220 },
            special: { name: 'Whitecaps of Heroes', nameZh: '浪花淘英雄', src: '〈臨江仙〉', poem: 'Roaring Yangtze whitecaps sweep away the heroes of every age.', poemZh: '浪花淘盡英雄！', spType: 'fast_proj', dmg: 12, color: '#38bdf8', glyph: '浪' },
            special2: { name: 'Crimson Sunset Peak', nameZh: '青山夕陽紅', src: '〈臨江仙〉', poem: 'The green hills endure through countless crimson sunsets.', poemZh: '青山依舊在，幾度夕陽紅。', spType: 'antiair_pillar', dmg: 13, color: '#f97316', glyph: '山' },
            super: { name: 'Surging Yangtze Eastward', nameZh: '臨江仙・滾滾長江東逝水', src: '〈臨江仙〉', poem: 'The surging Yangtze rolls eastward forever; its whitecaps wash away all heroes.', poemZh: '滾滾長江東逝水，浪花淘盡英雄。是非成敗轉頭空。青山依舊在，幾度夕陽紅。', superType: 'yang_shen_yangtze_waves', dmg: 23, color: '#f59e0b' }
          },
          stage: {
            id: 'yang_shen_yangtze_red_cliff_dusk', name: 'YANGTZE RIVER CRIMSON SUNSET', nameZh: '滾滾長江・臨江暮色',
            region: 'china', hasArt: true, poet: 'YANG SHEN 楊慎',
            sky: ['#450a0a', '#ea580c', '#fbbf24'], accent: '#f59e0b', floorCol: '#57534e',
            gimmickId: 'tide', gimmick: 'SURGING YANGTZE · 滾滾長江',
            lore: 'A weathered stone terrace overlooking the roaring Yangtze River, emerald cliffs, and a crimson-gold sunset beside a riverside wine pavilion.',
            loreZh: '俯瞰滾滾長江的古石露台，白浪拍岸，青山與赤金晚霞映照臨江酒亭。'
          }
        },

        // 5. 何其芳
        {
          id: 'he_qifang',
          name: 'HE QIFANG', fullName: 'HE QIFANG 何其芳', nameZh: '何其芳',
          country: 'CHINA (MODERN)', flag: '🇨🇳', years: '1912–1977',
          region: 'china', era: 'modern', movement: 'modern_chinese',
          hasPortrait: true, hasSprite: true,
          archetype: 'LYRIC PROPHET · 現代漢詩抒情名家', style: 'AUTUMN MELODY, PROPHECY VERSE',
          topCol: '#374151', accentCol: '#f59e0b', pantsCol: '#1f2937', skin: '#e8c2a0', hair: '#18181b',
          outfit: 'republic_gown', stats: [4, 4, 4, 5],
          words: ['這一個心跳的日子終於來臨！', '請停下你疲倦的奔波！'],
          bio: 'He Qifang (1912–1977), born in Wanxian, Sichuan and educated at Peking University, was one of modern China’s most luminous lyric poets and essayists. His debut poetry collection "Prophecy" (預言) and prose collection "Painted Dreams" (畫夢錄) fused delicate musicality with haunting autumn imagery.',
          bioZh: '何其芳（1912－1977），四川萬縣人，北京大學哲學系畢業，中國現代著名詩人、散文家與文學評論家。1930 年代以詩集《預言》、散文集《畫夢錄》蜚聲文壇，詩風細膩柔美、音樂性極強，〈預言〉〈秋天〉為新詩經典。',
          knowledge: 'Won the 1936 Ta Kung Pao Literary Prize for "Painted Dreams" (畫夢錄); his poem "Prophecy" (預言) is a cornerstone of 1930s Chinese lyricism.',
          knowledgeZh: '《畫夢錄》獲 1936 年《大公報》文藝獎金，〈預言〉「這一個心跳的日子終於來臨」膾炙人口。',
          quote: {
            quoteZh: '這一個心跳的日子終於來臨！你夜的嘆息似的漸近的足音，我聽得清不是林葉和夜風私語。',
            quoteEn: 'This heartbeat-filled day has come at last! Your approaching footsteps, like a sigh in the night—I hear clearly they are not forest leaves whispering with the night wind.',
            source: '〈預言〉(1931)', langNote: '中國 1930 年代現代抒情詩代表'
          },
          geo: { lat: 39.99, lon: 116.31, placeZh: '四川萬縣・北平（北京）', birth: 1912, death: 1977 },
          faction: { primary: '現代派與漢園三詩人', secondary: '中國現代抒情新詩' },
          moves: {
            light: { name: 'Autumn Palm', nameZh: '秋葉輕拂', src: '〈秋天〉', poem: 'The sickle is wet with cool morning dew across the autumn valley.', poemZh: '放下飽食過稻香的鐮刀。', dmg: 6, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'Painted Dream Lunge', nameZh: '畫夢突進', src: '《畫夢錄》', poem: 'Golden ginkgo leaves whirl across the quiet Beiping courtyard.', poemZh: '秋天棲息在農家裡。', dmg: 13, range: 124, startup: 0.14, active: 0.11, recovery: 0.22, kb: 210 },
            special: { name: 'Ginkgo Whisper', nameZh: '夜風林葉', src: '〈預言〉', poem: 'Not merely forest leaves whispering with the night wind.', poemZh: '不是林葉和夜風私語。', spType: 'fast_proj', dmg: 12, color: '#fbbf24', glyph: '秋' },
            special2: { name: 'Heartbeat Footsteps', nameZh: '心跳之日', src: '〈預言〉', poem: 'Please halt your weary journey and listen to my low song.', poemZh: '請停下你疲倦的奔波，走進來！', spType: 'antiair_pillar', dmg: 13, color: '#be123c', glyph: '夢' },
            super: { name: 'The Prophecy Arrives', nameZh: '預言・心跳的日子終於來臨', src: '〈預言〉', poem: 'This heartbeat-filled day has come at last! Your approaching footsteps, like a sigh in the night.', poemZh: '這一個心跳的日子終於來臨！你夜的嘆息似的漸近的足音，我聽得清不是林葉和夜風私語。', superType: 'global_echo', dmg: 22, color: '#fbbf24' }
          },
          stage: {
            id: 'he_qifang_beiping_autumn_courtyard', name: 'BEIPING GOLDEN GINKGO COURTYARD', nameZh: '北平秋色・銀杏古院',
            region: 'china', hasArt: true, poet: 'HE QIFANG 何其芳',
            sky: ['#fef3c7', '#fbbf24', '#b45309'], accent: '#fbbf24', floorCol: '#78716c',
            gimmickId: 'wheatdawn', gimmick: 'AUTUMN GINKGO · 北平銀杏秋光',
            lore: 'A quiet 1930s Beiping courtyard bathed in golden afternoon light as ancient ginkgo trees scatter yellow fan leaves.',
            loreZh: '1930 年代北平青磚四合院，古銀杏在暖金斜陽下撒落滿地扇形黃葉。'
          }
        },

        // 6. 潘源良
        {
          id: 'poon_yuen_leung',
          name: 'POON YUEN-LEUNG', fullName: 'POON YUEN-LEUNG 潘源良', nameZh: '潘源良',
          country: 'HONG KONG', flag: '🇭🇰', years: '1958–',
          region: 'eastasia', era: 'modern', movement: 'hk_tw_modern',
          hasPortrait: true, hasSprite: true,
          archetype: 'LANGZI LYRICIST · 香港「浪子詞人」', style: 'CANTONESE ROMANCE, NEON RAIN',
          topCol: '#1e3a8a', accentCol: '#38bdf8', pantsCol: '#111827', skin: '#e2b890', hair: '#4b5563',
          outfit: 'modern', stats: [4, 5, 4, 4],
          words: ['在世間尋覓愛侶！', '愛是這樣甜！'],
          bio: 'Poon Yuen-leung (born 1958), acclaimed Hong Kong lyricist, film director, and screenwriter nicknamed the "Wandering Poet" (浪子詞人), penned over a thousand beloved Cantopop classics—including "Who Is My Dearest Love" (最愛是誰), "Love Is So Sweet" (愛是這樣甜), "Ten Thousand Reasons" (十個救火的少年), and "A Thousand Songs" (憑著愛).',
          bioZh: '潘源良（1958－），香港殿堂級填詞人、電影導演與編劇，被譽為「浪子詞人」。自 1980 年代起創作逾千首粵語流行曲詞，代表作包括〈最愛是誰〉〈愛是這樣甜〉〈憑著愛〉〈十個救火的少年〉〈愛情陷阱〉，以細膩深情與電影畫面感見稱。',
          knowledge: 'Won Hong Kong Film Award for Best Original Film Song with "Who Is My Dearest Love" (最愛是誰) and "By Love" (憑著愛).',
          knowledgeZh: '憑〈最愛是誰〉〈憑著愛〉兩奪香港電影金像獎最佳原創電影歌曲，是香港樂壇黃金年代核心詞人之一。',
          quote: {
            quoteZh: '在世間尋覓愛侶，尋獲了但求共聚。然而共處半生都過去，我偏偏又後悔。',
            quoteEn: 'Searching the world for a beloved, longing only to stay together once found; yet after half a lifetime side by side, regret still quietly returns.',
            source: '〈最愛是誰〉(1986)', langNote: '香港粵語經典歌詞'
          },
          geo: { lat: 22.28, lon: 114.17, placeZh: '香港（灣仔／銅鑼灣）', birth: 1958, death: null },
          faction: { primary: '香港粵語流行詞壇', secondary: '香港電影與當代抒情' },
          moves: {
            light: { name: 'Fountain Pen Jab', nameZh: '墨筆疾點', src: '〈愛是這樣甜〉', poem: 'Love is so sweet, turning ordinary days into music.', poemZh: '原來愛是這樣甜！', dmg: 6, range: 102, startup: 0.05, active: 0.08, recovery: 0.11, kb: 74 },
            heavy: { name: 'Neon Rain Kick', nameZh: '雨夜迴旋踢', src: '〈愛情陷阱〉', poem: 'Caught in the dazzling neon trap of midnight Hong Kong!', poemZh: '這陷阱，這陷阱，偏我遇上！', dmg: 14, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 218 },
            special: { name: 'By Love Wave', nameZh: '憑著愛音波', src: '〈憑著愛〉', poem: 'By love, I dare to break through every storm and barrier.', poemZh: '憑著愛，我信有出路！', spType: 'fast_proj', dmg: 12, color: '#38bdf8', glyph: '愛' },
            special2: { name: 'Ten Young Firefighters', nameZh: '十個救火少年', src: '〈十個救火的少年〉', poem: 'Who still steps forward into the blaze when others turn back?', poemZh: '在世間，誰願直面烈火？', spType: 'antiair_pillar', dmg: 13, color: '#f43f5e', glyph: '火' },
            super: { name: 'Who Is My Dearest Love', nameZh: '最愛是誰・香港霓虹雨夜', src: '〈最愛是誰〉', poem: 'Searching the world for a beloved, longing only to stay together once found.', poemZh: '在世間尋覓愛侶，尋獲了但求共聚。然而共處半生都過去，我偏偏又後悔。', superType: 'poon_yuen_leung_neon_rain', dmg: 23, color: '#38bdf8' }
          },
          stage: {
            id: 'poon_yuen_leung_hk_neon_rain_street', name: 'HONG KONG NEON RAIN TRAM STREET', nameZh: '香港雨夜・霓虹電車街',
            region: 'eastasia', hasArt: true, poet: 'POON YUEN-LEUNG 潘源良',
            sky: ['#090d1a', '#1e293b', '#0f766e'], accent: '#38bdf8', floorCol: '#1f2937',
            gimmickId: 'neonrain', gimmick: 'HK NEON RAIN · 香港雨夜霓虹',
            lore: 'A classic 1980s Hong Kong rainy night street glowing with vintage neon signboards and a green double-decker tram.',
            loreZh: '1980 年代香港雨夜街頭，復古霓虹招牌倒映濕滑柏油路，綠色雙層電車在雨霧中緩緩駛過。'
          }
        },

        // 7. 徐廷柱
        {
          id: 'seo_jeong_ju',
          name: 'SEO JEONG-JU', fullName: 'SEO JEONG-JU 徐廷柱', nameZh: '徐廷柱',
          country: 'SOUTH KOREA', flag: '🇰🇷', years: '1915–2000',
          region: 'eastasia', era: 'modern', movement: 'east_asian_modern',
          hasPortrait: true, hasSprite: true,
          archetype: 'CHRYSANTHEMUM SAGE · 韓國現代抒情巨匠（未堂）', style: 'GOLDEN CHRYSANTHEMUM, AUTUMN WIND',
          topCol: '#4b5563', accentCol: '#f59e0b', pantsCol: '#1f2937', skin: '#e2b890', hair: '#d1d5db',
          outfit: 'hanbok', stats: [4, 4, 5, 4],
          words: ['為了讓一朵菊花綻放！', '春天的杜鵑曾那樣啼哭！'],
          bio: 'Seo Jeong-ju (1915–2000), pen name Midang (未堂), is widely regarded as one of the supreme masters of modern Korean lyric poetry. Drawing on Buddhist folklore, Silla legends, and the lush music of Korean speech, his masterpiece "Beside a Chrysanthemum" (국화 옆에서) is memorized by generations across Korea.',
          bioZh: '徐廷柱（1915－2000），號未堂，韓國全羅北道高敞人，被公認為韓國現代抒情詩最具代表性的巨匠。融合新羅鄉歌、佛教因緣與韓語音律之美，名作〈菊花旁〉以杜鵑啼鳴與秋霜凝成一朵金黃菊花，家喻戶曉。',
          knowledge: 'His poem "Beside a Chrysanthemum" (菊花旁, 1947) is among the most beloved poems in modern Korean literature.',
          knowledgeZh: '〈菊花旁〉「為了讓一朵菊花綻放，從春天起杜鵑便那樣啼鳴」為韓國現代詩不朽名篇。',
          quote: {
            quoteZh: '為了讓一朵菊花綻放，從春天起，杜鵑鳥大概就曾那樣啼哭吧。',
            quoteEn: 'To bring one chrysanthemum to bloom, the cuckoo must have wept like that since spring.',
            source: '〈菊花旁〉(Beside a Chrysanthemum, 1947)', langNote: '韓國現代抒情詩經典'
          },
          geo: { lat: 35.43, lon: 126.70, placeZh: '全羅北道高敞・首爾（韓國）', birth: 1915, death: 2000 },
          faction: { primary: '韓國現代抒情詩派', secondary: '東亞現代詩巨匠' },
          moves: {
            light: { name: 'Autumn Palm', nameZh: '未堂推掌', src: '〈自畫像〉', poem: 'Eight-tenths of what raised me was the wind.', poemZh: '把我養大的，八成都是風。', dmg: 6, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'Golden Petal Arc', nameZh: '金菊流光弧', src: '〈菊花旁〉', poem: 'A radiant arc of golden chrysanthemum petals sweeps the stage!', poemZh: '像遠赴歸來佇立鏡前的姊姊！', dmg: 13, range: 128, startup: 0.14, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Thunder in Black Clouds', nameZh: '烏雲雷鳴', src: '〈菊花旁〉', poem: 'Thunder cried out inside the dark summer clouds for this single bloom.', poemZh: '烏雲裡雷聲也必定那樣哭泣過。', spType: 'fast_proj', dmg: 12, color: '#fbbf24', glyph: '菊' },
            special2: { name: 'Autumn Frost Bloom', nameZh: '秋霜綻放', src: '〈菊花旁〉', poem: 'Frost descended last night so your yellow petals could open.', poemZh: '昨夜下了霜，我徹夜難眠。', spType: 'antiair_pillar', dmg: 13, color: '#f59e0b', glyph: '秋' },
            super: { name: 'Beside a Chrysanthemum', nameZh: '菊花旁・金秋綻放', src: '〈菊花旁〉', poem: 'To bring one chrysanthemum to bloom, the cuckoo must have wept like that since spring.', poemZh: '為了讓一朵菊花綻放，從春天起，杜鵑鳥大概就曾那樣啼哭吧。', superType: 'global_echo', dmg: 22, color: '#fbbf24' }
          },
          stage: {
            id: 'seo_jeong_ju_gochang_chrysanthemum_hill', name: 'GOCHANG AUTUMN CHRYSANTHEMUM HILL', nameZh: '高敞秋山・菊花旁古院',
            region: 'eastasia', hasArt: true, poet: 'SEO JEONG-JU 徐廷柱',
            sky: ['#7c2d12', '#d97706', '#fde68a'], accent: '#fbbf24', floorCol: '#78716c',
            gimmickId: 'wheatdawn', gimmick: 'AUTUMN CHRYSANTHEMUM · 金菊秋霜',
            lore: 'A tranquil Korean autumn temple hillside in Gochang blooming with golden chrysanthemums beneath pine trees and hanok eaves.',
            loreZh: '韓國高敞秋日山麓古院，滿坡金黃菊花在韓屋飛簷與松柏晚霞間盛放。'
          }
        },

        // 8. 菲利普·錫德尼
        {
          id: 'philip_sidney',
          name: 'SIR PHILIP SIDNEY', fullName: 'SIR PHILIP SIDNEY 菲利普·錫德尼', nameZh: '菲利普·錫德尼',
          country: 'UNITED KINGDOM', flag: '🇬🇧', years: '1554–1586',
          region: 'europe', era: 'early_modern', movement: 'european',
          hasPortrait: true, hasSprite: true,
          archetype: 'ELIZABETHAN CHEVALIER · 伊麗莎白騎士詩人', style: 'RAPIER FENCING, SONNET STARLIGHT',
          topCol: '#18181b', accentCol: '#eab308', pantsCol: '#09090b', skin: '#f0cdb8', hair: '#92400e',
          outfit: 'renaissance', stats: [4, 5, 4, 4],
          words: ['Look in thy heart, and write!', 'With how sad steps, O Moon!'],
          bio: 'Sir Philip Sidney (1554–1586), the quintessential Elizabethan courtier, soldier, critic, and poet, authored "Astrophel and Stella"—the first great English sonnet sequence—and "The Defence of Poesy", defining English Renaissance literary ideals before dying heroically at Zutphen at age 31.',
          bioZh: '菲利普·錫德尼爵士（1554－1586），英國伊麗莎白時代文藝復興騎士、詩人與評論家。著有英語首部偉大十四行詩集《愛星者與星》（Astrophel and Stella）及批評經典《詩辯》（The Defence of Poesy），31 歲戰死沙場，傳為騎士典範。',
          knowledge: 'His famous Muse command "Fool, said my Muse to me, look in thy heart, and write" opens Astrophel and Stella.',
          knowledgeZh: '《愛星者與星》開篇名句「蠢材，繆斯對我說，往你心裡看，然後寫！」影響莎士比亞等後世詩人。',
          quote: {
            quoteZh: '「蠢材，」我的繆斯對我說，「凝視你的內心，然後提筆書寫！」',
            quoteEn: '"Fool," said my Muse to me, "look in thy heart, and write."',
            source: 'Astrophel and Stella, Sonnet 1 (1591)', langNote: '英國文藝復興十四行詩名句'
          },
          geo: { lat: 51.17, lon: 0.18, placeZh: '彭斯赫斯特／倫敦（英國）', birth: 1554, death: 1586 },
          faction: { primary: '英國文藝復興十四行詩派', secondary: '伊麗莎白時代人文詩人' },
          moves: {
            light: { name: 'Courtly Rapier Thrust', nameZh: '騎士細劍突刺', src: 'Astrophel and Stella', poem: 'Swift as a courtier’s wit and steel!', poemZh: '如騎士般迅捷優雅的細劍突刺！', dmg: 6, range: 112, startup: 0.05, active: 0.08, recovery: 0.11, kb: 76 },
            heavy: { name: 'Zutphen Cloaked Slash', nameZh: '星光劍弧', src: 'Arcadia', poem: 'A sweeping Renaissance blade flashes under starlight!', poemZh: '星光下劃開的文藝復興劍弧！', dmg: 14, range: 132, startup: 0.14, active: 0.11, recovery: 0.22, kb: 218 },
            special: { name: 'Sad Steps of the Moon', nameZh: '明月哀步', src: 'Sonnet 31', poem: 'With how sad steps, O Moon, thou climb’st the skies!', poemZh: '明月啊，你以何等哀傷的步伐攀上夜空！', spType: 'fast_proj', dmg: 12, color: '#eab308', glyph: '星' },
            special2: { name: 'Defence of Poesy', nameZh: '詩辯光柱', src: 'The Defence of Poesy', poem: 'Nature’s world is brazen; the poets only deliver a golden.', poemZh: '自然的世界是青銅的，唯有詩人獻出黃金的世界！', spType: 'antiair_pillar', dmg: 13, color: '#fde047', glyph: '詩' },
            super: { name: 'Look in Thy Heart, and Write', nameZh: '愛星者與星・凝視內心書寫', src: 'Astrophel and Stella', poem: 'Fool, said my Muse to me, look in thy heart, and write.', poemZh: '「蠢材，」我的繆斯對我說，「凝視你的內心，然後提筆書寫！」', superType: 'global_echo', dmg: 22, color: '#eab308' }
          },
          stage: {
            id: 'philip_sidney_penshurst_starry_garden', name: 'PENSHURST PLACE STARRY GARDEN', nameZh: '彭斯赫斯特莊園・星月庭院',
            region: 'europe', hasArt: true, poet: 'SIR PHILIP SIDNEY 菲利普·錫德尼',
            sky: ['#0f172a', '#312e81', '#eab308'], accent: '#eab308', floorCol: '#57534e',
            gimmickId: 'nevabells', gimmick: 'STARRY SONNET COURT · 星月莊園',
            lore: 'The torchlit Renaissance stone courtyard and rose hedges of Penshurst Place beneath a crescent moon and starry English sky.',
            loreZh: '英國彭斯赫斯特文藝復興古莊園庭院，火把照亮石拱廊與玫瑰花壇，新月懸於璀璨星夜。'
          }
        },

        // 9. 西格弗里德·薩松
        {
          id: 'siegfried_sassoon',
          name: 'SIEGFRIED SASSOON', fullName: 'SIEGFRIED SASSOON 西格弗里德·薩松', nameZh: '西格弗里德·薩松',
          country: 'UNITED KINGDOM', flag: '🇬🇧', years: '1886–1967',
          region: 'europe', era: 'modern', movement: 'european',
          hasPortrait: true, hasSprite: true,
          archetype: 'TIGER & ROSE OFFICER · 一戰反戰詩人軍官', style: 'TRENCH CANE, TIGER & CRIMSON ROSE',
          topCol: '#6b705c', accentCol: '#e11d48', pantsCol: '#3f4238', skin: '#f0cdb8', hair: '#451a03',
          outfit: 'trenchcoat', stats: [5, 4, 4, 4],
          words: ['In me the tiger sniffs the rose!', '心有猛虎，細嗅薔薇！'],
          bio: 'Siegfried Sassoon (1886–1967), decorated British First World War officer, mentor to Wilfred Owen, and fearless anti-war satirist, exposed the horrors of trench warfare with searing honesty—and gave world literature the unforgettable line "In me the tiger sniffs the rose" (translated into Chinese by Yu Guangzhong as 心有猛虎，細嗅薔薇).',
          bioZh: '西格弗里德·薩松（1886－1967），英國第一次世界大戰著名軍官詩人與反戰先鋒，亦是威爾弗雷德·歐文的伯樂。其戰壕詩揭露戰爭殘酷，而〈於我，過去、現在以及未來〉一句「心有猛虎，細嗅薔薇」（余光中譯）更成為華語世界最廣為傳誦的西方詩句之一。',
          knowledge: 'His line "In me the tiger sniffs the rose" (心有猛虎，細嗅薔薇) became iconic across both English and Chinese literature.',
          knowledgeZh: '余光中將其名句 "In me the tiger sniffs the rose" 譯為「心有猛虎，細嗅薔薇」，傳遍華語世界。',
          quote: {
            quoteZh: '在我心裡，有猛虎在細嗅薔薇。',
            quoteEn: 'In me the tiger sniffs the rose.',
            source: 'In Me, Past, Present, Future Meet (1925)', langNote: '英國一戰詩人經典名句'
          },
          geo: { lat: 51.14, lon: 0.42, placeZh: '肯特郡／佛蘭德斯（英國）', birth: 1886, death: 1967 },
          faction: { primary: '英國一戰戰壕詩人', secondary: '二十世紀英國反戰詩脈' },
          moves: {
            light: { name: 'Officer Cane Jab', nameZh: '軍官手杖刺', src: 'Counter-Attack', poem: 'Sharp truth strikes straight through wartime illusions.', poemZh: '以軍官手杖刺破戰爭幻象。', dmg: 6, range: 108, startup: 0.06, active: 0.08, recovery: 0.12, kb: 76 },
            heavy: { name: 'Trench Boot Kick', nameZh: '戰壕重踢', src: 'Does It Matter?', poem: 'Marching forward with unyielding courage!', poemZh: '踏破泥濘戰壕的決然一擊！', dmg: 14, range: 128, startup: 0.15, active: 0.11, recovery: 0.22, kb: 222 },
            special: { name: 'Crimson Rose Flurry', nameZh: '細嗅薔薇', src: 'In Me, Past, Present, Future Meet', poem: 'Crimson rose petals drift fiercely across the battlefield.', poemZh: '心有猛虎，細嗅薔薇！', spType: 'fast_proj', dmg: 12, color: '#e11d48', glyph: '薇' },
            special2: { name: 'Dawn Over Flanders', nameZh: '猛虎破曉', src: 'Everyone Sang', poem: 'Everyone suddenly burst out singing, and beauty came like the setting sun.', poemZh: '眾人忽然放聲歌唱，鳥群飛向無邊原野！', spType: 'antiair_pillar', dmg: 13, color: '#f59e0b', glyph: '虎' },
            super: { name: 'The Tiger Sniffs the Rose', nameZh: '心有猛虎・細嗅薔薇', src: 'In Me, Past, Present, Future Meet', poem: 'In me the tiger sniffs the rose.', poemZh: '在我心裡，有猛虎在細嗅薔薇。', superType: 'global_echo', dmg: 23, color: '#e11d48' }
          },
          stage: {
            id: 'siegfried_sassoon_flanders_dawn_ridge', name: 'FLANDERS RIDGE BREAKING DAWN', nameZh: '佛蘭德斯高地・戰壕玫瑰晨曦',
            region: 'europe', hasArt: true, poet: 'SIEGFRIED SASSOON 西格弗里德·薩松',
            sky: ['#334155', '#b45309', '#fda4af'], accent: '#e11d48', floorCol: '#57534e',
            gimmickId: 'bonfire', gimmick: 'ROSE IN THE TRENCHES · 戰壕薔薇',
            lore: 'A WWI Flanders hillside at golden-rose dawn after storm, where wild crimson roses and poppies bloom along old trench sandbags.',
            loreZh: '雨後放晴的佛蘭德斯戰壕高地，晨光刺破烏雲，野生紅薔薇與虞美人在沙包間綻放。'
          }
        },

        // 10. 斯特凡·格奧爾格
        {
          id: 'stefan_george',
          name: 'STEFAN GEORGE', fullName: 'STEFAN GEORGE 斯特凡·格奧爾格', nameZh: '斯特凡·格奧爾格',
          country: 'GERMANY', flag: '🇩🇪', years: '1868–1933',
          region: 'europe', era: 'modern', movement: 'european',
          hasPortrait: true, hasSprite: true,
          archetype: 'SYMBOLIST PRIEST · 德國象徵主義美學祭司', style: 'SACRED FOLIO, AUTUMN SYMMETRY',
          topCol: '#111827', accentCol: '#d97706', pantsCol: '#09090b', skin: '#f0cdb8', hair: '#9ca3af',
          outfit: 'frockcoat', stats: [4, 4, 5, 5],
          words: ['來走進據說已死的公園！', 'Keine ding sei wo das wort gebricht!'],
          bio: 'Stefan George (1868–1933), towering figure of German Symbolism and founder of the exclusive George-Kreis literary circle, championed austere poetic beauty, rhythmic perfection, and the sacred power of the word in masterpieces such as "The Year of the Soul" (Das Jahr der Seele) and "The Seventh Ring".',
          bioZh: '斯特凡·格奧爾格（1868－1933），德國象徵主義與唯美主義詩歌巨匠，「格奧爾格派」核心導師。深受馬拉美影響，重視語言雕琢與音樂節律，代表作《靈魂之年》與〈詞語〉（名句「詞語破碎處，無物可存在」）深刻啟發海德格哲學。',
          knowledge: 'Martin Heidegger devoted a famous essay to his line "Where word breaks off no thing may be" (詞語破碎處，無物可存在).',
          knowledgeZh: '哲學家海德格曾專文闡釋其〈詞語〉名句「詞語破碎處，無物可存在」。',
          quote: {
            quoteZh: '詞語破碎之處，無物可以存在。',
            quoteEn: 'Where word breaks off no thing may be.',
            source: 'Das Wort (〈詞語〉, 1919)', langNote: '德國象徵主義哲思詩名句'
          },
          geo: { lat: 49.97, lon: 7.90, placeZh: '賓根／萊茵河畔（德國）', birth: 1868, death: 1933 },
          faction: { primary: '德國象徵主義與格奧爾格派', secondary: '歐洲唯美主義詩壇' },
          moves: {
            light: { name: 'Commanding Gesture', nameZh: '秘境揮手', src: 'Das Jahr der Seele', poem: 'Come into the park they say is dead, and behold.', poemZh: '來走進據說已死的公園，觀看吧。', dmg: 6, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'Sacred Folio Thrust', nameZh: '金邊詩卷重擊', src: 'Der siebente Ring', poem: 'Pure form strikes with marble precision.', poemZh: '以大理石般嚴整的格律重擊。', dmg: 13, range: 126, startup: 0.15, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Autumn Park Leaves', nameZh: '靈魂之年落葉', src: 'Das Jahr der Seele', poem: 'Pure yellow, soft grey, and blue shimmer along the distant shore.', poemZh: '遠岸的純黃、柔灰與湛藍微光。', spType: 'fast_proj', dmg: 12, color: '#d97706', glyph: '詞' },
            special2: { name: 'The Seventh Ring', nameZh: '第七之環', src: 'Der siebente Ring', poem: 'A golden halo of symbolist verse ascends in austere splendour.', poemZh: '象徵派的黃金音律之環升騰！', spType: 'antiair_pillar', dmg: 13, color: '#10b981', glyph: '環' },
            super: { name: 'Where Word Breaks Off', nameZh: '詞語破碎處・無物可存在', src: 'Das Wort (1919)', poem: 'Where word breaks off no thing may be.', poemZh: '詞語破碎之處，無物可以存在。', superType: 'global_echo', dmg: 22, color: '#d97706' }
          },
          stage: {
            id: 'stefan_george_rhine_symbolist_park', name: 'RHINE SYMBOLIST AUTUMN COLONNADE', nameZh: '萊茵秋園・象徵派柱廊',
            region: 'europe', hasArt: true, poet: 'STEFAN GEORGE 斯特凡·格奧爾格',
            sky: ['#064e3b', '#0f766e', '#d97706'], accent: '#d97706', floorCol: '#a8a29e',
            gimmickId: 'echo', gimmick: 'YEAR OF THE SOUL · 靈魂之年',
            lore: 'A quiet aristocratic autumn park colonnade beside the Rhine at deep emerald-and-gold twilight.',
            loreZh: '萊茵河畔深翠與鎏金暮色中的古典柱廊與鏡池秋園，金葉緩緩飄落。'
          }
        },

        // 11. 羅賓遜·傑弗斯
        {
          id: 'robinson_jeffers',
          name: 'ROBINSON JEFFERS', fullName: 'ROBINSON JEFFERS 羅賓遜·傑弗斯', nameZh: '羅賓遜·傑弗斯',
          country: 'UNITED STATES', flag: '🇺🇸', years: '1887–1962',
          region: 'americas', era: 'modern', movement: 'americas',
          hasPortrait: true, hasSprite: true,
          archetype: 'BIG SUR HAWK · 大蘇爾荒野先知', style: 'GRANITE POWER, PACIFIC HAWK',
          topCol: '#785535', accentCol: '#f97316', pantsCol: '#292524', skin: '#e8c2a0', hair: '#9ca3af',
          outfit: 'tweed', stats: [5, 4, 4, 4],
          words: ['I’d sooner kill a man than a hawk!', '大蘇爾的懸崖與海浪！'],
          bio: 'Robinson Jeffers (1887–1962), fierce Californian poet who built granite Tor House and Hawk Tower with his own hands on the Carmel coast, forged the philosophy of "Inhumanism"—turning away from human vanity toward the sublime wildness of Pacific cliffs, hawks, and stars, profoundly inspiring modern environmentalism.',
          bioZh: '羅賓遜·傑弗斯（1887－1962），美國加州海岸隱居詩人與生態詩先驅，親手以海岸花崗岩在卡梅爾海崖築起「托爾石屋」與「鷹塔」。提出「非人本主義」哲學，歌頌太平洋懸崖、巨浪與紅尾鷹的野性壯麗，名作〈傷鷹〉震撼世人。',
          knowledge: 'Hand-built Tor House and Hawk Tower from ocean boulders in Carmel, California; champion of ecological "Inhumanism".',
          knowledgeZh: '親手在加州海岸築石塔而居，其〈傷鷹〉與〈愛上那狂野天鵝〉深刻影響當代生態詩學與環保運動。',
          quote: {
            quoteZh: '除了為生命本身所必需，我寧願殺死一個人，也不願殺死一隻鷹。',
            quoteEn: 'I’d sooner, except the penalties, kill a man than a hawk.',
            source: 'Hurt Hawks (〈傷鷹〉, 1928)', langNote: '美國生態詩歌先驅名句'
          },
          geo: { lat: 36.54, lon: -121.93, placeZh: '加州卡梅爾・大蘇爾（美國）', birth: 1887, death: 1962 },
          faction: { primary: '美國西部與生態詩先驅', secondary: '二十世紀美國長行詩巨匠' },
          moves: {
            light: { name: 'Granite Fist', nameZh: '花崗岩直拳', src: 'Tor House', poem: 'Hands shaped by lifting ocean granite boulders.', poemZh: '親手搬運海崖花崗岩鍛鍊出的剛猛直拳。', dmg: 7, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 82 },
            heavy: { name: 'Pacific Breaker Hook', nameZh: '太平洋巨浪鉤拳', src: 'Shine, Perishing Republic', poem: 'Crashing Pacific surf hammers the coastal cliff!', poemZh: '如太平洋狂濤拍擊花崗岩懸崖的沉重鉤拳！', dmg: 15, range: 126, startup: 0.15, active: 0.11, recovery: 0.23, kb: 230 },
            special: { name: 'Coastal Gale', nameZh: '大蘇爾海風', src: 'Carmel Point', poem: 'Wild ocean wind sweeps across the bent cypresses.', poemZh: '吹彎海崖柏樹的太平洋狂風。', spType: 'fast_proj', dmg: 12, color: '#38bdf8', glyph: '浪' },
            special2: { name: 'Hawk Tower Updraft', nameZh: '鷹塔氣流', src: 'Hurt Hawks', poem: 'The wild god of the world soars above the granite tower!', poemZh: '荒野之神在花崗岩鷹塔上盤旋！', spType: 'antiair_pillar', dmg: 13, color: '#f97316', glyph: '鷹' },
            super: { name: 'Hurt Hawks of Big Sur', nameZh: '傷鷹・大蘇爾石塔懸崖', src: 'Hurt Hawks (1928)', poem: 'I’d sooner, except the penalties, kill a man than a hawk.', poemZh: '除了為生命本身所必需，我寧願殺死一個人，也不願殺死一隻鷹。', superType: 'robinson_jeffers_hawk_tower', dmg: 24, color: '#f97316' }
          },
          stage: {
            id: 'robinson_jeffers_big_sur_tor_house', name: 'BIG SUR HAWK TOWER CLIFF', nameZh: '大蘇爾・石塔懸崖與紅尾鷹',
            region: 'americas', hasArt: true, poet: 'ROBINSON JEFFERS 羅賓遜·傑弗斯',
            sky: ['#7c2d12', '#f97316', '#38bdf8'], accent: '#f97316', floorCol: '#78716c',
            gimmickId: 'typhoon', gimmick: 'BIG SUR PACIFIC WIND · 大蘇爾海風',
            lore: 'The granite cliffside of Carmel and Big Sur beside Robinson Jeffers’s hand-built stone Hawk Tower overlooking crashing Pacific waves.',
            loreZh: '加州大蘇爾花崗岩懸崖與傑弗斯親手砌築的石頭鷹塔，太平洋浪花翻湧，紅尾鷹掠過火紅夕陽。'
          }
        },

        // 12. 羅伯特·海登
        {
          id: 'robert_hayden',
          name: 'ROBERT HAYDEN', fullName: 'ROBERT HAYDEN 羅伯特·海登', nameZh: '羅伯特·海登',
          country: 'UNITED STATES', flag: '🇺🇸', years: '1913–1980',
          region: 'americas', era: 'modern', movement: 'americas',
          hasPortrait: true, hasSprite: true,
          archetype: 'WINTER SUNDAY LAUREATE · 美國歷史抒情桂冠', style: 'WARM HEARTH, LUMINOUS CRAFT',
          topCol: '#785535', accentCol: '#f59e0b', pantsCol: '#292524', skin: '#8d5524', hair: '#374151',
          outfit: 'tweed', stats: [4, 4, 5, 5],
          words: ['What did I know of love’s austere and lonely offices?', '冬日星期天的暖火！'],
          bio: 'Robert Hayden (1913–1980), born in Detroit and the first African American Consultant in Poetry to the Library of Congress (U.S. Poet Laureate, 1976–78), combined exacting formal craftsmanship with profound historical empathy in masterpieces like "Those Winter Sundays", "Middle Passage", and "Frederick Douglass".',
          bioZh: '羅伯特·海登（1913－1980），生於底特律，首位出任美國國會圖書館詩歌顧問（美國桂冠詩人，1976－1978）的非裔詩人。以精雕細琢的格律與深沉人道關懷著稱，名作〈那些冬日的星期天〉〈航程中段〉為現代美國詩歌必讀經典。',
          knowledge: 'First African American U.S. Poet Laureate (1976–78); "Those Winter Sundays" is one of the most anthologized poems in American history.',
          knowledgeZh: '首位非裔美國桂冠詩人，〈那些冬日的星期天〉寫父親冬晨生火的沉默之愛，感人至深。',
          quote: {
            quoteZh: '那時我懂甚麼，懂甚麼愛的嚴峻與孤獨的職責？',
            quoteEn: 'What did I know, what did I know of love’s austere and lonely offices?',
            source: 'Those Winter Sundays (〈那些冬日的星期天〉, 1962)', langNote: '20 世紀美國抒情詩經典'
          },
          geo: { lat: 42.33, lon: -83.05, placeZh: '底特律／密歇根（美國）', birth: 1913, death: 1980 },
          faction: { primary: '美國桂冠詩人與非裔現代詩脈', secondary: '二十世紀美國歷史抒情詩' },
          moves: {
            light: { name: 'Blueblack Cold Palm', nameZh: '冬晨霜掌', src: 'Those Winter Sundays', poem: 'Sundays too my father got up early in the blueblack cold.', poemZh: '星期天父親也早起，在藍黑色的嚴寒裡穿衣。', dmg: 6, range: 102, startup: 0.06, active: 0.08, recovery: 0.12, kb: 74 },
            heavy: { name: 'Manuscript Sweep', nameZh: '詩稿揮擊', src: 'Middle Passage', poem: 'Voyage through death to life upon these shores.', poemZh: '穿越死亡航向此岸生命之詩稿！', dmg: 13, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Banked Fires Blaze', nameZh: '爐火初燃', src: 'Those Winter Sundays', poem: 'With cracked hands that ached, he made banked fires blaze.', poemZh: '用皸裂疼痛的雙手，讓餘燼重新熊熊燃燒。', spType: 'fast_proj', dmg: 12, color: '#f59e0b', glyph: '暖' },
            special2: { name: 'Driving Out the Cold', nameZh: '驅散冬寒', src: 'Those Winter Sundays', poem: 'When the rooms were warm, he’d call, and slowly I would rise.', poemZh: '直到屋子暖和起來，他才輕聲喚我起身。', spType: 'antiair_pillar', dmg: 13, color: '#93c5fd', glyph: '冬' },
            super: { name: 'Those Winter Sundays', nameZh: '那些冬日的星期天・愛的嚴峻職責', src: 'Those Winter Sundays (1962)', poem: 'What did I know, what did I know of love’s austere and lonely offices?', poemZh: '那時我懂甚麼，懂甚麼愛的嚴峻與孤獨的職責？', superType: 'global_echo', dmg: 22, color: '#f59e0b' }
          },
          stage: {
            id: 'robert_hayden_detroit_winter_sunday', name: 'DETROIT WINTER SUNDAY DAWN', nameZh: '底特律冬晨・霜窗暖爐',
            region: 'americas', hasArt: true, poet: 'ROBERT HAYDEN 羅伯特·海登',
            sky: ['#0f172a', '#1e3a8a', '#f59e0b'], accent: '#f59e0b', floorCol: '#64748b',
            gimmickId: 'whitesnow', gimmick: 'WINTER SUNDAY HEARTH · 冬晨暖火',
            lore: 'A quiet 1930s Detroit brick neighborhood at blue-black winter Sunday dawn, warm amber hearth fire glowing behind frosted windows.',
            loreZh: '1930 年代底特律紅磚街區藍黑冬晨，霜花窗內透出父親早起生起的暖黃爐火。'
          }
        }
      ]
    });
  }
})();
