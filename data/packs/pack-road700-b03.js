/* ============================================================================
   THE KING OF POETS — ROAD TO 700 EXPANSION PACK B03 (624 POETS)
   新增 12 位中外古今殿堂級詩人（苦吟詩宗、超現實先鋒與北歐諾獎；免改 data.js 與 engine.js）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬大絕與必殺特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 秋瑾大絕：秋風秋雨愁煞人・鑒湖劍影（漫天紅葉與銀霜劍氣斬）
    window.KOP_VFX.registerSuper('qiu_jin_autumn_sword', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#dc2626', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'slash', x: f.x + dir * (36 + k * 34), y: 200 + (k % 4) * 74,
            vx: (680 + k * 30) * dir, vy: (k % 2 ? 1 : -1) * 32,
            dmg: 5, r: 22, color: k % 2 ? '#dc2626' : '#f8fafc', glyph: '劍', owner: f, life: 2.0, moveObj: sm
          });
        }
        closeHit(18, -450);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(220, 38, 38, ${0.30 * p})`);
        grad.addColorStop(1, `rgba(248, 250, 252, ${0.14 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 黃偉文必殺：浮誇霓虹字浪（金青霓虹波連擊）
    window.KOP_VFX.registerSpecial('wyman_neon_lyrics', ({ base, f, m, projectiles, spawnPopup }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#eab308', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              vfxKey: 'saxwave', shape: 'prism', x: f.x + f.facing * (44 + idx * 18), y: f.y - 108 + k * 26,
              vx: (620 + idx * 32) * f.facing, vy: k * 16,
              dmg: Math.ceil(m.dmg * 0.45), r: 18, color: idx === 1 ? '#22d3ee' : '#eab308',
              glyph: m.glyph || '誇', owner: f, life: 1.85, waveMove: true, moveObj: m
            });
          });
        }
      })
    );

    // 哈里·馬丁松大絕：米瑪之光・阿尼亞拉星海（深空星塵與藍寶石稜鏡雨）
    window.KOP_VFX.registerSuper('martinson_aniara_mima', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#38bdf8', true);
        for (let k = 0; k < 9; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (34 + k * 32), y: 180 + (k % 5) * 62,
            vx: (640 + k * 24) * dir, vy: (k % 3 - 1) * 36,
            dmg: 4, r: 21, color: k % 2 ? '#38bdf8' : '#e0f2fe', glyph: '星', owner: f, life: 2.2, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(14, 165, 233, ${0.30 * p})`);
        grad.addColorStop(1, `rgba(99, 102, 241, ${0.16 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 安德烈·布勒東大絕：超現實自動書寫・夢境裂隙（星月金鐘超現實波動）
    window.KOP_VFX.registerSuper('breton_surreal_dream', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#a855f7', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (40 + k * 30), y: 205 + (k % 4) * 66,
            vx: (620 + k * 28) * dir, vy: (k % 2 ? 1 : -1) * 44,
            dmg: 5, r: 20, color: k % 2 ? '#a855f7' : '#fde047', glyph: '夢', owner: f, life: 2.15, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -430);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(168, 85, 247, ${0.28 * p})`);
        grad.addColorStop(1, `rgba(253, 224, 71, ${0.14 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });
  }

  // ── 註冊 12 位新詩人與 12 個專屬舞台 ───────────────────────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      id: 'road700-b03',
      title: 'Road to 700 — Batch 03 (624 Poets)',
      poets: [
        // 1. 賈島
        {
          id: 'jia_dao',
          name: 'JIA DAO',
          fullName: 'JIA DAO 賈島',
          nameZh: '賈島',
          country: 'CHINA (MID-TANG)',
          flag: '🇨🇳',
          years: '779–843',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'ASCETIC WORD-SMITH · 苦吟詩奴推敲宗師',
          style: 'MID-TANG KU-YIN AUSTERE VERSE',
          accentCol: '#64748b',
          geo: { lat: 39.75, lon: 116.14, placeZh: '范陽（北京房山）・長安', birth: 779, death: 843 },
          faction: { primary: '中唐苦吟詩派', secondary: '韓孟詩派' },
          bioZh: '字浪仙，范陽人，早年出家為僧號「無本」，後得韓愈賞識還俗。以極致錘鍊字句著稱，與孟郊並稱「郊寒島瘦」，留下「推敲」典故與〈尋隱者不遇〉、〈劍客〉等千古名篇。',
          bio: 'Once a Buddhist monk before returning to lay life under Han Yu’s patronage, Jia Dao epitomized austere Mid-Tang craftsmanship. His agonizing choice between "push" and "knock" under moonlight coined the Chinese idiom for literary revision (tuīqiāo).',
          knowledgeZh: '賈島曾在長安街頭騎驢構思「鳥宿池邊樹，僧敲月下門」，猶豫用「推」或「敲」而不慎衝撞京兆尹韓愈儀仗，韓愈非但未怒，反而駐馬定為「敲」字，成文壇佳話。',
          knowledge: 'Deep in thought over whether a monk should "push" or "knock" at a moonlit gate, Jia Dao accidentally rode his donkey into Han Yu’s procession—who promptly recommended "knock," sparking a lifelong friendship.',
          quote: {
            quoteZh: '兩句三年得，一吟雙淚流。知音如不賞，歸臥故山秋。',
            quoteEn: 'Two lines won in three years of toil; one chant brings twin streams of tears. If no kindred soul hears, I return to sleep in autumn hills.',
            source: '〈題詩後〉',
            langNote: '苦吟精神自白名句'
          },
          moves: {
            light:    { nameZh: '松下問童子', name: 'Question Beneath the Pines', src: '〈尋隱者不遇〉', poemZh: '松下問童子，言師採藥去。', poem: 'Beneath the pines I asked the boy; he said his master went to gather herbs.' },
            heavy:    { nameZh: '十年磨一劍', name: 'Ten Years to Hone One Sword', src: '〈劍客〉', poemZh: '十年磨一劍，霜刃未曾試。今日把示君，誰有不平事？', poem: 'Ten years honing a single blade—today I show its frost-edge to right all wrongs.' },
            special:  { nameZh: '僧敲月下門', name: 'Knocking at the Moonlit Gate', src: '〈題李凝幽居〉', poemZh: '鳥宿池邊樹，僧敲月下門。', poem: 'Birds roost in trees beside the pond; a monk knocks at the moonlit gate.', spType: 'fast_proj', glyph: '敲' },
            special2: { nameZh: '雲深不知處', name: 'Deep in the Clouds', src: '〈尋隱者不遇〉', poemZh: '只在此山中，雲深不知處。', poem: 'He is somewhere in these mountains, hidden deep within the clouds.', spType: 'antiair_pillar', glyph: '雲' },
            super:    { nameZh: '兩句三年得・苦吟霜刃破空', name: 'Three Years for Two Lines', src: '〈題詩後〉〈劍客〉', poemZh: '兩句三年得，一吟雙淚流——千錘百鍊化作霜刃斬破長夜！', poem: 'Two lines forged in three years—austere mastery strikes like frost-steel!', superType: 'global_echo' }
          },
          stage: {
            id: 'jia_dao_moon_monastery_gate',
            name: 'YOUZHOU · MOONLIT MONASTERY GATE',
            nameZh: '幽州・僧敲月下古寺門',
            region: 'china',
            hasArt: true,
            lore: 'Serene moonlit Tang mountain monastery gate with hanging lanterns, ink-like cypresses, and stone courtyard.',
            loreZh: '唐代月下古寺山門、幽微燈火、古柏垂柳與青石幽徑。'
          }
        },

        // 2. 孟郊
        {
          id: 'meng_jiao',
          name: 'MENG JIAO',
          fullName: 'MENG JIAO 孟郊',
          nameZh: '孟郊',
          country: 'CHINA (MID-TANG)',
          flag: '🇨🇳',
          years: '751–814',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'POET OF FILIAL WARMTH · 詩囚苦吟春風客',
          style: 'MID-TANG YUEFU & AUSTERE LYRIC',
          accentCol: '#b45309',
          geo: { lat: 30.54, lon: 119.97, placeZh: '湖州武康（浙江德清）・洛陽', birth: 751, death: 814 },
          faction: { primary: '韓孟詩派', secondary: '中唐苦吟詩派' },
          bioZh: '字東野，湖州武康人，中唐著名詩人，有「詩囚」之稱，與賈島並稱「郊寒島瘦」。四十六歲始登進士第，〈登科後〉「春風得意馬蹄疾」與〈遊子吟〉「誰言寸草心，報得三春暉」皆傳誦千古。',
          bio: 'Known alongside Jia Dao for austere intensity, Meng Jiao passed the imperial examination at forty-six and gave Chinese literature both the jubilant "Spring Breeze on Horseback" and the universally cherished maternal tribute "Song of the Wandering Son."',
          knowledgeZh: '〈遊子吟〉寫於孟郊五十歲任溧陽尉迎養老母之際，全詩僅六句三十字，卻成為中華文化歌頌母愛最深入人心的經典。',
          knowledge: 'Meng Jiao wrote "Song of the Wandering Son" at age fifty upon welcoming his mother to Liyang—thirty characters that became China’s most beloved tribute to maternal love.',
          quote: {
            quoteZh: '誰言寸草心，報得三春暉。',
            quoteEn: 'Who can say an inch of grass can ever repay the warmth of three spring months?',
            source: '〈遊子吟〉',
            langNote: '中唐樂府五言絕唱'
          },
          moves: {
            light:    { nameZh: '慈母手中線', name: 'Thread in a Mother’s Hand', src: '〈遊子吟〉', poemZh: '慈母手中線，遊子身上衣。', poem: 'Thread in a loving mother’s hand becomes the coat on her wandering son.' },
            heavy:    { nameZh: '一日看盡長安花', name: 'All Chang’an Blossoms in One Day', src: '〈登科後〉', poemZh: '春風得意馬蹄疾，一日看盡長安花！', poem: 'Swift hooves in the spring breeze—seeing all Chang’an’s blossoms in a single day!' },
            special:  { nameZh: '臨行密密縫', name: 'Closely Stitched Before Departure', src: '〈遊子吟〉', poemZh: '臨行密密縫，意恐遲遲歸。', poem: 'Stitched tightly before parting, fearing a late return.', spType: 'fast_proj', glyph: '線' },
            special2: { nameZh: '洛橋秋月苦吟', name: 'Autumn Chanting at Luo Bridge', src: '〈秋懷〉', poemZh: '冷露滴夢破，峭風梳骨寒。', poem: 'Cold dew shatters dreams; sharp autumn winds comb the bones.', spType: 'antiair_pillar', glyph: '寒' },
            super:    { nameZh: '三春暉・長安杏花春風破', name: 'Warmth of Three Springs', src: '〈遊子吟〉〈登科後〉', poemZh: '誰言寸草心，報得三春暉——漫天長安春風杏雨化作金輝！', poem: 'Spring sunlight and Chang’an apricot blossoms blaze across the arena!', superType: 'global_echo' }
          },
          stage: {
            id: 'meng_jiao_changan_spring_road',
            name: 'CHANG’AN · APRICOT BLOSSOM AVENUE',
            nameZh: '長安・春風得意杏花陌',
            region: 'china',
            hasArt: true,
            lore: 'Sunlit Tang Chang’an imperial road lined with blooming apricot trees, drifting petals, and vermilion pavilions.',
            loreZh: '唐代長安春日杏花大道、晨光飛瓣與朱紅樓閣遠景。'
          }
        },

        // 3. 晏幾道
        {
          id: 'yan_jidao',
          name: 'YAN JIDAO',
          fullName: 'YAN JIDAO 晏幾道',
          nameZh: '晏幾道',
          country: 'CHINA (NORTHERN SONG)',
          flag: '🇨🇳',
          years: '1038–1110',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'MELANCHOLIC CI MASTER · 小山紅燭落花詞客',
          style: 'NORTHERN SONG XIAOLING CI',
          accentCol: '#10b981',
          geo: { lat: 27.95, lon: 116.36, placeZh: '臨川（江西撫州）・汴京', birth: 1038, death: 1110 },
          faction: { primary: '北宋婉約詞派', secondary: '二晏詞宗' },
          bioZh: '字叔原，號小山，北宋名相晏殊幼子，父子並稱「二晏」。晚年家道中落仍孤高自守，著有《小山詞》，詞風清麗深婉、纏綿沉痛，尤以「落花人獨立，微雨燕雙飛」與「今宵賸把銀釭照，猶恐相逢是夢中」傳世。',
          bio: 'Youngest son of Prime Minister Yan Shu, Yan Jidao ("Little Mountain") surpassed even his father in tender melancholy. Though impoverished in later life, his Xiaoshan Lyrics remain the pinnacle of Northern Song xiaoling poetry.',
          knowledgeZh: '黃庭堅曾以「四癡」讚譽晏幾道：「仕宦連蹇而不能一傍貴人之門，是一癡也；論文自有體，不肯作一新進士語，此又一癡也。」',
          knowledge: 'Huang Tingjian affectionately praised Yan Jidao’s "four noble follies," including his stubborn refusal to flatter the powerful even in poverty.',
          quote: {
            quoteZh: '落花人獨立，微雨燕雙飛。',
            quoteEn: 'Among falling petals I stand alone; in the fine drizzle twin swallows fly together.',
            source: '〈臨江仙・夢後樓臺高鎖〉',
            langNote: '北宋小令絕唱'
          },
          moves: {
            light:    { nameZh: '彩袖殷勤捧玉鍾', name: 'Jade Cup in Silken Sleeves', src: '〈鷓鴣天〉', poemZh: '彩袖殷勤捧玉鍾，當年拚卻醉顏紅。', poem: 'Bright sleeves offered the jade cup; back then we gladly drank till flushed.' },
            heavy:    { nameZh: '今宵賸把銀釭照', name: 'Silver Lamp in Dreamlight', src: '〈鷓鴣天〉', poemZh: '今宵賸把銀釭照，猶恐相逢是夢中。', poem: 'Tonight I raise the silver lamp high, still fearing our reunion is a dream.' },
            special:  { nameZh: '微雨燕雙飛', name: 'Twin Swallows in Fine Rain', src: '〈臨江仙〉', poemZh: '落花人獨立，微雨燕雙飛。', poem: 'Alone amid falling blossoms as twin swallows skim the fine rain.', spType: 'fast_proj', glyph: '燕' },
            special2: { nameZh: '明月彩雲歸', name: 'Bright Moon & Painted Clouds', src: '〈臨江仙〉', poemZh: '當時明月在，曾照彩雲歸。', poem: 'The bright moon of those days still shines, once lighting painted clouds home.', spType: 'antiair_pillar', glyph: '月' },
            super:    { nameZh: '小山詞・紅燭微雨落花陣', name: 'Xiaoshan Red Candle & Falling Petals', src: '《小山詞》〈臨江仙〉', poemZh: '舞低楊柳樓心月，歌盡桃花扇底風——萬千落花隨銀釭流轉！', poem: 'Willows beneath the moon, peach-blossom fans—petals swirl in silver lamplight!', superType: 'global_echo' }
          },
          stage: {
            id: 'yan_jidao_red_candle_pavilion',
            name: 'BIANJING · RED CANDLE RAIN PAVILION',
            nameZh: '汴京・落花微雨紅燭樓',
            region: 'china',
            hasArt: true,
            lore: 'Northern Song lakeside wooden pavilion glowing with red lanterns in fine drizzle as twin swallows glide past.',
            loreZh: '北宋微雨細落的水榭紅燭樓臺、宮燈映水與雙燕飛影。'
          }
        },

        // 4. 秋瑾
        {
          id: 'qiu_jin',
          name: 'QIU JIN',
          fullName: 'QIU JIN 秋瑾',
          nameZh: '秋瑾',
          country: 'CHINA (LATE QING)',
          flag: '🇨🇳',
          years: '1875–1907',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'REVOLUTIONARY SWORD-POET · 鑒湖女俠秋風劍',
          style: 'HEROIC CLASSICAL VERSE & CI',
          accentCol: '#dc2626',
          geo: { lat: 30.00, lon: 120.58, placeZh: '紹興（浙江）・東京', birth: 1875, death: 1907 },
          faction: { primary: '近代豪放女傑', secondary: '南社革命詩群' },
          bioZh: '字璿卿，號競雄，自稱「鑒湖女俠」，浙江紹興人。近代中國女權先驅、革命烈士與傑出詩人，東渡日本留學創辦《中國女報》。詩詞雄健悲壯，代表作〈滿江紅・小住京華〉、〈寶劍歌〉及絕命七字「秋風秋雨愁煞人」震動百代。',
          bio: 'Known as the "Woman Knight of Mirror Lake," Qiu Jin was a pioneering Chinese feminist, revolutionary martyr, and heroic poet. Her fearless verses—from "Song of the Precious Sword" to her final seven words on autumn wind and rain—echo across modern Chinese history.',
          knowledgeZh: '秋瑾在紹興大通學堂起義失敗被捕，就義前拒寫供狀，僅提筆寫下「秋風秋雨愁煞人」七字，年僅三十一歲。',
          knowledge: 'Captured after the Shaoxing uprising failed, Qiu Jin refused to confess and wrote only seven unforgettable characters before her execution: "Autumn wind, autumn rain—they grieve the heart to death."',
          quote: {
            quoteZh: '身不得，男兒列；心卻比，男兒烈！',
            quoteEn: 'My body is barred from the ranks of men, yet my heart burns fiercer than any man’s!',
            source: '〈滿江紅・小住京華〉',
            langNote: '近代豪放詞名篇'
          },
          moves: {
            light:    { nameZh: '寶劍歌・龍泉起嘯', name: 'Song of the Dragon-Spring Sword', src: '〈寶劍歌〉', poemZh: '炎帝世系傷中絕，茫茫國恨何時雪！', poem: 'The Dragon-Spring blade rings out against the sorrow of a wounded land!' },
            heavy:    { nameZh: '拚將十萬頭顱血', name: 'Vow of Heroic Blood', src: '〈黃海舟中日人索句並見日俄戰爭地圖〉', poemZh: '拚將十萬頭顱血，須把乾坤力挽回！', poem: 'Ready to stake everything to turn heaven and earth back to freedom!' },
            special:  { nameZh: '滿江紅・青衫淚斬', name: 'Man Jiang Hong Slash', src: '〈滿江紅〉', poemZh: '莽紅塵，何處覓知音？青衫濕！', poem: 'In this vast dusty world, where is a kindred soul? My robes are wet with tears!', spType: 'fast_proj', glyph: '俠' },
            special2: { nameZh: '鑒湖秋風起', name: 'Mirror Lake Autumn Gale', src: '〈對酒〉', poemZh: '不惜千金買寶刀，貂裘換酒也堪豪。', poem: 'No price too high for a fine blade; trading furs for wine in heroic spirit.', spType: 'antiair_pillar', glyph: '秋' },
            super:    { nameZh: '秋風秋雨愁煞人・鑒湖劍影', name: 'Autumn Wind & Rain: Mirror Lake Blade', src: '〈絕命詞〉〈寶劍歌〉', poemZh: '秋風秋雨愁煞人——鑒湖女俠一劍揮出千重霜紅秋風！', poem: 'Autumn wind and autumn rain—the Woman Knight unleashes a tempest of steel!', superType: 'qiu_jin_autumn_sword' }
          },
          stage: {
            id: 'qiu_jin_west_lake_autumn_pavilion',
            name: 'SHAOXING · JIANHU AUTUMN PAVILION',
            nameZh: '紹興・鑒湖秋風古軒亭',
            region: 'china',
            hasArt: true,
            lore: 'Dramatic autumn lakeside pavilion at Jianhu and West Lake with blazing scarlet maples and an arched stone bridge.',
            loreZh: '紹興鑒湖秋風紅楓古亭、石拱橋與暮雲湖波。'
          }
        },

        // 5. 黃偉文
        {
          id: 'wyman_wong',
          name: 'WYMAN WONG',
          fullName: 'WYMAN WONG 黃偉文',
          nameZh: '黃偉文',
          country: 'HONG KONG',
          flag: '🇭🇰',
          years: '1969–',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'CANTONESE POP AVANT-GARDE · 歪文浮誇霓虹詞魔',
          style: 'CONTEMPORARY CANTONESE LYRIC POETRY',
          accentCol: '#eab308',
          geo: { lat: 22.28, lon: 114.16, placeZh: '香港・倫敦', birth: 1969, death: null },
          faction: { primary: '香港粵語詞壇', secondary: '當代華文都會詩學' },
          bioZh: '人稱「Wyman」、「阿Y」，香港當代最具影響力的填詞人與時尚評論家，與林夕並稱香港樂壇「兩個偉文」。作品題材大膽犀利、意象華麗戲劇化，〈浮誇〉、〈陀飛輪〉、〈最佳損友〉、〈葡萄成熟時〉、〈奇洛李維斯回信〉等均為粵語流行文化的不朽詩篇。',
          bio: 'Celebrated Hong Kong lyricist and fashion icon Wyman Wong revolutionized Cantonese pop lyrics with theatrical wit, razor-sharp urban psychology, and unforgettable anthems like "Exaggerated," "Tourbillon," and "Best Former Friend."',
          knowledgeZh: '黃偉文與原名「梁偉文」的林夕合稱香港詞壇「兩個偉文」，他曾舉辦《Concert YY 黃偉文作品展》，幾乎請動半個香港樂壇同台演繹其詞作。',
          knowledge: 'Alongside Lin Xi (born Leung Wai-man), Wyman forms Hong Kong’s legendary "Two Wai-mans" of lyricism, celebrated in his landmark six-night Concert YY retrospective.',
          quote: {
            quoteZh: '你當我是浮誇吧，誇張只因我很怕；似木頭似石頭的話，得到注意嗎？',
            quoteEn: 'Call me extravagant if you like—I exaggerate only because I fear going unseen like wood or stone.',
            source: '〈浮誇〉',
            langNote: '香港粵語詞壇經典'
          },
          moves: {
            light:    { nameZh: '最佳損友・來年陌生的昨日最親', name: 'Best Former Friend', src: '〈最佳損友〉', poemZh: '為何舊知己，在最後變不到老友？', poem: 'Why do our closest confidants fail to become old friends in the end?' },
            heavy:    { nameZh: '陀飛輪・時間換青春', name: 'Tourbillon of Time', src: '〈陀飛輪〉', poemZh: '你獻出了十寸，時和分，可有換到十寸金？', poem: 'You traded away hours and minutes—did they truly buy back golden time?' },
            special:  { nameZh: '浮誇・霓虹字浪', name: 'Exaggerated Neon Wave', src: '〈浮誇〉', poemZh: '那年十八，母校舞會，站著如嘍囉！', poem: 'At eighteen in the school hall, refusing to stand unnoticed in the dark!', spType: 'wyman_neon_lyrics', glyph: '誇' },
            special2: { nameZh: '葡萄成熟時・靜候釀成', name: 'When the Grapes Ripen', src: '〈葡萄成熟時〉', poemZh: '日後儘量別教今天的淚白流，留低擊傷你的石頭！', poem: 'Never let today’s tears fall in vain—keep the stones that struck you!', spType: 'antiair_pillar', glyph: '釀' },
            super:    { nameZh: 'Concert YY・中環霓虹華麗終章', name: 'Concert YY: Central Neon Finale', src: '〈浮誇〉〈陀飛輪〉〈垃圾〉', poemZh: '做最浮誇的自己——整個中環的霓虹與金曲同聲大合唱！', poem: 'Be unapologetically extravagant—Central’s neon skyline erupts in chorus!', superType: 'global_echo' }
          },
          stage: {
            id: 'wyman_wong_central_runway_neon',
            name: 'HONG KONG · CENTRAL NEON RUNWAY',
            nameZh: '香港・中環霓虹華麗舞台',
            region: 'china',
            hasArt: true,
            lore: 'Rain-slicked Hong Kong Central night avenue transformed into a high-fashion neon runway overlooking Victoria Harbour.',
            loreZh: '香港中環雨夜霓虹時尚伸展台與維多利亞港璀璨天際線。'
          }
        },

        // 6. 在原業平
        {
          id: 'ariwara_no_narihira',
          name: 'ARIWARA NO NARIHIRA',
          fullName: 'ARIWARA NO NARIHIRA 在原業平',
          nameZh: '在原業平',
          country: 'JAPAN (HEIAN)',
          flag: '🇯🇵',
          years: '825–880',
          region: 'asia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'HEIAN WAKA ROMANTIC · 平安六歌仙紅葉公子',
          style: 'HEIAN WAKA & COURTLY ROMANCE',
          accentCol: '#ea580c',
          geo: { lat: 35.01, lon: 135.77, placeZh: '平安京（京都）・大和龍田川', birth: 825, death: 880 },
          faction: { primary: '日本平安六歌仙', secondary: '百人一首宗師' },
          bioZh: '日本平安時代初期貴族歌人，平城天皇之孫，「六歌仙」與「三十六歌仙」之一，亦是古典名著《伊勢物語》的主角原型。歌風深情奔放，〈千早振〉描寫龍田川紅葉如絞染錦緞，名列《小倉百人一首》。',
          bio: 'Grandson of Emperor Heizei and one of Japan’s Six Poetic Immortals, Ariwara no Narihira inspired the romantic hero of The Tales of Ise. His passionate autumn waka of maple leaves dyeing the Tatsuta River crimson is immortalized in the Hyakunin Isshu.',
          knowledgeZh: '紀貫之在《古今和歌集》〈假名序〉中評在原業平「心餘而言不足，如凋花雖失色而餘香猶存」，反成對其深情歌風的最高讚譽。',
          knowledge: 'Ki no Tsurayuki famously described Narihira’s verse as "overflowing with feeling, sparse in words—like a faded blossom whose lingering fragrance remains."',
          quote: {
            quoteZh: '千早振神代未曾聞，龍田川紅葉絞染成錦水。',
            quoteEn: 'Unheard of even in the age of the gods—maple leaves tie-dyeing the Tatsuta River in crimson!',
            source: '《古今和歌集》・《百人一首》第 17 首',
            langNote: 'ちはやぶる 神代も聞かず 龍田川'
          },
          moves: {
            light:    { nameZh: '伊勢物語・東下り', name: 'Journey to the East', src: '《伊勢物語》', poemZh: '唐衣つつ馴れにし妻しあれば、はるばる来ぬる旅をしぞ思ふ。', poem: 'Remembering the beloved far behind on the long road east.' },
            heavy:    { nameZh: '月やあらぬ・春非舊春', name: 'Is Not This the Moon?', src: '《古今和歌集》', poemZh: '月非舊月、春非舊春，唯有吾身依然如故。', poem: 'Is not this the moon, not the spring of old? Only I remain unchanged.' },
            special:  { nameZh: '龍田川紅葉絞染', name: 'Tatsuta Crimson Maple Stream', src: '《百人一首》第 17 首', poemZh: '龍田川からくれなゐに水くくるとは！', poem: 'Scarlet maple leaves tie-dye the rushing Tatsuta River!', spType: 'fast_proj', glyph: '楓' },
            special2: { nameZh: '都鳥・隅田川問情', name: 'Capital Bird on Sumida River', src: '《伊勢物語》', poemZh: '名にし負はばいざ言問はむ都鳥。', poem: 'If you truly bear the capital’s name, O bird, tell me how my love fares!', spType: 'antiair_pillar', glyph: '鳥' },
            super:    { nameZh: '千早振・神代紅葉錦水大陣', name: 'Chihayaburu: Crimson River of the Gods', src: '《古今和歌集》〈千早振〉', poemZh: '千早振神代未曾聞——漫天平安緋紅楓葉化作錦繡怒濤！', poem: 'Unheard of since the age of the gods—crimson maple torrents sweep the river!', superType: 'global_echo' }
          },
          stage: {
            id: 'narihira_tatsuta_maple_river',
            name: 'NARA · TATSUTA CRIMSON MAPLE RIVER',
            nameZh: '大和・龍田川紅葉錦水岸',
            region: 'asia',
            hasArt: true,
            lore: 'Autumn Tatsuta River in Nara blanketed with floating scarlet maple leaves, arched wooden bridge, and twilight hills.',
            loreZh: '奈良龍田川深秋紅葉鋪水如錦、木橋與平安暮色山巒。'
          }
        },

        // 7. 聖約翰·佩斯
        {
          id: 'saint_john_perse',
          name: 'SAINT-JOHN PERSE',
          fullName: 'SAINT-JOHN PERSE 聖約翰·佩斯',
          nameZh: '聖約翰·佩斯',
          country: 'FRANCE (GUADELOUPE)',
          flag: '🇫🇷',
          years: '1887–1975',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'NOBEL MARITIME EPIC · 諾獎海標遠征長風',
          style: 'FRENCH PROSE-EPIC & COSMIC ODE',
          accentCol: '#0284c7',
          geo: { lat: 16.24, lon: -61.53, placeZh: '瓜德羅普・巴黎・華盛頓', birth: 1887, death: 1975 },
          faction: { primary: '諾貝爾文學獎殿堂', secondary: '法國現代史詩詩派' },
          bioZh: '本名亞歷克西·萊熱（Alexis Leger），生於法屬瓜德羅普島，法國外交官與現代史詩大詩人，1960 年榮獲諾貝爾文學獎。曾任駐北京外交官並寫就名作《遠征》（Anabase），戰後又著《流放》、《風》與海洋頌歌《海標》（Amers），詩風莊嚴壯闊、氣象萬千。',
          bio: 'Born Alexis Leger in Guadeloupe, French diplomat and 1960 Nobel laureate Saint-John Perse forged ceremonial, sweeping prose-epics—including Anabase (written in China, translated by T. S. Eliot) and the monumental oceanic hymn Seamarks (Amers).',
          knowledgeZh: '《遠征》手稿寫於佩斯駐北京期間的西山古廟，艾略特極為推崇並親自將其譯為英文，譽為二十世紀最偉大的長詩之一。',
          knowledge: 'Perse drafted Anabase in an ancient temple outside Beijing; T. S. Eliot admired it so deeply that he translated it into English himself.',
          quote: {
            quoteZh: '大海啊，我們在妳的門檻上向一切遠航的靈魂致敬！',
            quoteEn: 'And you, Seas, who read in broader dreams, we hail you at the threshold of every voyage!',
            source: '《海標》（Amers）',
            langNote: '1960 年諾貝爾文學獎代表作'
          },
          moves: {
            light:    { nameZh: '頌歌・珊瑚島晨光', name: 'Éloges: Coral Dawn', src: '《頌歌》', poemZh: '童年白帆與加勒比海鹽風在石階上閃耀。', poem: 'White sails of childhood and Caribbean salt-wind gleaming on limestone steps.' },
            heavy:    { nameZh: '遠征・西山大漠商隊', name: 'Anabase: Great Expedition', src: '《遠征 Anabase》', poemZh: '在太陽與鹽之疆域，我們為新世紀開闢遠征之道！', poem: 'Across realms of sun and salt, we open the great expedition!' },
            special:  { nameZh: '風・大西洋疾風頌', name: 'Vents: Atlantic Gale', src: '《風 Vents》', poemZh: '那是橫掃大地一切面具的浩蕩長風！', poem: 'Great winds sweeping across the continents, tearing away every mask!', spType: 'fast_proj', glyph: '風' },
            special2: { nameZh: '流放・沙丘白骨之歌', name: 'Exil: Song of Exile', src: '《流放 Exil》', poemZh: '門扉向沙海敞開，詩人在流放中建起不朽之城。', poem: 'Doors open upon the sands; in exile the poet builds an enduring city.', spType: 'antiair_pillar', glyph: '帆' },
            super:    { nameZh: '海標 Amers・萬里白帆天海潮', name: 'Amers: Seamarks of the Infinite Ocean', src: '《海標 Amers》', poemZh: '全體大海在白帆與羅盤前隆隆甦醒，化作浩瀚史詩怒潮！', poem: 'The entire ocean rises in ceremonial splendor before the white sails!', superType: 'global_echo' }
          },
          stage: {
            id: 'perse_guadeloupe_sea_horizon',
            name: 'GUADELOUPE · SEAMARKS HORIZON CLIFFS',
            nameZh: '瓜德羅普・海標長風白帆岸',
            region: 'europe',
            hasArt: true,
            lore: 'Sunlit Caribbean limestone cliffs in Guadeloupe with turquoise swells, white sails on the horizon, and wind-swept palms.',
            loreZh: '瓜德羅普陽光石灰岩海崖、碧藍海浪、遠方白帆與長風棕櫚。'
          }
        },

        // 8. 哈里·馬丁松
        {
          id: 'harry_martinson',
          name: 'HARRY MARTINSON',
          fullName: 'HARRY MARTINSON 哈里·馬丁松',
          nameZh: '哈里·馬丁松',
          country: 'SWEDEN',
          flag: '🇸🇪',
          years: '1904–1978',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'COSMIC VOYAGER · 諾獎阿尼亞拉深空詩人',
          style: 'SWEDISH MODERNIST & SCI-FI EPIC',
          accentCol: '#38bdf8',
          geo: { lat: 56.24, lon: 14.52, placeZh: '布萊金厄（瑞典）・斯德哥爾摩', birth: 1904, death: 1978 },
          faction: { primary: '諾貝爾文學獎殿堂', secondary: '北歐現代詩派' },
          bioZh: '瑞典詩人與小說家，早年漂泊海上當過水手與司爐，1974 年榮獲諾貝爾文學獎。其傳世科幻史詩《阿尼亞拉號》（Aniara）寫一艘載著八千名地球難民的星艦偏離航道、永恆漂流於天琴座深空，以「米瑪」全息之鏡叩問人類文明命運。',
          bio: 'Former merchant sailor and 1974 Nobel laureate Harry Martinson authored Aniara, the haunting 103-canto space-age epic of a starship cast adrift forever toward Lyra, whose passengers seek solace in the radiant memory-machine Mima.',
          knowledgeZh: '《阿尼亞拉號》創作於 1956 年蘇聯發射第一顆人造衛星之前，卻已精準預言了太空時代的人類孤獨與生態危機，後被改編為歌劇與電影。',
          knowledge: 'Published in 1956—even before Sputnik—Aniara foresaw space-age existential solitude and ecological crisis, inspiring both a celebrated opera and feature film.',
          quote: {
            quoteZh: '我們在無盡的星海深淵裡航行，米瑪為我們映照早已消逝的地球微光。',
            quoteEn: 'We sail across the endless abyss of stars, while Mima mirrors the faint light of vanished Earth.',
            source: '《阿尼亞拉號》（Aniara）',
            langNote: '1974 年諾貝爾文學獎太空史詩'
          },
          moves: {
            light:    { nameZh: '遊牧水手・信風草露', name: 'Nomad Sailor’s Dew', src: '《遊牧》', poemZh: '從一滴晨露中看見整個宇宙的倒影。', poem: 'In a single drop of morning dew, the entire cosmos is reflected.' },
            heavy:    { nameZh: '天琴座偏航衝擊', name: 'Drift Toward Lyra', src: '《阿尼亞拉號》', poemZh: '星艦偏離火星航道，筆直駛向無盡天琴座深空！', poem: 'Knocked off course from Mars, the starship plunges toward distant Lyra!' },
            special:  { nameZh: '星盤折射・北歐微光', name: 'Astrolabe Starbeam', src: '《信風》', poemZh: '黃金星盤引導漂泊者穿越漫長極夜。', poem: 'The brass astrolabe guides wanderers through the long Nordic night.', spType: 'fast_proj', glyph: '盤' },
            special2: { nameZh: '冰川鏡廳升華', name: 'Mirror Hall Ascension', src: '《阿尼亞拉號》', poemZh: '穹頂之外，萬千星雲如北歐極光綻放。', poem: 'Beyond the glass dome, nebulae bloom like northern auroras.', spType: 'antiair_pillar', glyph: '穹' },
            super:    { nameZh: '米瑪之光・阿尼亞拉星海', name: 'Light of Mima: Aniara Starfield', src: '《阿尼亞拉號》（Aniara）', poemZh: '米瑪之鏡完全開啟，地球記憶與深空星海化作萬千藍白稜鏡！', poem: 'The Mima awakens—memories of Earth and deep-space starlight rain down!', superType: 'martinson_aniara_mima' }
          },
          stage: {
            id: 'martinson_aniara_starship_hall',
            name: 'ANIARA · MIMA STARLIGHT OBSERVATORY',
            nameZh: '阿尼亞拉・群星鏡廳深空艦橋',
            region: 'europe',
            hasArt: true,
            lore: 'Retro-futuristic observation hall aboard the starship Aniara with a glowing crystalline Mima column beneath Nordic nebulae.',
            loreZh: '太空史詩《阿尼亞拉號》深空穹頂觀星廳、發光米瑪晶柱與北歐星雲。'
          }
        },

        // 9. 安德烈·布勒東
        {
          id: 'andre_breton',
          name: 'ANDRÉ BRETON',
          fullName: 'ANDRÉ BRETON 安德烈·布勒東',
          nameZh: '安德烈·布勒東',
          country: 'FRANCE',
          flag: '🇫🇷',
          years: '1896–1966',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'POPE OF SURREALISM · 超現實教皇夢境書寫',
          style: 'FRENCH SURREALISM & AUTOMATIC WRITING',
          accentCol: '#a855f7',
          geo: { lat: 48.86, lon: 2.35, placeZh: '坦什布賴・巴黎', birth: 1896, death: 1966 },
          faction: { primary: '超現實主義運動', secondary: '法國前衛先鋒派' },
          bioZh: '法國詩人、作家與理論家，超現實主義運動的創始人與精神領袖。1924 年發表《超現實主義宣言》，倡導以「自動書寫」解放潛意識與夢境，代表作《磁場》、《娜嘉》（Nadja）與《瘋狂的愛》深刻改變了二十世紀的詩歌、繪畫與電影美學。',
          bio: 'Founder and chief theorist of Surrealism, André Breton authored the 1924 Surrealist Manifesto, championing automatic writing and the liberation of the unconscious. Works like Nadja and Mad Love reshaped twentieth-century poetry and visual art.',
          knowledgeZh: '布勒東在《娜嘉》結尾寫下名言「美必將是痙攣性的，否則就不復存在」，成為整個超現實主義美學的核心格言。',
          knowledge: 'Breton’s famous closing declaration in Nadja—"Beauty will be convulsive or will not be at all"—became the defining credo of Surrealist aesthetics.',
          quote: {
            quoteZh: '美必將是痙攣性的，否則就不復存在。',
            quoteEn: 'Beauty will be convulsive or will not be at all.',
            source: '《娜嘉》（Nadja）',
            langNote: '超現實主義美學格言'
          },
          moves: {
            light:    { nameZh: '磁場・自動書寫連筆', name: 'Magnetic Fields: Automatic Script', src: '《磁場 Les Champs Magnétiques》', poemZh: '關閉理性閘門，讓潛意識的電流奔湧紙上！', poem: 'Switch off reason and let the unconscious surge onto the page!' },
            heavy:    { nameZh: '超現實宣言・重擊理性', name: 'Manifesto of Surrealism', src: '《超現實主義宣言》', poemZh: '唯有奇蹟才是美的，一切奇蹟皆美！', poem: 'The marvelous is always beautiful, anything marvelous is beautiful!' },
            special:  { nameZh: '娜嘉・巴黎幽影迴廊', name: 'Nadja: Parisian Phantom', src: '《娜嘉 Nadja》', poemZh: '我究竟是誰？答案在巴黎拱廊的偶遇之中。', poem: 'Who am I? The answer haunts the chance encounters of Paris.', spType: 'fast_proj', glyph: '奇' },
            special2: { nameZh: '瘋狂的愛・痙攣之美', name: 'L’Amour Fou: Convulsive Beauty', src: '《瘋狂的愛》', poemZh: '美必將是痙攣性的，否則就不復存在！', poem: 'Beauty will be convulsive or will not be at all!', spType: 'antiair_pillar', glyph: '痙' },
            super:    { nameZh: '超現實自動書寫・夢境裂隙', name: 'Surrealist Automatic Dream Rift', src: '《超現實主義宣言》《娜嘉》', poemZh: '清醒與夢境的界線徹底瓦解——巴黎星月與懷錶在虛空齊飛！', poem: 'Waking and dreaming merge—floating stars and pocket watches storm the stage!', superType: 'breton_surreal_dream' }
          },
          stage: {
            id: 'breton_paris_surreal_passage',
            name: 'PARIS · SURREALIST GLASS ARCADE',
            nameZh: '巴黎・超現實夢境玻璃拱廊',
            region: 'europe',
            hasArt: true,
            lore: 'Dreamlike 1920s Paris glass-roofed passage at twilight with floating brass pocket watches and a golden crescent moon.',
            loreZh: '1920 年代巴黎暮色玻璃拱廊街、懸浮懷錶、煤氣燈與彎月幻境。'
          }
        },

        // 10. 杰拉德·曼利·霍普金斯
        {
          id: 'gerard_manley_hopkins',
          name: 'G. M. HOPKINS',
          fullName: 'GERARD MANLEY HOPKINS 霍普金斯',
          nameZh: '杰拉德·曼利·霍普金斯',
          country: 'UNITED KINGDOM',
          flag: '🇬🇧',
          years: '1844–1889',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SPRUNG RHYTHM PROPHET · 跳躍節奏紅隼神父',
          style: 'VICTORIAN MODERNIST & SPRUNG RHYTHM',
          accentCol: '#d97706',
          geo: { lat: 53.26, lon: -3.44, placeZh: '倫敦・北威爾斯・都柏林', birth: 1844, death: 1889 },
          faction: { primary: '英國現代詩先驅', secondary: '維多利亞革新詩人' },
          bioZh: '英國維多利亞時代耶穌會神父與天才革新詩人，生前幾乎未曾發表詩作，直到逝世近三十年後由羅伯特·布里奇斯整理出版，才震驚整個英語詩壇。他獨創「跳躍節奏」（Sprung Rhythm）與「內景」（Inscape）美學，代表作〈紅隼〉（The Windhover）與〈斑駁之美〉被譽為英語現代詩的先聲。',
          bio: 'An English Jesuit priest whose radical poems went unpublished until nearly thirty years after his death, Gerard Manley Hopkins invented "sprung rhythm" and "inscape." Masterpieces like "The Windhover" and "Pied Beauty" heralded modern English poetry.',
          knowledgeZh: '霍普金斯認為〈紅隼〉是他一生寫得最好的詩；全詩以驚人的密集頭韻與跳躍重音，捕捉清晨紅隼逆風盤旋俯衝的電光石火瞬間。',
          knowledge: 'Hopkins called "The Windhover" the best thing he ever wrote—its explosive alliteration and sprung rhythm capture a kestrel riding the morning wind.',
          quote: {
            quoteZh: '今晨我遇見黎明之寵兒、日光王國的太子、斑駁曙光拉引的紅隼！',
            quoteEn: 'I caught this morning morning’s minion, kingdom of daylight’s dauphin, dapple-dawn-drawn Falcon!',
            source: '〈紅隼〉（The Windhover）',
            langNote: '跳躍節奏英語名篇'
          },
          moves: {
            light:    { nameZh: '斑駁之美・萬物頌讚', name: 'Pied Beauty: Glory of Dappled Things', src: '〈斑駁之美 Pied Beauty〉', poemZh: '讚美上帝賜予斑駁之物——雙色天空如花斑乳牛！', poem: 'Glory be to God for dappled things—for skies of couple-colour!' },
            heavy:    { nameZh: '上帝之偉大・金箔閃電', name: 'God’s Grandeur: Shook Foil', src: '〈上帝之偉大〉', poemZh: '世界滿載上帝之偉大，必如抖動的金箔迸出火焰！', poem: 'The world is charged with grandeur; it will flame out like shining from shook foil!' },
            special:  { nameZh: '內景 Inscape・跳躍重音波', name: 'Inscape: Sprung Rhythm Pulse', src: '〈翠鳥著火〉', poemZh: '正如翠鳥著火、蜻蜓引出火焰，萬物皆唱出獨特真我！', poem: 'As kingfishers catch fire, dragonflies draw flame—each thing cries itself!', spType: 'fast_proj', glyph: '韻' },
            special2: { nameZh: '德意志號沉沒・風暴祈禱', name: 'Wreck of the Deutschland', src: '〈德意志號的沉沒〉', poemZh: '在怒海狂濤的雷鳴之中，見證不可抗拒的慈悲與光！', poem: 'Amid tempest and thunder, witness the mastery of storm and light!', spType: 'antiair_pillar', glyph: '隼' },
            super:    { nameZh: '紅隼御風・黎明金翼俯衝', name: 'The Windhover: Dawn Falcon Dive', src: '〈紅隼 The Windhover〉', poemZh: '黎明太子御風而行，一聲俯衝綻出萬道火金輝芒！', poem: 'Daylight’s dauphin rides the rolling wind and buckles into blazing fire!', superType: 'global_echo' }
          },
          stage: {
            id: 'hopkins_welsh_valley_windhover',
            name: 'WALES · WINDHOVER DAWN ABBEY VALLEY',
            nameZh: '威爾斯・紅隼御風晨曦山谷',
            region: 'europe',
            hasArt: true,
            lore: 'Radiant golden sunrise piercing clouds over misty green Welsh valleys and stone abbey ruins with a soaring kestrel.',
            loreZh: '北威爾斯古修道院遺址、晨霧翠谷、破雲金陽與御風紅隼。'
          }
        },

        // 11. H.D.（希爾達·杜利特爾）
        {
          id: 'hilda_doolittle',
          name: 'H.D.',
          fullName: 'H.D. 希爾達·杜利特爾',
          nameZh: 'H.D.（希爾達·杜利特爾）',
          country: 'UNITED STATES',
          flag: '🇺🇸',
          years: '1886–1961',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'IMAGIST MUSE · 意象派愛琴海玫瑰詩魂',
          style: 'MODERNIST IMAGISM & CLASSICAL MYTH',
          accentCol: '#e11d48',
          geo: { lat: 40.63, lon: -75.37, placeZh: '賓夕法尼亞伯利恆・倫敦・愛琴海', birth: 1886, death: 1961 },
          faction: { primary: '英美意象派詩群', secondary: '現代主義女性先鋒' },
          bioZh: '本名希爾達·杜利特爾（Hilda Doolittle），以筆名「H.D.」聞名於世，美國現代主義詩人與英美意象派（Imagism）核心創始人。詩風如古希臘大理石般凝練清冽，代表作《海園》（Sea Garden）中的〈海玫瑰〉、〈山林女神〉及晚年史詩《埃及的海倫》深具神話張力。',
          bio: 'Hilda Doolittle—signed "H.D., Imagiste" by Ezra Pound—was the purest voice of Modernist Imagism. From crystalline early lyrics like "Sea Rose" and "Oread" to her late mythic epic Helen in Egypt, she fused classical Greek clarity with bold female vision.',
          knowledgeZh: '1912 年艾茲拉·龐德在大英博物館茶室讀到希爾達的詩稿，當場激動地揮筆在稿末簽上「H.D., Imagiste」，意象派詩歌運動由此正式誕生。',
          knowledge: 'In 1912, Ezra Pound read Hilda’s manuscripts in the British Museum tea room and famously signed the bottom "H.D., Imagiste"—launching the Imagist movement on the spot.',
          quote: {
            quoteZh: '玫瑰，粗礪的玫瑰，受損而瓣疏、貧瘠卻珍貴——更勝過一切溫室的柔花！',
            quoteEn: 'Rose, harsh rose, marred and with stint of petals, meagre flower, thin, sparse of leaf, more precious than a wet rose!',
            source: '〈海玫瑰〉（Sea Rose）',
            langNote: '意象派代表作'
          },
          moves: {
            light:    { nameZh: '海玫瑰・海鹽荊棘', name: 'Sea Rose: Salt & Sand', src: '〈海玫瑰 Sea Rose〉', poemZh: '在海風與銳沙中綻放，比一切溫室玫瑰更鋒利珍貴。', poem: 'Flung on the sand, lifted in the crisp wind—fiercer than any sheltered rose.' },
            heavy:    { nameZh: '山林女神・捲起松海', name: 'Oread: Whirl Up, Sea', src: '〈山林女神 Oread〉', poemZh: '捲起來吧，大海——將你尖銳的松濤潑灑在我們的岩石上！', poem: 'Whirl up, sea—splash your great pines on our rocks!' },
            special:  { nameZh: '月桂枝・澄明意象矢', name: 'Laurel Imagist Dart', src: '《海園 Sea Garden》', poemZh: '摒棄一切贅詞，以最純粹銳利的意象直擊核心！', poem: 'Stripped of ornament—a single crystalline image pierces straight through!', spType: 'fast_proj', glyph: '瑰' },
            special2: { nameZh: '三部曲・戰火灰燼重生', name: 'Trilogy: Flowering of the Rod', src: '《三部曲 Trilogy》', poemZh: '在倫敦空襲的斷壁殘垣之間，古老神話重新開花。', poem: 'Amid the bombed ruins of London, ancient myth blooms anew.', spType: 'antiair_pillar', glyph: '柱' },
            super:    { nameZh: '埃及的海倫・愛琴海神殿潮汐', name: 'Helen in Egypt: Aegean Temple Surge', src: '《埃及的海倫》《山林女神》', poemZh: '松濤與海玫瑰在愛琴海白色神殿間匯聚成璀璨現代神話！', poem: 'Pine-green waves and wild sea roses surge across the sun-bleached Aegean columns!', superType: 'global_echo' }
          },
          stage: {
            id: 'hd_aegean_sea_rose_temple',
            name: 'AEGEAN · SEA ROSE MARBLE TEMPLE',
            nameZh: '愛琴海・海玫瑰大理石神殿岸',
            region: 'americas',
            hasArt: true,
            lore: 'Sun-bleached Greek marble temple ruins overlooking a windswept cobalt Aegean sea cove lined with wild pink sea roses.',
            loreZh: '愛琴海白色多立克大理石神殿遺址、深藍海灣與岸邊野生海玫瑰。'
          }
        },

        // 12. 曼努埃爾·班德拉
        {
          id: 'manuel_bandeira',
          name: 'MANUEL BANDEIRA',
          fullName: 'MANUEL BANDEIRA 曼努埃爾·班德拉',
          nameZh: '曼努埃爾·班德拉',
          country: 'BRAZIL',
          flag: '🇧🇷',
          years: '1886–1968',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'BRAZILIAN MODERNIST · 巴西現代詩魂帕薩爾加達',
          style: 'BRAZILIAN MODERNISM & EVERYDAY LYRIC',
          accentCol: '#f59e0b',
          geo: { lat: -8.05, lon: -34.88, placeZh: '累西腓（巴西）・里約熱內盧', birth: 1886, death: 1968 },
          faction: { primary: '巴西現代主義詩派', secondary: '拉美現代抒情詩人' },
          bioZh: '巴西現代主義詩歌奠基人之一，生於累西腓。青年時罹患肺結核被宣告來日無多，卻以幽默溫柔的日常口語與自由詩體活到八十二歲。代表作〈我要去帕薩爾加達〉（Vou-me embora pra Pasárgada）與〈詩藝〉成為巴西家喻戶曉的文化象徵。',
          bio: 'A founding father of Brazilian Modernism born in Recife, Manuel Bandeira turned lifelong illness into luminous, conversational tenderness. His iconic poem "I’m Leaving for Pasárgada" gave Brazil an enduring emblem of imaginative freedom.',
          knowledgeZh: '「帕薩爾加達」原為古波斯居魯士大帝的都城，班德拉在詩中將它化為一切煩憂盡消、連國王都是我好友的理想樂土，至今仍是巴西人耳熟能詳的典故。',
          knowledge: 'Borrowing the name of ancient Persia’s capital Pasargadae, Bandeira turned "Pasárgada" into Brazil’s beloved shorthand for an imagined utopia where even the king is your friend.',
          quote: {
            quoteZh: '我要動身去帕薩爾加達了，在那裡我是國王的好朋友！',
            quoteEn: 'I’m leaving for Pasárgada—there I am a friend of the king!',
            source: '〈我要去帕薩爾加達〉',
            langNote: 'Vou-me embora pra Pasárgada'
          },
          moves: {
            light:    { nameZh: '詩藝・厭倦規矩的抒情', name: 'Poetics: Free Lyric', src: '〈詩藝 Poética〉', poemZh: '我受夠了有禮貌的抒情詩——我要瘋狂的、解放的歌！', poem: 'I am tired of well-behaved lyricism—give me the untamed song!' },
            heavy:    { nameZh: '肺結核之歌・微笑對抗命運', name: 'Pneumothorax', src: '〈氣胸 Pneumotórax〉', poemZh: '醫生說唯一該做的事，就是去吹一曲阿根廷探戈！', poem: 'The only thing left to do, says the doctor, is play an Argentine tango!' },
            special:  { nameZh: '累西腓喚憶・熱帶暮風', name: 'Evocation of Recife', src: '〈累西腓喚憶〉', poemZh: '累西腓不是威尼斯，卻是童年河畔最溫柔的街巷。', poem: 'Recife—not Venice, but the tenderest riverside streets of childhood.', spType: 'fast_proj', glyph: '橋' },
            special2: { nameZh: '晨星・熱帶暮色之光', name: 'Morning Star', src: '《晨星 Estrela da Manhã》', poemZh: '我在天海之間追尋那顆永不熄滅的晨星。', poem: 'Searching sky and sea for the morning star that never fades.', spType: 'antiair_pillar', glyph: '星' },
            super:    { nameZh: '我要去帕薩爾加達・夢土黃金潮', name: 'Leaving for Pasárgada', src: '〈我要去帕薩爾加達〉', poemZh: '我要動身去帕薩爾加達了——累西腓暮色化作自由奔放的黃金樂土！', poem: 'Leaving for Pasárgada—Recife’s golden dusk opens into a boundless utopia!', superType: 'global_echo' }
          },
          stage: {
            id: 'bandeira_recife_pasargada_dusk',
            name: 'RECIFE · PASÁRGADA TWILIGHT BRIDGE',
            nameZh: '累西腓・帕薩爾加達暮色石橋',
            region: 'americas',
            hasArt: true,
            lore: 'Golden-hour colonial pastel riverside buildings of Recife with an arched stone bridge, iron streetlamps, and tropical palms.',
            loreZh: '巴西累西腓暮色粉彩殖民河岸、石拱橋、鐵藝街燈與熱帶棕櫚倒影。'
          }
        }
      ]
    });
  }
})();
