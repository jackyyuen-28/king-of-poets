/* ============================================================================
   THE KING OF POETS — EXPANSION PACK 3: 12 WORLD & CHINESE POETRY ICONS (12c)
   新增 12 位中外古今知名詩人（與現有 576 位完全不重複；免改 data.js 與 engine.js）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬招式與大絕特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 盧國沾大絕：萬里長城永不倒（俠骨劍氣金浪）
    window.KOP_VFX.registerSuper('lo_great_wall_qi', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#f4a261', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (38 + k * 34), y: 215 + (k % 4) * 72,
            vx: (640 + k * 30) * dir, vy: (k % 2 ? 15 : -15),
            dmg: 5, r: 20, color: k % 2 ? '#f4a261' : '#ffd166', glyph: '俠', owner: f, life: 2.0, spin: 18, moveObj: sm
          });
        }
        closeHit(17, -430);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 140, 0, FLOOR);
        grad.addColorStop(0, `rgba(244, 162, 97, ${0.30 * p})`);
        grad.addColorStop(1, `rgba(255, 209, 102, ${0.14 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 140, W, FLOOR - 140);
        ctx.strokeStyle = `rgba(255, 209, 102, ${0.85 * p})`;
        ctx.lineWidth = 5 * p;
        ctx.beginPath();
        ctx.moveTo(0, FLOOR - 95);
        for (let x = 0; x <= W; x += 48) {
          ctx.lineTo(x, FLOOR - 95 - Math.abs(Math.sin(x * 0.015 + superFX.t * 4)) * 45);
        }
        ctx.stroke();
      }
    });

    // 阿塔爾大絕：百鳥朝鳳・西摩格神鳥（七谷金羽火浪）
    window.KOP_VFX.registerSuper('attar_simurgh_wings', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#ffd166', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'swarm', x: f.x + dir * (36 + k * 32), y: 230 + (k % 4) * 68,
            vx: (620 + k * 34) * dir, vy: (k % 2 ? 1 : -1) * 42,
            dmg: 5, r: 20, color: k % 2 ? '#ffd166' : '#2ec4b6', glyph: '鳳', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W }) {
        ctx.strokeStyle = `rgba(255, 209, 102, ${0.82 * p})`;
        ctx.lineWidth = 5 * p;
        for (let r = 0; r < 2; r++) {
          ctx.beginPath();
          ctx.arc(W * 0.5, 240, 80 + r * 44 + Math.sin(superFX.t * 5 + r) * 12, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    });

    // 阿萊克桑德雷大絕：毀滅或愛情（星海緋罌粟超現實光環）
    window.KOP_VFX.registerSuper('aleixandre_cosmic_love', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#e63946', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (34 + k * 34), y: 225 + (k % 4) * 70,
            vx: (615 + k * 28) * dir, vy: (k % 2 ? 16 : -16),
            dmg: 5, r: 19, color: k % 2 ? '#e63946' : '#ffd166', glyph: '星', owner: f, life: 2.0, spin: 20, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createRadialGradient(W * 0.5, 240, 20, W * 0.5, 240, 240);
        grad.addColorStop(0, `rgba(255, 209, 102, ${0.38 * p})`);
        grad.addColorStop(1, `rgba(230, 57, 70, ${0.12 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 100, W, FLOOR - 100);
      }
    });

    // 卡琳·博耶專屬必殺：芽苞綻裂（北歐初春破冰綠光三連射）
    window.KOP_VFX.registerSpecial('boye_spring_buds', ({ base, f, m, projectiles, spawnPopup, sfx }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#52b788', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (44 + idx * 18), y: f.y - 108 + k * 26,
              vx: (620 + idx * 30) * f.facing, vy: k * 18,
              dmg: Math.ceil(m.dmg * 0.45), r: 18, color: idx === 1 ? '#ffd166' : '#52b788',
              glyph: m.glyph || '芽', owner: f, life: 1.75, spin: 16, moveObj: m
            });
          });
          sfx.orb();
        }
      })
    );
  }

  // ── 12 位中外古今知名詩人資料 ────────────────────────────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      packId: 'world-icons-12c',
      enabled: true,
      poets: [
        // 1. 周邦彥
        {
          id: 'zhou_bangyan',
          name: 'ZHOU BANGYAN',
          fullName: 'ZHOU BANGYAN 周邦彥',
          nameZh: '周邦彥',
          country: 'CHINA (NORTHERN SONG)',
          flag: '🇨🇳',
          years: '1056–1121',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SONG CI GRANDMASTER · 大晟樂府詞宗',
          style: 'METRICAL SONG CI',
          accentCol: '#2a9d8f',
          geo: { lat: 30.27, lon: 120.15, placeZh: '錢塘（杭州）・汴京', birth: 1056, death: 1121 },
          faction: { primary: '宋代婉約詞派', secondary: '格律音律派' },
          bioZh: '字美成，號清真居士，北宋詞壇集大成者，曾任宋徽宗朝大晟府提舉，掌理宮廷雅樂。其詞精於音律、章法回環鉤勒、鋪敘渾厚，被王國維譽為「詞中老杜」、清人尊為「詞家之冠」，〈蘇幕遮〉、〈蘭陵王·柳〉與〈瑞龍吟〉為格律詞最高典範。',
          bio: 'Courtesied Meicheng and styled Qingzhen Jushi, Zhou Bangyan was the supreme formal master of Northern Song ci poetry and imperial director of the Dasheng Music Bureau. Celebrated as the "Du Fu of ci," his intricate prosody and musical elegance set the benchmark for Song lyric craft.',
          knowledgeZh: '周邦彥〈蘇幕遮〉中「葉上初陽乾宿雨，水面清圓，一一風荷舉」三句，被王國維在《人間詞話》讚譽為「此真能得荷之神理者」。',
          knowledge: 'Literary critic Wang Guowei praised Zhou’s lines on rain-washed lotus leaves rising in the morning breeze as capturing the true inner spirit of the lotus.',
          quote: {
            quoteZh: '葉上初陽乾宿雨，水面清圓，一一風荷舉。',
            quoteEn: 'Morning sun dries last night’s rain on the leaves; clear and round on the water, one by one the wind-stirred lotuses rise.',
            source: '〈蘇幕遮·燎沉香〉',
            langNote: '北宋詞／清真集'
          },
          moves: {
            light:    { nameZh: '燎沉香・消溽暑', name: 'Aloeswood Incense', src: '〈蘇幕遮〉', poemZh: '燎沉香，消溽暑，鳥雀呼晴，侵曉窺簷語。', poem: 'Burning aloeswood to dispel summer heat; sparrows call for clear skies beneath the eaves.' },
            heavy:    { nameZh: '蘭陵王・柳陰直', name: 'King of Lanling Willow', src: '〈蘭陵王·柳〉', poemZh: '柳陰直，煙裡絲絲弄碧，隋堤上、曾見幾番，拂水飄綿送行色。', poem: 'Straight shadows of willows sway jade-green in mist along the ancient embankment.' },
            special:  { nameZh: '一一風荷舉', name: 'Wind-Stirred Lotuses', src: '〈蘇幕遮〉', poemZh: '水面清圓，一一風荷舉。', poem: 'Clear and round upon the water, one by one the lotuses rise.', spType: 'fast_proj', glyph: '荷' },
            special2: { nameZh: '六醜・薔薇謝後', name: 'Six Variations on Fallen Roses', src: '〈六醜〉', poemZh: '正單衣試酒，悵客裡、光陰虛擲。', poem: 'In a light robe testing new wine, grieving over years spent adrift.', spType: 'antiair_pillar', glyph: '律' },
            super:    { nameZh: '大晟清真・瑞龍吟', name: 'Auspicious Dragon Chant', src: '〈瑞龍吟〉', poemZh: '章台路，還見褪粉梅梢，試花桃樹。', poem: 'On Zhangtai Road, fading plum blossoms yield to peach trees trying their first bloom.', superType: 'global_echo' }
          },
          stage: {
            id: 'zhou_bangyan_bianjing_lotus',
            name: 'BIANJING · QINGZHEN LOTUS PAVILION',
            nameZh: '汴京・清真荷池樂閣',
            region: 'china',
            hasArt: true,
            lore: 'Moonlit Northern Song imperial music pavilion beside a rain-washed Bianjing lotus pond.',
            loreZh: '北宋汴京雨後月夜、大晟樂府水閣與清圓風荷池。'
          }
        },

        // 2. 元好問
        {
          id: 'yuan_haowen',
          name: 'YUAN HAOWEN',
          fullName: 'YUAN HAOWEN 元好問',
          nameZh: '元好問',
          country: 'CHINA (JIN–YUAN)',
          flag: '🇨🇳',
          years: '1190–1257',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'JIN-YUAN MASTER · 雁丘一代文宗',
          style: 'HEROIC ELEGIAC SHI & CI',
          accentCol: '#d97706',
          geo: { lat: 38.42, lon: 112.73, placeZh: '秀容（山西忻州）・汾水', birth: 1190, death: 1257 },
          faction: { primary: '金元詩詞宗師', secondary: '豪放悲歌派' },
          bioZh: '字裕之，號遺山，山西秀容人，金末元初最偉大的詩人、詞人與文學批評家。十六歲赴試途經汾水，見殉情雙雁而築「雁丘」，寫下千古名句「問世間，情是何物，直教生死相許」；金亡後更以〈喪亂詩〉與《論詩三十首》保存一代文獻與風骨。',
          bio: 'Styled Yishan, Yuan Haowen was the towering poet, ci lyricist, and critic of the Jin–Yuan transition. At sixteen he built the "Wild Goose Mound" by the Fen River and penned the immortal refrain asking what love is that binds two lives in life and death.',
          knowledgeZh: '元好問《論詩三十首》以詩論詩，提出「一語天然萬古新，豪華落盡見真淳」，深刻影響後世七百年中國詩學批評。',
          knowledge: 'His thirty quatrains "On Poetry" championed natural authenticity over empty ornament, shaping Chinese poetic criticism for seven centuries.',
          quote: {
            quoteZh: '問世間，情是何物，直教生死相許？',
            quoteEn: 'Ask the world: what thing is love, that it binds two souls in life and death?',
            source: '〈摸魚兒·雁丘詞〉',
            langNote: '金元詞／遺山樂府'
          },
          moves: {
            light:    { nameZh: '天南地北雙飛客', name: 'Twin Geese North and South', src: '〈摸魚兒·雁丘詞〉', poemZh: '天南地北雙飛客，老翅幾回寒暑。', poem: 'Twin travelers flying north and south, aging wings enduring seasons of frost and heat.' },
            heavy:    { nameZh: '豪華落盡見真淳', name: 'Truth Beyond Splendor', src: '《論詩三十首》', poemZh: '一語天然萬古新，豪華落盡見真淳。', poem: 'A single natural phrase stays evergreen; when splendor falls away, pure truth appears.' },
            special:  { nameZh: '汾水孤鴻影', name: 'Solitary Goose of Fen River', src: '〈摸魚兒·雁丘詞〉', poemZh: '渺萬里層雲，千山暮雪，隻影向誰去？', poem: 'Across ten thousand miles of cloud and twilight snow, toward whom flies the lone shadow?', spType: 'fast_proj', glyph: '雁' },
            special2: { nameZh: '橫汾古渡悲歌', name: 'Elegy at Fen Crossing', src: '〈岐陽〉', poemZh: '百二關河草不橫，十年戎馬暗秦京。', poem: 'Through ten years of war-horses darkening the passes, elegy rises from the river.', spType: 'antiair_pillar', glyph: '丘' },
            super:    { nameZh: '雁丘・生死相許', name: 'Wild Goose Mound · Vow Unto Death', src: '〈摸魚兒·雁丘詞〉', poemZh: '問世間，情是何物，直教生死相許？', poem: 'Ask the world: what is love, that it commands fidelity in life and death?', superType: 'global_echo' }
          },
          stage: {
            id: 'yuan_haowen_fen_river_geese',
            name: 'FEN RIVER · WILD GOOSE MOUND',
            nameZh: '汾水・秋風雁丘古渡',
            region: 'china',
            hasArt: true,
            lore: 'Golden autumn twilight along the ancient Fen River with weathered stone stele and twin geese.',
            loreZh: '山西汾水秋風蘆葦岸、古石碑與暮雲雙飛雁。'
          }
        },

        // 3. 盧國沾
        {
          id: 'lo_kwok_tsim',
          name: 'LO KWOK TSIM',
          fullName: 'LO KWOK TSIM 盧國沾',
          nameZh: '盧國沾',
          country: 'HONG KONG',
          flag: '🇭🇰',
          years: '1948–2025',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'HONG KONG LYRIC SAGE · 詞聖・武俠詞宗',
          style: 'CANTONESE WUXIA & HUMANIST LYRIC',
          accentCol: '#f4a261',
          geo: { lat: 22.35, lon: 114.19, placeZh: '香港（獅子山下・香港樂壇）', birth: 1948, death: 2025 },
          faction: { primary: '香港當代詩詞', secondary: '粵語武俠詞宗' },
          bioZh: '香港樂壇尊稱「詞聖」，與黃霑、鄭國江並稱粵語流行詞壇三大巨匠。筆下創作逾三千首經典詞作，既以〈萬里長城永不倒〉、〈小李飛刀〉、〈天蠶變〉與〈大地恩情〉鑄就豪邁蒼涼的武俠家國風骨，亦發起「非情歌運動」，以〈每當變幻時〉與〈人在旅途灑淚時〉寫盡香港人的時代蒼桑與生命哲思。',
          bio: 'Revered as Hong Kong’s "Sage of Lyrics" (Ci Sheng), Lo Kwok Tsim wrote over 3,000 Cantonese lyrics that defined an era—from heroic wuxia anthems like "The Great Wall Never Falls" and "Little Li’s Flying Dagger" to deeply philosophical meditations on change and human fate.',
          knowledgeZh: '盧國沾在 1980 年代發起「非情歌運動」，力證流行歌詞不必局限於男女情愛，更能承載歷史、社會、俠義與哲學厚度，並獲香港作曲家及作詞家協會（CASH）頒發音樂成就大獎。',
          knowledge: 'In the 1980s, Lo spearheaded Hong Kong’s "Non-Love Song Movement," proving popular lyrics could carry historical weight, chivalry, and philosophical depth.',
          quote: {
            quoteZh: '懷念過去常陶醉，一半樂事，一半令人流淚。',
            quoteEn: 'Remembering the past often enchants us—half of it joy, and half that brings tears.',
            source: '〈每當變幻時〉',
            langNote: '粵語歌詞・香港詞聖'
          },
          moves: {
            light:    { nameZh: '小李飛刀・難得一身好本領', name: 'Little Li’s Flying Dagger', src: '〈小李飛刀〉', poemZh: '難得一身好本領，情關始終闖不過。', poem: 'Rare is a lifetime of martial mastery, yet the pass of love remains hardest to cross.' },
            heavy:    { nameZh: '天蠶變・獨自在山坡', name: 'Reincarnated Silkworm', src: '〈天蠶變〉', poemZh: '獨自在山坡，高處未算高，命運在冷笑，暗示前無路。', poem: 'Alone on the hillside where no peak is high enough; fate laughs coldly, yet I break through.' },
            special:  { nameZh: '每當變幻時', name: 'Whenever Things Change', src: '〈每當變幻時〉', poemZh: '石頭記著滄桑變幻，歲月如梭人去樓空。', poem: 'In every season of change, half is gladness and half is tears.', spType: 'fast_proj', glyph: '刀' },
            special2: { nameZh: '人在旅途灑淚時', name: 'Tears on the Journey', src: '〈人在旅途灑淚時〉', poemZh: '明白世途多險阻，令你此時三心兩意。', poem: 'Knowing the road is steep and perilous, yet still holding faith along the journey.', spType: 'antiair_pillar', glyph: '俠' },
            super:    { nameZh: '萬里長城永不倒', name: 'The Great Wall Never Falls', src: '〈萬里長城永不倒〉', poemZh: '昏睡百年，國人漸已醒，睜開眼吧，小心看吧！', poem: 'Awakening from a century’s slumber—the Great Wall stands unshaken forever!', superType: 'lo_great_wall_qi' }
          },
          stage: {
            id: 'lo_kwok_tsim_lion_rock',
            name: 'LION ROCK · WUXIA TWILIGHT RIDGE',
            nameZh: '獅子山・俠骨暮雲臺',
            region: 'eastasia',
            hasArt: true,
            lore: 'Dramatic Hong Kong twilight ridge overlooking Lion Rock and Kowloon harbour lights.',
            loreZh: '香港獅子山暮雲破曉、石欄古亭與維港萬家燈火。'
          }
        },

        // 4. 金素月
        {
          id: 'kim_sowol',
          name: 'KIM SOWOL',
          fullName: 'KIM SOWOL 金素月',
          nameZh: '金素月',
          country: 'KOREA',
          flag: '🇰🇷',
          years: '1902–1934',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'KOREAN LYRIC MASTER · 金達萊抒情詩魂',
          style: 'FOLK RHYTHM LYRIC',
          accentCol: '#ec4899',
          geo: { lat: 39.80, lon: 125.80, placeZh: '平安北道定州・寧邊藥山', birth: 1902, death: 1934 },
          faction: { primary: '韓國現代抒情詩', secondary: '民謠格律派' },
          bioZh: '本名金廷湜，韓國現代文學史上最受愛戴的抒情詩人。他將朝鮮傳統民謠的三音步節奏與深沉的「恨」（한）化為純淨現代韓語詩行，唯一生前詩集《金達萊花》（진달래꽃）中的同名代表作，成為幾乎每位韓國人皆能背誦的民族抒情絕唱。',
          bio: 'Born Kim Jeong-sik, Kim Sowol is Korea’s most beloved modern lyric poet. Weaving traditional Korean three-beat folk rhythms with quiet sorrow and devotion, his signature poem "Azaleas" (Jindallaekkot) remains an emblem of Korean poetic identity.',
          knowledgeZh: '〈金達萊花〉中「請您輕輕踩著我撒下的花朵離去吧」以克制而極致深情的反語，成為韓國文學最具代表性的離別意象。',
          knowledge: 'His famous lines—"Tread softly, gently upon the azalea blossoms I scatter on your path"—embody the restrained tenderness of Korean lyric poetry.',
          quote: {
            quoteZh: '寧邊藥山金達萊花，我將採滿懷撒在您離去的路上。',
            quoteEn: 'From Mount Yaksan in Yeongbyeon, an armful of azaleas I will scatter on your path.',
            source: '〈金達萊花 진달래꽃〉',
            langNote: '韓語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '山有花・花開花謝', name: 'Flowers on the Mountain', src: '〈山有花〉', poemZh: '山上有花開，花兒開了，秋、春、夏，花兒開了。', poem: 'On the mountain flowers bloom; through autumn, spring, and summer, flowers bloom.' },
            heavy:    { nameZh: '招魂・破碎之名', name: 'Invocation (Chohon)', src: '〈招魂〉', poemZh: '名字已破碎了啊！消散在虛空裡的名字啊！', poem: 'O name shattered to pieces! O name scattered into the empty air!' },
            special:  { nameZh: '藥山金達萊雨', name: 'Yaksan Azalea Shower', src: '〈金達萊花〉', poemZh: '請您輕輕地、輕輕地踏著撒落的花朵離去吧。', poem: 'Go softly, stepping lightly upon the flowers laid before you.', spType: 'fast_proj', glyph: '花' },
            special2: { nameZh: '媽媽呀姊姊呀', name: 'Mother, Sister', src: '〈媽媽呀姊姊呀〉', poemZh: '媽媽呀姊姊呀，我們去江邊住吧，門前閃耀金色細沙。', poem: 'Mother, sister, let us live by the river where golden sand glitters outside the gate.', spType: 'antiair_pillar', glyph: '月' },
            super:    { nameZh: '金達萊花・離別漫山紅', name: 'Azaleas of Yeongbyeon', src: '〈金達萊花〉', poemZh: '就算您厭棄我離去，我也絕不流淚，只撒下滿路金達萊花。', poem: 'Even if you leave me in weariness, I shall shed no tears—only scatter azaleas on your way.', superType: 'global_echo' }
          },
          stage: {
            id: 'kim_sowol_yeongbyeon_azalea',
            name: 'MOUNT YAKSAN · AZALEA PATH',
            nameZh: '寧邊藥山・金達萊花徑',
            region: 'eastasia',
            hasArt: true,
            lore: 'Misty Korean twilight ridge on Mount Yaksan blanketed in blooming pink azaleas.',
            loreZh: '朝鮮寧邊藥山紫霧暮色與漫山飄落的粉紅金達萊花徑。'
          }
        },

        // 5. 阿塔爾
        {
          id: 'attar_of_nishapur',
          name: 'ATTAR OF NISHAPUR',
          fullName: 'ATTAR OF NISHAPUR 阿塔爾',
          nameZh: '阿塔爾',
          country: 'PERSIA (IRAN)',
          flag: '🇮🇷',
          years: 'c. 1145–1221',
          region: 'mideast',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'PERSIAN SUFI MYSTIC · 百鳥神鳥大詩人',
          style: 'SUFI ALLEGORICAL EPIC',
          accentCol: '#2ec4b6',
          geo: { lat: 36.21, lon: 58.80, placeZh: '內沙布爾（波斯呼羅珊）', birth: 1145, death: 1221 },
          faction: { primary: '波斯蘇菲神秘主義', secondary: '伊斯蘭古典史詩' },
          bioZh: '全名法里德·丁·阿塔爾，波斯文學史上最具影響力的蘇菲神秘主義大詩人，原為內沙布爾的藥劑師（「阿塔爾」意為「配藥師／製香師」）。其不朽史詩《鳥的會議》（又譯《百鳥朝鳳》）講述群鳥跨越七大山谷尋找神鳥西摩格，深深啟迪了魯米與後世整個波斯詩壇。',
          bio: 'Farid ud-Din Attar of Nishapur—a pharmacist ("attar") turned towering Sufi mystic poet—authored "The Conference of the Birds," the allegorical masterpiece in which thirty birds cross seven valleys in quest of the mythical Simurgh, inspiring Rumi and generations of Persian verse.',
          knowledgeZh: '《鳥的會議》結局藏著波斯語絕妙雙關：歷盡七谷最終抵達山巔的「三十隻鳥」（波斯語 si murgh），照見鏡中自己原來就是尋找已久的神鳥「西摩格」（Simurgh）。',
          knowledge: 'The epic ends with a legendary Persian pun: the thirty surviving birds ("si murgh") look into the mirror and realize they themselves are the "Simurgh" they sought.',
          quote: {
            quoteZh: '當三十隻鳥望向明鏡，牠們看見自己便是神鳥西摩格。',
            quoteEn: 'When the thirty birds gazed into the mirror, they beheld that they themselves were the Simurgh.',
            source: '《鳥的會議 Mantiq-ut-Tayr》',
            langNote: '波斯語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '戴勝鳥之召', name: 'Call of the Hoopoe', src: '《鳥的會議》', poemZh: '戴勝鳥展冠而言：我們擁有一位國王，居於卡夫山之巔。', poem: 'The hoopoe spoke: we have a king who dwells beyond Mount Qaf.' },
            heavy:    { nameZh: '穿越驚奇之谷', name: 'Valley of Astonishment', src: '《鳥的會議》', poemZh: '在七谷之途，每次墜落都是靈魂蛻羽的火光。', poem: 'Across the seven valleys, every trial burns away illusion like bright fire.' },
            special:  { nameZh: '金羽問道', name: 'Golden Feather of Qaf', src: '《鳥的會議》', poemZh: '一羽飄落中國大地，世人便為之畫出萬千形貌。', poem: 'A single feather fell upon the earth, and every soul painted its longing from that sheen.', spType: 'fast_proj', glyph: '羽' },
            special2: { nameZh: '七谷火柱', name: 'Pillar of the Seven Valleys', src: '《鳥的會議》', poemZh: '求索、愛戀、真知、無求、合一、驚奇與空無。', poem: 'Quest, Love, Insight, Detachment, Unity, Wonder, and Annihilation.', spType: 'antiair_pillar', glyph: '谷' },
            super:    { nameZh: '百鳥朝鳳・西摩格現身', name: 'Conference of the Birds · Simurgh', src: '《鳥的會議》', poemZh: '三十隻鳥照見明鏡，原來眾生本即神鳥西摩格！', poem: 'Thirty birds gazing into light behold the Simurgh within themselves!', superType: 'attar_simurgh_wings' }
          },
          stage: {
            id: 'attar_nishapur_simurgh',
            name: 'NISHAPUR · COURTYARD OF THE SIMURGH',
            nameZh: '內沙布爾・七谷神鳥殿',
            region: 'mideast',
            hasArt: true,
            lore: 'Turquoise-tiled medieval Persian courtyard in Nishapur glowing with golden Simurgh light over Mount Qaf.',
            loreZh: '波斯內沙布爾孔雀藍琉璃拱廊、星空與卡夫山金色神鳥光芒。'
          }
        },

        // 6. 馬阿里
        {
          id: 'al_maarri',
          name: 'AL-MAARRI',
          fullName: 'AL-MAARRI 馬阿里',
          nameZh: '馬阿里',
          country: 'SYRIA (ABBASID ERA)',
          flag: '🇸🇾',
          years: '973–1057',
          region: 'mideast',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'BLIND PHILOSOPHER POET · 阿拉伯盲眼哲學詩聖',
          style: 'RATIONALIST ARABIC VERSE',
          accentCol: '#d4a373',
          geo: { lat: 35.65, lon: 36.68, placeZh: '馬阿賴·努曼（敘利亞）', birth: 973, death: 1057 },
          faction: { primary: '阿拉伯古典詩壇', secondary: '理性哲學派' },
          bioZh: '中世紀阿拉伯最著名的盲眼哲學家與詩人，生於敘利亞馬阿賴。四歲因天花失明，卻憑驚人記憶與獨立思辨震動巴格達文壇，晚年隱居故鄉自號「雙重囚徒」（失明與隱居）。其散文詩幻想鉅著《寬恕書》描繪天國與地獄漫遊，早於但丁《神曲》近三百年。',
          bio: 'Abu al-Ala al-Maarri was a brilliant blind Arab philosopher-poet of medieval Syria who called himself "the Double Prisoner" of blindness and solitude. His visionary "Epistle of Forgiveness" (Risalat al-Ghufran) imagined a journey through paradise and hell nearly three centuries before Dante.',
          knowledgeZh: '馬阿里在《不必要之必要》（Luzumiyyat）中刻意採用雙重韻腳的極高難度格律，以犀利理性批判迷信、暴力與偽善，並終身奉行純素與不殺生原則。',
          knowledge: 'In his "Luzumiyyat," al-Maarri imposed an extraordinary double-rhyme constraint while fiercely championing reason, compassion for animals, and intellectual freedom.',
          quote: {
            quoteZh: '世上除卻理性之外，別無引路之師。',
            quoteEn: 'There is no guide upon this earth save reason itself.',
            source: '《不必要之必要 Luzumiyyat》',
            langNote: '阿拉伯語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '燧石火花', name: 'Sparks of the Tinderbox', src: '《火石之火花》', poemZh: '在漆黑長夜裡，以詩句敲擊智慧的火花。', poem: 'In the darkest night, verse strikes bright sparks from the flint of mind.' },
            heavy:    { nameZh: '雙重囚徒杖擊', name: 'Staff of the Double Prisoner', src: '《不必要之必要》', poemZh: '我雖雙目失明，心眼卻比白晝更清明。', poem: 'Though sightless in flesh, the eye of reason sees clearer than noon.' },
            special:  { nameZh: '理性孤燈', name: 'Lantern of Reason', src: '《不必要之必要》', poemZh: '世上除卻理性之外，別無引路之師。', poem: 'No guide exists upon the road save the clear lamp of reason.', spType: 'fast_proj', glyph: '燈' },
            special2: { nameZh: '雙韻天火', name: 'Double-Rhyme Pillar', src: '《不必要之必要》', poemZh: '以雙重嚴律鎖住真理的烈焰。', poem: 'Binding sharp truth inside impossible double rhyme.', spType: 'antiair_pillar', glyph: '理' },
            super:    { nameZh: '寬恕書・星界漫遊', name: 'Epistle of Forgiveness', src: '《寬恕書》', poemZh: '穿越天國與幽冥的詩人長廊，以慈悲與理性審判古今。', poem: 'Walking the starry halls of paradise and shadow with reason and mercy.', superType: 'global_echo' }
          },
          stage: {
            id: 'al_maarri_maarrat_stars',
            name: 'MAARRAT · STARLIT ARCHES OF REASON',
            nameZh: '馬阿賴・星夜孤燈廊',
            region: 'mideast',
            hasArt: true,
            lore: '11th-century Syrian limestone arches lit by brass oil lamps beneath a brilliant Milky Way sky.',
            loreZh: '十一世紀敘利亞馬阿賴石灰岩拱廊、銅油燈與璀璨銀河夜空。'
          }
        },

        // 7. 安德魯·馬維爾
        {
          id: 'andrew_marvell',
          name: 'ANDREW MARVELL',
          fullName: 'ANDREW MARVELL 安德魯·馬維爾',
          nameZh: '安德魯·馬維爾',
          country: 'ENGLAND',
          flag: '🇬🇧',
          years: '1621–1678',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'METAPHYSICAL POET · 玄學派時光戰車詩人',
          style: 'ENGLISH METAPHYSICAL WIT',
          accentCol: '#65a30d',
          geo: { lat: 53.74, lon: -0.34, placeZh: '赫爾（約克郡）・倫敦', birth: 1621, death: 1678 },
          faction: { primary: '英國玄學派詩人', secondary: '古典田園哲思' },
          bioZh: '十七世紀英國玄學派詩人、國會議員及彌爾頓摯友。他以機鋒凌厲的三段論、華麗奇喻與深沉田園哲思聞名，〈致羞怯的情人〉中「但我背後總聽見時光的飛翼戰車急馳而來」與〈花園〉「將萬物化作青蔥樹蔭下的一縷青思」皆為英語詩歌不朽名句。',
          bio: 'Seventeenth-century English Metaphysical poet, parliamentarian, and close friend of John Milton. Marvell fused razor-sharp wit with lyrical grace in "To His Coy Mistress" and "The Garden," crafting some of the most celebrated lines on time and desire in English literature.',
          knowledgeZh: '1660 年英國王政復辟後，身任國會議員的馬維爾冒險為支持共和派的盲眼詩人彌爾頓奔走求情，使這位《失樂園》作者免於死罪。',
          knowledge: 'After the 1660 Restoration, Marvell used his parliamentary influence to help protect his blind friend John Milton from execution.',
          quote: {
            quoteZh: '但我背後總聽見，時光的飛翼戰車急馳而來。',
            quoteEn: 'But at my back I always hear / Time’s wingèd chariot hurrying near.',
            source: '〈致羞怯的情人 To His Coy Mistress〉',
            langNote: '英語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '青蔥樹蔭之思', name: 'A Green Thought in a Green Shade', src: '〈花園 The Garden〉', poemZh: '將一切造物化作青蔥樹蔭下的一縷青思。', poem: 'Annihilating all that’s made / To a green thought in a green shade.' },
            heavy:    { nameZh: '恆河紅寶石', name: 'Rubies by the Indian Ganges', src: '〈致羞怯的情人〉', poemZh: '若我們擁有無盡世界與時間，妳可在恆河畔尋覓紅寶石。', poem: 'Had we but world enough, and time, / Thou by the Indian Ganges’ side shouldst rubies find.' },
            special:  { nameZh: '沙漏奇喻', name: 'Metaphysical Hourglass', src: '〈致羞怯的情人〉', poemZh: '前方橫亙著廣袤永恆的荒漠。', poem: 'And yonder all before us lie / Deserts of vast eternity.', spType: 'fast_proj', glyph: '時' },
            special2: { nameZh: '阿普爾頓綠幕', name: 'Appleton Garden Spire', src: '〈阿普爾頓莊園〉', poemZh: '莊園林木與時間在靜謐中展開對話。', poem: 'Within the green retreat of Appleton House, nature turns into philosophy.', spType: 'antiair_pillar', glyph: '園' },
            super:    { nameZh: '時光飛翼戰車', name: 'Time’s Winged Chariot', src: '〈致羞怯的情人〉', poemZh: '讓我們把力量與甘美滾成一顆球，撞穿人生的鐵門！', poem: 'Let us roll all our strength and all our sweetness up into one ball, and tear our pleasures through the iron gates of life!', superType: 'global_echo' }
          },
          stage: {
            id: 'andrew_marvell_appleton_garden',
            name: 'APPLETON HOUSE · GARDEN OF TIME',
            nameZh: '阿普爾頓莊園・時光花園',
            region: 'europe',
            hasArt: true,
            lore: '17th-century English manor garden with brass sundial and sunlit winged chariot clouds.',
            loreZh: '十七世紀英國阿普爾頓莊園青蔥樹籬、古銅日晷與雲端金色戰車。'
          }
        },

        // 8. 湯瑪斯·哈代
        {
          id: 'thomas_hardy',
          name: 'THOMAS HARDY',
          fullName: 'THOMAS HARDY 湯瑪斯·哈代',
          nameZh: '湯瑪斯·哈代',
          country: 'ENGLAND',
          flag: '🇬🇧',
          years: '1840–1928',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'WESSEX ELEGIAC POET · 威塞克斯冬暮詩人',
          style: 'VICTORIAN-MODERNIST ELEGY',
          accentCol: '#60a5fa',
          geo: { lat: 50.71, lon: -2.44, placeZh: '多爾切斯特（多塞特郡・威塞克斯）', birth: 1840, death: 1928 },
          faction: { primary: '英國維多利亞末期詩壇', secondary: '現代派先驅' },
          bioZh: '英國著名小說家與詩人，晚年封筆小說後專注寫詩三十年，留下近千首質樸冷峻而深情動人的詩篇。他筆下虛構的「威塞克斯」荒原見證了世紀交替的失落與堅韌，〈黑暗中的畫眉〉、〈中立色調〉與悼念亡妻的《1912–13 詩組》深深影響了拉金、奧登與二十世紀英語詩歌。',
          bio: 'Celebrated both as novelist and poet, Thomas Hardy devoted his final three decades exclusively to nearly a thousand stark, musical, unsentimental poems. "The Darkling Thrush" and his elegies for his wife Emma profoundly shaped twentieth-century English verse.',
          knowledgeZh: '哈代於 1900 年除夕寫就〈黑暗中的畫眉〉，在寒冬荒涼的世紀之交，寫一隻老瘦畫眉於冰霜枝頭驟然放歌，寄託連詩人自己也未曾察覺的「某種祝福的希望」。',
          knowledge: 'Written on New Year’s Eve 1900, "The Darkling Thrush" hears an aged bird burst into ecstatic evensong amid winter frost—hinting at "some blessed Hope" whereof the poet was unaware.',
          quote: {
            quoteZh: '如此渺小的緣由便能引出狂喜之歌，使我以為牠知曉某種我所未覺的祝福希望。',
            quoteEn: 'So little cause for carolings of such ecstatic sound / That I could think there trembled through his happy good-night air / Some blessed Hope, whereof he knew and I was unaware.',
            source: '〈黑暗中的畫眉 The Darkling Thrush〉',
            langNote: '英語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '中立色調・冬日池畔', name: 'Neutral Tones', src: '〈中立色調〉', poemZh: '我們立於冬日池畔，太陽如受神譴責般蒼白。', poem: 'We stood by a pond that winter day, and the sun was white, as though chidden of God.' },
            heavy:    { nameZh: '世紀之屍・寒霜枝椏', name: 'Century’s Corpse', src: '〈黑暗中的畫眉〉', poemZh: '荒原輪廓宛如世紀的遺骸，寒風化作葬禮挽歌。', poem: 'The land’s sharp features seemed to be the Century’s corpse outleant.' },
            special:  { nameZh: '冰霜拐杖風刃', name: 'Wessex Frost Gale', src: '〈威塞克斯詩集〉', poemZh: '多塞特荒原的冬暮寒風吹過結霜的籬門。', poem: 'Winter wind sweeps over the frosted coppice gate of Wessex.', spType: 'fast_proj', glyph: '霜' },
            special2: { nameZh: '召喚之聲・1912', name: 'The Voice (1912)', src: '〈那聲音 The Voice〉', poemZh: '女子啊，如此思念，我聽見妳在呼喚我。', poem: 'Woman much missed, how you call to me, call to me.', spType: 'antiair_pillar', glyph: '聲' },
            super:    { nameZh: '黑暗中的畫眉・祝福希望', name: 'The Darkling Thrush', src: '〈黑暗中的畫眉〉', poemZh: '一隻衰弱老畫眉將靈魂傾瀉於暮暗寒空，唱出祝福的希望！', poem: 'An aged thrush, frail, gaunt, and small, flung his soul upon the growing gloom!', superType: 'global_echo' }
          },
          stage: {
            id: 'thomas_hardy_wessex_moor',
            name: 'WESSEX · FROSTED COPPICE GATE',
            nameZh: '威塞克斯・冬暮畫眉荒原',
            region: 'europe',
            hasArt: true,
            lore: 'Frosted Dorset moorland and wooden coppice gate at New Year’s Eve twilight.',
            loreZh: '英國多塞特威塞克斯冬暮結霜籬門與暮雪丘陵。'
          }
        },

        // 9. 威廉·卡洛斯·威廉斯
        {
          id: 'william_carlos_williams',
          name: 'WILLIAM CARLOS WILLIAMS',
          fullName: 'WILLIAM CARLOS WILLIAMS 威廉·卡洛斯·威廉斯',
          nameZh: '威廉·卡洛斯·威廉斯',
          country: 'UNITED STATES',
          flag: '🇺🇸',
          years: '1883–1963',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'IMAGIST MODERNIST · 美國現代意象派醫師詩人',
          style: 'AMERICAN IMAGISM',
          accentCol: '#ef4444',
          geo: { lat: 40.83, lon: -74.10, placeZh: '盧瑟福・帕特森（紐澤西）', birth: 1883, death: 1963 },
          faction: { primary: '美國現代主義', secondary: '意象派詩人' },
          bioZh: '美國現代主義詩歌關鍵巨匠，同時在紐澤西州行醫四十餘年的兒科醫生，獲 1963 年普立茲詩歌獎。他提出名震詩壇的「沒有觀念，只在事物之中」（No ideas but in things），以純粹日常口語與銳利視覺意象寫就〈紅色手推車〉、〈只是為了說〉與長詩《帕特森》。',
          bio: 'A cornerstone of American Modernism and a lifelong New Jersey pediatrician who won the Pulitzer Prize, William Carlos Williams championed the credo "No ideas but in things," transforming everyday speech and sharp visual clarity in "The Red Wheelbarrow" and "Paterson."',
          knowledgeZh: '他最著名的〈紅色手推車〉全詩僅十六個英文單字，卻以雨後亮紅手推車與白雞的精準構圖，成為二十世紀意象主義詩學的教科書典範。',
          knowledge: 'His sixteen-word masterpiece "The Red Wheelbarrow" became the quintessential emblem of modernist imagist precision.',
          quote: {
            quoteZh: '這麼多事全仰賴於／一輛紅色的手推車／被雨水釉亮／在白雞群旁邊。',
            quoteEn: 'So much depends upon / a red wheel barrow / glazed with rain water / beside the white chickens.',
            source: '〈紅色手推車 The Red Wheelbarrow〉',
            langNote: '英語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '只是為了說・冰涼李子', name: 'This Is Just to Say', src: '〈只是為了說〉', poemZh: '我吃掉了冰箱裡的李子，它們好甜又好冰。', poem: 'I have eaten the plums that were in the icebox—so sweet and so cold.' },
            heavy:    { nameZh: '只在事物之中', name: 'No Ideas But in Things', src: '《帕特森 Paterson》', poemZh: '沒有抽象觀念，只在真實的事物之中！', poem: 'Say it, no ideas but in things!' },
            special:  { nameZh: '雨釉紅浪', name: 'Rain-Glazed Scarlet', src: '〈紅色手推車〉', poemZh: '被雨水釉亮的紅色，在白光裡閃耀。', poem: 'Glazed with rain water in crisp daylight clarity.', spType: 'fast_proj', glyph: '物' },
            special2: { nameZh: '帕特森大瀑布', name: 'Great Falls of Paterson', src: '《帕特森》', poemZh: '瀑布轟鳴如人的語言，從岩石奔騰而下。', poem: 'The falls roar out a living American cadence.', spType: 'antiair_pillar', glyph: '瀑' },
            super:    { nameZh: '紅色手推車・萬象所繫', name: 'The Red Wheelbarrow', src: '〈紅色手推車〉', poemZh: '這麼多事，全都仰賴於一輛被雨水釉亮的紅色手推車！', poem: 'So much depends upon a red wheelbarrow glazed with rain water!', superType: 'global_echo' }
          },
          stage: {
            id: 'wc_williams_paterson_falls',
            name: 'PATERSON · RAIN-GLAZED GARDEN & FALLS',
            nameZh: '帕特森・瀑布與紅手推車雨庭',
            region: 'americas',
            hasArt: true,
            lore: 'Rain-washed New Jersey brick garden with a gleaming red wheelbarrow overlooking Paterson Great Falls.',
            loreZh: '紐澤西雨後紅磚庭院、雨釉紅色手推車與遠方帕特森大瀑布。'
          }
        },

        // 10. 維森特·阿萊克桑德雷
        {
          id: 'vicente_aleixandre',
          name: 'VICENTE ALEIXANDRE',
          fullName: 'VICENTE ALEIXANDRE 維森特·阿萊克桑德雷',
          nameZh: '維森特·阿萊克桑德雷',
          country: 'SPAIN',
          flag: '🇪🇸',
          years: '1898–1984',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: '1977 NOBEL LAUREATE · 二七一代星海超現實詩神',
          style: 'SPANISH SURREALISM',
          accentCol: '#e63946',
          geo: { lat: 40.45, lon: -3.71, placeZh: '塞維亞・馬德里韋林托尼亞', birth: 1898, death: 1984 },
          faction: { primary: '西班牙二七一代', secondary: '諾貝爾文學獎得主' },
          bioZh: '1977 年諾貝爾文學獎得主，西班牙「二七一代」核心詩人（與洛爾卡、阿爾貝蒂並肩）。西班牙內戰後他堅持留在馬德里韋林托尼亞宅邸，成為數代年輕詩人的精神燈塔；代表作《毀滅或愛情》與《天堂之影》以熾烈超現實意象歌頌人與宇宙萬物的合一。',
          bio: '1977 Nobel Laureate in Literature and luminous pillar of Spain’s Generation of ’27. Remaining in Madrid after the Civil War, his home at Velintonia became a beacon for younger poets, while masterpieces like "Destruction or Love" fused surrealist fire with cosmic unity.',
          knowledgeZh: '諾貝爾獎授獎詞盛讚阿萊克桑德雷的詩歌「照亮了人類在宇宙與當代社會中的處境，同時在兩次大戰之間偉大地復興了西班牙抒情傳統」。',
          knowledge: 'The Nobel Committee honored him for creative poetic writing that illuminates humanity’s condition in the cosmos and present-day society.',
          quote: {
            quoteZh: '去愛吧，像閃電擁抱大海，像毀滅擁抱光明。',
            quoteEn: 'To love is to burn like lightning embracing the sea—destruction or love.',
            source: '《毀滅或愛情 La destrucción o el amor》',
            langNote: '西班牙語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '如唇之劍', name: 'Swords Like Lips', src: '《如唇之劍》', poemZh: '語言如劍鋒亦如雙唇，劃破沉睡的夜空。', poem: 'Words flash like swords and lips across the waking dark.' },
            heavy:    { nameZh: '天堂之影', name: 'Shadow of Paradise', src: '《天堂之影》', poemZh: '在那原初之光裡，大海與星辰同呼吸。', poem: 'In primordial radiance, sea and stars breathe as one.' },
            special:  { nameZh: '緋紅罌粟星芒', name: 'Scarlet Cosmos', src: '《毀滅或愛情》', poemZh: '星塵與罌粟花瓣在安達盧西亞日光中燃燒。', poem: 'Starlight and scarlet poppies ignite in Andalusian fire.', spType: 'fast_proj', glyph: '愛' },
            special2: { nameZh: '內心的歷史', name: 'History of the Heart', src: '《內心的歷史》', poemZh: '人與人雙手相握，方知生命並非孤島。', poem: 'Through human solidarity, the solitary heart joins the living earth.', spType: 'antiair_pillar', glyph: '宙' },
            super:    { nameZh: '毀滅或愛情・宇宙合一', name: 'Destruction or Love', src: '《毀滅或愛情》', poemZh: '毀滅即是愛情，愛情即是與整片宇宙融為光明！', poem: 'Destruction is love—becoming one blazing pulse with the cosmos!', superType: 'aleixandre_cosmic_love' }
          },
          stage: {
            id: 'aleixandre_velintonia_cosmos',
            name: 'VELINTONIA · SURREAL COSMIC TERRACE',
            nameZh: '馬德里・韋林托尼亞星海花庭',
            region: 'europe',
            hasArt: true,
            lore: 'Surrealist Madrid garden terrace at Velintonia opening onto a starry galaxy and scarlet poppies.',
            loreZh: '馬德里韋林托尼亞石欄花庭、雪松提燈、緋紅罌粟與旋轉星海。'
          }
        },

        // 11. 卡洛斯·德魯蒙德·德·安德拉德
        {
          id: 'carlos_drummond_de_andrade',
          name: 'CARLOS DRUMMOND DE ANDRADE',
          fullName: 'CARLOS DRUMMOND DE ANDRADE 德魯蒙德',
          nameZh: '德魯蒙德',
          country: 'BRAZIL',
          flag: '🇧🇷',
          years: '1902–1987',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'BRAZILIAN MODERNIST ICON · 巴西現代詩國寶',
          style: 'BRAZILIAN IRONIC MODERNISM',
          accentCol: '#ea580c',
          geo: { lat: -19.62, lon: -43.23, placeZh: '伊塔比拉（米納斯吉拉斯）・里約', birth: 1902, death: 1987 },
          faction: { primary: '拉丁美洲現代主義', secondary: '巴西國寶詩人' },
          bioZh: '二十世紀巴西最具影響力的國寶級詩人，生於米納斯吉拉斯州鐵礦山城伊塔比拉。他以冷靜幽默、日常口語與存在主義反諷重塑葡萄牙語現代詩，〈路中央有塊石頭〉與〈七面詩〉家喻戶曉，里約科帕卡巴納海灘至今仍矗立著他的銅像。',
          bio: 'Brazil’s foremost twentieth-century poet, born in the iron-ore mountain town of Itabira, Minas Gerais. Blending colloquial humor, civic conscience, and existential irony in classics like "In the Middle of the Road" and "Seven-Sided Poem," Drummond became the voice of modern Brazil.',
          knowledgeZh: '1928 年發表的〈路中央有塊石頭〉以看似執拗重複的十行詩句震撼巴西文壇，成為拉美現代主義最著名的「障礙與命運」寓言。',
          knowledge: 'His hypnotic ten-line 1928 poem "In the Middle of the Road" (No Meio do Caminho) provoked fierce debate and became Brazil’s most famous modernist emblem.',
          quote: {
            quoteZh: '在路中央有一塊石頭／有一塊石頭在路中央。',
            quoteEn: 'In the middle of the road there was a stone / there was a stone in the middle of the road.',
            source: '〈路中央有塊石頭 No Meio do Caminho〉',
            langNote: '葡萄牙語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '七面詩・歪斜天使', name: 'Seven-Sided Poem', src: '〈七面詩〉', poemZh: '我出生時，一位活在陰影裡的歪斜天使說：去吧，卡洛斯，在人生中做個異類吧！', poem: 'When I was born, one of those crooked angels living in shadow said: Go on, Carlos! Be gauche in life.' },
            heavy:    { nameZh: '世界的情感', name: 'Sentiment of the World', src: '《世界的情感》', poemZh: '我只有兩隻手，和對這個世界的情感。', poem: 'I have only two hands and the sentiment of the world.' },
            special:  { nameZh: '路中巨石衝擊', name: 'Stone in the Road', src: '〈路中央有塊石頭〉', poemZh: '我疲倦的雙眼永遠不會忘記，路中央有一塊石頭。', poem: 'Never will I forget that in the middle of the road there was a stone.', spType: 'fast_proj', glyph: '石' },
            special2: { nameZh: '人民的玫瑰', name: 'The Rose of the People', src: '《人民的玫瑰》', poemZh: '一朵花穿破柏油路面，在寂靜中無畏綻放。', poem: 'A flower breaks through the asphalt—ugly, yet unmistakably a flower.', spType: 'antiair_pillar', glyph: '鐵' },
            super:    { nameZh: '伊塔比拉・路中央有塊石頭', name: 'In the Middle of the Road', src: '〈路中央有塊石頭〉', poemZh: '在路中央有一塊石頭，有一塊石頭在路中央！', poem: 'In the middle of the road there was a stone—there was a stone in the middle of the road!', superType: 'global_echo' }
          },
          stage: {
            id: 'drummond_itabira_stone',
            name: 'ITABIRA · STONE IN THE ROAD',
            nameZh: '伊塔比拉・紅土巨石古道',
            region: 'americas',
            hasArt: true,
            lore: 'Golden sunset over Itabira’s red-earth mountain road in Minas Gerais with its iconic iron-ore boulder.',
            loreZh: '巴西米納斯吉拉斯伊塔比拉紅土古道、殖民白牆與路旁鐵礦巨石。'
          }
        },

        // 12. 卡琳·博耶
        {
          id: 'karin_boye',
          name: 'KARIN BOYE',
          fullName: 'KARIN BOYE 卡琳·博耶',
          nameZh: '卡琳·博耶',
          country: 'SWEDEN',
          flag: '🇸🇪',
          years: '1900–1941',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'NORDIC MODERNIST · 北歐初春綻芽詩魂',
          style: 'SWEDISH MODERNIST LYRIC',
          accentCol: '#52b788',
          geo: { lat: 59.86, lon: 17.64, placeZh: '哥德堡・烏普薩拉（瑞典）', birth: 1900, death: 1941 },
          faction: { primary: '北歐現代主義', secondary: '女性詩歌先鋒' },
          bioZh: '二十世紀瑞典最傑出的現代主義女詩人與反烏托邦小說家（著有《卡洛卡因》）。她以清澈如冰泉、節奏鏗鏘而充滿生命痛感的詩句聞名北歐，〈當然，芽苞綻裂時會痛〉與〈行進之中〉被譽為瑞典語最動人、最常被傳誦的經典現代詩。',
          bio: 'One of Sweden’s greatest twentieth-century modernist poets and author of the dystopian classic "Kallocain." Karin Boye’s crystalline, fiercely honest poems—"Of Course It Hurts" and "In Motion"—capture the ache and courage of growth and transformation.',
          knowledgeZh: '博耶代表作〈當然，芽苞綻裂時會痛〉（Ja visst gör det ont）以春芽破殼、冰滴墜落為喻，寫出蛻變的痛楚與不可阻擋的新生力量，在北歐家喻戶曉。',
          knowledge: 'Her beloved poem "Of Course It Hurts" (Ja visst gör det ont) uses bursting spring buds to portray the pain and inevitability of renewal.',
          quote: {
            quoteZh: '當然，芽苞綻裂時會痛——否則春天為何猶豫不前？',
            quoteEn: 'Of course it hurts when buds burst—otherwise why would spring hesitate?',
            source: '〈當然，芽苞綻裂時會痛 Ja visst gör det ont〉',
            langNote: '瑞典語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '行進之中・啟程之風', name: 'In Motion (I rörelse)', src: '〈行進之中〉', poemZh: '誠然路途有目標與意義，但真正值得的是這段旅程。', poem: 'Yes, there is goal and meaning in our path—but it is the journey that is worth the toil.' },
            heavy:    { nameZh: '冰滴墜落', name: 'Falling Spring Drop', src: '〈當然，芽苞綻裂時會痛〉', poemZh: '當然，水滴墜落時會痛，顫抖著垂掛於枝梢。', poem: 'Of course it hurts when drops fall, trembling in fear of gravity.' },
            special:  { nameZh: '芽苞綻裂・初春破冰', name: 'Bursting Spring Buds', src: '〈當然，芽苞綻裂時會痛〉', poemZh: '當然，芽苞綻裂時會痛——否則春天為何猶豫？', poem: 'Of course it hurts when buds burst—why else would spring hesitate?', spType: 'boye_spring_buds', glyph: '芽' },
            special2: { nameZh: '白樺新生光柱', name: 'Uppsala Birch Renewal', src: '〈樹下的誓言〉', poemZh: '當外殼已無法容納新生，春光便從裂縫湧出。', poem: 'When no shelter can hold the new life, spring breaks through.', spType: 'antiair_pillar', glyph: '春' },
            super:    { nameZh: '當然，芽苞綻裂時會痛', name: 'Of Course It Hurts When Buds Burst', src: '〈當然，芽苞綻裂時會痛〉', poemZh: '當最深的恐懼消融，生命便在裂痛中迎向整個春天！', poem: 'When fear gives way, the bursting bud opens into all of spring!', superType: 'global_echo' }
          },
          stage: {
            id: 'karin_boye_uppsala_spring',
            name: 'UPPSALA · BURSTING BIRCH PROMENADE',
            nameZh: '烏普薩拉・初春綻芽林徑',
            region: 'europe',
            hasArt: true,
            lore: 'Crisp Nordic early spring promenade in Uppsala with melting snow, bursting silver-birch buds, and historic cathedral spires.',
            loreZh: '瑞典烏普薩拉初春融雪花崗岩長街、綻芽白樺林與紅磚大教堂尖塔。'
          }
        }
      ]
    });
  }
})();
