/* ============================================================================
   THE KING OF POETS — EXPANSION PACK: 9 WORLD POETRY ICONS
   新增 9 位中外古今知名詩人（含雙語簡介、真實詩句招式、專屬舞台、大圖與 4 格精靈圖）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬招式與大絕特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 范仲淹：漁家傲·長煙落日（飛渡孤煙波）
    window.KOP_VFX.registerSpecial('fan_autumn_smoke', ({ base, f, m, projectiles, spawnPopup, sfx }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#d4af37', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (42 + idx * 20), y: f.y - 108 + k * 26,
              vx: (590 + idx * 35) * f.facing, vy: k * 22,
              dmg: Math.ceil(m.dmg * 0.45), r: 19, color: idx === 1 ? '#d4af37' : '#ff8c42',
              glyph: m.glyph || '煙', owner: f, life: 1.7, spin: 12, moveObj: m
            });
          });
          sfx.orb();
        }
      })
    );

    // 范仲淹大絕：先天下之憂而憂（洞庭浩淼金潮）
    window.KOP_VFX.registerSuper('fan_dongting_tide', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.85;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#ffd700', true);
        for (let k = 0; k < 7; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'swarm', x: f.x + dir * (40 + k * 34), y: 505 - (k % 3) * 52,
            vx: (560 + k * 40) * dir, vy: (k % 2 ? 1 : -1) * 65,
            dmg: 6, r: 21, color: k % 2 ? '#ffd700' : '#4a90e2', glyph: '憂', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        ctx.strokeStyle = `rgba(212, 175, 55, ${0.85 * p})`;
        ctx.lineWidth = 7 * p;
        for (let w = 0; w < 3; w++) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 40) {
            const y = FLOOR - 75 - w * 42 + Math.sin(x * 0.015 + superFX.t * 6 + w) * 22;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
    });

    // 宮澤賢治大絕：銀河鐵道之夜（星軌列車貫穿）
    window.KOP_VFX.registerSuper('kenji_galactic_express', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#7ec8e3', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (30 + k * 38), y: 240 + (k % 4) * 75,
            vx: (620 + k * 30) * dir, vy: (k % 2 ? 20 : -20),
            dmg: 5, r: 18, color: k % 2 ? '#7ec8e3' : '#ffd166', glyph: '星', owner: f, life: 2.0, spin: 18, moveObj: sm
          });
        }
        closeHit(16, -410);
      },
      draw({ ctx, superFX, p, W }) {
        ctx.strokeStyle = `rgba(126, 200, 235, ${0.85 * p})`;
        ctx.lineWidth = 3 * p;
        for (let i = 0; i < 6; i++) {
          const y = 140 + i * 85;
          ctx.beginPath();
          ctx.moveTo(0, y + Math.sin(superFX.t * 4 + i) * 18);
          ctx.lineTo(W, y - Math.sin(superFX.t * 4 + i) * 18);
          ctx.stroke();
        }
      }
    });

    // 朗斯頓·休斯：爵士銅管音浪
    window.KOP_VFX.registerSpecial('hughes_blues_riff', ({ base, f, m, projectiles, spawnPopup, sfx }) =>
      Object.assign(base, {
        startup: 0.10, recovery: 0.20,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#f4a261', false);
          for (let k = 0; k < 3; k++) {
            projectiles.push({
              vfxKey: 'saxwave', shape: 'swarm', x: f.x + f.facing * (45 + k * 24), y: f.y - 115 + (k - 1) * 28,
              vx: (610 + k * 35) * f.facing, vy: (k - 1) * 30,
              dmg: Math.ceil(m.dmg * 0.44), r: 18, color: k === 1 ? '#ffd166' : '#e76f51',
              glyph: m.glyph || '藍', owner: f, life: 1.7, waveMove: true, moveObj: m
            });
          }
          sfx.orb();
        }
      })
    );
  }

  // ── 9 位中外古今知名詩人資料 ─────────────────────────────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      packId: 'world-icons-9',
      enabled: true,
      poets: [
        // 1. 范仲淹
        {
          id: 'fan_zhongyan',
          name: 'FAN ZHONGYAN',
          fullName: 'FAN ZHONGYAN 范仲淹',
          nameZh: '范仲淹',
          country: 'CHINA (NORTHERN SONG)',
          flag: '🇨🇳',
          years: '989–1052',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'NORTHERN SONG STATESMAN-POET · 北宋詞人名臣',
          style: 'FRONTIER & STATECRAFT',
          accentCol: '#d4af37',
          geo: { lat: 29.38, lon: 113.10, placeZh: '岳陽・蘇州', birth: 989, death: 1052 },
          faction: { primary: '北宋詩文革新', secondary: '邊塞豪放詞' },
          bioZh: '北宋政治家、軍事家與文學家，字希文，諡文正。慶曆新政主導者，鎮守西北邊塞期間寫下蒼涼悲壯的〈漁家傲·秋思〉，開宋詞邊塞豪放之先聲；應滕子京之請作〈岳陽樓記〉，「先天下之憂而憂，後天下之樂而樂」傳誦千古。',
          bio: 'Northern Song statesman, frontier commander, and pioneer of bold-heroic Song ci poetry. His frontier lyric "Fisherman’s Pride" broke from boudoir conventions, while "Memorial to Yueyang Tower" coined the enduring civic ethos of grieving before the world grieves and rejoicing only after it rejoices.',
          knowledgeZh: '范仲淹並未親臨岳陽樓，而是憑滕子京寄來的〈洞庭晚秋圖〉寫成名垂青史的〈岳陽樓記〉。',
          knowledge: 'Fan Zhongyan wrote the immortal "Memorial to Yueyang Tower" without visiting the tower in person, composing it from a scroll painting sent by his friend Teng Zijing.',
          quote: {
            quoteZh: '先天下之憂而憂，後天下之樂而樂。',
            quoteEn: 'Grieve before the world grieves; rejoice only after the world rejoices.',
            source: '〈岳陽樓記〉(1046)',
            langNote: '宋代古文／英譯'
          },
          moves: {
            light:    { nameZh: '碧雲天黃葉地', name: 'Jade Clouds, Yellow Leaves', src: '〈蘇幕遮·懷舊〉', poemZh: '碧雲天，黃葉地，秋色連波，波上寒煙翠。', poem: 'Jade-green clouds, yellow leaves carpeting the earth, autumn hues meeting the waves.' },
            heavy:    { nameZh: '濁酒一杯家萬里', name: 'A Cup of Unstrained Wine', src: '〈漁家傲·秋思〉', poemZh: '濁酒一杯家萬里，燕然未勒歸無計。', poem: 'One cup of cloudy wine, ten thousand miles from home.' },
            special:  { nameZh: '長煙落日孤城閉', name: 'Long Smoke, Setting Sun', src: '〈漁家傲·秋思〉', poemZh: '千嶂裏，長煙落日孤城閉。', poem: 'Among a thousand peaks, long smoke and setting sun, the lone city gates shut.', spType: 'fan_autumn_smoke', glyph: '煙' },
            special2: { nameZh: '明月高樓休獨倚', name: 'Bright Moon, High Tower', src: '〈蘇幕遮·懷舊〉', poemZh: '明月樓高休獨倚，酒入愁腸，化作相思淚。', poem: 'Lean not alone on the moonlit tower; wine turns to longing tears.', spType: 'antiair_pillar', glyph: '樓' },
            super:    { nameZh: '先天下之憂而憂', name: 'Memorial to Yueyang Tower', src: '〈岳陽樓記〉', poemZh: '銜遠山，吞長江，浩浩湯湯，橫無際涯。', poem: 'Holding distant hills, swallowing the Yangtze, vast and boundless.', superType: 'fan_dongting_tide' }
          },
          stage: {
            id: 'fan_zhongyan_yueyang',
            name: 'YUEYANG TOWER · DONGTING LAKE',
            nameZh: '岳陽樓・洞庭浩淼',
            region: 'eastasia',
            hasArt: true,
            lore: 'Golden sunset over Dongting Lake beneath the eaves of Yueyang Tower.',
            loreZh: '洞庭湖暮色金波與岳陽樓飛簷。'
          }
        },

        // 2. 上官婉兒
        {
          id: 'shangguan_waner',
          name: "SHANGGUAN WAN'ER",
          fullName: "SHANGGUAN WAN'ER 上官婉兒",
          nameZh: '上官婉兒',
          country: 'CHINA (TANG DYNASTY)',
          flag: '🇨🇳',
          years: '664–710',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'TANG IMPERIAL POET-MINISTER · 初唐巾幗宰相',
          style: 'IMPERIAL CALLIGRAPHY',
          accentCol: '#e63946',
          geo: { lat: 34.27, lon: 108.95, placeZh: '長安・洛陽', birth: 664, death: 710 },
          faction: { primary: '初唐宮廷詩壇', secondary: '沈宋律詩定型' },
          bioZh: '唐代女政治家、詩人與文壇評點宗師，武則天與唐中宗朝掌內制詔命，人稱「巾幗宰相」。曾主持評定天下詩賦，〈遊長寧公主流杯池〉二十五首清麗自然，並以〈彩書怨〉寫出深宮才女的孤寂與靈氣，推動近體律詩走向成熟。',
          bio: 'Tang Dynasty poet, imperial secretary, and foremost literary arbiter under Empress Wu Zetian and Emperor Zhongzong. She judged court poetry contests that helped codify regulated verse (lüshi), leaving luminous works like "Grief on Coloured Paper" and the twenty-five "Princess Changning’s Winding-Stream Pavilion" poems.',
          knowledgeZh: '中宗朝「昆明池賦詩」盛會上，群臣百餘首詩作皆由上官婉兒登樓評選高下，最終僅留沈佺期、宋之問二作，奠定唐代律詩正宗。',
          knowledge: 'At Emperor Zhongzong’s Kunming Lake poetry contest, Shangguan Wan’er judged over a hundred court poems from a high terrace, crowning only Shen Quanqi and Song Zhiwen and shaping Tang regulated verse.',
          quote: {
            quoteZh: '葉下洞庭初，思君萬里餘。',
            quoteEn: 'Leaves begin to fall across Dongting Lake; my longing reaches ten thousand miles.',
            source: '〈彩書怨〉',
            langNote: '唐代五律／英譯'
          },
          moves: {
            light:    { nameZh: '彩書怨', name: 'Grief on Coloured Paper', src: '〈彩書怨〉', poemZh: '葉下洞庭初，思君萬里餘。', poem: 'Leaves begin to fall across Dongting Lake.' },
            heavy:    { nameZh: '露濃香被冷', name: 'Heavy Dew, Chilled Brocade', src: '〈彩書怨〉', poemZh: '露濃香被冷，月落錦屏虛。', poem: 'Heavy dew chills the scented quilt; the moon sets behind an empty silk screen.' },
            special:  { nameZh: '游長寧公主流杯池', name: 'Winding-Stream Pavilion', src: '〈遊長寧公主流杯池〉', poemZh: '暫輟清齋出太常，空山一望轉蒼蒼。', poem: 'Stepping out from the shrine, the empty mountain deepens to azure.', spType: 'fast_proj', glyph: '彩' },
            special2: { nameZh: '駕幸新豐溫泉宮', name: 'Hot Springs Palace Verse', src: '〈駕幸新豐溫泉宮獻詩〉', poemZh: '三冬季月景龍年，萬乘觀風出灞川。', poem: 'In winter’s third month of Jinglong, imperial banners pass the Ba River.', spType: 'antiair_pillar', glyph: '詔' },
            super:    { nameZh: '欲寄相思意・唯有彩箋書', name: 'Scroll of Ten Thousand Miles', src: '〈彩書怨〉', poemZh: '欲寄江邊意，唯有彩箋書。', poem: 'Longing to send word across the river, only coloured stationery remains.', superType: 'global_echo' }
          },
          stage: {
            id: 'shangguan_waner_daming',
            name: 'DAMING PALACE · AUTUMN MOON',
            nameZh: '大明宮・麟德秋夜',
            region: 'eastasia',
            hasArt: true,
            lore: 'Crimson Tang palace lanterns and carved jade balustrades under an autumn moon.',
            loreZh: '大明宮秋夜紅燈與白玉雕欄。'
          }
        },

        // 3. 宮澤賢治
        {
          id: 'kenji_miyazawa',
          name: 'KENJI MIYAZAWA',
          fullName: 'KENJI MIYAZAWA 宮澤賢治',
          nameZh: '宮澤賢治',
          country: 'JAPAN',
          flag: '🇯🇵',
          years: '1896–1933',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'IWATE COSMIC POET · 銀河與修羅詩人',
          style: 'GALACTIC PASTORAL',
          accentCol: '#7ec8e3',
          geo: { lat: 39.39, lon: 141.11, placeZh: '岩手縣花卷市', birth: 1896, death: 1933 },
          faction: { primary: '日本大正昭和現代詩', secondary: '宇宙與農民詩學' },
          bioZh: '日本詩人、童話作家與農業指導者，生於岩手縣花卷。生前僅自費出版詩集《春與修羅》及童話集，將地質學、佛學、星象與東北農村苦難融為一體；逝世後手稿〈不畏風雨〉（雨ニモマケズ）與《銀河鐵道之夜》成為日本國民文學經典。',
          bio: 'Japanese poet, agronomist, and children’s author from Hanamaki, Iwate. Self-publishing "Spring and Asura" during his brief life, he fused geology, Buddhism, astronomy, and rural hardship; posthumously, "Be Not Defeated by the Rain" and "Night on the Galactic Railroad" became beloved modern classics.',
          knowledgeZh: '《春與修羅》中宮澤賢治自稱該書並非「詩集」，而是「心象素描」（mental sketch），認為萬物皆隨宇宙光波瞬息閃滅。',
          knowledge: 'Miyazawa insisted his debut volume "Spring and Asura" was not mere poetry but "mental sketches" recording flickering perceptions of a four-dimensional cosmos.',
          quote: {
            quoteZh: '不畏風，不畏雨，也不畏冬雪與酷暑。',
            quoteEn: 'Be not defeated by the rain, nor defeated by the wind, nor by snow or summer heat.',
            source: '〈雨ニモマケズ〉(1931)',
            langNote: '日文原作／漢譯'
          },
          moves: {
            light:    { nameZh: '春與修羅', name: 'Spring and Asura', src: '《春與修羅》', poemZh: '心象的藍色照明中，一具修羅正行走。', poem: 'Within the blue illumination of the mind’s image, an asura walks.' },
            heavy:    { nameZh: '永訣之朝', name: 'Morning of the Last Farewell', src: '〈永訣之朝〉', poemZh: '就在今天，你竟要往遠方去了啊，我親愛的妹妹。', poem: 'Before this very day ends, you are going far away, my sister.' },
            special:  { nameZh: '不畏風雨', name: 'Be Not Defeated by the Rain', src: '〈雨ニモマケズ〉', poemZh: '雨ニモマケズ，風ニモマケズ。', poem: 'Be not defeated by the rain, be not defeated by the wind.', spType: 'fast_proj', glyph: '雨' },
            special2: { nameZh: '小岩井農場', name: 'Koiwai Farm', src: '〈小岩井農場〉', poemZh: '雲雀在透明的氣層上鳴囀。', poem: 'Skylarks sing above the transparent atmospheric layer.', spType: 'antiair_pillar', glyph: '雲' },
            super:    { nameZh: '銀河鐵道之夜', name: 'Night on the Galactic Railroad', src: '《銀河鐵道之夜》', poemZh: '天鵝座與南十字星，列車沿銀河光帶馳去。', poem: 'Past Cygnus and the Southern Cross, the train glides along the Milky Way.', superType: 'kenji_galactic_express' }
          },
          stage: {
            id: 'kenji_miyazawa_iwate',
            name: 'IWATE · GALACTIC RAILWAY',
            nameZh: '岩手縣・銀河鐵道',
            region: 'eastasia',
            hasArt: true,
            lore: 'Highland grass beneath a luminous Milky Way and distant steam train.',
            loreZh: '銀河星圖與岩手高原上的夜間蒸氣列車。'
          }
        },

        // 4. 朗斯頓·休斯
        {
          id: 'langston_hughes',
          name: 'LANGSTON HUGHES',
          fullName: 'LANGSTON HUGHES 朗斯頓・休斯',
          nameZh: '朗斯頓・休斯',
          country: 'USA',
          flag: '🇺🇸',
          years: '1901–1967',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'HARLEM RENAISSANCE LAUREATE · 哈林爵士詩王',
          style: 'JAZZ & BLUES RHYTHM',
          accentCol: '#f4a261',
          geo: { lat: 40.81, lon: -73.95, placeZh: '紐約哈林區', birth: 1901, death: 1967 },
          faction: { primary: '哈林文藝復興', secondary: '爵士藍調詩學' },
          bioZh: '美國非裔詩人、小說家與劇作家，哈林文藝復興核心旗手、「爵士詩」開創者。十九歲寫成〈黑人談河流〉一舉成名，畢生以藍調節奏與街頭口語書寫非裔美國人的尊嚴、夢碎與韌性，〈哈林〉中「被推遲的夢想」成為二十世紀民權運動不朽意象。',
          bio: 'Leading voice of the Harlem Renaissance and pioneer of jazz poetry. Rising to fame at nineteen with "The Negro Speaks of Rivers," Hughes wove blues syncopation and everyday speech into celebrations of Black resilience, coining the iconic "dream deferred" in "Harlem."',
          knowledgeZh: '休斯十九歲搭乘火車橫渡密西西比河去見父親時，在車廂信封背面寫下了傳世名作〈黑人談河流〉。',
          knowledge: 'Hughes wrote "The Negro Speaks of Rivers" at age nineteen on the back of an envelope while crossing the Mississippi River by train.',
          quote: {
            quoteZh: '我的靈魂深邃如河流。',
            quoteEn: 'My soul has grown deep like the rivers.',
            source: 'The Negro Speaks of Rivers (1921)',
            langNote: '英文原作'
          },
          moves: {
            light:    { nameZh: '我亦歌唱美國', name: 'I, Too', src: 'I, Too (1926)', poemZh: '我也歌唱美國。我是那膚色較深的兄弟。', poem: 'I, too, sing America. I am the darker brother.' },
            heavy:    { nameZh: '疲倦的藍調', name: 'The Weary Blues', src: 'The Weary Blues (1926)', poemZh: '隨著那昏沉節拍前後搖擺，他讓琴鍵發出一聲悲鳴。', poem: 'Droning a drowsy syncopated tune, rocking back and forth to a mellow croon.' },
            special:  { nameZh: '黑人談河流', name: 'The Negro Speaks of Rivers', src: 'The Negro Speaks of Rivers (1921)', poemZh: '我認識古老如世界、古老如人類血脈流轉的河流。', poem: 'I’ve known rivers ancient as the world and older than the flow of human blood.', spType: 'hughes_blues_riff', glyph: '河' },
            special2: { nameZh: '夢想之歌', name: 'Dreams', src: 'Dreams (1923)', poemZh: '緊緊抓住夢想，若夢想消逝，生命便如折翼之鳥。', poem: 'Hold fast to dreams, for if dreams die, life is a broken-winged bird.', spType: 'antiair_pillar', glyph: '夢' },
            super:    { nameZh: '哈林：被推遲的夢想', name: 'Harlem (A Dream Deferred)', src: 'Harlem (1951)', poemZh: '被推遲的夢想會怎樣？它會像烈日下的葡萄乾那樣乾枯，還是爆發？', poem: 'What happens to a dream deferred? Does it dry up like a raisin in the sun—or does it explode?', superType: 'global_echo' }
          },
          stage: {
            id: 'langston_hughes_harlem',
            name: 'HARLEM · JAZZ NIGHT',
            nameZh: '哈林區・爵士夜巷',
            region: 'americas',
            hasArt: true,
            lore: 'Wet 1920s Harlem cobblestones reflecting golden jazz club marquee lights.',
            loreZh: '1920年代哈林區雨夜石板街與金色爵士俱樂部霓虹。'
          }
        },

        // 5. E·E·卡明斯
        {
          id: 'ee_cummings',
          name: 'E. E. CUMMINGS',
          fullName: 'E. E. CUMMINGS E・E・卡明斯',
          nameZh: 'E·E·卡明斯',
          country: 'USA',
          flag: '🇺🇸',
          years: '1894–1962',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'TYPOGRAPHIC MODERNIST · 視覺排版實驗詩人',
          style: 'SYNTAX & PUNCTUATION',
          accentCol: '#e07a5f',
          geo: { lat: 40.73, lon: -74.00, placeZh: '紐約格林威治村', birth: 1894, death: 1962 },
          faction: { primary: '美國現代主義', secondary: '具體詩與排版實驗' },
          bioZh: '美國現代主義詩人與畫家，以徹底顛覆標點、括號、斷行與大小寫著稱（常小寫署名為 e e cummings）。他在〈l(a〉僅用四個字拆解落葉飄零的孤獨軌跡，亦寫出〈i carry your heart with me〉等二十世紀最動人的現代情詩。',
          bio: 'American modernist poet and painter famed for radical typography, fractured syntax, and lowercase intimacy. From the cascading single falling leaf of "l(a" to the lyrical devotion of "i carry your heart with me," he turned page space itself into choreography.',
          knowledgeZh: '卡明斯將「一片落葉」(a leaf falls) 嵌進「孤獨」(loneliness) 之中寫成僅 20 個字母的〈l(a〉，成為英語現代詩最著名的視覺詩之一。',
          knowledge: 'In his miniature masterpiece "l(a," Cummings splits the word "loneliness" around "(a leaf falls)" down the page, mimicking the drift of a single autumn leaf.',
          quote: {
            quoteZh: '我將你的心帶在身上（我把它藏在我的心裡）。',
            quoteEn: 'i carry your heart with me(i carry it in my heart)',
            source: 'i carry your heart with me (1952)',
            langNote: '英文原作'
          },
          moves: {
            light:    { nameZh: 'since feeling is first', name: 'since feeling is first', src: 'since feeling is first (1926)', poemZh: '既然感覺居於首位，誰若把心交給語法，便永遠無法吻你。', poem: 'since feeling is first who pays any attention to the syntax of things will never wholly kiss you.' },
            heavy:    { nameZh: 'anyone lived in a pretty how town', name: 'anyone lived in a pretty how town', src: '50 Poems (1940)', poemZh: '「任何人」住在一座頗為「如何」的小鎮，掛著許多飄動的鐘。', poem: 'anyone lived in a pretty how town (with up so floating many bells down).' },
            special:  { nameZh: 'l(a — 一片落葉', name: 'l(a (a leaf falls)', src: '95 Poems (1958)', poemZh: '孤(一片葉子飄落)獨。', poem: 'l(a / le / af / fa / ll / s) / one / l / iness.', spType: 'fast_proj', glyph: '葉' },
            special2: { nameZh: 'in Just- spring', name: 'in Just-', src: 'Tulips and Chimneys (1923)', poemZh: '正值春泥爛漫之時，跛腳的氣球人吹響遠處的哨聲。', poem: 'in Just- spring when the world is mud-luscious the little lame balloonman whistles far and wee.', spType: 'antiair_pillar', glyph: '春' },
            super:    { nameZh: 'i carry your heart with me', name: 'i carry your heart with me', src: '95 Poems (1958)', poemZh: '這是最深的秘密，無人知曉；這是根中之根，芽中之芽。', poem: 'here is the deepest secret nobody knows (here is the root of the root and the bud of the bud).', superType: 'global_echo' }
          },
          stage: {
            id: 'ee_cummings_village',
            name: 'GREENWICH VILLAGE · AUTUMN',
            nameZh: '格林威治村・秋葉小院',
            region: 'americas',
            hasArt: true,
            lore: 'Red-brick Greenwich Village courtyard filled with drifting autumn maple leaves.',
            loreZh: '紐約格林威治村紅磚小院與紛飛秋葉。'
          }
        },

        // 6. 貝托爾特·布萊希特
        {
          id: 'bertolt_brecht',
          name: 'BERTOLT BRECHT',
          fullName: 'BERTOLT BRECHT 貝托爾特・布萊希特',
          nameZh: '貝托爾特・布萊希特',
          country: 'GERMANY',
          flag: '🇩🇪',
          years: '1898–1956',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'EPIC THEATRE POET · 史詩劇場冷峻詩人',
          style: 'VERFREMDUNG & SATIRE',
          accentCol: '#c1121f',
          geo: { lat: 52.52, lon: 13.38, placeZh: '奧格斯堡・柏林', birth: 1898, death: 1956 },
          faction: { primary: '德國表現與現代主義', secondary: '政治流亡詩學' },
          bioZh: '德國戲劇家與現代大詩人，「史詩劇場」與「陌生化效果」理論創立者。納粹掌權後流亡北歐與美國十四年，寫下〈致後代〉（「在黑暗的時代，還會有歌唱嗎？」）與〈斯文堡詩集〉，以冷靜銳利、近似格言的日常語言剖析歷史暴政與人性。',
          bio: 'German poet and playwright who reshaped modern theatre with epic theatre and the alienation effect. Exiled for fourteen years under Nazi rule, he composed "To Those Born After" and "Svendborg Poems" in spare, razor-sharp vernacular confronting war and tyranny.',
          knowledgeZh: '〈致後代〉名句「在黑暗的時代，還會有歌唱嗎？是的，也會有歌唱，歌唱這黑暗的時代」常被銘刻於二十世紀反極權紀念碑上。',
          knowledge: 'Brecht’s "To Those Born After" famously asks: "In the dark times, will there also be singing? Yes, there will also be singing. About the dark times."',
          quote: {
            quoteZh: '在黑暗的時代，還會有歌唱嗎？是的，也會有歌唱，歌唱這黑暗的時代。',
            quoteEn: 'In the dark times, will there also be singing? Yes, there will also be singing. About the dark times.',
            source: 'An die Nachgeborenen (1939)',
            langNote: '德文原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '憶瑪麗・A', name: 'Erinnerung an die Marie A.', src: 'Erinnerung an die Marie A. (1920)', poemZh: '我早已忘記她的臉龐，只記得高空那朵極白的雲。', poem: 'That white cloud high above the plum tree is all I remember of her face.' },
            heavy:    { nameZh: '麥克刀之歌', name: 'Die Moritat von Mackie Messer', src: 'Die Dreigroschenoper (1928)', poemZh: '鯊魚有鋒利的牙齒，就露在臉龐上。', poem: 'Oh, the shark, babe, has such teeth, dear, and it shows them pearly white.' },
            special:  { nameZh: '斯文堡詩集', name: 'Svendborger Gedichte', src: 'Svendborger Gedichte (1939)', poemZh: '牆上用粉筆寫著：他們想要戰爭。寫下這句的人已經倒下。', poem: 'On the wall was chalked: They want war. He who wrote it has already fallen.', spType: 'fast_proj', glyph: '劇' },
            special2: { nameZh: '一個讀書工人的疑問', name: 'Fragen eines lesenden Arbeiters', src: 'Fragen eines lesenden Arbeiters (1935)', poemZh: '七座城門的底比斯是誰建的？書上只寫著國王的名字。', poem: 'Who built the seven gates of Thebes? The books are filled with names of kings.', spType: 'antiair_pillar', glyph: '問' },
            super:    { nameZh: '致後代', name: 'An die Nachgeborenen', src: 'An die Nachgeborenen (1939)', poemZh: '真的，我活在黑暗的時代！', poem: 'Truly, I live in dark times! Think of us with forbearance.', superType: 'global_echo' }
          },
          stage: {
            id: 'bertolt_brecht_berliner',
            name: 'BERLINER ENSEMBLE · STAGE',
            nameZh: '柏林劇團・聚光舞台',
            region: 'europe',
            hasArt: true,
            lore: 'Dramatic 1920s Berlin epic theatre stage lit by overhead spotlights.',
            loreZh: '1920年代柏林史詩劇場聚光燈與紅絲絨幕布。'
          }
        },

        // 7. 威爾弗雷德·歐文
        {
          id: 'wilfred_owen',
          name: 'WILFRED OWEN',
          fullName: 'WILFRED OWEN 威爾弗雷德・歐文',
          nameZh: '威爾弗雷德・歐文',
          country: 'UNITED KINGDOM',
          flag: '🇬🇧',
          years: '1893–1918',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'WWI TRENCH POET · 一戰戰壕輓歌詩人',
          style: 'HALF-RHYME ELEGY',
          accentCol: '#8d99ae',
          geo: { lat: 52.86, lon: -3.05, placeZh: '什羅普郡・索姆河', birth: 1893, death: 1918 },
          faction: { primary: '英國戰爭詩人', secondary: '半韻輓歌詩學' },
          bioZh: '英國一次世界大戰最偉大的戰爭詩人。他在法國前線親歷毒氣與泥濘戰壕，在停戰鐘聲敲響前一星期陣亡，年僅二十五歲。其遺作〈為注定滅亡的青年寫的讚美詩〉、〈奇異的會面〉與〈為國捐軀何其甜蜜〉撕破戰爭榮光神話，徹底改寫現代英語戰爭詩。',
          bio: 'Foremost British poet of the First World War, killed in action in France just one week before the 1918 Armistice at age twenty-five. In "Anthem for Doomed Youth," "Strange Meeting," and "Dulce et Decorum Est," his haunting half-rhymes exposed the pity and horror of trench warfare.',
          knowledgeZh: '歐文陣亡於 1918 年 11 月 4 日；他父母收到陣亡電報的那天，正是 11 月 11 日全城鳴響停戰鐘聲的上午。',
          knowledge: 'Owen was killed on November 4, 1918; the telegram informing his parents arrived on November 11 just as the Armistice church bells began to ring.',
          quote: {
            quoteZh: '我的主題是戰爭，以及戰爭的悲憫。詩就在那悲憫之中。',
            quoteEn: 'My subject is War, and the pity of War. The Poetry is in the pity.',
            source: 'Preface to Poems (1920)',
            langNote: '英文原作'
          },
          moves: {
            light:    { nameZh: '徒勞', name: 'Futility', src: 'Futility (1918)', poemZh: '把他移到陽光下——陽光總能輕輕喚醒他。', poem: 'Move him into the sun—gently its touch awoke him once.' },
            heavy:    { nameZh: '哨兵', name: 'The Sentry', src: 'The Sentry (1918)', poemZh: '我們守著一個被泥漿與黑雨灌滿的舊德軍地堡。', poem: 'We’d found an old Boche dug-out, and he stood guard at the stair.' },
            special:  { nameZh: '為國捐軀何其甜蜜', name: 'Dulce et Decorum Est', src: 'Dulce et Decorum Est (1917)', poemZh: '毒氣！毒氣！快一點，夥計們！在笨拙的摸索中戴上頭盔。', poem: 'Gas! GAS! Quick, boys!—An ecstasy of fumbling, fitting the clumsy helmets just in time.', spType: 'fast_proj', glyph: '霧' },
            special2: { nameZh: '為注定滅亡的青年寫的讚美詩', name: 'Anthem for Doomed Youth', src: 'Anthem for Doomed Youth (1917)', poemZh: '為這些像牲畜般死去的人，響起什麼喪鐘？只有大砲的狂怒。', poem: 'What passing-bells for these who die as cattle? Only the monstrous anger of the guns.', spType: 'antiair_pillar', glyph: '鐘' },
            super:    { nameZh: '奇異的會面', name: 'Strange Meeting', src: 'Strange Meeting (1918)', poemZh: '「我是你殺死的敵人，我的朋友。我在這幽暗中認出了你。」', poem: '"I am the enemy you killed, my friend. I knew you in this dark."', superType: 'global_echo' }
          },
          stage: {
            id: 'wilfred_owen_somme',
            name: 'SOMME VALLEY · MISTY DAWN',
            nameZh: '索姆河・黎明戰壕',
            region: 'europe',
            hasArt: true,
            lore: 'Misty silver dawn over Somme poppies and weathered wooden fence posts.',
            loreZh: '索姆河畔銀霧黎明與紅罌粟花。'
          }
        },

        // 8. 米爾扎·加利卜
        {
          id: 'mirza_ghalib',
          name: 'MIRZA GHALIB',
          fullName: 'MIRZA GHALIB 米爾扎・加利卜',
          nameZh: '米爾扎・加利卜',
          country: 'INDIA',
          flag: '🇮🇳',
          years: '1797–1869',
          region: 'southasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'MUGHAL GHAZAL MASTER · 烏爾都加扎勒詩聖',
          style: 'PHILOSOPHICAL GHAZAL',
          accentCol: '#9b2226',
          geo: { lat: 28.65, lon: 77.23, placeZh: '阿格拉・德里', birth: 1797, death: 1869 },
          faction: { primary: '烏爾都與波斯古典詩', secondary: '莫臥兒德里詩派' },
          bioZh: '莫臥兒帝國末年最偉大的烏爾都語與波斯語詩人，出生於阿格拉、久居德里。他將傳統加扎勒（Ghazal）抒情詩推向哲思與機智的巔峰，筆下既有對愛與失落的深沉嘆息，也有對命運與神明的反諷詰問；其《加利卜詩集》（Diwan-e-Ghalib）至今在南亞家喻戶曉。',
          bio: 'Foremost Urdu and Persian poet of the late Mughal era, celebrated across South Asia for transforming the classical ghazal with philosophical wit, irony, and aching longing. Living through the twilight of Mughal Delhi, his "Diwan-e-Ghalib" remains one of the most quoted works in Urdu literature.',
          knowledgeZh: '加利卜生前常自負波斯語詩才高於烏爾都語，但後世令他名垂千古的卻是那本篇幅精煉的《烏爾都語詩集》。',
          knowledge: 'Ghalib prized his Persian verse above all else during his lifetime, yet it was his slim Urdu "Diwan-e-Ghalib" that secured his immortal fame across South Asia.',
          quote: {
            quoteZh: '千般願望如此熾烈，每一願望都足以令我窒息。',
            quoteEn: 'Thousands of desires, each worth dying for—many were fulfilled, yet too few remained.',
            source: 'Hazaaron Khwahishein Aisi (Diwan-e-Ghalib)',
            langNote: '烏爾都語原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '天真之心（Dil-e-Nadaan）', name: 'Dil-e-Nadaan', src: 'Diwan-e-Ghalib', poemZh: '天真的心啊，你究竟怎麼了？這場痛楚的解藥究竟何在？', poem: 'O naive heart, what has come over you? What cure exists for this ache?' },
            heavy:    { nameZh: '塵世不過孩童遊戲', name: 'Bazeecha-e-Atfal', src: 'Diwan-e-Ghalib', poemZh: '這塵世在我眼中不過是一場孩童的遊戲。', poem: 'The world is nothing to me but a children’s playground.' },
            special:  { nameZh: '千般願望（Hazaaron Khwahishein）', name: 'Hazaaron Khwahishein Aisi', src: 'Diwan-e-Ghalib', poemZh: '千般願望如此熾烈，每一願望都值得為之死去。', poem: 'Thousands of desires, each worth dying for.', spType: 'fast_proj', glyph: '焰' },
            special2: { nameZh: '愛是一團火（Ishq Par Zor Nahin）', name: 'Ishq Par Zor Nahin', src: 'Diwan-e-Ghalib', poemZh: '愛是不受意志駕馭的火焰，無人能令它點燃或熄滅。', poem: 'Love is that fire, Ghalib, which none can kindle or extinguish at will.', spType: 'antiair_pillar', glyph: '火' },
            super:    { nameZh: '加利卜詩集・燭庭長歌', name: 'Diwan-e-Ghalib', src: 'Diwan-e-Ghalib (1841)', poemZh: '詩句在燭火與夜風之間化作不滅星辰。', poem: 'Verses ignite between courtyard lamps and the night wind of Delhi.', superType: 'global_echo' }
          },
          stage: {
            id: 'mirza_ghalib_delhi',
            name: 'OLD DELHI · HAVELI COURTYARD',
            nameZh: '舊德里・哈維里燭庭',
            region: 'southasia',
            hasArt: true,
            lore: 'Red sandstone Mughal courtyard in Old Delhi glowing with evening oil lamps.',
            loreZh: '舊德里紅砂岩莫臥兒庭院與暮色油燈。'
          }
        },

        // 9. 朱迪絲·賴特
        {
          id: 'judith_wright',
          name: 'JUDITH WRIGHT',
          fullName: 'JUDITH WRIGHT 朱迪絲・賴特',
          nameZh: '朱迪絲・賴特',
          country: 'AUSTRALIA',
          flag: '🇦🇺',
          years: '1915–2000',
          region: 'oceania',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'AUSTRALIAN ECOLOGICAL LAUREATE · 澳洲大地與生態詩人',
          style: 'OUTBACK & CONSERVATION',
          accentCol: '#52b788',
          geo: { lat: -30.51, lon: 151.67, placeZh: '新南威爾斯新英格蘭高原', birth: 1915, death: 2000 },
          faction: { primary: '澳洲現代詩', secondary: '生態與原住民正義詩學' },
          bioZh: '二十世紀澳洲最具影響力的女詩人與環保運動先驅，生於新南威爾斯阿米代爾牧場家族。其詩作〈趕牛人〉、〈在我歲月之南〉與〈移動的影像〉細緻描繪澳洲內陸土地、時間記憶與殖民歷史傷痕，晚年積極投身大堡礁保育與澳洲原住民土地權益運動。',
          bio: 'One of Australia’s most influential twentieth-century poets and pioneering environmentalist. Born on a New England Tablelands station, her poems "Bullocky," "South of My Days," and "The Moving Image" forged a distinctly Australian ecological voice while confronting colonial history.',
          knowledgeZh: '賴特不僅以詩聞名，還共同創立了澳洲野生動物保育協會，成功發起運動阻止大堡礁被開採石灰岩與石油。',
          knowledge: 'Beyond poetry, Judith Wright co-founded the Wildlife Preservation Society of Queensland and helped lead the campaign that saved the Great Barrier Reef from oil drilling.',
          quote: {
            quoteZh: '在我歲月之南，是我記憶裡的那片高原：冬日冰寒，高崖峭立。',
            quoteEn: 'South of my days’ circle, part of my blood’s country, rises that tableland, high delicate outline.',
            source: 'South of My Days (1946)',
            langNote: '英文原作'
          },
          moves: {
            light:    { nameZh: '在我歲月之南', name: 'South of My Days', src: 'South of My Days (1946)', poemZh: '我血液所屬的國度，那片高峻而清冽的高原。', poem: 'South of my days’ circle, part of my blood’s country, rises that tableland.' },
            heavy:    { nameZh: '趕牛人', name: 'Bullocky', src: 'Bullocky (1946)', poemZh: '草地上長滿甜美的葡萄藤，先驅者的夢在陽光下發芽。', poem: 'Grass is across the waggon-tracks, and plough strikes bone beneath the grass.' },
            special:  { nameZh: '女人致男人', name: 'Woman to Man', src: 'Woman to Man (1949)', poemZh: '那無眼的、在黑暗中搏動的勞作者，是我們共通的愛與恐懼。', poem: 'The eyeless labourer in the night, the selfless, shapeless seed I hold.', spType: 'fast_proj', glyph: '枝' },
            special2: { nameZh: '燃燒的樹', name: 'Request to a Year', src: 'Request to a Year (1955)', poemZh: '若今年要賜予我什麼，請賜予我那畫下冰川瞬間的冷靜之手。', poem: 'If the year is meditating a suitable gift, I should like it to be the attitude of my great-great-grandmother.', spType: 'antiair_pillar', glyph: '風' },
            super:    { nameZh: '移動的影像', name: 'The Moving Image', src: 'The Moving Image (1946)', poemZh: '時間是將一切鑄成同一道火焰的風。', poem: 'Time is a fire that consumes and renews the ancient plateau.', superType: 'global_echo' }
          },
          stage: {
            id: 'judith_wright_newengland',
            name: 'NEW ENGLAND TABLELANDS · EUCALYPTUS',
            nameZh: '新英格蘭・桉樹高原',
            region: 'oceania',
            hasArt: true,
            lore: 'Sunlit silver-barked eucalyptus trees overlooking golden Australian outback ridges.',
            loreZh: '澳洲新英格蘭高原銀皮桉樹與金色山脊。'
          }
        }
      ]
    });
  }
})();
