/* ============================================================================
   THE KING OF POETS — EXPANSION PACK 2: 12 WORLD & CHINESE POETRY ICONS
   新增 12 位中外古今知名詩人（含雙語簡介、真實詩句／詞作招式、專屬舞台、大圖與 4 格精靈圖）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬招式與大絕特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 林夕大絕：夕陽無限好（維港暮色霓虹雨幕）
    window.KOP_VFX.registerSuper('linxi_sunset_harbour', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#ff9f1c', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (36 + k * 34), y: 220 + (k % 4) * 72,
            vx: (600 + k * 28) * dir, vy: (k % 2 ? 18 : -18),
            dmg: 5, r: 19, color: k % 2 ? '#ff9f1c' : '#5ce1e6', glyph: '夕', owner: f, life: 2.0, spin: 16, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(255, 159, 28, ${0.32 * p})`);
        grad.addColorStop(1, `rgba(92, 225, 230, ${0.18 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
        ctx.strokeStyle = `rgba(255, 209, 102, ${0.8 * p})`;
        ctx.lineWidth = 4 * p;
        ctx.beginPath();
        ctx.arc(W * 0.5, 250, 95 + Math.sin(superFX.t * 4) * 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    // 保羅·瓦雷里：海濱墓園（起風了，唯有努力活下去）
    window.KOP_VFX.registerSuper('valery_sea_wind', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.85;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#72efdd', true);
        for (let k = 0; k < 7; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'swarm', x: f.x + dir * (40 + k * 34), y: 490 - (k % 3) * 55,
            vx: (580 + k * 38) * dir, vy: (k % 2 ? 1 : -1) * 55,
            dmg: 6, r: 20, color: k % 2 ? '#72efdd' : '#ffd166', glyph: '風', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -410);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        ctx.strokeStyle = `rgba(114, 239, 221, ${0.8 * p})`;
        ctx.lineWidth = 6 * p;
        for (let w = 0; w < 3; w++) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 40) {
            const y = FLOOR - 80 - w * 45 + Math.sin(x * 0.016 + superFX.t * 6 + w) * 26;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
    });

    // 埃利蒂斯：愛琴海太陽（阿克西翁·艾斯提聖頌光環）
    window.KOP_VFX.registerSuper('elytis_aegean_sun', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#ffd60a', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (36 + k * 32), y: 240 + (k % 4) * 68,
            vx: (630 + k * 28) * dir, vy: (k % 2 ? 14 : -14),
            dmg: 5, r: 19, color: k % 2 ? '#ffd60a' : '#4cc9f0', glyph: '光', owner: f, life: 2.0, spin: 20, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W }) {
        ctx.strokeStyle = `rgba(255, 214, 10, ${0.85 * p})`;
        ctx.lineWidth = 5 * p;
        ctx.beginPath();
        ctx.arc(W * 0.5, 230, 115 + Math.sin(superFX.t * 5) * 14, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    // 巴赫曼：被延緩的時日（餘燼火花連射）
    window.KOP_VFX.registerSpecial('bachmann_ember_keys', ({ base, f, m, projectiles, spawnPopup, sfx }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#e63946', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (44 + idx * 18), y: f.y - 108 + k * 26,
              vx: (610 + idx * 32) * f.facing, vy: k * 18,
              dmg: Math.ceil(m.dmg * 0.45), r: 18, color: idx === 1 ? '#ffb703' : '#e63946',
              glyph: m.glyph || '火', owner: f, life: 1.75, spin: 16, moveObj: m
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
      packId: 'world-icons-12b',
      enabled: true,
      poets: [
        // 1. 小林一茶
        {
          id: 'kobayashi_issa',
          name: 'KOBAYASHI ISSA',
          fullName: 'KOBAYASHI ISSA 小林一茶',
          nameZh: '小林一茶',
          country: 'JAPAN (EDO)',
          flag: '🇯🇵',
          years: '1763–1828',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'EDO HAIKU MASTER · 天涯孤旅俳諧師',
          style: 'HUMANIST HAIKU',
          accentCol: '#52b788',
          geo: { lat: 36.79, lon: 138.20, placeZh: '信濃柏原（長野）', birth: 1763, death: 1828 },
          faction: { primary: '日本江戶俳諧', secondary: '平民自然派' },
          bioZh: '日本江戶時代四大俳人之一，與松尾芭蕉、與謝蕪村並稱。一生歷經喪親、貧病與子女早夭，卻以極度真摯、幽默而慈悲的口語白話寫麻雀、瘦蛙、蝸牛與露水，留下〈雀の子〉、〈瘦蛙〉與《おらが春》等近兩萬首俳句，被譽為最貼近庶民呼吸的俳聖。',
          bio: 'One of Edo Japan’s foremost haiku masters alongside Basho and Buson. Despite a life of poverty and bereavement, Issa wrote nearly 20,000 haiku with disarming humour, colloquial warmth, and tenderness toward sparrows, frogs, snails, and dew.',
          knowledgeZh: '一茶晚年悼念早夭愛女所寫的名句「露の世は露の世ながらさりながら」（露水之世雖是露水之世，然而……），以欲言又止的餘韻成為日本文學最動人的悲嘆之一。',
          knowledge: 'Issa’s elegiac haiku for his infant daughter—"This dewdrop world is a dewdrop world, and yet, and yet..."—remains one of the most poignant lines in Japanese poetry.',
          quote: {
            quoteZh: '瘦蛙莫輸了，一茶在此為你助陣。',
            quoteEn: 'Lean frog, do not give up—Issa is right here on your side!',
            source: '〈痩蛙まけるな一茶是に有〉',
            langNote: '江戶俳句／中譯'
          },
          moves: {
            light:    { nameZh: '雀の子・小麻雀', name: 'Little Sparrow', src: '〈雀の子そこのけそこのけ〉', poemZh: '小麻雀讓一讓、讓一讓，老馬要走過去了。', poem: 'Little sparrow, out of the way, out of the way—Mr. Horse is coming through!' },
            heavy:    { nameZh: '瘦蛙助陣', name: 'Cheer for the Lean Frog', src: '〈痩蛙まけるな〉', poemZh: '瘦蛙莫輸了，一茶在此為你助陣。', poem: 'Lean frog, do not lose—Issa is here beside you.' },
            special:  { nameZh: '蝸牛登富士', name: 'Snail Climbing Fuji', src: '〈かたつむり〉', poemZh: '小蝸牛啊，慢慢地、慢慢地爬上富士山吧。', poem: 'O snail, climb Mount Fuji, but slowly, slowly!', spType: 'fast_proj', glyph: '俳' },
            special2: { nameZh: '露水之世', name: 'This Dewdrop World', src: '《おらが春》', poemZh: '露水之世雖是露水之世，然而、然而……。', poem: 'This dewdrop world is a dewdrop world, and yet, and yet...', spType: 'antiair_pillar', glyph: '露' },
            super:    { nameZh: '我春・萬物有靈', name: 'My Spring (Oraga Haru)', src: '《おらが春》', poemZh: '來和我一起玩吧，沒有父母的小麻雀！', poem: 'Come play with me, little sparrow who has no mother and no father!', superType: 'global_echo' }
          },
          stage: {
            id: 'kobayashi_issa_shinano',
            name: 'SHINANO · BAMBOO HERMITAGE',
            nameZh: '信濃・孤茶草庵',
            region: 'eastasia',
            hasArt: true,
            lore: 'Thatched Edo hut beside a misty Shinano lotus pond where sparrows and frogs gather.',
            loreZh: '信濃柏原薄霧蓮池畔的簡樸草庵與竹筧石鉢。'
          }
        },

        // 2. 林夕
        {
          id: 'lin_xi',
          name: 'LIN XI (ALBERT LEUNG)',
          fullName: 'LIN XI 林夕',
          nameZh: '林夕',
          country: 'HONG KONG',
          flag: '🇭🇰',
          years: '1961–',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'HONG KONG LYRICIST & POET · 粵語詞神',
          style: 'CANTONESE POETIC LYRIC',
          accentCol: '#ff9f1c',
          geo: { lat: 22.32, lon: 114.17, placeZh: '香港（香港大學出身）', birth: 1961, death: null },
          faction: { primary: '香港當代詩詞', secondary: '粵語流行詞壇' },
          bioZh: '原名梁偉文，香港最具代表性的填詞人、詩人與散文家，畢業於香港大學中文系。三十餘年間創作逾四千首粵語與國語歌詞，將古典詞境、禪宗無常與現代都市孤寂熔於一爐，〈似是故人來〉、〈約定〉、〈百年孤寂〉、〈富士山下〉與〈夕陽無限好〉成為幾代華語聽眾的集體詩篇。',
          bio: 'Born Albert Leung Wai-man, Hong Kong’s preeminent lyricist and poet, trained in Chinese literature at the University of Hong Kong. Across more than 4,000 lyrics, he fused classical Chinese poetics, Buddhist impermanence, and urban melancholy into modern cultural canon.',
          knowledgeZh: '林夕筆名取自簡體字「夢」拆開上下為「林夕」，意謂「在夢境中寫作的人」；其詞作屢獲香港電影金像獎與台灣金曲獎最佳作詞人殊榮。',
          knowledge: 'His pen name "Lin Xi" comes from splitting the character for "dream" (夢) into "forest" (林) and "dusk" (夕)—meaning one who writes inside dreams.',
          quote: {
            quoteZh: '夕陽無限好，天色已黃昏。',
            quoteEn: 'The sunset holds infinite beauty, though twilight has already fallen.',
            source: '〈夕陽無限好〉',
            langNote: '粵語歌詞・香港詩意'
          },
          moves: {
            light:    { nameZh: '約定・兩鬢斑白', name: 'The Promise', src: '〈約定〉', poemZh: '還記得當天旅館的門牌，還留住笑著離開的神態。', poem: 'Still remembering the inn’s room number, still holding the smile as we parted.' },
            heavy:    { nameZh: '富士山下・東京雪', name: 'Under Mount Fuji', src: '〈富士山下〉', poemZh: '誰都只得那雙手，靠擁抱亦難任你擁有。', poem: 'Everyone has only two hands; even an embrace cannot let you possess Mount Fuji.' },
            special:  { nameZh: '似是故人來', name: 'Like an Old Friend Arriving', src: '〈似是故人來〉', poemZh: '同是過路，同造個夢，本應是一對。', poem: 'Fellow passersby sharing a single dream, meant to be a pair.', spType: 'fast_proj', glyph: '夢' },
            special2: { nameZh: '百年孤寂・紅顏白髮', name: 'A Hundred Years of Solitude', src: '〈百年孤寂〉', poemZh: '背影是真的人是假的，沒甚麼執著，一百年前你不是你我不是我。', poem: 'The silhouette is real, the person an illusion; nothing to cling to.', spType: 'antiair_pillar', glyph: '禪' },
            super:    { nameZh: '夕陽無限好', name: 'The Sunset Is Infinite', src: '〈夕陽無限好〉', poemZh: '夕陽無限好，天色已黃昏；本想延一延，只可惜一吻便匆匆。', poem: 'The sunset is endlessly fair, yet dusk has already arrived.', superType: 'linxi_sunset_harbour' }
          },
          stage: {
            id: 'lin_xi_victoria_rain',
            name: 'VICTORIA HARBOUR · NEON RAIN',
            nameZh: '維港・似是故人來雨夜',
            region: 'eastasia',
            hasArt: true,
            lore: 'Rain-slicked Hong Kong harbour promenade aglow with neon reflections and Star Ferry mist.',
            loreZh: '維多利亞港夜雨石階、霓虹倒影與天星小輪薄霧。'
          }
        },

        // 3. 保羅·瓦雷里
        {
          id: 'paul_valery',
          name: 'PAUL VALÉRY',
          fullName: 'PAUL VALÉRY 保羅·瓦雷里',
          nameZh: '保羅·瓦雷里',
          country: 'FRANCE',
          flag: '🇫🇷',
          years: '1871–1945',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SYMBOLIST ARCHITECT · 純詩理性大師',
          style: 'PURE POETRY & MEDITERRANEAN',
          accentCol: '#72efdd',
          geo: { lat: 43.40, lon: 3.70, placeZh: '塞特（法國南部）', birth: 1871, death: 1945 },
          faction: { primary: '法國象徵主義', secondary: '純詩理性派' },
          bioZh: '法國二十世紀最具哲學深度的象徵主義詩人與思想家，生於地中海畔塞特港。曾因追求絕對理性而封筆二十年，1917 年以長詩〈年輕的命運女神〉震撼文壇，1920 年的〈海濱墓園〉更以幾何般的嚴謹音律與地中海陽光，「起風了，唯有努力活下去！」成為世界詩史不朽名句。',
          bio: 'French Symbolist poet, essayist, and philosopher born in Mediterranean Sète. After twenty years of silence devoted to mathematics and consciousness, he returned with "La Jeune Parque" (1917) and "Le Cimetière marin" (1920), whose closing cry—"The wind is rising! We must try to live!"—resounds across modern poetry.',
          knowledgeZh: '瓦雷里畢生每日清晨五點起床寫下思想筆記《筆記本》（Cahiers），累積近兩萬七千頁，探討意識、建築、數學與詩歌形式的精確結構。',
          knowledge: 'Every morning at 5 a.m. for fifty years, Valéry filled his "Cahiers" (Notebooks) with over 27,000 pages of reflections on consciousness, geometry, and poetic form.',
          quote: {
            quoteZh: '起風了！唯有努力活下去！',
            quoteEn: 'The wind is rising! We must try to live!',
            source: '〈海濱墓園 Le Cimetière marin〉',
            langNote: '法語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '安靜的屋頂', name: 'This Quiet Roof', src: '〈海濱墓園〉', poemZh: '這片白鴿踱步的安靜屋頂，在松林與墳墓之間脈動。', poem: 'This quiet roof where doves pace pulses between the pines and the tombs.' },
            heavy:    { nameZh: '正午的輝煌', name: 'Noon the Just', src: '〈海濱墓園〉', poemZh: '公正的正午在上方以火焰構成海面，永恆重啟的大海！', poem: 'Noon the Just composes the sea with fire above—the sea forever begun anew!' },
            special:  { nameZh: '年輕的命運女神', name: 'La Jeune Parque', src: '〈年輕的命運女神〉', poemZh: '誰在這裡哭泣，若不是微風獨自對著群星？', poem: 'Who weeps here, if not the mere wind alone with the stars?', spType: 'fast_proj', glyph: '海' },
            special2: { nameZh: '風靈・純淨氣息', name: 'The Sylph', src: '〈風靈 Le Sylphe〉', poemZh: '既非可見亦非不可見，我是天才或偶遇。', poem: 'Neither seen nor known, I am the breath of a moment’s grace.', spType: 'antiair_pillar', glyph: '靈' },
            super:    { nameZh: '海濱墓園・起風了', name: 'Le Cimetière marin', src: '〈海濱墓園〉', poemZh: '起風了！唯有努力活下去！巨大的氣流掀開又合上我的書頁！', poem: 'Le vent se lève! Il faut tenter de vivre!', superType: 'valery_sea_wind' }
          },
          stage: {
            id: 'paul_valery_sete',
            name: 'SÈTE · MARINE CEMETERY',
            nameZh: '塞特・海濱墓園',
            region: 'europe',
            hasArt: true,
            lore: 'Sun-bleached marble terrace of Sète overlooking the glittering Mediterranean Sea.',
            loreZh: '地中海畔塞特港正午陽光下的白色墓園露台與松柏碧海。'
          }
        },

        // 4. 拉封丹
        {
          id: 'la_fontaine',
          name: 'LA FONTAINE',
          fullName: 'JEAN DE LA FONTAINE 拉封丹',
          nameZh: '拉封丹',
          country: 'FRANCE',
          flag: '🇫🇷',
          years: '1621–1695',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'FRENCH FABULIST · 寓言詩百科宗師',
          style: 'BAROQUE FABLE VERSE',
          accentCol: '#c1121f',
          geo: { lat: 49.05, lon: 3.40, placeZh: '蒂埃里堡・巴黎', birth: 1621, death: 1695 },
          faction: { primary: '法國十七世紀古典主義', secondary: '世界寓言詩脈' },
          bioZh: '法國古典主義最受愛戴的寓言詩人，法蘭西學院院士。他將伊索與東方動物故事淬鍊為節奏靈動、機鋒暗藏的法語韻文《寓言詩》（Fables），〈蟬與螞蟻〉、〈烏鴉與狐狸〉與〈橡樹與蘆葦〉以動物世界諷喻宮廷權謀與人性弱點，三百餘年來仍是法語世界兒童與哲人必讀經典。',
          bio: 'Master French fabulist of the Grand Siècle and member of the Académie française. Transforming Aesop and Eastern tales into supple, sparkling French verse, his "Fables"—from "The Cicada and the Ant" to "The Oak and the Reed"—satirize power and folly with enduring wit.',
          knowledgeZh: '路易十四最初因拉封丹忠於失勢大臣富凱而長期阻撓他進入法蘭西學院；拉封丹依然不改瀟灑本色，直到 1684 年才正式入選院士。',
          knowledge: 'King Louis XIV initially blocked La Fontaine’s admission to the Académie française out of anger over the poet’s loyalty to his disgraced patron Nicolas Fouquet.',
          quote: {
            quoteZh: '我寧折而不屈？不如像蘆葦般隨風彎腰卻長存。',
            quoteEn: 'I bend, and do not break.',
            source: '〈橡樹與蘆葦 Le Chêne et le Roseau〉',
            langNote: '法語寓言詩／中譯'
          },
          moves: {
            light:    { nameZh: '蟬與螞蟻', name: 'The Cicada and the Ant', src: '〈蟬與螞蟻〉', poemZh: '整個夏天都在歌唱的蟬兒，在北風吹起時一無所有。', poem: 'Having sung all summer long, the cicada found herself destitute when the north wind blew.' },
            heavy:    { nameZh: '烏鴉與狐狸', name: 'The Crow and the Fox', src: '〈烏鴉與狐狸〉', poemZh: '一切奉承者，皆靠聽信奉承的人維生。', poem: 'Every flatterer lives at the expense of the one who listens to him.' },
            special:  { nameZh: '龜兔競走', name: 'The Hare and the Tortoise', src: '〈龜兔賽跑〉', poemZh: '善跑並不足夠，關鍵在於準時出發。', poem: 'It is no use running; one must set out on time.', spType: 'fast_proj', glyph: '寓' },
            special2: { nameZh: '橡樹與蘆葦', name: 'The Oak and the Reed', src: '〈橡樹與蘆葦〉', poemZh: '狂風折斷驕傲的橡樹，細弱的蘆葦卻彎腰而存。', poem: 'I bend, and do not break.', spType: 'antiair_pillar', glyph: '葦' },
            super:    { nameZh: '寓言全書・百獸奇譚', name: 'Grand Book of Fables', src: '《拉封丹寓言詩》', poemZh: '我以動物為鏡，教導世間人類認識自己。', poem: 'I use animals to instruct humankind.', superType: 'global_echo' }
          },
          stage: {
            id: 'la_fontaine_chateau',
            name: 'CHÂTEAU-THIERRY · FABLE GARDEN',
            nameZh: '蒂埃里堡・寓言林苑',
            region: 'europe',
            hasArt: true,
            lore: '17th-century French stone courtyard and twilight fountain garden in Château-Thierry.',
            loreZh: '十七世紀法國蒂埃里堡暮色石雕噴泉與秋葉林苑。'
          }
        },

        // 5. 英格博格·巴赫曼
        {
          id: 'ingeborg_bachmann',
          name: 'INGEBORG BACHMANN',
          fullName: 'INGEBORG BACHMANN 英格博格·巴赫曼',
          nameZh: '英格博格·巴赫曼',
          country: 'AUSTRIA',
          flag: '🇦🇹',
          years: '1926–1973',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'POSTWAR VIENNA VOICE · 餘燼與真相女詩人',
          style: 'POSTWAR GERMAN LYRIC',
          accentCol: '#e63946',
          geo: { lat: 48.21, lon: 16.37, placeZh: '克拉根福・維也納・羅馬', birth: 1926, death: 1973 },
          faction: { primary: '戰後德語四七社', secondary: '奧地利現代詩壇' },
          bioZh: '二十世紀德語文學最具聲望的女詩人與小說家，生於奧地利克拉根福，戰後「四七社」核心人物。處女詩集《被延緩的時日》（1953）與《向大熊座祈禱》（1956）以冷冽鋒利的語言揭露戰後歷史創傷與語言暴力；〈波希米亞在海邊〉則是她獻給烏托邦與希望的絕唱。',
          bio: 'Foremost postwar Austrian poet and novelist, central figure of Group 47. Her collections "The Deferred Time" (1953) and "Invocation of the Great Bear" (1956) confronted postwar amnesia with luminous precision, culminating in "Bohemia Lies by the Sea."',
          knowledgeZh: '巴赫曼與保羅·策蘭之間長達二十餘年的書信往來與詩歌對話（《心靈時間》），被公認為二十世紀歐洲文學最深刻而痛楚的愛與詩之交會。',
          knowledge: 'Bachmann’s twenty-year correspondence with Paul Celan ("Herzzeit") stands as one of the deepest poetic and personal dialogues of twentieth-century Europe.',
          quote: {
            quoteZh: '更艱難的日子即將來臨，被延緩的時日已在視野邊緣到期。',
            quoteEn: 'Harder days are coming. The time granted on loan is running out on the horizon.',
            source: '〈被延緩的時日 Die gestundete Zeit〉',
            langNote: '德語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '向大熊座祈禱', name: 'Invocation of the Great Bear', src: '〈向大熊座祈禱〉', poemZh: '大熊啊，帶著毛茸茸的夜色星辰走下來吧。', poem: 'Great Bear, come down, shaggy night with patched stars.' },
            heavy:    { nameZh: '每天的戰爭', name: 'Every Day', src: '〈每天 Alle Tage〉', poemZh: '戰爭不再宣戰，而是日復一日繼續進行。', poem: 'War is no longer declared, only continued.' },
            special:  { nameZh: '被延緩的時日', name: 'The Deferred Time', src: '〈被延緩的時日〉', poemZh: '更艱難的日子即將來臨，被延緩的時日已在視野邊緣到期。', poem: 'Harder days are coming; the deferred time runs out on the horizon.', spType: 'bachmann_ember_keys', glyph: '燼' },
            special2: { nameZh: '說明一切', name: 'Explain to Me, Love', src: '〈向我解釋吧，愛〉', poemZh: '火孔雀拖著藍尾走過，向我解釋那看不見的火焰。', poem: 'Explain to me, Love, what I cannot explain.', spType: 'antiair_pillar', glyph: '星' },
            super:    { nameZh: '波希米亞在海邊', name: 'Bohemia Lies by the Sea', src: '〈波希米亞在海邊〉', poemZh: '倘若波希米亞仍在海邊，我就再次相信大海。', poem: 'If Bohemia still lies by the sea, I will believe in the sea again.', superType: 'global_echo' }
          },
          stage: {
            id: 'ingeborg_bachmann_vienna',
            name: 'VIENNA · EMBER STUDY',
            nameZh: '維也納・延緩的餘燼書房',
            region: 'europe',
            hasArt: true,
            lore: 'Postwar Viennese study overlooking the Danube bridge with glowing hearth embers and manuscripts.',
            loreZh: '戰後維也納多瑙河畔書房、老式打字機與飄浮餘燼。'
          }
        },

        // 6. 戈特弗里德·本恩
        {
          id: 'gottfried_benn',
          name: 'GOTTFRIED BENN',
          fullName: 'GOTTFRIED BENN 戈特弗里德·本恩',
          nameZh: '戈特弗里德·本恩',
          country: 'GERMANY',
          flag: '🇩🇪',
          years: '1886–1956',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'EXPRESSIONIST PHYSICIAN · 表現主義解剖詩人',
          style: 'EXPRESSIONISM & STATIC VERSE',
          accentCol: '#9d4edd',
          geo: { lat: 52.52, lon: 13.40, placeZh: '柏林', birth: 1886, death: 1956 },
          faction: { primary: '德國表現主義', secondary: '柏林現代詩脈' },
          bioZh: '德國表現主義與戰後現代詩最重要的開拓者，正職為柏林皮膚科與性病科醫師。1912 年以驚世駭俗的《停屍間》（Morgue）震撼德語詩壇，將解剖台上的冷酷醫學詞彙化為抒情鋒刃；晚期則在《靜止的詩》（1948）中提出「絕對詩」美學，影響戰後數代德語詩人。',
          bio: 'Giant of German Expressionism and postwar lyricism who practiced as a physician in Berlin. His 1912 debut "Morgue" shocked Europe by turning clinical anatomy into stark verse, while his late "Static Poems" (1948) forged an austere aesthetics of pure form.',
          knowledgeZh: '本恩在著名演講〈抒情詩的諸問題〉中說：詩不是對某人訴說的心情，而是「一首對任何人都沒有寄出的信」，一首真正完整的詩往往只需極少卻精準的字詞。',
          knowledge: 'In his landmark lecture "Problems of Lyric Poetry," Benn argued that a poem is addressed to no one—a self-contained verbal artifact forged under clinical precision.',
          quote: {
            quoteZh: '喝吧，小紫菀，飲盡這具屍體裡最後的生機。',
            quoteEn: 'Drink your fill in your vase! Rest in peace, little aster!',
            source: '〈小小的紫菀 Kleine Aster〉',
            langNote: '德語表現主義／中譯'
          },
          moves: {
            light:    { nameZh: '停屍間的歌', name: 'Songs from the Morgue', src: '《停屍間 Morgue》', poemZh: '一具溺水卡車司機被抬上解剖台，口中含著一朵紫菀。', poem: 'A drowned drayman lifted onto the table; between his teeth someone had wedged a dark-lavender aster.' },
            heavy:    { nameZh: '小小的紫菀', name: 'Little Aster', src: '〈小小的紫菀〉', poemZh: '當我從胸腔切開，它滑進了腦漿之中。', poem: 'As I cut from the chest under the skin, it slipped into the brain beside.' },
            special:  { nameZh: '午夜藍調・柏林', name: 'Night Café', src: '〈夜咖啡館 Nachtcafé〉', poemZh: '大提琴快速飲下一杯苦酒，長笛在煙霧中打嗝。', poem: 'The cello takes a quick sip. The flute belches three beats long.', spType: 'fast_proj', glyph: '紫' },
            special2: { nameZh: '絕對之詞', name: 'A Word', src: '〈一個詞 Ein Wort〉', poemZh: '一個詞，一個句子——從密碼中升起已被辨認的生命。', poem: 'A word, a phrase—out of ciphers rises recognized life, sudden sense.', spType: 'antiair_pillar', glyph: '詞' },
            super:    { nameZh: '靜止的詩・藍色時刻', name: 'Static Poems', src: '《靜止的詩 Statische Gedichte》', poemZh: '唯有形式才是真實：在混亂深淵上豎起靜止的星辰。', poem: 'Form alone is faith and deed: static stars above the abyss.', superType: 'global_echo' }
          },
          stage: {
            id: 'gottfried_benn_berlin',
            name: 'BERLIN · EXPRESSIONIST MIDNIGHT',
            nameZh: '柏林・星辰午夜診所',
            region: 'europe',
            hasArt: true,
            lore: '1920s Expressionist Berlin street between an old brick clinic and a glowing jazz cabaret.',
            loreZh: '一九二〇年代柏林表現主義午夜街角、舊診所與爵士酒館霓虹。'
          }
        },

        // 7. 艾興多夫
        {
          id: 'eichendorff',
          name: 'EICHENDORFF',
          fullName: 'JOSEPH VON EICHENDORFF 艾興多夫',
          nameZh: '艾興多夫',
          country: 'GERMANY',
          flag: '🇩🇪',
          years: '1788–1857',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'GERMAN ROMANTIC · 德國浪漫主義森林號角',
          style: 'ROMANTIC LIED & NATURE',
          accentCol: '#40916c',
          geo: { lat: 50.09, lon: 18.22, placeZh: '盧博維茨（上西里西亞）', birth: 1788, death: 1857 },
          faction: { primary: '德國浪漫主義', secondary: '德語藝術歌曲詩脈' },
          bioZh: '德國後期浪漫主義最純粹的抒情詩人與小說家。他的詩作充滿森林、月夜、城堡廢墟、獵人號角與漫遊者的鄉愁，音韻宛如天籟；〈月夜〉（Mondnacht）經舒曼譜曲成為德國藝術歌曲（Lied）至高傑作，中篇小說《一個無用人的生平》更是浪漫派散文經典。',
          bio: 'Quintessential lyric poet of late German Romanticism. His verses of moonlit forests, castle ruins, and wandering horns—most famously "Mondnacht," immortalized by Robert Schumann—epitomize the German Romantic Lied.',
          knowledgeZh: '艾興多夫一生共寫下數百首抒情詩，被舒曼、孟德爾頌、布拉姆斯、胡戈·沃爾夫與理查·史特勞斯等作曲家譜曲逾五千次。',
          knowledge: 'Eichendorff’s lyrics were set to music more than 5,000 times by composers including Schumann, Mendelssohn, Brahms, Hugo Wolf, and Richard Strauss.',
          quote: {
            quoteZh: '彷彿天空輕輕吻了大地，好讓大地在繁花夢中只夢見天空。',
            quoteEn: 'It was as though Heaven had quietly kissed the Earth, so that in the shimmer of blossoms she now must dream of Heaven.',
            source: '〈月夜 Mondnacht〉',
            langNote: '德國浪漫派／中譯'
          },
          moves: {
            light:    { nameZh: '森林的離別', name: 'Forest Farewell', src: '〈向森林告別〉', poemZh: '喔山谷廣闊，喔群峰蒼翠，沉默莊嚴的森林啊！', poem: 'O valleys wide, o heights, o lovely green forest!' },
            heavy:    { nameZh: '獵人號角', name: 'The Hunter’s Horn', src: '〈漫遊者之歌〉', poemZh: '遠方森林號角響起，召喚我再度踏上旅途。', poem: 'Through the silent woods the golden hunting horn calls.' },
            special:  { nameZh: '魔法棒之歌', name: 'Divining Rod', src: '〈魔法棒 Wünschelrute〉', poemZh: '萬物之中沉睡著一首歌，只要你唸出那魔法的詞語，世界便會歌唱。', poem: 'A song sleeps in all things, dreaming on and on, and the world begins to sing if you find the magic word.', spType: 'fast_proj', glyph: '林' },
            special2: { nameZh: '暮色漫遊', name: 'Twilight Wanderer', src: '〈漫遊的喜悅〉', poemZh: '神所鍾愛之人，他總派他們走入廣闊世界。', poem: 'Whom God will truly favour, He sends out into the wide world.', spType: 'antiair_pillar', glyph: '角' },
            super:    { nameZh: '月夜・天地相吻', name: 'Moonlit Night (Mondnacht)', src: '〈月夜 Mondnacht〉', poemZh: '而我的靈魂展翅高飛，飛越靜謐原野，彷彿飛回了故鄉。', poem: 'And my soul spread wide its wings and flew across the silent lands as if flying home.', superType: 'global_echo' }
          },
          stage: {
            id: 'eichendorff_forest',
            name: 'SILESIA · MOONLIT CASTLE WOODS',
            nameZh: '西里西亞・月夜森林古堡',
            region: 'europe',
            hasArt: true,
            lore: 'Silver moonlit German pine forest clearing beside moss-covered castle ruins.',
            loreZh: '月光銀霧下的德國松林空地與長滿青苔的古堡石階。'
          }
        },

        // 8. 翁貝托·薩巴
        {
          id: 'umberto_saba',
          name: 'UMBERTO SABA',
          fullName: 'UMBERTO SABA 翁貝托·薩巴',
          nameZh: '翁貝托·薩巴',
          country: 'ITALY',
          flag: '🇮🇹',
          years: '1883–1957',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'TRIESTE BOOKSELLER POET · 古書店港灣詩人',
          style: 'CLEAR ITALIAN CANZONIERE',
          accentCol: '#e09f3e',
          geo: { lat: 45.65, lon: 13.78, placeZh: '的里雅斯特（意大利）', birth: 1883, death: 1957 },
          faction: { primary: '意大利二十世紀詩壇', secondary: '亞得里亞海港灣詩派' },
          bioZh: '二十世紀意大利最純真動人的抒情詩人，畢生在亞得里亞海港城「的里雅斯特」經營一間古書店。當同代詩人追求晦澀隱喻時，薩巴卻如佩脫拉克般將一生詩作集為一部《歌集》（Il Canzoniere），以清澈日常的口吻歌詠港口水手、足球賽、孤獨的山羊與人世的溫柔悲喜。',
          bio: 'Beloved twentieth-century Italian poet who spent his life running an antiquarian bookshop in Trieste. Unlike his hermetic contemporaries, Saba gathered his life’s work into a single "Canzoniere," celebrating sailors, football matches, goats, and human tenderness in crystal-clear verse.',
          knowledgeZh: '二戰期間由於擁有猶太血統，薩巴被迫暫別他深愛的的里雅斯特古書店流亡佛羅倫斯，靠蒙塔萊等友人暗中接濟與藏匿才倖免於難。',
          knowledge: 'During World War II, Saba’s Jewish heritage forced him into hiding in Florence, where fellow poet Eugenio Montale helped shelter and support him.',
          quote: {
            quoteZh: '我的城市裡處處是親切的憂傷，像一個粗獷卻溫柔的孩子。',
            quoteEn: 'My city is full of a gracious sadness, like a rough and tender boy.',
            source: '〈的里雅斯特 Trieste〉',
            langNote: '意大利語《歌集》／中譯'
          },
          moves: {
            light:    { nameZh: '的里雅斯特', name: 'Trieste', src: '〈的里雅斯特〉', poemZh: '我穿過整座城市，然後登上這座孤獨的山坡，向著港口眺望。', poem: 'I crossed the whole city. Then I climbed a steep, crowded street to my lonely corner.' },
            heavy:    { nameZh: '山羊・猶太的面容', name: 'The Goat', src: '〈山羊 La capra〉', poemZh: '我曾與一隻孤單的山羊交談；那永恆的痛苦只有一個聲音。', poem: 'I spoke to a goat. Alone in the meadow, tied up, drenched with rain, she bleated.' },
            special:  { nameZh: '港口水手', name: 'Harbour Sailors', src: '〈老城區 Città vecchia〉', poemZh: '我在人潮擁擠的小巷與水手之間，找到主宰眾生的無窮生命。', poem: 'Here among sailors, old women, and street cries, I find the infinite in humility.', spType: 'fast_proj', glyph: '港' },
            special2: { nameZh: '足球五章', name: 'Goal (Five Poems for Football)', src: '〈進球 Goal〉', poemZh: '守門員跌倒在草地上，另一邊的隊友早已張開雙臂奔向人群。', poem: 'The goalkeeper fallen in the grass covers his face; the victor’s crowd surges in joy.', spType: 'antiair_pillar', glyph: '球' },
            super:    { nameZh: '歌集・古書店暮光', name: 'Il Canzoniere', src: '《歌集 Il Canzoniere》', poemZh: '寫下誠實的詩吧，如同港口夕陽映照每一本舊書的書頁。', poem: 'To write honest poetry—like harbour sunset illuminating every old page.', superType: 'global_echo' }
          },
          stage: {
            id: 'umberto_saba_trieste',
            name: 'TRIESTE · ANTIQUARIAN QUAY',
            nameZh: '的里雅斯特・古書店碼頭',
            region: 'europe',
            hasArt: true,
            lore: 'Adriatic harbour quay and warm glowing antiquarian bookshop in Trieste at golden sunset.',
            loreZh: '亞得里亞海的里雅斯特落日碼頭、木帆船與溫暖亮燈的古書店。'
          }
        },

        // 9. 帕索里尼
        {
          id: 'pasolini',
          name: 'PASOLINI',
          fullName: 'PIER PAOLO PASOLINI 帕索里尼',
          nameZh: '帕索里尼',
          country: 'ITALY',
          flag: '🇮🇹',
          years: '1922–1975',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'POET-FILMMAKER · 羅馬新寫實與預言者',
          style: 'CIVIC POETICS & CINEMA',
          accentCol: '#f77f00',
          geo: { lat: 41.90, lon: 12.50, placeZh: '波隆那・弗留利・羅馬', birth: 1922, death: 1975 },
          faction: { primary: '意大利二十世紀詩壇', secondary: '電影與抗議詩脈' },
          bioZh: '意大利當代最具爭議也最耀眼的詩人、小說家與電影導演（《馬太福音》《索多瑪的120天》）。早期以母親家鄉的弗留利方言寫詩，五十年代移居羅馬後寫下名篇〈葛蘭西的骨灰〉（Le ceneri di Gramsci），以熾熱的三行體（terza rima）直面戰後消費主義、貧民窟青年與理想主義的悲劇衝突。',
          bio: 'Incandescent Italian poet, novelist, and filmmaker. Beginning with lyrics in his mother’s Friulian dialect, Pasolini settled in Rome and authored "The Ashes of Gramsci" (1957), uniting Dantean terza rima with fierce civic passion and neorealist urgency.',
          knowledgeZh: '帕索里尼終其一生視自己首先是一位「詩人」；他甚至在電影拍攝現場仍隨身攜帶筆記本寫詩，並提出「詩電影」（Cinema of Poetry）理論。',
          knowledge: 'Throughout his career as one of Europe’s most daring film directors, Pasolini insisted he was first and foremost a poet, formulating the theory of a "Cinema of Poetry."',
          quote: {
            quoteZh: '我與你同在，又與你相悖：在光明裡與你相悖，在幽暗的心腸裡與你同在。',
            quoteEn: 'With you and against you: with you in heart, in light; against you in the dark viscera.',
            source: '〈葛蘭西的骨灰 Le ceneri di Gramsci〉',
            langNote: '意大利語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '弗留利晨歌', name: 'Friulian Verses', src: '《給卡薩爾薩的詩》', poemZh: '清澈的泉水從我母親故鄉的草地流過。', poem: 'Clear water of my mother’s Friuli flows past the white stones.' },
            heavy:    { nameZh: '羅馬邊緣青年', name: 'Boys of Life', src: '〈在台伯河畔〉', poemZh: '羅馬塵土飛揚的廣場上，陽光如膠片般灼亮。', poem: 'Across the dusty squares of Rome, sunlight burns like raw celluloid.' },
            special:  { nameZh: '詩電影光束', name: 'Cinema of Poetry', src: '《異端經驗》', poemZh: '鏡頭不是複製現實，而是讓現實自己發出詩歌的光芒。', poem: 'The camera lets reality reveal its own poetic tremor.', spType: 'fast_proj', glyph: '影' },
            special2: { nameZh: '夜間的淚', name: 'The Tears of the Excavator', src: '〈挖掘機之淚〉', poemZh: '舊時代正被拆毀，新的世界在塵埃中哭喊誕生。', poem: 'The old city weeps beneath the iron claw as a new age breaks.', spType: 'antiair_pillar', glyph: '淚' },
            super:    { nameZh: '葛蘭西的骨灰', name: 'The Ashes of Gramsci', src: '〈葛蘭西的骨灰〉', poemZh: '我與你同在，又與你相悖——在歷史的墓園前點燃不滅的辯證之火。', poem: 'With you and against you, in the scandal of contradicting myself!', superType: 'global_echo' }
          },
          stage: {
            id: 'pasolini_rome',
            name: 'ROME · TIBER AQUEDUCT DUSK',
            nameZh: '羅馬・台伯河古道膠片暮色',
            region: 'europe',
            hasArt: true,
            lore: 'Neorealist dusk along Rome’s Tiber embankment with brick aqueduct arches and a glowing film projector.',
            loreZh: '羅馬台伯河暮色磚石拱道與黑暗中投射的光束膠片機。'
          }
        },

        // 10. 希梅內斯
        {
          id: 'juan_ramon_jimenez',
          name: 'JUAN RAMÓN JIMÉNEZ',
          fullName: 'JUAN RAMÓN JIMÉNEZ 希梅內斯',
          nameZh: '希梅內斯',
          country: 'SPAIN',
          flag: '🇪🇸',
          years: '1881–1958',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: '1956 NOBEL LAUREATE · 純粹詩與小銀作者',
          style: 'SPANISH PURE POETRY',
          accentCol: '#f4a261',
          geo: { lat: 37.28, lon: -6.84, placeZh: '莫格爾（安達魯西亞）', birth: 1881, death: 1958 },
          faction: { primary: '西班牙九八／一四世代', secondary: '諾貝爾文學獎得主' },
          bioZh: '1956 年諾貝爾文學獎得主，西班牙「純粹詩」（Poesía pura）運動精神導師，深刻影響了洛爾卡與二七世代。他既以散文詩經典《小銀與我》（Platero y yo）裡那頭銀毛小驢溫暖了全世界讀者，又在《精神十四行詩》與《想要的神》中把西語抒情詩淬鍊至透明晶瑩的最高境界。',
          bio: '1956 Nobel Laureate in Literature and father of Spain’s "Pure Poetry" movement, mentor to Lorca’s Generation of ’27. Beloved worldwide for the lyrical prose masterpiece "Platero and I," he refined Spanish verse to crystalline luminous simplicity.',
          knowledgeZh: '西班牙內戰爆發後希梅內斯流亡波多黎各並任教至終；1956 年獲頒諾貝爾獎三天後愛妻澤諾比亞病逝，他在極度哀慟中再未提筆寫詩。',
          knowledge: 'Exiled during the Spanish Civil War, Jiménez received the 1956 Nobel Prize just three days before his beloved wife Zenobia died—after which he scarcely wrote another line.',
          quote: {
            quoteZh: '小銀毛色柔滑，遠看宛如棉花，沒有骨頭，只有兩面烏黑的玻璃鏡子般的眼睛。',
            quoteEn: 'Platero is small, downy, smooth; so soft to the touch that you might think him all cotton, with no bones.',
            source: '《小銀與我 Platero y yo》',
            langNote: '西班牙語原著／中譯'
          },
          moves: {
            light:    { nameZh: '小銀與我', name: 'Platero and I', src: '《小銀與我》', poemZh: '他喜歡柑橘、麝香葡萄，和紫羅蘭般的晨光。', poem: 'He is tender and loving like a child, yet strong and dry inside like stone.' },
            heavy:    { nameZh: '白茉莉暮光', name: 'Jasmine Twilight', src: '《悲哀的詠嘆調》', poemZh: '莫格爾的白色院牆在紫金色暮光裡散發茉莉花香。', poem: 'White walls of Moguer breathe jasmine into the violet dusk.' },
            special:  { nameZh: '無盡的旅程', name: 'The Definitive Journey', src: '〈最終的旅程 El viaje definitivo〉', poemZh: '而我將離去。但鳥兒仍在枝頭歌唱，我的花園仍會留存。', poem: 'And I will leave. And the birds will remain, singing.', spType: 'fast_proj', glyph: '茉' },
            special2: { nameZh: '事物準確的名字', name: 'Intelligence, Give Me', src: '《永恆 Eternidades》', poemZh: '智慧啊，請賜我事物準確的名字！讓我的詞成為事物本身。', poem: 'Intelligence, give me the exact name of things!', spType: 'antiair_pillar', glyph: '名' },
            super:    { nameZh: '裸體的純詩・想要的神', name: 'Pure Poetry & Desired God', src: '《想要的神》', poemZh: '她脫去華麗外衣，以純粹無瑕的赤裸光芒來到我面前。', poem: 'She came at last innocent and naked, pure poetry forever mine.', superType: 'global_echo' }
          },
          stage: {
            id: 'juan_ramon_jimenez_moguer',
            name: 'MOGUER · JASMINE COURTYARD',
            nameZh: '莫格爾・白牆茉莉庭院',
            region: 'europe',
            hasArt: true,
            lore: 'Whitewashed Andalusian courtyard in Moguer draped with blooming jasmine at golden twilight.',
            loreZh: '安達魯西亞莫格爾白牆紅瓦庭院與盛放的白色茉莉。'
          }
        },

        // 11. 克維多
        {
          id: 'quevedo',
          name: 'FRANCISCO DE QUEVEDO',
          fullName: 'FRANCISCO DE QUEVEDO 克維多',
          nameZh: '克維多',
          country: 'SPAIN (GOLDEN AGE)',
          flag: '🇪🇸',
          years: '1580–1645',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'BAROQUE SWORD & PEN · 西班牙黃金時代諷刺詩聖',
          style: 'CONCEPTISMO BAROQUE',
          accentCol: '#d90429',
          geo: { lat: 40.42, lon: -3.70, placeZh: '馬德里', birth: 1580, death: 1645 },
          faction: { primary: '西班牙黃金時代', secondary: '巴洛克概念派' },
          bioZh: '西班牙文學「黃金時代」（Siglo de Oro）最銳利的詩人、散文家與思想巨匠，「概念派」（Conceptismo）領袖，與貢戈拉針鋒相對。他一手執劍、一手執鵝毛筆，既能寫出〈致一個大鼻子〉這樣辛辣絕倒的諷刺詩，更能寫出「靈魂化作塵埃，卻仍是相愛之塵」這般震懾古今的形上愛詩。',
          bio: 'Sharpest satirist and metaphysical poet of Spain’s Golden Age, champion of Conceptismo and lifelong rival of Góngora. Sword at his hip and pen in hand, Quevedo ranged from scathing burlesque to "Constant Love Beyond Death"—whose closing line proclaims that even as dust, "it shall be dust in love."',
          knowledgeZh: '西班牙語至今仍把沒有鏡腳、夾在鼻樑上的圓形夾鼻眼鏡直接稱作 "quevedos"，正是因為克維多標誌性的圓眼鏡形象深入民心。',
          knowledge: 'In Spanish, pince-nez spectacles are still called "quevedos" after the poet’s iconic round rimless glasses.',
          quote: {
            quoteZh: '它們將化為塵埃，但那將是懷抱愛意的塵埃。',
            quoteEn: 'Dust they shall be, yet dust in love.',
            source: '〈愛跨越死亡 Amor constante más allá de la muerte〉',
            langNote: '西班牙語巴洛克十四行詩／中譯'
          },
          moves: {
            light:    { nameZh: '致一個大鼻子', name: 'To a Man with a Big Nose', src: '〈致一個大鼻子〉', poemZh: '曾有一個男子黏在一個大鼻子後面，那簡直是超群絕倫的鼻子！', poem: 'Once there was a man glued to a nose; it was a nose superlative!' },
            heavy:    { nameZh: '有力的騎士便是金錢', name: 'Don Dinero', src: '〈有力的騎士〉', poemZh: '母親啊，我願效忠金子；他便是那位金錢大老爺！', poem: 'A mighty gentleman is Sir Money!' },
            special:  { nameZh: '概念雙刃刺', name: 'Conceptismo Rapier', src: '《夢境 Los sueños》', poemZh: '以雙關與反諷為刃，一劍刺穿虛偽的巴洛克華麗。', poem: 'Wit sharper than Toledo steel slices through vanity.', spType: 'fast_proj', glyph: '劍' },
            special2: { nameZh: '告誡生命之逝', name: 'Looked on the Walls of My Country', src: '〈望見故國城牆〉', poemZh: '我望見故國昔日堅固的城牆，如今已傾頹如衰朽歲月。', poem: 'I looked upon the walls of my country, once strong, now crumbling.', spType: 'antiair_pillar', glyph: '牆' },
            super:    { nameZh: '愛跨越死亡・相愛之塵', name: 'Constant Love Beyond Death', src: '〈愛跨越死亡〉', poemZh: '血管雖將化為灰燼，但那將是相愛之灰，懷抱愛意的塵埃！', poem: 'Polvo serán, mas polvo enamorado.', superType: 'global_echo' }
          },
          stage: {
            id: 'quevedo_madrid',
            name: 'MADRID · PLAZA MAYOR ARCADE',
            nameZh: '馬德里・黃金時代巴洛克長廊',
            region: 'europe',
            hasArt: true,
            lore: 'Stormy 17th-century Madrid Plaza Mayor stone arcade lit by wrought-iron lanterns.',
            loreZh: '十七世紀馬德里主廣場暴雨暮色、巴洛克石拱門與鍛鐵提燈。'
          }
        },

        // 12. 奧德修斯·埃利蒂斯
        {
          id: 'odysseus_elytis',
          name: 'ODYSSEUS ELYTIS',
          fullName: 'ODYSSEUS ELYTIS 奧德修斯·埃利蒂斯',
          nameZh: '奧德修斯·埃利蒂斯',
          country: 'GREECE',
          flag: '🇬🇷',
          years: '1911–1996',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: '1979 NOBEL LAUREATE · 愛琴海太陽詩神',
          style: 'AEGEAN SOLAR SURREALISM',
          accentCol: '#ffd60a',
          geo: { lat: 35.34, lon: 25.14, placeZh: '伊拉克利翁（克里特）・雅典', birth: 1911, death: 1996 },
          faction: { primary: '希臘現代主義', secondary: '諾貝爾文學獎得主' },
          bioZh: '1979 年諾貝爾文學獎得主，希臘現代詩三大巨匠之一（與卡瓦菲斯、塞費里斯齊名）。他生於克里特島，將超現實主義意象與愛琴海的陽光、橄欖樹、白牆藍海結合為燦爛的「太陽形上學」；鴻篇鉅製《值得的》（To Axion Esti）更經作曲家提奧多拉基斯譜為神劇，成為希臘民族的精神讚歌。',
          bio: '1979 Nobel Laureate in Literature and luminous laureate of the Aegean Sea. Merging surrealist imagery with Hellenic sunlight, olive groves, and Cycladic blue, Elytis’s monumental "The Axion Esti" was set to music by Mikis Theodorakis as a modern Greek oratorio.',
          knowledgeZh: '埃利蒂斯本姓 Alepoudelis，他選取希臘語「希臘」（Hellas）、「希望」（Elpida）、「自由」（Eleftheria）共通的字根與字母，創造出「Elytis」作為筆名。',
          knowledge: 'Born Odysseus Alepoudelis, he coined the pen name "Elytis" to evoke the shared Greek roots of Greece (Hellas), hope (Elpida), and freedom (Eleftheria).',
          quote: {
            quoteZh: '這個微小而偉大的世界！',
            quoteEn: 'This world, the small, the great!',
            source: '《值得的 To Axion Esti》',
            langNote: '希臘語原詩／中譯'
          },
          moves: {
            light:    { nameZh: '愛琴海蔚藍', name: 'Aegean', src: '〈愛琴海〉', poemZh: '愛琴海的愛情，如白帆般在正午藍浪上敞開。', poem: 'Love’s archipelago opens white sails upon noon-blue waves.' },
            heavy:    { nameZh: '瘋狂的石榴樹', name: 'The Mad Pomegranate Tree', src: '〈瘋狂的石榴樹〉', poemZh: '在晨風的陽光裡，那棵瘋狂的石榴樹正大笑著綻裂！', poem: 'Tell me, is it the mad pomegranate tree that fights the cloudy skies of the world?' },
            special:  { nameZh: '太陽至高之光', name: 'Sun the First', src: '《太陽至高者》', poemZh: '喝下科林斯的太陽，讀懂大理石柱上的鹽與光。', poem: 'Drink the Corinthian sun, read the marble, leap over the vineyards.', spType: 'fast_proj', glyph: '陽' },
            special2: { nameZh: '英雄輓歌', name: 'Heroic & Elegiac Song', src: '〈為陣亡中尉而作〉', poemZh: '他躺在山巔雪地，太陽從他的額頭照亮整片希臘。', poem: 'He lies upon the white peak; dawn rises from his brow.', spType: 'antiair_pillar', glyph: '海' },
            super:    { nameZh: '值得的・微小而偉大', name: 'The Axion Esti', src: '《值得的 To Axion Esti》', poemZh: '讚美這光，讚美這微小而偉大的世界！', poem: 'Worthy it is—this world, the small, the great!', superType: 'elytis_aegean_sun' }
          },
          stage: {
            id: 'odysseus_elytis_aegean',
            name: 'AEGEAN · SUNLIT CYCLADIC TERRACE',
            nameZh: '愛琴海・白牆太陽聖壇',
            region: 'europe',
            hasArt: true,
            lore: 'Sun-drenched Greek island marble terrace, whitewashed Cycladic arch, olive tree, and radiant Aegean blue.',
            loreZh: '希臘愛琴海白牆拱門、古老橄欖樹與萬丈金色日光。'
          }
        }
      ]
    });
  }
})();
