/* ============================================================================
   THE KING OF POETS — ROAD TO 700 EXPANSION PACK B01 (600 POETS MILESTONE!)
   新增 12 位中外古今殿堂級詩人（全遊戲突破 600 位；免改 data.js 與 engine.js）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬大絕與必殺特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 岳飛大絕：怒髮衝冠・滿江紅（烈焰槍氣血浪）
    window.KOP_VFX.registerSuper('yue_fei_river_red', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#dc2626', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (40 + k * 34), y: 210 + (k % 4) * 70,
            vx: (660 + k * 32) * dir, vy: (k % 2 ? 14 : -14),
            dmg: 5, r: 20, color: k % 2 ? '#dc2626' : '#f59e0b', glyph: '忠', owner: f, life: 2.0, spin: 20, moveObj: sm
          });
        }
        closeHit(18, -440);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(220, 38, 38, ${0.34 * p})`);
        grad.addColorStop(1, `rgba(245, 158, 11, ${0.14 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
        ctx.strokeStyle = `rgba(254, 202, 202, ${0.85 * p})`;
        ctx.lineWidth = 5 * p;
        ctx.beginPath();
        ctx.moveTo(0, FLOOR - 110);
        for (let x = 0; x <= W; x += 44) {
          ctx.lineTo(x, FLOOR - 110 - Math.sin(x * 0.02 + superFX.t * 6) * 42);
        }
        ctx.stroke();
      }
    });

    // 黃霑大絕：滄海一聲笑・獅子山下（豪情金波與香江霓虹浪）
    window.KOP_VFX.registerSuper('wong_jim_harbour_roar', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#f59e0b', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'swarm', x: f.x + dir * (36 + k * 32), y: 220 + (k % 4) * 68,
            vx: (630 + k * 30) * dir, vy: (k % 2 ? 1 : -1) * 38,
            dmg: 5, r: 20, color: k % 2 ? '#f59e0b' : '#ec4899', glyph: '笑', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(17, -430);
      },
      draw({ ctx, superFX, p, W }) {
        ctx.strokeStyle = `rgba(245, 158, 11, ${0.82 * p})`;
        ctx.lineWidth = 5 * p;
        for (let r = 0; r < 2; r++) {
          ctx.beginPath();
          ctx.arc(W * 0.5, 250, 75 + r * 48 + Math.sin(superFX.t * 5 + r) * 14, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    });

    // 馬洛大絕：浮士德煉金星火（伊麗莎白赤炎劍陣）
    window.KOP_VFX.registerSuper('marlowe_faustus_flame', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#ef4444', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (34 + k * 34), y: 215 + (k % 4) * 72,
            vx: (640 + k * 28) * dir, vy: (k % 2 ? 18 : -18),
            dmg: 5, r: 19, color: k % 2 ? '#ef4444' : '#f97316', glyph: '焰', owner: f, life: 2.0, spin: 22, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createRadialGradient(W * 0.5, 240, 20, W * 0.5, 240, 250);
        grad.addColorStop(0, `rgba(249, 115, 22, ${0.38 * p})`);
        grad.addColorStop(1, `rgba(239, 68, 68, ${0.12 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 100, W, FLOOR - 100);
      }
    });

    // 科恩專屬必殺：秘密和弦・哈利路亞（金光三連音弦波）
    window.KOP_VFX.registerSpecial('cohen_hallelujah_chord', ({ base, f, m, projectiles, spawnPopup }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#fbbf24', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (44 + idx * 18), y: f.y - 110 + k * 26,
              vx: (610 + idx * 28) * f.facing, vy: k * 16,
              dmg: Math.ceil(m.dmg * 0.45), r: 18, color: idx === 1 ? '#fef08a' : '#f59e0b',
              glyph: m.glyph || '弦', owner: f, life: 1.8, spin: 14, moveObj: m
            });
          });
        }
      })
    );
  }

  // ── 12 位中外古今殿堂級詩人資料（Road to 700 · Batch 01）────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      packId: 'road700-b01',
      enabled: true,
      poets: [
        // 1. 王之渙
        {
          id: 'wang_zhihuan',
          name: 'WANG ZHIHUAN',
          fullName: 'WANG ZHIHUAN 王之渙',
          nameZh: '王之渙',
          country: 'CHINA (HIGH TANG)',
          flag: '🇨🇳',
          years: '688–742',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'FRONTIER QUATRAIN KING · 盛唐絕句之王',
          style: 'HIGH TANG FRONTIER VERSE',
          accentCol: '#2563eb',
          geo: { lat: 34.86, lon: 110.29, placeZh: '晉陽・蒲州（鸛雀樓）', birth: 688, death: 742 },
          faction: { primary: '盛唐邊塞詩派', secondary: '絕句聖手' },
          bioZh: '字季凌，盛唐著名詩人，豪爽善擊劍，與高適、王昌齡齊名。雖傳世僅存六首絕句，卻首首皆為千古絕唱——〈登鸛雀樓〉氣勢磅礴、〈涼州詞〉蒼涼壯闊，被譽為盛唐絕句壓卷之作，旗亭畫壁典故更流傳千載。',
          bio: 'A swashbuckling High Tang poet whose surviving oeuvre numbers only six quatrains—yet two of them, "Climbing Stork Tower" and "Liangzhou Song," stand among the most famous and grandest poems in all of Chinese literature.',
          knowledgeZh: '唐代「旗亭畫壁」佳話記載：王之渙、王昌齡、高適三人在酒樓賭唱，最美歌妓開口唱出「黃河遠上白雲間」，令王之渙大笑奪魁。',
          knowledge: 'In the famous "Wineshop Wall Contest," Wang Zhihuan triumphed over Wang Changling and Gao Shi when the finest singer chose his "Liangzhou Song."',
          quote: {
            quoteZh: '欲窮千里目，更上一層樓。',
            quoteEn: 'To gaze a thousand miles farther, climb one story higher.',
            source: '〈登鸛雀樓〉',
            langNote: '盛唐五言絕句'
          },
          moves: {
            light:    { nameZh: '白日依山盡', name: 'Sunset Behind the Peaks', src: '〈登鸛雀樓〉', poemZh: '白日依山盡，黃河入海流。', poem: 'The bright sun sinks behind the mountains; the Yellow River flows into the sea.' },
            heavy:    { nameZh: '孤城萬仞山', name: 'Lone Citadel Amid Ten-Thousand Peaks', src: '〈涼州詞〉', poemZh: '黃河遠上白雲間，一片孤城萬仞山。', poem: 'The Yellow River rises far into white clouds; a lone fortress stands amid towering peaks.' },
            special:  { nameZh: '羌笛怨楊柳', name: 'Qiang Flute Willow Wind', src: '〈涼州詞〉', poemZh: '羌笛何須怨楊柳，春風不度玉門關。', poem: 'Why should the Qiang flute lament the willows? Spring winds never cross Yumen Pass.', spType: 'fast_proj', glyph: '笛' },
            special2: { nameZh: '更上一層樓', name: 'Climb One Story Higher', src: '〈登鸛雀樓〉', poemZh: '欲窮千里目，更上一層樓。', poem: 'To see a thousand miles farther, ascend another floor.', spType: 'antiair_pillar', glyph: '樓' },
            super:    { nameZh: '黃河入海・千古壓卷', name: 'Yellow River Into the Sea', src: '〈登鸛雀樓〉〈涼州詞〉', poemZh: '白日依山盡，黃河入海流。欲窮千里目，更上一層樓！', poem: 'The sun sinks, the Yellow River rushes to the sea—climb higher to command a thousand miles!', superType: 'global_echo' }
          },
          stage: {
            id: 'wang_zhihuan_stork_tower',
            name: 'PUZHOU · STORK TOWER SUNSET TERRACE',
            nameZh: '蒲州・鸛雀樓落日黃河臺',
            region: 'china',
            hasArt: true,
            lore: 'Golden sunset terrace atop Tang-era Stork Tower overlooking the sweeping Yellow River.',
            loreZh: '山西蒲州盛唐鸛雀樓高臺，俯瞰白日依山、黃河奔流與盤旋白鶴。'
          }
        },

        // 2. 秦觀
        {
          id: 'qin_guan',
          name: 'QIN GUAN',
          fullName: 'QIN GUAN 秦觀',
          nameZh: '秦觀',
          country: 'CHINA (NORTHERN SONG)',
          flag: '🇨🇳',
          years: '1049–1100',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'WANYUE CI MASTER · 蘇門婉約詞宗',
          style: 'DELICATE NORTHERN SONG CI',
          accentCol: '#14b8a6',
          geo: { lat: 32.78, lon: 119.44, placeZh: '高郵（江蘇）・開封', birth: 1049, death: 1100 },
          faction: { primary: '宋代婉約詞派', secondary: '蘇門四學士' },
          bioZh: '字少游，號淮海居士，北宋「蘇門四學士」之一，婉約詞派一代宗師。其詞情韻兼勝、清麗纏綿，既能寫〈鵲橋仙〉「兩情若是久長時，又豈在朝朝暮暮」的超脫高華，亦有〈踏莎行〉「霧失樓台，月迷津渡」的淒迷深致。',
          bio: 'Courtesied Shaoyou and one of the Four Scholars of Su Shi’s circle, Qin Guan was the premier master of delicate Northern Song ci lyrics. His "Magpie Bridge Immortal" redefined romantic devotion in Chinese literary history.',
          knowledgeZh: '蘇軾極為欣賞秦觀，曾把秦觀〈踏莎行〉中「郴江幸自繞郴山，為誰流下瀟湘去」二句親筆題於扇面，並歎「少游已矣，雖萬人何贖」。',
          knowledge: 'Su Shi cherished Qin Guan’s lines on the Chen River so deeply that he inscribed them onto his own folding fan.',
          quote: {
            quoteZh: '兩情若是久長時，又豈在朝朝暮暮。',
            quoteEn: 'If love between two hearts lasts forever, why must they stay together night and day?',
            source: '〈鵲橋仙·纖雲弄巧〉',
            langNote: '北宋詞／淮海居士長短句'
          },
          moves: {
            light:    { nameZh: '纖雲弄巧', name: 'Silken Clouds Weaving Art', src: '〈鵲橋仙〉', poemZh: '纖雲弄巧，飛星傳恨，銀漢迢迢暗度。', poem: 'Delicate clouds weave patterns; shooting stars carry longing across the Milky Way.' },
            heavy:    { nameZh: '霧失樓台', name: 'Towers Lost in Mist', src: '〈踏莎行〉', poemZh: '霧失樓台，月迷津渡，桃源望斷無尋處。', poem: 'Mist conceals the pavilions, moonlight dims the ferry crossing.' },
            special:  { nameZh: '飛星傳恨', name: 'Shooting Star Message', src: '〈鵲橋仙〉', poemZh: '飛星傳恨，銀漢迢迢暗度。', poem: 'Shooting stars carry longing silently across the Silver River.', spType: 'fast_proj', glyph: '星' },
            special2: { nameZh: '金風玉露一相逢', name: 'Autumn Wind Meets Jade Dew', src: '〈鵲橋仙〉', poemZh: '金風玉露一相逢，便勝卻人間無數。', poem: 'When autumn wind meets jade dew, it surpasses countless earthly meetings.', spType: 'antiair_pillar', glyph: '露' },
            super:    { nameZh: '鵲橋仙・銀漢長情', name: 'Magpie Bridge Immortal', src: '〈鵲橋仙〉', poemZh: '兩情若是久長時，又豈在朝朝暮暮！', poem: 'If love endures through eternity, why need morning and evening side by side!', superType: 'global_echo' }
          },
          stage: {
            id: 'qin_guan_magpie_bridge',
            name: 'SILVER RIVER · MAGPIE BRIDGE PAVILION',
            nameZh: '銀漢・星雲鵲橋月臺',
            region: 'china',
            hasArt: true,
            lore: 'Starlit Song-dynasty stone bridge spanning a luminous Milky Way river under circling silver magpies.',
            loreZh: '北宋星夜銀河石拱鵲橋、玉露飛星與滿天銀鵲。'
          }
        },

        // 3. 岳飛
        {
          id: 'yue_fei',
          name: 'YUE FEI',
          fullName: 'YUE FEI 岳飛',
          nameZh: '岳飛',
          country: 'CHINA (SOUTHERN SONG)',
          flag: '🇨🇳',
          years: '1103–1142',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'PATRIOTIC WARRIOR POET · 精忠武穆詞將',
          style: 'HEROIC MARTIAL SONG CI',
          accentCol: '#dc2626',
          geo: { lat: 35.91, lon: 114.36, placeZh: '相州湯陰（河南）・朱仙鎮', birth: 1103, death: 1142 },
          faction: { primary: '宋代豪放詞派', secondary: '忠義將帥詩人' },
          bioZh: '字鵬舉，南宋抗金名將、軍事家與愛國詞人，諡武穆。雖一生戎馬倥傯，卻文武兼備、書法雄健。一闋〈滿江紅·寫懷〉「怒髮衝冠，憑欄處、瀟瀟雨歇」氣吞山河、熱血沸騰，另一首〈小重山〉則蒼涼沉鬱，堪稱千古英雄詞絕響。',
          bio: 'Courtesied Pengju, Yue Fei was the Southern Song Dynasty’s legendary patriotic general and martial poet. His immortal lyric "Man Jiang Hong" ("The Whole River Red") thunders with indomitable resolve to recover lost homelands.',
          knowledgeZh: '除豪壯的〈滿江紅〉外，岳飛〈小重山〉寫「欲將心事付瑤琴，知音少，弦斷有誰聽」，流露出孤忠難訴的深沉悲慨。',
          knowledge: 'Beyond the fiery "Man Jiang Hong," Yue Fei’s gentler lyric "Xiao Chong Shan" laments having no kindred spirit to hear his zither.',
          quote: {
            quoteZh: '莫等閒、白了少年頭，空悲切。',
            quoteEn: 'Do not idle away until youth’s hair turns white, leaving only vain regret.',
            source: '〈滿江紅·寫懷〉',
            langNote: '南宋豪放詞'
          },
          moves: {
            light:    { nameZh: '抬望眼・仰天長嘯', name: 'Roar Toward the Heavens', src: '〈滿江紅〉', poemZh: '抬望眼，仰天長嘯，壯懷激烈。', poem: 'Raising my gaze to the sky, I roar with fierce heroic resolve.' },
            heavy:    { nameZh: '駕長車・踏破賀蘭山缺', name: 'Chariot Breaking Helan Pass', src: '〈滿江紅〉', poemZh: '駕長車，踏破賀蘭山缺。', poem: 'Driving war chariots to shatter the passes of Mount Helan.' },
            special:  { nameZh: '三十功名塵與土', name: 'Thirty Years Dust & Earth', src: '〈滿江紅〉', poemZh: '三十功名塵與土，八千里路雲和月。', poem: 'Thirty years of fame are dust and earth; eight thousand miles marched beneath clouds and moon.', spType: 'fast_proj', glyph: '槍' },
            special2: { nameZh: '弦斷有誰聽', name: 'Broken Zither Chord', src: '〈小重山〉', poemZh: '欲將心事付瑤琴。知音少，弦斷有誰聽。', poem: 'Longing to entrust my heart to the zither—few understand, and if a string snaps, who listens?', spType: 'antiair_pillar', glyph: '岳' },
            super:    { nameZh: '怒髮衝冠・滿江紅', name: 'The Whole River Red', src: '〈滿江紅·寫懷〉', poemZh: '怒髮衝冠，憑欄處、瀟瀟雨歇！待從頭、收拾舊山河，朝天闕！', poem: 'Hair bristling in wrath against my helmet—let us reclaim our homeland and report to the throne!', superType: 'yue_fei_river_red' }
          },
          stage: {
            id: 'yue_fei_zhu_xian_battlement',
            name: 'ZHUXIAN TOWN · CRIMSON BATTLEMENT',
            nameZh: '朱仙鎮・怒髮衝冠古戰臺',
            region: 'china',
            hasArt: true,
            lore: 'Stormy Southern Song fortress ramparts at Zhuxian Town lit by burning iron braziers.',
            loreZh: '南宋朱仙鎮抗金古戰臺，赤雲壓城、旌旗獵獵與鐵盆烈火。'
          }
        },

        // 4. 黃霑
        {
          id: 'wong_jim',
          name: 'WONG JIM',
          fullName: 'WONG JIM 黃霑',
          nameZh: '黃霑',
          country: 'HONG KONG',
          flag: '🇭🇰',
          years: '1941–2004',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'HK LYRIC TITAN · 香港樂壇鬼才詞聖',
          style: 'CANTOPOP POETIC LYRICS',
          accentCol: '#f59e0b',
          geo: { lat: 22.32, lon: 114.17, placeZh: '香港・獅子山下', birth: 1941, death: 2004 },
          faction: { primary: '香港文學與詞壇', secondary: '粵語流行詞宗' },
          bioZh: '原名黃湛森，人稱「霑叔」，香港詞壇「四大才子」之一與粵語流行曲奠基巨匠。一生創作逾二千首歌詞，豪情與市井人情並舉：〈獅子山下〉凝聚香港精神，〈滄海一聲笑〉、〈上海灘〉、〈男兒當自強〉、〈倩女幽魂〉皆成華語文化共同記憶。',
          bio: 'Born Wong Cham-sum and affectionately known as "Uncle Jim," James Wong was Hong Kong’s legendary lyricist and cultural polymath. His 2,000+ lyrics—including "Below the Lion Rock" and "A Laughter in the Sea"—defined the poetic soul of Cantopop.',
          knowledgeZh: '〈滄海一聲笑〉曲詞皆出黃霑手筆，靈感取自《禮記》「大樂必易」，全曲僅用中國傳統五聲音階「宮商角徵羽」下行而成，豪邁絕倫。',
          knowledge: 'Wong Jim wrote both music and lyrics for "A Laughter in the Sea" using a descending pentatonic scale inspired by the Book of Rites.',
          quote: {
            quoteZh: '放開彼此心中矛盾，理想一起去追。',
            quoteEn: 'Let go of the differences in our hearts, and chase our shared dreams together.',
            source: '〈獅子山下〉',
            langNote: '香港粵語經典詞作'
          },
          moves: {
            light:    { nameZh: '同舟共濟・獅子山下', name: 'In the Same Boat', src: '〈獅子山下〉', poemZh: '我哋大家在獅子山下相遇上，總算是歡笑多於唏噓。', poem: 'All of us meeting beneath Lion Rock—more laughter than sighs.' },
            heavy:    { nameZh: '浪奔浪流・上海灘', name: 'Surging Waves of Shanghai', src: '〈上海灘〉', poemZh: '浪奔，浪流，萬里滔滔江水永不休。', poem: 'Waves rush and roll—ten thousand miles of river never cease.' },
            special:  { nameZh: '清風笑・竟惹寂寥', name: 'Breeze Laughing at Solitude', src: '〈滄海一聲笑〉', poemZh: '清風笑，竟惹寂寥，豪情還剩了一襟晚照。', poem: 'The clear breeze laughs, leaving only heroic spirit wrapped in evening glow.', spType: 'fast_proj', glyph: '笑' },
            special2: { nameZh: '胸襟百千丈・眼光萬里長', name: 'Heart of Ten Thousand Spans', src: '〈男兒當自強〉', poemZh: '傲氣面對萬重浪，熱血像那紅日光。', poem: 'Facing ten thousand waves with pride, warm blood blazing like the red sun.', spType: 'antiair_pillar', glyph: '豪' },
            super:    { nameZh: '滄海一聲笑・獅子山下', name: 'Laughter Across the Sea', src: '〈滄海一聲笑〉〈獅子山下〉', poemZh: '滄海一聲笑，滔滔兩岸潮，浮沉隨浪只記今朝！', poem: 'One grand laugh across the surging sea—remember only the spirit of today!', superType: 'wong_jim_harbour_roar' }
          },
          stage: {
            id: 'wong_jim_victoria_harbour',
            name: 'HONG KONG · LION ROCK & HARBOUR PIER',
            nameZh: '香江・獅子山下霓虹碼頭',
            region: 'china',
            hasArt: true,
            lore: '1980s Hong Kong twilight promenade along Victoria Harbour glowing beneath Lion Rock.',
            loreZh: '八十年代香港維港霓虹暮色碼頭、碧波倒影與獅子山巍峨輪廓。'
          }
        },

        // 5. 藤原定家
        {
          id: 'fujiwara_no_teika',
          name: 'FUJIWARA NO TEIKA',
          fullName: 'FUJIWARA NO TEIKA 藤原定家',
          nameZh: '藤原定家',
          country: 'JAPAN',
          flag: '🇯🇵',
          years: '1162–1241',
          region: 'asia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'WAKA GRANDMASTER · 小倉百人一首宗師',
          style: 'CLASSICAL JAPANESE WAKA',
          accentCol: '#4338ca',
          geo: { lat: 35.02, lon: 135.67, placeZh: '京都・小倉山（日本）', birth: 1162, death: 1241 },
          faction: { primary: '日本和歌經典', secondary: '幽玄有心派' },
          bioZh: '日本鎌倉時代最偉大的和歌詩人、歌論家與文獻學者，主編《新古今和歌集》並選定家喻戶曉的《小倉百人一首》。他提倡「有心體」與華麗深遠的「妖豔幽玄」美學，以「花も紅葉もなかりけり」開啟中世侘寂審美新境。',
          bio: 'Japan’s supreme medieval waka poet, critic, and compiler of the iconic "Ogura Hyakunin Isshu" (One Hundred Poets, One Poem Each) and "Shin Kokinshu." Teika elevated classical court poetry to heights of ethereal depth (yūgen).',
          knowledgeZh: '藤原定家於京都小倉山莊屏風題寫百首和歌，成為後世日本新年歌牌遊戲「小倉百人一首」的典範藍本。',
          knowledge: 'Teika’s selection of 100 poems for sliding screens at his Mount Ogura villa became Japan’s beloved "Hyakunin Isshu" poetry card canon.',
          quote: {
            quoteZh: '放眼望去，既無春花亦無紅葉，唯餘浦邊茅屋暮秋色。',
            quoteEn: 'Gazing far out—neither cherry blossoms nor scarlet maple leaves, only a thatched hut by the bay in autumn dusk.',
            source: '《新古今和歌集》秋上',
            langNote: '日本古典和歌（31音短歌）'
          },
          moves: {
            light:    { nameZh: '春夢浮橋', name: 'Floating Bridge of Spring Dreams', src: '《新古今和歌集》', poemZh: '春の夜の夢の浮橋とだえして、峰にわかるる横雲の空。', poem: 'The floating bridge of a spring night’s dream breaks off as clouds drift apart from the peak.' },
            heavy:    { nameZh: '小倉紅葉箋', name: 'Ogura Maple Poem Card', src: '《小倉百人一首》', poemZh: '來ぬ人をまつほの浦の夕なぎに、燒くや藻塩の身もこがれつつ。', poem: 'Waiting for one who does not come, burning like salt-kelp fires in evening calm.' },
            special:  { nameZh: '百人一首歌牌斬', name: 'Hyakunin Isshu Karuta Slash', src: '《小倉百人一首》', poemZh: '百代歌魂，化作流光和歌飛箋！', poem: 'A hundred classic voices flashing like luminous poem cards!', spType: 'fast_proj', glyph: '歌' },
            special2: { nameZh: '幽玄秋夕柱', name: 'Yūgen Autumn Dusk Pillar', src: '《新古今和歌集》', poemZh: '見渡せば花も紅葉もなかりけり、浦の苫屋の秋の夕暮。', poem: 'Neither blossoms nor crimson leaves—only autumn twilight by the shore.', spType: 'antiair_pillar', glyph: '玄' },
            super:    { nameZh: '新古今・小倉百人一首', name: 'Ogura One Hundred Poets', src: '《小倉百人一首》', poemZh: '千年和歌雲集小倉山莊，幽玄有心照徹秋空！', poem: 'A millennium of waka converges over Mount Ogura in luminous yūgen!', superType: 'global_echo' }
          },
          stage: {
            id: 'teika_ogura_maple_villa',
            name: 'MOUNT OGURA · MAPLE WAKA VILLA',
            nameZh: '小倉山・紅葉百人一首亭',
            region: 'asia',
            hasArt: true,
            lore: 'Serene medieval Kyoto mountain villa on Mount Ogura framed by blazing crimson maples.',
            loreZh: '日本京都小倉山莊深秋紅葉庭院、紙燈與嵐山霧嵐。'
          }
        },

        // 6. 金子美鈴
        {
          id: 'kaneko_misuzu',
          name: 'KANEKO MISUZU',
          fullName: 'KANEKO MISUZU 金子美鈴',
          nameZh: '金子美鈴',
          country: 'JAPAN',
          flag: '🇯🇵',
          years: '1903–1930',
          region: 'asia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'LUMINOUS NURSERY POET · 向陽童謠銀鈴詩魂',
          style: 'TAISHO CHILDREN’S LYRIC',
          accentCol: '#3b82f6',
          geo: { lat: 34.39, lon: 131.20, placeZh: '山口縣仙崎（日本）', birth: 1903, death: 1930 },
          faction: { primary: '日本現代抒情詩', secondary: '童謠自然詩派' },
          bioZh: '日本大正至昭和初期傳奇童謠女詩人，生於山口縣漁港仙崎。她以澄澈慈悲的眼睛凝視飛鳥、海魚、露珠與塵埃，寫下五百餘首晶瑩童詩。逝後手稿塵封半世紀方重見天日，〈我與小鳥和鈴鐺〉「大家都不同，大家都很好」成為日本國民必讀名句。',
          bio: 'A luminous Taishō-era Japanese children’s poet from the coastal town of Senzaki whose 512 rediscovered poems radiate boundless empathy for every creature. Her refrain "We are all different, and all wonderful" is cherished across Japan.',
          knowledgeZh: '金子美鈴遺稿在逝世五十多年後由詩人矢崎節夫奇蹟尋回；2011 年東日本大地震後，她的〈是回聲嗎？〉成為撫慰全日本國民的公益詩篇。',
          knowledge: 'Rediscovered half a century after her death, her poem "Are You an Echo?" comforted all of Japan after the 2011 earthquake.',
          quote: {
            quoteZh: '鈴鐺、小鳥、還有我，大家都不同，大家都很好。',
            quoteEn: 'The bell, the little bird, and I—all different, and all wonderful.',
            source: '〈我與小鳥和鈴鐺 私と小鳥と鈴と〉',
            langNote: '日本大正童謠詩'
          },
          moves: {
            light:    { nameZh: '向著明亮那方', name: 'Toward the Bright Side', src: '〈向著明亮那方〉', poemZh: '向著明亮那方，哪怕只有一片葉子，也要向著陽光灑落的方向。', poem: 'Toward the bright side—even a single leaf turns toward the falling sunlight.' },
            heavy:    { nameZh: '大漁・海面銀光', name: 'Big Catch Silver Tide', src: '〈大漁〉', poemZh: '朝霞裡漁港歡呼豐收，海底卻為數萬沙丁魚舉行葬禮。', poem: 'At dawn the harbor cheers a great catch, while beneath the sea sardines mourn.' },
            special:  { nameZh: '小鳥與銀鈴迴響', name: 'Bird & Silver Bell Chime', src: '〈我與小鳥和鈴鐺〉', poemZh: '我展開雙臂也飛不上天空，會飛的小鳥卻不能像我奔跑。', poem: 'I cannot fly though I spread my arms, yet the bird cannot run upon the ground.', spType: 'fast_proj', glyph: '鈴' },
            special2: { nameZh: '積雪溫柔光幕', name: 'Gentle Layers of Snow', src: '〈積雪〉', poemZh: '上面的雪一定很冷吧，下面的雪一定很重吧，中間的雪一定很孤單吧。', poem: 'The top snow must be cold, the bottom snow heavy, the middle snow lonely.', spType: 'antiair_pillar', glyph: '光' },
            super:    { nameZh: '大家都不同，大家都很好', name: 'All Different, All Wonderful', src: '〈我與小鳥和鈴鐺〉', poemZh: '鈴鐺、小鳥、還有我——大家都不同，大家都很好！', poem: 'The bell, the bird, and I—every single one different, every single one wonderful!', superType: 'global_echo' }
          },
          stage: {
            id: 'kaneko_senzaki_coast',
            name: 'SENZAKI · MORNING BELL HARBOR',
            nameZh: '仙崎・向陽海港銀鈴階',
            region: 'asia',
            hasArt: true,
            lore: 'Sunlit 1920s coastal harbor promenade in Senzaki overlooking sparkling morning waves.',
            loreZh: '日本山口縣仙崎漁港晨光石堤、木造漁船與飛鳥朝陽海灣。'
          }
        },

        // 7. 魯德亞德·吉卜林
        {
          id: 'rudyard_kipling',
          name: 'RUDYARD KIPLING',
          fullName: 'RUDYARD KIPLING 魯德亞德·吉卜林',
          nameZh: '魯德亞德·吉卜林',
          country: 'UNITED KINGDOM',
          flag: '🇬🇧',
          years: '1865–1936',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'NOBEL BALLAD MASTER · 1907 諾貝爾桂冠詩人',
          style: 'VICTORIAN BALLAD & STOIC VERSE',
          accentCol: '#b45309',
          geo: { lat: 50.99, lon: 0.36, placeZh: '孟買・薩塞克斯（英國）', birth: 1865, death: 1936 },
          faction: { primary: '諾貝爾文學獎得主', secondary: '英語經典格律詩' },
          bioZh: '英國首位諾貝爾文學獎得主（1907 年），也是迄今最年輕的獲獎作家之一。其詩作節奏鏗鏘如行軍鼓點、語言精煉有力，名篇〈如果〉（If—）屢次獲選英國最受喜愛詩歌榜首，〈曼德勒〉與〈退場讚美詩〉同樣傳誦英語世界。',
          bio: 'The first English-language recipient of the Nobel Prize in Literature (1907) and still its youngest laureate. Rudyard Kipling’s rhythmic ballads and stoic masterpiece "If—" remain among the most memorized verses in English.',
          knowledgeZh: '溫布頓網球錦標賽中央球場球員通道上方，至今鐫刻著吉卜林〈如果〉的名句：「若你能遇見勝利與災難，並同等看待這兩個騙子」。',
          knowledge: 'Lines from Kipling’s "If—"—"If you can meet with Triumph and Disaster / And treat those two impostors just the same"—are inscribed above Wimbledon’s Centre Court.',
          quote: {
            quoteZh: '如果周圍的人都失去理智並歸咎於你，而你仍能保持冷靜……',
            quoteEn: 'If you can keep your head when all about you are losing theirs and blaming it on you...',
            source: '〈如果 If—〉',
            langNote: '英國諾貝爾文學獎（1907）'
          },
          moves: {
            light:    { nameZh: '銅杖堅定步', name: 'Steady Cane Tempo', src: '〈如果 If—〉', poemZh: '若你能等待，且不因等待而疲倦。', poem: 'If you can wait and not be tired by waiting.' },
            heavy:    { nameZh: '曼德勒曉雷', name: 'Dawn Thunder of Mandalay', src: '〈曼德勒〉', poemZh: '黎明如雷霆般越過海灣而來。', poem: 'An’ the dawn comes up like thunder outer China ’crost the Bay!' },
            special:  { nameZh: '勝利與災難雙重刃', name: 'Triumph & Disaster Impostors', src: '〈如果 If—〉', poemZh: '同等看待勝利與災難這兩個騙子。', poem: 'Meet with Triumph and Disaster and treat those two impostors just the same.', spType: 'fast_proj', glyph: '志' },
            special2: { nameZh: '無情六十秒', name: 'Unforgiving Minute', src: '〈如果 If—〉', poemZh: '以六十秒的全力奔跑，填滿每一分鐘。', poem: 'Fill the unforgiving minute with sixty seconds’ worth of distance run.', spType: 'antiair_pillar', glyph: '時' },
            super:    { nameZh: '如果（If—）・大地皆歸你所有', name: 'If— Yours Is the Earth', src: '〈如果 If—〉', poemZh: '那麼整個大地以及其中的一切都將屬於你！', poem: 'Yours is the Earth and everything that’s in it!', superType: 'global_echo' }
          },
          stage: {
            id: 'kipling_sussex_downs',
            name: 'SUSSEX · BATEMAN’S SUNSET GARDEN',
            nameZh: '薩塞克斯・巴特曼莊園日暮丘陵',
            region: 'europe',
            hasArt: true,
            lore: 'Jacobean limestone manor garden of Bateman’s overlooking the golden Sussex Downs.',
            loreZh: '英國薩塞克斯巴特曼石砌莊園日暮花園、古石拱門與起伏青丘。'
          }
        },

        // 8. 薩爾瓦托雷·誇西莫多
        {
          id: 'salvatore_quasimodo',
          name: 'SALVATORE QUASIMODO',
          fullName: 'SALVATORE QUASIMODO 薩爾瓦托雷·誇西莫多',
          nameZh: '薩爾瓦托雷·誇西莫多',
          country: 'ITALY',
          flag: '🇮🇹',
          years: '1901–1968',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'NOBEL HERMETIC POET · 1959 諾獎隱逸詩匠',
          style: 'ITALIAN HERMETICISM',
          accentCol: '#6366f1',
          geo: { lat: 36.86, lon: 14.76, placeZh: '莫迪卡（西西里）・米蘭', birth: 1901, death: 1968 },
          faction: { primary: '諾貝爾文學獎得主', secondary: '意大利隱逸派' },
          bioZh: '1959 年諾貝爾文學獎得主，與翁加雷蒂、蒙塔萊並稱意大利「隱逸派」三巨頭。生於西西里莫迪卡，早期詩風極度凝練、如刀刻陽光，僅三行的〈轉瞬之間已是黃昏〉成為二十世紀世界詩壇最著名的極短詩之一；戰後轉向厚重人道關懷。',
          bio: 'Winner of the 1959 Nobel Prize in Literature and a pillar of Italian Hermeticism alongside Ungaretti and Montale. Born in Sicily, Salvatore Quasimodo distilled human solitude and light into crystalline lines like "And Suddenly It’s Evening."',
          knowledgeZh: '誇西莫多僅三行二十餘字的〈轉瞬之間已是黃昏〉（Ed è subito sera）被譽為二十世紀意象最精煉的現代詩代表作。',
          knowledge: 'His three-line poem "Ed è subito sera" ("And suddenly it’s evening") is one of the most celebrated minimalist masterpieces of modern European poetry.',
          quote: {
            quoteZh: '每個人都孤獨地站在大地的核心，被一束陽光刺穿：轉瞬之間已是黃昏。',
            quoteEn: 'Everyone stands alone on the heart of the earth, pierced by a ray of sun: and suddenly it’s evening.',
            source: '〈轉瞬之間已是黃昏 Ed è subito sera〉',
            langNote: '意大利隱逸派／1959 諾獎'
          },
          moves: {
            light:    { nameZh: '水與土・西西里微風', name: 'Waters and Lands', src: '《水與土》', poemZh: '風自西西里古橄欖林吹過石廊。', poem: 'Wind blows from ancient Sicilian olive groves across limestone ruins.' },
            heavy:    { nameZh: '柳枝上的豎琴', name: 'Lyres on the Willow Branches', src: '〈在柳樹的枝椏上〉', poemZh: '異族鐵蹄踩在心上，我們怎能歌唱？我們把豎琴掛在柳枝上。', poem: 'How could we sing with a foreign foot upon our heart? We hung our lyres on the willows.' },
            special:  { nameZh: '陽光刺穿孤獨', name: 'Pierced by a Ray of Sun', src: '〈轉瞬之間已是黃昏〉', poemZh: '被一束金黃陽光刺穿大地核心。', poem: 'Pierced straight through by a sudden golden ray of sunlight.', spType: 'fast_proj', glyph: '光' },
            special2: { nameZh: '沉沒的雙簧管', name: 'Sunken Oboe', src: '《沉沒的雙簧管》', poemZh: '在暮色低鳴裡喚醒失落的海島記憶。', poem: 'A sunken oboe calling forth memories of the lost Mediterranean shore.', spType: 'antiair_pillar', glyph: '暮' },
            super:    { nameZh: '轉瞬之間已是黃昏', name: 'And Suddenly It’s Evening', src: '〈轉瞬之間已是黃昏〉', poemZh: '每個人都孤獨地站在大地的核心，被一束陽光刺穿：轉瞬之間已是黃昏！', poem: 'Alone on the heart of the earth, pierced by sunlight—and suddenly it is evening!', superType: 'global_echo' }
          },
          stage: {
            id: 'quasimodo_modica_twilight',
            name: 'MODICA · SUDDEN TWILIGHT RUINS',
            nameZh: '莫迪卡・西西里瞬間黃昏古廊',
            region: 'europe',
            hasArt: true,
            lore: 'Ancient Sicilian limestone temple ruins above Modica pierced by a single sudden shaft of golden dusk light.',
            loreZh: '西西里莫迪卡古石柱遺址、百年橄欖樹與劃破紫暮的一束金光。'
          }
        },

        // 9. 奧斯卡·王爾德
        {
          id: 'oscar_wilde',
          name: 'OSCAR WILDE',
          fullName: 'OSCAR WILDE 奧斯卡·王爾德',
          nameZh: '奧斯卡·王爾德',
          country: 'IRELAND',
          flag: '🇮🇪',
          years: '1854–1900',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'AESTHETE WIT · 唯美主義毒舌才子',
          style: 'FIN-DE-SIÈCLE AESTHETIC VERSE',
          accentCol: '#10b981',
          geo: { lat: 53.35, lon: -6.26, placeZh: '都柏林・倫敦・巴黎', birth: 1854, death: 1900 },
          faction: { primary: '愛爾蘭文學傳統', secondary: '唯美主義先鋒' },
          bioZh: '愛爾蘭唯美主義領軍人物、詩人、劇作家與機智警句之王。生前以襟前綠色康乃馨與犀利反諷風靡倫敦劇壇，歷經牢獄風暴後寫出震撼人心的長詩〈雷丁監獄之歌〉，將華麗唯美昇華為深切悲憫與人性洞察。',
          bio: 'Ireland’s brilliant apostle of Aestheticism, playwright, and poet. Celebrated for his emerald carnation and razor-sharp aphorisms, Oscar Wilde poured his deepest humanity into his haunting late masterpiece, "The Ballad of Reading Gaol."',
          knowledgeZh: '王爾德名言「我們都生活在陰溝裡，但仍有人仰望星空」出自劇作《溫夫人的扇子》，而〈雷丁監獄之歌〉則是他出獄後寫下的最後一部作品。',
          knowledge: '"We are all in the gutter, but some of us are looking at the stars" comes from his play, while "The Ballad of Reading Gaol" was his poignant final work.',
          quote: {
            quoteZh: '每個人都在殺死他所愛的事物……懦夫用吻，勇士用劍。',
            quoteEn: 'Yet each man kills the thing he loves... The coward does it with a kiss, the brave man with a sword!',
            source: '〈雷丁監獄之歌 The Ballad of Reading Gaol〉',
            langNote: '愛爾蘭唯美主義詩歌'
          },
          moves: {
            light:    { nameZh: '綠康乃馨點刺', name: 'Green Carnation Flick', src: '倫敦唯美主義', poemZh: '美是天才的一種形式，甚至高於天才。', poem: 'Beauty is a form of genius—is higher, indeed, than genius.' },
            heavy:    { nameZh: '銀杖機鋒反諷', name: 'Silver Cane Epigram', src: '《道林·格雷的畫像》', poemZh: '除了誘惑之外，我什麼都能抗拒。', poem: 'I can resist everything except temptation.' },
            special:  { nameZh: '仰望星空之刃', name: 'Looking at the Stars', src: '《溫夫人的扇子》', poemZh: '我們都生活在陰溝裡，但仍有人仰望星空。', poem: 'We are all in the gutter, but some of us are looking at the stars.', spType: 'fast_proj', glyph: '星' },
            special2: { nameZh: '夜鶯與玫瑰', name: 'Nightingale & Crimson Rose', src: '《夜鶯與玫瑰》', poemZh: '以心血染紅最後一朵為愛綻放的玫瑰。', poem: 'A crimson rose dyed with the songbird’s own heart’s blood.', spType: 'antiair_pillar', glyph: '玫' },
            super:    { nameZh: '雷丁監獄之歌・星辰與鐵窗', name: 'The Ballad of Reading Gaol', src: '〈雷丁監獄之歌〉', poemZh: '仰望那方被囚徒稱為天空的微小藍帳，唯美與悲憫同輝！', poem: 'Gazing upon that little tent of blue which prisoners call the sky!', superType: 'global_echo' }
          },
          stage: {
            id: 'wilde_st_james_theatre',
            name: 'LONDON · ST. JAMES EMERALD THEATRE',
            nameZh: '倫敦・聖詹姆斯劇院翡翠舞台',
            region: 'europe',
            hasArt: true,
            lore: 'Opulent Victorian St. James’s Theatre stage draped in emerald velvet and golden gaslight.',
            loreZh: '維多利亞時期倫敦聖詹姆斯劇院，翡翠絲絨幕布、鍍金包廂與煤氣腳燈。'
          }
        },

        // 10. 克里斯托弗·馬洛
        {
          id: 'christopher_marlowe',
          name: 'CHRISTOPHER MARLOWE',
          fullName: 'CHRISTOPHER MARLOWE 克里斯托弗·馬洛',
          nameZh: '克里斯托弗·馬洛',
          country: 'ENGLAND',
          flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
          years: '1564–1593',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'MIGHTY LINE DUELIST · 文藝復興雄渾詩行',
          style: 'ELIZABETHAN BLANK VERSE',
          accentCol: '#e11d48',
          geo: { lat: 51.28, lon: 1.08, placeZh: '坎特伯雷・倫敦（英國）', birth: 1564, death: 1593 },
          faction: { primary: '英國文藝復興', secondary: '無韻詩開拓者' },
          bioZh: '與莎士比亞同年出生的伊麗莎白時代天才詩人與劇作家，率先將英文無韻詩（Blank Verse）鍛造出雷霆萬鈞的「雄渾詩行」（Marlowe’s Mighty Line）。代表作《浮士德博士》、《帖木兒大帝》與田園名詩〈熱情的牧羊人致愛人〉光芒萬丈，卻在 29 歲於酒館離奇遇刺身亡。',
          bio: 'Born the same year as Shakespeare, Christopher Marlowe forged English blank verse into his legendary "mighty line" in "Doctor Faustus" and "Tamburlaine," while penning the iconic pastoral "The Passionate Shepherd to His Love" before his mysterious death at 29.',
          knowledgeZh: '《浮士德博士》中讚歎海倫的名句「這就是曾讓千艘戰艦出航的容顏嗎？」（Was this the face that launched a thousand ships?）成為英語世界最膾炙人口的詩句之一。',
          knowledge: 'His line from "Doctor Faustus"—"Was this the face that launched a thousand ships?"—remains one of the most quoted verses in English.',
          quote: {
            quoteZh: '這就是曾讓千艘戰艦出航、焚毀特洛伊無頂高塔的容顏嗎？',
            quoteEn: 'Was this the face that launched a thousand ships, and burnt the topless towers of Ilium?',
            source: '《浮士德博士的悲劇 Doctor Faustus》',
            langNote: '伊麗莎白時代無韻詩'
          },
          moves: {
            light:    { nameZh: '熱情牧羊人', name: 'Passionate Shepherd', src: '〈熱情的牧羊人致愛人〉', poemZh: '來與我同住，做我的愛人，我們將遍嘗一切歡愉。', poem: 'Come live with me and be my love, and we will all the pleasures prove.' },
            heavy:    { nameZh: '帖木兒鐵騎刺', name: 'Tamburlaine’s Mighty Thrust', src: '《帖木兒大帝》', poemZh: '雄渾詩行如利劍劈開伊麗莎白夜空！', poem: 'Marlowe’s mighty line slices across the Elizabethan stage!' },
            special:  { nameZh: '千艘戰艦之光', name: 'Face That Launched a Thousand Ships', src: '《浮士德博士》', poemZh: '這就是曾讓千艘戰艦出航的容顏嗎？', poem: 'Was this the face that launched a thousand ships?', spType: 'fast_proj', glyph: '艦' },
            special2: { nameZh: '特洛伊高塔烈火', name: 'Topless Towers of Ilium', src: '《浮士德博士》', poemZh: '焚毀特洛伊無頂高塔的煉金烈焰！', poem: 'Burning the topless towers of Ilium in alchemical fire!', spType: 'antiair_pillar', glyph: '塔' },
            super:    { nameZh: '浮士德・煉金雄渾詩行', name: 'Doctor Faustus: Mighty Line', src: '《浮士德博士的悲劇》', poemZh: '星辰仍在運行，時間將至——以無盡求知點燃蒼穹！', poem: 'The stars move still, time runs—ignite the heavens with boundless ambition!', superType: 'marlowe_faustus_flame' }
          },
          stage: {
            id: 'marlowe_rose_playhouse',
            name: 'LONDON · ROSE PLAYHOUSE AT MIDNIGHT',
            nameZh: '倫敦・玫瑰劇院煉金火炬台',
            region: 'europe',
            hasArt: true,
            lore: 'Elizabethan timber stage of the Rose Playhouse lit by wall torches and glowing alchemical circle embers.',
            loreZh: '伊麗莎白時代倫敦玫瑰劇院木造舞台，火炬搖曳與浮士德煉金法陣微光。'
          }
        },

        // 11. 亞歷山大·勃洛克
        {
          id: 'alexander_blok',
          name: 'ALEXANDER BLOK',
          fullName: 'ALEXANDER BLOK 亞歷山大·勃洛克',
          nameZh: '亞歷山大·勃洛克',
          country: 'RUSSIA',
          flag: '🇷🇺',
          years: '1880–1921',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SILVER AGE SYMBOLIST · 白銀時代象徵領袖',
          style: 'RUSSIAN SYMBOLISM',
          accentCol: '#38bdf8',
          geo: { lat: 59.93, lon: 30.33, placeZh: '聖彼得堡（俄羅斯）', birth: 1880, death: 1921 },
          faction: { primary: '俄國白銀時代', secondary: '象徵主義詩派' },
          bioZh: '俄國文學「白銀時代」最耀眼的象徵主義詩歌領袖，被譽為普希金之後最具音樂魔力的俄語大詩人。從早期空靈神秘的《美婦吟》，到冷峻如電影鏡頭的〈夜、街、燈、藥房〉與史詩長詩〈十二個〉，他以風雪與音樂紀錄了整個時代的劇變。',
          bio: 'The luminous leader of Russian Silver Age Symbolism and the most musical Russian poet since Pushkin. From mystical early lyrics to the stark circularity of "Night, Street, Lamp, Pharmacy" and his revolutionary snowstorm epic "The Twelve," Alexander Blok defined an era.',
          knowledgeZh: '勃洛克八行名詩〈夜、街、燈、藥房〉寫盡命運的永恆輪迴，至今仍是聖彼得堡最常被刻在紀念碑與咖啡館牆上的詩句。',
          knowledge: 'His eight-line poem "Night, street, lamp, pharmacy" captures eternal recurrence and remains Saint Petersburg’s most iconic verse.',
          quote: {
            quoteZh: '夜、街、燈、藥房，無意義而微弱的光。',
            quoteEn: 'Night, street, lamp, pharmacy, a meaningless and dim light.',
            source: '〈夜、街、燈、藥房〉',
            langNote: '俄國白銀時代象徵主義'
          },
          moves: {
            light:    { nameZh: '夜、街、燈、藥房', name: 'Night, Street, Lamp, Pharmacy', src: '〈夜、街、燈、藥房〉', poemZh: '夜、街、燈、藥房，無意義而微弱的光。', poem: 'Night, street, lamp, pharmacy—a dim and endless cycle.' },
            heavy:    { nameZh: '涅瓦河風雪掌', name: 'Neva Blizzard Palm', src: '〈十二個〉', poemZh: '黑夜。白雪。風，風！人在風中站立不住。', poem: 'Black evening. White snow. Wind, wind! A man cannot keep his feet.' },
            special:  { nameZh: '陌生女郎幻影', name: 'The Unknown Lady', src: '〈陌生女郎〉', poemZh: '在駝鳥羽與絲綢薄霧裡，她靜靜坐於窗畔。', poem: 'Wrapped in silk and ostrich plumes, she appears through misty glass.', spType: 'fast_proj', glyph: '雪' },
            special2: { nameZh: '永恆輪迴街燈柱', name: 'Eternal Recurrence Lamp', src: '〈夜、街、燈、藥房〉', poemZh: '你死去，一切又重新開始：冰凍的運河、藥房、街道、路燈。', poem: 'Die—and everything begins again: icy canal, pharmacy, street, lamp.', spType: 'antiair_pillar', glyph: '燈' },
            super:    { nameZh: '十二個・暴雪時代進行曲', name: 'The Twelve: Blizzard March', src: '〈十二個〉', poemZh: '風暴席捲整個天地——白雪之上，歷史的腳步隆隆向前！', poem: 'Wind across the whole wide world—through swirling snow the new age marches on!', superType: 'global_echo' }
          },
          stage: {
            id: 'blok_neva_blizzard',
            name: 'ST. PETERSBURG · NEVA BLIZZARD LAMP',
            nameZh: '聖彼得堡・涅瓦河風雪街燈道',
            region: 'europe',
            hasArt: true,
            lore: 'Snow-swept Neva River embankment in Saint Petersburg under glowing amber streetlamps.',
            loreZh: '聖彼得堡深夜涅瓦河堤、漫天銀雪、琥珀街燈與古典石獅欄杆。'
          }
        },

        // 12. 倫納德·科恩
        {
          id: 'leonard_cohen',
          name: 'LEONARD COHEN',
          fullName: 'LEONARD COHEN 倫納德·科恩',
          nameZh: '倫納德·科恩',
          country: 'CANADA',
          flag: '🇨🇦',
          years: '1934–2016',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'POET TROUBADOUR · 蒙特利爾吟遊詩神',
          style: 'MODERN POETIC BALLAD',
          accentCol: '#d97706',
          geo: { lat: 45.51, lon: -73.55, placeZh: '蒙特利爾（加拿大）・希德拉島', birth: 1934, death: 2016 },
          faction: { primary: '北美現代詩歌', secondary: '詩歌吟遊歌者' },
          bioZh: '加拿大殿堂級詩人、小說家與吟遊歌者，獲頒西班牙阿斯圖里亞斯親王文學獎。早年出版《讓我們比較神話》與《大地之香料》等經典詩集，後以低沉如大提琴的嗓音將詩歌譜成〈蘇珊〉、〈哈利路亞〉與〈頌歌〉，「萬物皆有裂痕，那是光照進來的地方」成為當代最溫柔的哲思詩句。',
          bio: 'Canada’s iconic poet, novelist, and troubadour, awarded the Prince of Asturias Award for Literature. Before his velvet baritone made "Suzanne," "Hallelujah," and "Anthem" modern hymns, Leonard Cohen was already one of Canada’s finest lyric poets.',
          knowledgeZh: '科恩為了雕琢〈哈利路亞〉（Hallelujah）寫下超過八十段草稿歌詞，歷時數年才定稿，並成為當代最具靈性張力的詩歌聖歌。',
          knowledge: 'Cohen reportedly drafted over 80 verses for "Hallelujah," polishing it over years into one of the defining spiritual poems of modern times.',
          quote: {
            quoteZh: '萬物皆有裂痕，那是光照進來的地方。',
            quoteEn: 'There is a crack, a crack in everything—that’s how the light gets in.',
            source: '〈頌歌 Anthem〉',
            langNote: '加拿大當代詩歌／吟遊詞作'
          },
          moves: {
            light:    { nameZh: '蘇珊・河畔茶與橙', name: 'Suzanne by the River', src: '〈蘇珊 Suzanne〉', poemZh: '蘇珊帶你走到河邊她住的地方，聽見船隻緩緩駛過。', poem: 'Suzanne takes you down to her place near the river, you can hear the boats go by.' },
            heavy:    { nameZh: '著名藍雨衣', name: 'Famous Blue Raincoat', src: '〈著名藍雨衣〉', poemZh: '凌晨四點，十二月將盡，我寫信問你現在可好。', poem: 'It’s four in the morning, the end of December; I’m writing you now just to see if you’re better.' },
            special:  { nameZh: '秘密和弦・哈利路亞', name: 'The Secret Chord', src: '〈哈利路亞 Hallelujah〉', poemZh: '聽說曾有一組秘密和弦，大衛彈奏時令上主欣喜。', poem: 'I’ve heard there was a secret chord that David played and it pleased the Lord.', spType: 'cohen_hallelujah_chord', glyph: '弦' },
            special2: { nameZh: '裂痕透進的光', name: 'How the Light Gets In', src: '〈頌歌 Anthem〉', poemZh: '敲響還能敲響的鐘，忘掉你完美的奉獻。', poem: 'Ring the bells that still can ring; forget your perfect offering.', spType: 'antiair_pillar', glyph: '光' },
            super:    { nameZh: '頌歌・萬物皆有裂痕', name: 'Anthem: Crack in Everything', src: '〈頌歌 Anthem〉〈哈利路亞〉', poemZh: '萬物皆有裂痕——那就是光照進來的地方！哈利路亞！', poem: 'There is a crack in everything—that’s how the light gets in! Hallelujah!', superType: 'global_echo' }
          },
          stage: {
            id: 'cohen_montreal_chapel_pier',
            name: 'MONTREAL · ST. LAWRENCE CHAPEL PIER',
            nameZh: '蒙特利爾・聖勞倫斯河畔古教堂碼頭',
            region: 'americas',
            hasArt: true,
            lore: 'Old Montreal stone quay beside Notre-Dame-de-Bon-Secours Chapel glowing at amber twilight.',
            loreZh: '加拿大蒙特利爾舊港聖勞倫斯河石砌碼頭、水手古教堂尖塔與暮色燈火。'
          }
        }
      ]
    });
  }
})();
