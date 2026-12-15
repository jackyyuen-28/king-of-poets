/* ============================================================================
   THE KING OF POETS — Expansion Pack: Road-to-700 Batch 10 FINALE (road700-b10)
   4 Milestone Poets (697 → 701): Shen Yue, Luo Yin, Zhang Yanghao, Kun Nan
   ============================================================================ */
'use strict';

(function(){
  // ── 1. Custom Modular VFX (KOP_VFX) — All 4 Finale Poets ──
  if (window.KOP_VFX) {
    // ★ SHEN YUE — SUPER: 永明四聲・八詠律環 (Four Tones Resonance)
    window.KOP_VFX.registerSuper('shen_yue_four_tones', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.7;
        spawnPopup(f.x, f.y - 220, '永明體 · 四聲八病', '平上去入，宮羽相變！', '#6ee7b7', true);
        ['平聲清揚', '上去入律'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (50 + idx * 72), y: FLOOR - 122 - idx * 54,
            vx: (610 + idx * 80) * dir, vy: 0,
            dmg: 10, r: 35, grow: true,
            color: idx ? '#fde68a' : '#6ee7b7', owner: f, life: 2.2, moveObj: sm
          });
        });
        const tones = ['平', '上', '去', '入'];
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 48, y: FLOOR - 165 + (k - 3.5) * 24,
            vx: (470 + (k % 2) * 90) * dir, vy: (k - 3.5) * 28,
            dmg: 4, r: 19, color: k % 2 ? '#fde68a' : '#6ee7b7',
            glyph: tones[k % 4], owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -400);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        ctx.save();
        const bg = ctx.createLinearGradient(0, 0, W, FLOOR);
        bg.addColorStop(0, `rgba(6, 78, 59, ${0.42 * p})`);
        bg.addColorStop(0.5, `rgba(16, 185, 129, ${0.22 * p})`);
        bg.addColorStop(1, `rgba(251, 191, 36, ${0.26 * p})`);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, FLOOR);
        for (let i = 0; i < 4; i++) {
          const rad = 70 + i * 58 + Math.sin(t * 6 + i) * 18;
          ctx.strokeStyle = i % 2 ? `rgba(253, 230, 138, ${0.72 * p})` : `rgba(110, 231, 183, ${0.72 * p})`;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.ellipse(W * 0.5, FLOOR * 0.48, rad * 1.45, rad * 0.42, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    });

    // ★ LUO YIN — SUPER: 採蜜百花・金蜂傾樽 (〈蜂〉)
    window.KOP_VFX.registerSuper('luo_yin_golden_bees', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.7;
        spawnPopup(f.x, f.y - 220, '蜂 · 百花成蜜', '採得百花成蜜後，為誰辛苦為誰甜！', '#fbbf24', true);
        ['為誰辛苦', '為誰甜'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (48 + idx * 76), y: FLOOR - 118 - idx * 52,
            vx: (625 + idx * 80) * dir, vy: 0,
            dmg: 10, r: 34, grow: true,
            color: idx ? '#f59e0b' : '#fde047', owner: f, life: 2.2, moveObj: sm
          });
        });
        for (let k = 0; k < 10; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 46, y: FLOOR - 170 + (k - 4.5) * 20,
            vx: (490 + (k % 3) * 85) * dir, vy: (k - 4.5) * 32,
            dmg: 4, r: 18, color: k % 2 ? '#fbbf24' : '#f97316',
            glyph: k % 2 ? '蜂' : '蜜', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -415);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        ctx.save();
        const bg = ctx.createLinearGradient(0, 0, W, FLOOR);
        bg.addColorStop(0, `rgba(120, 53, 15, ${0.44 * p})`);
        bg.addColorStop(0.5, `rgba(217, 119, 6, ${0.26 * p})`);
        bg.addColorStop(1, `rgba(30, 41, 59, ${0.38 * p})`);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, FLOOR);
        for (let i = 0; i < 24; i++) {
          const x = ((i * 119 + t * 440) % (W + 80)) - 40;
          const y = FLOOR * 0.25 + Math.sin(t * 7 + i * 1.3) * 90 + (i % 5) * 38;
          ctx.fillStyle = `rgba(253, 224, 71, ${0.85 * p})`;
          ctx.beginPath();
          ctx.arc(x, y, 5 + (i % 3) * 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });

    // ★ ZHANG YANGHAO — SUPER: 山坡羊・潼關興亡卷 (〈山坡羊・潼關懷古〉)
    window.KOP_VFX.registerSuper('zhang_yanghao_tongguan_scroll', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.72;
        spawnPopup(f.x, f.y - 220, '山坡羊 · 潼關懷古', '興，百姓苦；亡，百姓苦！', '#f97316', true);
        ['興，百姓苦', '亡，百姓苦'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (50 + idx * 78), y: FLOOR - 120 - idx * 58,
            vx: (630 + idx * 85) * dir, vy: 0,
            dmg: 11, r: 37, grow: true,
            color: idx ? '#ef4444' : '#f59e0b', owner: f, life: 2.3, moveObj: sm
          });
        });
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 48, y: FLOOR - 165 + (k - 3.5) * 25,
            vx: (480 + (k % 2) * 90) * dir, vy: (k - 3.5) * 30,
            dmg: 4, r: 20, color: k % 2 ? '#fb923c' : '#dc2626',
            glyph: k % 2 ? '關' : '苦', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(17, -430);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        ctx.save();
        const bg = ctx.createLinearGradient(0, 0, 0, FLOOR);
        bg.addColorStop(0, `rgba(127, 29, 29, ${0.48 * p})`);
        bg.addColorStop(0.55, `rgba(234, 88, 12, ${0.28 * p})`);
        bg.addColorStop(1, `rgba(28, 25, 23, ${0.42 * p})`);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, FLOOR);
        ctx.strokeStyle = `rgba(251, 191, 36, ${0.65 * p})`;
        ctx.lineWidth = 4;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 40) {
            const y = FLOOR * 0.65 - Math.abs(Math.sin(x * 0.006 + i * 0.9 + t * 2.5)) * (95 + i * 25);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();
      }
    });

    // ★ KUN NAN — SUPER: 地的門・霓虹幾何之舞 (〈地的門〉／〈天堂舞哉足下〉)
    window.KOP_VFX.registerSuper('kun_nan_gate_of_earth', {
      fire({ f, o, sm, dir, projectiles, spawnPopup, closeHit, FLOOR, sfx }) {
        f.invuln = 0.72;
        spawnPopup(f.x, f.y - 220, '地的門 · 天堂舞哉足下', '香港現代詩先鋒・霓虹幾何破界！', '#38bdf8', true);
        ['地的門', '天堂舞哉足下'].forEach((txt, idx) => {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'textwave', text: txt,
            x: f.x + dir * (50 + idx * 78), y: FLOOR - 122 - idx * 56,
            vx: (640 + idx * 80) * dir, vy: 0,
            dmg: 11, r: 36, grow: true,
            color: idx ? '#fbbf24' : '#38bdf8', owner: f, life: 2.3, moveObj: sm
          });
        });
        for (let k = 0; k < 10; k++) {
          projectiles.push({
            vfxKey: 'petal', shape: 'swarm',
            x: f.x + dir * 48, y: FLOOR - 170 + (k - 4.5) * 20,
            vx: (510 + (k % 3) * 85) * dir, vy: (k - 4.5) * 32,
            dmg: 4, r: 19, color: k % 2 ? '#38bdf8' : '#f472b6',
            glyph: k % 2 ? '門' : '舞', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(17, -420);
        if (sfx && sfx.super) sfx.super();
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const t = superFX.t || 0;
        ctx.save();
        const bg = ctx.createLinearGradient(0, 0, W, FLOOR);
        bg.addColorStop(0, `rgba(15, 23, 42, ${0.5 * p})`);
        bg.addColorStop(0.5, `rgba(14, 165, 233, ${0.26 * p})`);
        bg.addColorStop(1, `rgba(236, 72, 153, ${0.26 * p})`);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, FLOOR);
        for (let i = 0; i < 5; i++) {
          const cx = W * (0.2 + i * 0.15);
          const cy = FLOOR * 0.45 + Math.sin(t * 5 + i) * 35;
          const sz = 42 + i * 14;
          ctx.strokeStyle = i % 2 ? `rgba(251, 191, 36, ${0.75 * p})` : `rgba(56, 189, 248, ${0.78 * p})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(cx, cy - sz);
          ctx.lineTo(cx + sz * 0.75, cy);
          ctx.lineTo(cx, cy + sz);
          ctx.lineTo(cx - sz * 0.75, cy);
          ctx.closePath();
          ctx.stroke();
        }
        ctx.restore();
      }
    });
  }

  // ── 2. Register Batch 10 FINALE Poets & Stages (697 → 701) ──
  if (window.KOP_PACKS && typeof window.KOP_PACKS.registerPack === 'function') {
    window.KOP_PACKS.registerPack({
      id: 'road700-b10',
      title: 'Road-to-700 Batch 10 — 700+ Milestone Finale (4 Poets)',
      poets: [
        // 1. Shen Yue 沈約
        {
          id: 'shen_yue', name: 'SHEN YUE', nameZh: '沈約',
          region: 'china', country: 'SOUTHERN DYNASTIES · 南朝齊梁',
          era: '441 – 513',
          school: 'Yongming Style · 永明體創始人',
          bio: 'Architect of the Four Tones and Eight Defects (四聲八病), Shen Yue transformed Chinese prosody and laid the musical foundation for Tang regulated verse.',
          bioZh: '南朝齊梁文壇宗師，「竟陵八友」核心人物。提出「四聲八病」聲律論，開創講求音韻和諧的「永明體」，直接奠定唐代近體格律詩的音樂基礎。',
          knowledge: 'Shen Yue codified the Four Tones (ping, shang, qu, ru) and Eight Defects in his Yongming prosody, bridging Six Dynasties lyricism and Tang regulated verse.',
          knowledgeZh: '沈約在〈宋書・謝靈運傳論〉中系統提出「四聲八病」聲律說，主張詩句「前有浮聲，則後須切響」，令漢語詩歌首次具備嚴密聲調音樂性，是唐代律詩與絕句的直接源頭。',
          geo: { lat: 29.0789, lon: 119.6474, place: 'Jinhua, Zhejiang', placeZh: '浙江金華（八詠樓）' },
          color: '#6ee7b7', secondary: '#fde68a',
          stats: [4, 5, 4, 5],
          hasArt: true, spriteKey: 'shen_yue',
          voicePitch: 1.02, voiceRate: 0.96, voiceLang: 'zh-HK',
          introQuote: '平上去入，四聲定天下詩律！',
          winQuote: '夢中不識路，何以慰相思。',
          moves: {
            light: { name: 'Pitch-Pipe Tap', nameZh: '竹律輕點', src: '〈四聲譜〉', poem: 'A carved bamboo pitch-pipe rings out a crisp level tone.', poemZh: '竹律輕擊，清越平聲直透雲水。', dmg: 6, range: 104, startup: 0.05, active: 0.08, recovery: 0.11, kb: 74 },
            heavy: { name: 'Ink Sweep of Bayong', nameZh: '八詠揮毫', src: '〈八詠詩〉', poem: 'A sweeping ink arc echoes across the moonlit pavilion!', poemZh: '八詠樓頭一筆橫掃，墨韻迴盪！', dmg: 13, range: 126, startup: 0.14, active: 0.11, recovery: 0.22, kb: 214 },
            special: { name: 'Wild Goose on the Lake', nameZh: '詠湖中雁', src: '〈詠湖中雁〉', poem: 'White autumn geese skim the silver lake in rhythmic waves!', poemZh: '白水滿春塘，旅雁每回翔！', spType: 'fast_proj', dmg: 12, color: '#6ee7b7', glyph: '雁' },
            special2: { name: 'Parting with Fan Ancheng', nameZh: '別范安成', src: '〈別范安成〉', poem: 'Unseen roads in dreams rise into a luminous jade chord!', poemZh: '勿言一樽酒，明日難重持！', spType: 'antiair_pillar', dmg: 13, color: '#fde68a', glyph: '律' },
            super: { name: 'Four Tones of Yongming', nameZh: '永明四聲・八詠律環', src: '〈宋書・謝靈運傳論〉', poem: 'Let high and low tones answer one another in harmonious resonance!', poemZh: '欲使宮羽相變，低昂互節；前有浮聲，則後須切響！', superType: 'shen_yue_four_tones', dmg: 22, color: '#6ee7b7' }
          },
          stage: {
            id: 'shen_yue_bayong_moonlit_pavilion', name: 'BAYONG MOONLIT PAVILION', nameZh: '金華八詠樓・江南月夜',
            region: 'china', hasArt: true, poet: 'SHEN YUE 沈約',
            sky: ['#0f172a', '#1e3a5f', '#fde68a'], accent: '#6ee7b7', floorCol: '#64748b',
            gimmickId: 'moonriver', gimmick: 'FOUR TONES · 四聲月律',
            lore: 'Shen Yue’s famed lakeside pavilion in Jinhua where autumn geese cross the full moon and the four tones of Chinese verse were born.',
            loreZh: '沈約任東陽太守時所建的八詠樓，秋雁掠過江南明月，樓前石台迴盪永明聲律。'
          }
        },

        // 2. Luo Yin 羅隱
        {
          id: 'luo_yin', name: 'LUO YIN', nameZh: '羅隱',
          region: 'china', country: 'LATE TANG · 晚唐',
          era: '833 – 909',
          school: 'Late Tang Satirical Realism · 晚唐諷刺詩宗師',
          bio: 'Failed the imperial exam ten times yet became the sharpest satirical voice of the Late Tang, famed for his biting wit, wine-gourd defiance, and "The Bee".',
          bioZh: '晚唐最犀利的諷刺詩人與散文家，十舉不第而才名滿天下。詩風冷峭潑辣、直指時弊，〈蜂〉與〈自遣〉皆成千古絕唱。',
          knowledge: 'Luo Yin wrote razor-sharp political satire in both verse and prose (Chanshu), famously asking in "The Bee" for whom the worker toils and for whom the honey is sweet.',
          knowledgeZh: '羅隱與羅鄴、羅虬合稱「三羅」，晚年依吳越王錢鏐。其雜文《讒書》與詠物詩〈蜂〉、詠史詩〈籌筆驛〉以極度凝練的反諷筆法針砭晚唐亂世，影響後世諷刺文學甚深。',
          geo: { lat: 30.2741, lon: 120.1551, place: 'Hangzhou, Zhejiang', placeZh: '浙江杭州（餘杭）' },
          color: '#fbbf24', secondary: '#3b82f6',
          stats: [5, 4, 4, 4],
          hasArt: true, spriteKey: 'luo_yin',
          voicePitch: 0.94, voiceRate: 1.0, voiceLang: 'zh-HK',
          introQuote: '今朝有酒今朝醉，明日愁來明日愁！',
          winQuote: '採得百花成蜜後，為誰辛苦為誰甜。',
          moves: {
            light: { name: 'Iron-Brush Jab', nameZh: '鐵筆直刺', src: '《讒書》', poem: 'A razor-sharp satirical brush pierces every hollow pretense.', poemZh: '冷峭鐵筆直刺虛偽世態。', dmg: 6, range: 106, startup: 0.05, active: 0.08, recovery: 0.11, kb: 76 },
            heavy: { name: 'Drunken Gourd Sweep', nameZh: '今朝醉踢', src: '〈自遣〉', poem: 'Drink today’s wine and kick tomorrow’s sorrow away!', poemZh: '得即高歌失即休，多愁多恨亦悠悠！', dmg: 13, range: 128, startup: 0.14, active: 0.11, recovery: 0.22, kb: 218 },
            special: { name: 'Choubi Courier Ink', nameZh: '籌筆驛雲', src: '〈籌筆驛〉', poem: 'Times change, heroes lack fortune—ink flashes like mountain lightning!', poemZh: '時來天地皆同力，運去英雄不自由！', spType: 'fast_proj', dmg: 12, color: '#fbbf24', glyph: '籌' },
            special2: { name: 'Peony of Defiance', nameZh: '牡丹獨傲', src: '〈牡丹花〉', poem: 'Even if all blossoms fade, the defiant spirit rises skyward!', poemZh: '若教解語應傾國，任是無情也動人！', spType: 'antiair_pillar', dmg: 13, color: '#f59e0b', glyph: '酒' },
            super: { name: 'The Bee’s Golden Swarm', nameZh: '蜂・百花成蜜陣', src: '〈蜂〉', poem: 'Gathering honey from a hundred blossoms—for whom do you toil, for whom is it sweet?', poemZh: '不論平地與山尖，無限風光盡被占。採得百花成蜜後，為誰辛苦為誰甜！', superType: 'luo_yin_golden_bees', dmg: 22, color: '#fbbf24' }
          },
          stage: {
            id: 'luo_yin_choubi_autumn_station', name: 'CHOUBI AUTUMN COURIER STATION', nameZh: '蜀道籌筆驛・秋菊蒼松',
            region: 'china', hasArt: true, poet: 'LUO YIN 羅隱',
            sky: ['#1e293b', '#78350f', '#fbbf24'], accent: '#fbbf24', floorCol: '#78716c',
            gimmickId: 'bamboo', gimmick: 'SATIRE WIND · 籌筆秋風',
            lore: 'The weathered Tang mountain post-house where Zhuge Liang once planned campaigns and Luo Yin lamented the fickleness of history.',
            loreZh: '蜀道深秋的晚唐驛站，野菊滿階、蒼松翠竹掩映石院，盡見「時來天地皆同力」的蒼涼氣象。'
          }
        },

        // 3. Zhang Yanghao 張養浩
        {
          id: 'zhang_yanghao', name: 'ZHANG YANGHAO', nameZh: '張養浩',
          region: 'china', country: 'YUAN DYNASTY · 元代',
          era: '1270 – 1329',
          school: 'Yuan Sanqu Master · 元代散曲大家',
          bio: 'Upright Yuan dynasty statesman who died of exhaustion while directing famine relief in Shaanxi; his sanqu "Meditating on the Past at Tongguan" is immortal.',
          bioZh: '元代著名散曲家與剛直名臣，散盡家財赴關中賑災而積勞成疾卒於任上。一曲〈山坡羊・潼關懷古〉道盡千古興亡與民生疾苦。',
          knowledge: 'Zhang Yanghao’s sanqu "Meditating on the Past at Tongguan" concludes with one of the most celebrated lines in Chinese literature: whether dynasties rise or fall, the common people suffer.',
          knowledgeZh: '張養浩號雲莊，曾辭官歸隱濟南，天曆二年關中大旱時受命出山賑災，途經潼關寫下〈山坡羊・潼關懷古〉，結尾「興，百姓苦；亡，百姓苦」跳脫歷代詠史常調，直擊百姓苦難。',
          geo: { lat: 34.5446, lon: 110.2473, place: 'Tongguan, Shaanxi', placeZh: '陝西潼關（濟南人）' },
          color: '#f97316', secondary: '#dc2626',
          stats: [5, 4, 4, 5],
          hasArt: true, spriteKey: 'zhang_yanghao',
          voicePitch: 0.90, voiceRate: 0.95, voiceLang: 'zh-HK',
          introQuote: '峰巒如聚，波濤如怒，山河表裡潼關路！',
          winQuote: '興，百姓苦；亡，百姓苦。',
          moves: {
            light: { name: 'Scroll-Thrust Palm', nameZh: '奏章破風掌', src: '《三事忠告》', poem: 'A righteous official’s scroll strikes forward with unyielding resolve.', poemZh: '忠告奏章直推而出，剛正不阿。', dmg: 6, range: 108, startup: 0.05, active: 0.08, recovery: 0.11, kb: 78 },
            heavy: { name: 'Yellow River Surge', nameZh: '波濤如怒掃', src: '〈山坡羊・潼關懷古〉', poem: 'Peaks gather like armies, waves roar in fury along Tongguan!', poemZh: '峰巒如聚，波濤如怒，一捲山河風沙！', dmg: 14, range: 130, startup: 0.14, active: 0.11, recovery: 0.22, kb: 224 },
            special: { name: 'Ashes of Qin & Han', nameZh: '宮闕萬間土', src: '〈山坡羊・潼關懷古〉', poem: 'Ten thousand palaces of Qin and Han sweep past as blazing dust!', poemZh: '傷心秦漢經行處，宮闕萬間都做了土！', spType: 'fast_proj', dmg: 12, color: '#f97316', glyph: '關' },
            special2: { name: 'Famine Relief Decree', nameZh: '關中賑災令', src: '〈朱履曲〉', poem: 'A golden scroll rises like dawn over suffering plains!', poemZh: '一卷金書扶搖而上，誓為蒼生請命！', spType: 'antiair_pillar', dmg: 13, color: '#ef4444', glyph: '民' },
            super: { name: 'Tongguan Lament of Rise & Fall', nameZh: '山坡羊・潼關興亡卷', src: '〈山坡羊・潼關懷古〉', poem: 'When empires rise, the people suffer; when empires fall, the people suffer!', poemZh: '望西都，意躊躇。興，百姓苦；亡，百姓苦！', superType: 'zhang_yanghao_tongguan_scroll', dmg: 23, color: '#f97316' }
          },
          stage: {
            id: 'zhang_yanghao_tongguan_pass_sunset', name: 'TONGGUAN PASS CRIMSON SUNSET', nameZh: '潼關懷古・黃河落日',
            region: 'china', hasArt: true, poet: 'ZHANG YANGHAO 張養浩',
            sky: ['#450a0a', '#ea580c', '#fbbf24'], accent: '#f97316', floorCol: '#78716c',
            gimmickId: 'greatwall', gimmick: 'TONGGUAN PASS · 山河表裡',
            lore: 'Ancient Tongguan fortress towering between Huashan peaks and the roaring Yellow River under a blazing crimson sunset.',
            loreZh: '華山巍峨、黃河奔騰之間的千年潼關古壘，赤霞映照殘垣烽火，盡顯歷史滄桑。'
          }
        },

        // 4. Kun Nan 崑南 (Milestone Poet #701!)
        {
          id: 'kun_nan', name: 'KUN NAN', nameZh: '崑南',
          region: 'hk', country: 'HONG KONG · 香港',
          era: '1935 –',
          school: 'Hong Kong Modernism · 香港現代主義先鋒',
          bio: 'Pioneering Hong Kong modernist poet and novelist who co-founded "Poetry Flower" (詩朵) and "New Currents" (新思潮); author of "The Gate of Earth" (地的門) and "Heaven Dances Beneath Our Feet".',
          bioZh: '香港現代主義文學重要推手，五十年代創辦《詩朵》《新思潮》《好望角》等刊物，著有《地的門》《戲鯨的風》《天堂舞哉足下》，以冷峻實驗語言開拓香港現代詩境。',
          knowledge: 'Kun Nan (Shum Kwan-nam) spearheaded Hong Kong’s 1950s–60s modernist movement through magazines like Poetry Flower and New Currents, fusing existential urban imagery with avant-garde syntax.',
          knowledgeZh: '崑南原名岑崑南，與王無邪、葉維廉等推動五十年代香港現代主義浪潮，並創辦多份前衛文學刊物；其長篇小說《地的門》與詩集《戲鯨的風》《天堂舞哉足下》是香港現代文學里程碑。',
          geo: { lat: 22.2793, lon: 114.1628, place: 'Hong Kong', placeZh: '香港' },
          color: '#38bdf8', secondary: '#fbbf24',
          stats: [4, 5, 5, 4],
          hasArt: true, spriteKey: 'kun_nan',
          voicePitch: 0.96, voiceRate: 1.0, voiceLang: 'zh-HK',
          introQuote: '推開地的門，聽香港霓虹下的現代詩聲！',
          winQuote: '天堂舞哉足下，實驗永不止息。',
          moves: {
            light: { name: 'Fountain-Pen Slash', nameZh: '鋼筆冷鋒', src: '《好望角》', poem: 'A modernist fountain pen cuts cleanly through convention.', poemZh: '鋼筆劃破墨夜，俐落冷峻。', dmg: 6, range: 106, startup: 0.05, active: 0.08, recovery: 0.11, kb: 74 },
            heavy: { name: 'Wind Playing with Whales', nameZh: '戲鯨的風', src: '《戲鯨的風》', poem: 'A swirling coat-kick unleashes electric cyan-gold currents!', poemZh: '戲鯨的風橫掃維港暮色，掀起幾何電弧！', dmg: 13, range: 128, startup: 0.14, active: 0.11, recovery: 0.22, kb: 218 },
            special: { name: 'Poetry Flower Prism', nameZh: '詩朵折光', src: '《詩朵》', poem: 'Avant-garde verses fracture into neon geometric beams!', poemZh: '《詩朵》新聲化作霓虹稜鏡激射而出！', spType: 'fast_proj', dmg: 12, color: '#38bdf8', glyph: '朵' },
            special2: { name: 'Cape of Good Hope', nameZh: '好望角破浪', src: '《好望角》', poem: 'A column of golden neon light rises from rain-slicked tram rails!', poemZh: '雨夜電車軌昇起《好望角》金藍光柱！', spType: 'antiair_pillar', dmg: 13, color: '#fbbf24', glyph: '角' },
            super: { name: 'Gate of Earth · Heaven Dances', nameZh: '地的門・天堂舞哉足下', src: '《地的門》／《天堂舞哉足下》', poem: 'Step through the Gate of Earth where modernist Hong Kong dances beneath neon prisms!', poemZh: '推開《地的門》，霓虹幾何與現代詩魂在《天堂舞哉足下》破界綻放！', superType: 'kun_nan_gate_of_earth', dmg: 22, color: '#38bdf8' }
          },
          stage: {
            id: 'kun_nan_hk_1960s_tramway_twilight', name: '1960S HK TRAMWAY & MODERNIST CAFE', nameZh: '香港六十年代電車街・摩登茶室',
            region: 'hk', hasArt: true, poet: 'KUN NAN 崑南',
            sky: ['#0f172a', '#1e3a8a', '#f472b6'], accent: '#38bdf8', floorCol: '#334155',
            gimmickId: 'harbour', gimmick: 'MODERNIST HK · 地的門霓虹',
            lore: 'A rain-slicked 1960s Hong Kong tramway and glowing corner cafe where Kun Nan and young modernists forged a new literary era.',
            loreZh: '六十年代雨後微光的香港電車街與轉角摩登茶室，霓虹倒映石路，見證香港現代主義文學誕生。'
          }
        }
      ]
    });
  }
})();
