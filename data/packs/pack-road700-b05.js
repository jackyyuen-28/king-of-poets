/* ============================================================================
   THE KING OF POETS — ROAD TO 700 EXPANSION PACK B05 (648 POETS)
   新增 12 位中外古今殿堂級詩人（六朝風骨、西廂元曲、香港詞壇與世界名家；免改 data.js 與 engine.js）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬大絕與必殺特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 鮑照大絕：擬行路難・拔劍擊柱長江風（青銅劍氣與長江奔流斬波）
    window.KOP_VFX.registerSuper('bao_zhao_jian_ge', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#38bdf8', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'slash', x: f.x + dir * (36 + k * 34), y: 200 + (k % 4) * 68,
            vx: (680 + k * 30) * dir, vy: (k % 2 ? 1 : -1) * 28,
            dmg: 5, r: 22, color: k % 2 ? '#38bdf8' : '#f43f5e', glyph: '劍', owner: f, life: 2.05, moveObj: sm
          });
        }
        closeHit(18, -440);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(56, 189, 248, ${0.28 * p})`);
        grad.addColorStop(1, `rgba(244, 63, 94, ${0.18 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 王實甫大絕：待月西廂下・紅杏拂牆花影動（銀月緋杏曲韻連波）
    window.KOP_VFX.registerSuper('wang_shifu_apricot_moon', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#fb7185', true);
        for (let k = 0; k < 9; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (34 + k * 30), y: 190 + (k % 5) * 58,
            vx: (620 + k * 24) * dir, vy: (k % 3 - 1) * 32,
            dmg: 4, r: 20, color: k % 2 ? '#fb7185' : '#fde68a', glyph: '月', owner: f, life: 2.15, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(251, 113, 133, ${0.26 * p})`);
        grad.addColorStop(1, `rgba(253, 230, 138, ${0.16 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 伊姆魯·蓋斯大絕：懸詩之王・內志星夜烈沙騎（赤金彎刀與沙暴星弧）
    window.KOP_VFX.registerSuper('imru_al_qais_desert_muallaqa', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#f59e0b', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'slash', x: f.x + dir * (38 + k * 34), y: 195 + (k % 4) * 70,
            vx: (690 + k * 28) * dir, vy: (k % 2 ? 1 : -1) * 26,
            dmg: 5, r: 22, color: k % 2 ? '#f59e0b' : '#ef4444', glyph: '沙', owner: f, life: 2.05, moveObj: sm
          });
        }
        closeHit(18, -450);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(245, 158, 11, ${0.30 * p})`);
        grad.addColorStop(1, `rgba(239, 68, 68, ${0.18 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 埃德娜·聖文森特·米萊必殺：雙頭燃燭（赤金火弧三連突擊）
    window.KOP_VFX.registerSpecial('millay_double_candle', ({ base, f, m, projectiles, spawnPopup }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#fb923c', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (42 + idx * 22), y: f.y - 108 + k * 24,
              vx: (640 + idx * 32) * f.facing, vy: k * 16,
              dmg: Math.ceil(m.dmg * 0.45), r: 19, color: idx === 1 ? '#fef08a' : '#f97316',
              glyph: m.glyph || '燭', owner: f, life: 1.9, waveMove: true, moveObj: m
            });
          });
        }
      })
    );
  }

  // ── 註冊 12 位新詩人與 12 個專屬舞台 ───────────────────────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      id: 'road700-b05',
      title: 'Road to 700 — Batch 05 (648 Poets)',
      poets: [
        // 1. 鮑照
        {
          id: 'bao_zhao',
          name: 'BAO ZHAO',
          fullName: 'BAO ZHAO 鮑照',
          nameZh: '鮑照',
          country: 'CHINA (LIU SONG)',
          flag: '🇨🇳',
          years: 'c. 414–466',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SIX DYNASTIES SWORD-BARD · 元嘉駿逸樂府宗師',
          style: 'SEVEN-SYLLABLE YUEFU BALLAD',
          accentCol: '#38bdf8',
          geo: { lat: 32.39, lon: 119.41, placeZh: '東海（江蘇漣水）・廣陵（揚州）', birth: 414, death: 466 },
          faction: { primary: '南朝元嘉三大家', secondary: '七言古詩開山宗師' },
          bioZh: '字明遠，南朝劉宋傑出詩人，與謝靈運、顏延之並稱「元嘉三大家」。出身寒門而才華橫溢，在門閥制度下備受壓抑，遂以〈擬行路難〉十八首抒寫壯志難酬的悲憤與豪氣，奠定七言古詩奔放雄奇的格律，對李白、岑參與高適影響至深。',
          bio: 'One of the Three Masters of the Yuanjia era in the Southern Dynasties, Bao Zhao rose from humble origins to revolutionize Chinese seven-syllable ballad poetry. His fiery "Imitating the Hard Road" cycle directly inspired Li Bai’s heroic romantic style.',
          knowledgeZh: '杜甫曾以「俊逸鮑參軍」讚譽李白詩風近似鮑照；鮑照所作〈蕪城賦〉描寫廣陵戰後荒涼之景，也是六朝駢賦的千古名篇。',
          knowledge: 'Du Fu famously praised Li Bai as possessing the "spirited brilliance of Adjutant Bao." Bao Zhao’s prose-poem "Rhapsody on the Weed-Covered City" also stands as a landmark of Six Dynasties literature.',
          quote: {
            quoteZh: '瀉水置平地，各自東西南北流。人生亦有命，安能行嘆復坐愁！',
            quoteEn: 'Pour water onto flat ground, and it flows east, west, south, and north; human life too has its destiny—why walk sighing and sit grieving!',
            source: '〈擬行路難・其四〉',
            langNote: '南朝七言樂府豪放絕唱'
          },
          moves: {
            light:    { nameZh: '瀉水奔流・東西南北', name: 'Spilled Water Four Directions', src: '〈擬行路難・其四〉', poemZh: '瀉水置平地，各自東西南北流！', poem: 'Water poured across flat ground rushes in all four directions!' },
            heavy:    { nameZh: '蕪城荒壘・長風捲塵', name: 'Weed-Covered City Gale', src: '〈蕪城賦〉', poemZh: '直視千里外，唯見起黃埃。', poem: 'A desolate wind sweeps across the ancient ruins of Guangling.' },
            special:  { nameZh: '出自薊北門・邊塞鐵騎', name: 'Northern Frontier Charge', src: '〈代出自薊北門行〉', poemZh: '羽檄起邊亭，烽火入咸陽。', poem: 'Border beacons ignite as iron cavalry charges the frontier!', spType: 'fast_proj', glyph: '烽' },
            special2: { nameZh: '酌酒自寬・斷絕悲歌', name: 'Cup of Wine & Shattered Lament', src: '〈擬行路難・其四〉', poemZh: '酌酒以自寬，舉杯斷絕歌路難。', poem: 'Raising a cup to break the lament with a soaring shockwave!', spType: 'antiair_pillar', glyph: '歌' },
            super:    { nameZh: '擬行路難・拔劍擊柱長江風', name: 'Hard Road: Sword Strike Against the Pillar', src: '〈擬行路難・其六〉', poemZh: '對案不能食，拔劍擊柱長嘆息——俊逸劍氣劈裂門閥長夜！', poem: 'Drawing his bronze sword to strike the pillar, unleashing a Six Dynasties tempest!', superType: 'bao_zhao_jian_ge' }
          },
          stage: {
            id: 'bao_zhao_guangling_ruins',
            name: 'GUANGLING · WEED-COVERED FORTRESS CLIFF',
            nameZh: '廣陵・蕪城荒壘長江風',
            region: 'china',
            hasArt: true,
            lore: 'Stormy twilight ruins of ancient Guangling overlooking the surging Yangtze River, inspired by Bao Zhao’s "Rhapsody on the Weed-Covered City."',
            loreZh: '夕照風雲下的廣陵蕪城古壘與滾滾長江，呼應鮑照〈蕪城賦〉與〈擬行路難〉的蒼涼壯氣。'
          }
        },

        // 2. 韋應物
        {
          id: 'wei_yingwu',
          name: 'WEI YINGWU',
          fullName: 'WEI YINGWU 韋應物',
          nameZh: '韋應物',
          country: 'CHINA (MID-TANG)',
          flag: '🇨🇳',
          years: '737–791',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'CHUZHOU STREAM PREFECT · 中唐韋蘇州煙雨清吏',
          style: 'TANG PASTORAL LANDSCAPE',
          accentCol: '#2dd4bf',
          geo: { lat: 32.30, lon: 118.32, placeZh: '京兆長安・滁州・蘇州', birth: 737, death: 791 },
          faction: { primary: '中唐山水田園派', secondary: '王孟韋柳四大家' },
          bioZh: '京兆長安人，世稱「韋蘇州」。少年曾任唐玄宗三衛郎，安史之亂後折節讀書，歷任滁州、江州、蘇州刺史，廉潔愛民。詩風澄澹高雅、閒適靜美，與王維、孟浩然、柳宗元並稱唐代山水田園詩「王孟韋柳」，〈滁州西澗〉更是膾炙人口的絕句瑰寶。',
          bio: 'Known as "Wei of Suzhou," Wei Yingwu transformed from a reckless palace guard in his youth into an upright Mid-Tang prefect. Celebrated alongside Wang Wei and Meng Haoran, his tranquil landscape verse culminates in "West Stream at Chuzhou."',
          knowledgeZh: '「春潮帶雨晚來急，野渡無人舟自橫」以極靜的幽草深樹對比極動的春潮孤舟，被宋明詩論家譽為中唐絕句寫景傳神的典範。',
          knowledge: 'His famous couplet "Spring tide brings rain, rushing swiftly at dusk; at the wild ferry no one waits, the boat swings sideways alone" is hailed as a pinnacle of Tang visual stillness and motion.',
          quote: {
            quoteZh: '獨憐幽草澗邊生，上有黃鸝深樹鳴。春潮帶雨晚來急，野渡無人舟自橫。',
            quoteEn: 'I love the quiet grass growing by the stream, and golden orioles singing deep in the trees above. The spring tide rushes fast with evening rain; at the wild ferry, an empty boat drifts sideways.',
            source: '〈滁州西澗〉',
            langNote: '中唐山水絕句千古名篇'
          },
          moves: {
            light:    { nameZh: '幽草澗邊・清露微拂', name: 'Stream-Side Quiet Grass', src: '〈滁州西澗〉', poemZh: '獨憐幽草澗邊生，清翠柳影輕拂。', poem: 'A gentle sweep of willow and misty grass beside the quiet stream.' },
            heavy:    { nameZh: '黃鸝深樹・翠音穿林', name: 'Oriole in Deep Foliage', src: '〈滁州西澗〉', poemZh: '上有黃鸝深樹鳴，清亮鳥鳴破開迷霧！', poem: 'Clear oriole notes slice through the dense rain-washed foliage!' },
            special:  { nameZh: '秋夜寄丘員外・落松驚夢', name: 'Falling Pinecones in Autumn', src: '〈秋夜寄丘員外〉', poemZh: '懷君屬秋夜，散步詠涼天。空山松子落，幽人應未眠。', poem: 'Crisp autumn pinecones drop through the quiet mountain air.', spType: 'fast_proj', glyph: '松' },
            special2: { nameZh: '野渡橫舟・春潮湧浪', name: 'Drifting Ferry on Spring Tide', src: '〈滁州西澗〉', poemZh: '春潮帶雨晚來急，野渡無人舟自橫！', poem: 'The rising evening rain-tide surges upward around the unmanned skiff!', spType: 'antiair_pillar', glyph: '舟' },
            super:    { nameZh: '滁州西澗・春潮帶雨萬頃霧', name: 'Chuzhou West Stream: Spring Tide Tempest', src: '〈滁州西澗〉', poemZh: '春潮帶雨奔湧而至，幽林煙雨與孤舟清氣籠罩全場！', poem: 'Evening rain and surging spring waters sweep across the misty willow stream!', superType: 'global_echo' }
          },
          stage: {
            id: 'wei_yingwu_chuzhou_west_stream',
            name: 'CHUZHOU · WEST STREAM RAIN FERRY',
            nameZh: '滁州・西澗春潮野渡舟',
            region: 'china',
            hasArt: true,
            lore: 'Misty spring rain falling over Chuzhou’s willow-lined West Stream with an unmanned wooden ferryboat swinging on the rising tide.',
            loreZh: '細雨濛濛的滁州西澗柳岸，春潮拍石、無人野渡小舟橫於水上。'
          }
        },

        // 3. 王實甫
        {
          id: 'wang_shifu',
          name: 'WANG SHIFU',
          fullName: 'WANG SHIFU 王實甫',
          nameZh: '王實甫',
          country: 'CHINA (YUAN)',
          flag: '🇨🇳',
          years: 'c. 1260–1336',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'YUAN DRAMA MASTER · 天下奪魁西廂詞祖',
          style: 'YUAN ZAJU OPERATIC VERSE',
          accentCol: '#fb7185',
          geo: { lat: 39.90, lon: 116.40, placeZh: '大都（北京）・蒲州普救寺', birth: 1260, death: 1336 },
          faction: { primary: '元曲大都劇作家', secondary: '古典戲曲愛情經典' },
          bioZh: '名德信，元代大都（今北京）傑出雜劇作家。其代表作《崔鶯鶯待月西廂記》打破元雜劇一本四折成規，以五本二十折的宏大篇幅與「花間美人」般瑰麗生動的曲詞，高唱「願普天下有情的都成了眷屬」，被譽為元代戲曲「天下奪魁」之作。',
          bio: 'A preeminent playwright of Yuan-dynasty Dadu (Beijing), Wang Shifu authored "Romance of the Western Chamber," expanding Yuan drama into an unforgettable five-part masterpiece celebrated for its dazzling lyricism and defense of true love.',
          knowledgeZh: '《西廂記》中〈長亭送別〉「碧雲天，黃花地，西風緊，北雁南飛。曉來誰染霜林醉？總是離人淚」化用范仲淹詞意而更見戲劇張力，是中國戲曲文學巔峰名段。',
          knowledge: 'The farewell aria "Azure clouds, yellow chrysanthemums, sharp west wind, wild geese flying south—who dyed the frosted forest crimson at dawn? Always the tears of those who part" is one of the greatest passages in Chinese theater.',
          quote: {
            quoteZh: '碧雲天，黃花地，西風緊，北雁南飛。曉來誰染霜林醉？總是離人淚。',
            quoteEn: 'Azure clouds in the sky, yellow blooms on the earth, a sharp west wind, wild geese flying south. Who dyed the frosted woods crimson at dawn? Always the tears of parting lovers.',
            source: '《西廂記・長亭送別》',
            langNote: '元代雜劇抒情曲詞絕唱'
          },
          moves: {
            light:    { nameZh: '待月西廂・迎風戶開', name: 'Waiting for the Moon', src: '《西廂記》', poemZh: '待月西廂下，迎風戶半開。', poem: 'A swift theatrical brushstroke beneath the half-opened West Chamber door.' },
            heavy:    { nameZh: '隔牆花影・玉人來臨', name: 'Blossom Shadows on the Wall', src: '《西廂記》', poemZh: '隔牆花影動，疑是玉人來！', poem: 'Swaying apricot shadows sweep forward across the moonlit courtyard!' },
            special:  { nameZh: '長亭送別・霜林離淚', name: 'Long Pavilion Autumn Tears', src: '《西廂記・長亭送別》', poemZh: '曉來誰染霜林醉？總是離人淚。', poem: 'Crimson autumn leaves and operatic sleeves whirl toward the foe!', spType: 'fast_proj', glyph: '曲' },
            special2: { nameZh: '紅娘傳簡・妙語破局', name: 'Hongniang’s Clever Letter', src: '《西廂記》', poemZh: '巧計傳書破禮教，妙筆生花起高樓！', poem: 'A soaring scroll of witty verse lifts opponents off their feet!', spType: 'antiair_pillar', glyph: '簡' },
            super:    { nameZh: '待月西廂下・紅杏拂牆花影動', name: 'West Chamber Moon: Apricot Blossom Aria', src: '《西廂記》', poemZh: '願普天下有情的都成了眷屬——銀月與滿天紅杏花瓣化作絕美曲陣！', poem: 'May all lovers under heaven be united—moonlight and red apricot petals flood the stage!', superType: 'wang_shifu_apricot_moon' }
          },
          stage: {
            id: 'wang_shifu_pujiu_west_chamber',
            name: 'PUJIU TEMPLE · MOONLIT WEST CHAMBER',
            nameZh: '蒲州・普救寺月夜西廂',
            region: 'china',
            hasArt: true,
            lore: 'Moonlit courtyard of Pujiu Temple with glowing West Chamber lanterns and red apricot branches draping over the garden wall.',
            loreZh: '銀月高懸的普救寺西廂庭院，紅杏出牆花影婆娑、暖燈映照古閣。'
          }
        },

        // 4. 王國維
        {
          id: 'wang_guowei',
          name: 'WANG GUOWEI',
          fullName: 'WANG GUOWEI 王國維',
          nameZh: '王國維',
          country: 'CHINA (LATE QING / REPUBLIC)',
          flag: '🇨🇳',
          years: '1877–1927',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'MASTER OF POETIC REALMS · 人間詞話三重境界宗師',
          style: 'MODERN CLASSICAL POETICS & CI',
          accentCol: '#6366f1',
          geo: { lat: 30.51, lon: 120.68, placeZh: '浙江海寧・北京清華園頤和園', birth: 1877, death: 1927 },
          faction: { primary: '清華國學四大導師', secondary: '近代詞論美學巨擘' },
          bioZh: '字靜安，號觀堂，浙江海寧人，清華國學研究院四大導師之一。學貫中西，於甲骨文、宋元戲曲史與詞學皆開一代新局。其《人間詞話》提出「境界說」與「有我之境、無我之境」，並以三首宋詞譬喻古今成大事業、大學問者必經之「三種境界」，影響華語美學逾百年。',
          bio: 'One of the Four Great Tutors of Tsinghua’s Academy of Chinese Learning, Wang Guowei bridged Western philosophy and Chinese philology. His "Poetic Remarks in the Human World" defined the aesthetic concept of "jingjie" (poetic realm) and the Three Stages of Scholarship.',
          knowledgeZh: '王國維以晏殊「昨夜西風凋碧樹」、柳永「衣帶漸寬終不悔」、辛棄疾「驀然回首，那人卻在，燈火闌珊處」概括求學與創作的三重境界，成為華人文化最廣為流傳的治學名言。',
          knowledge: 'Wang Guowei famously illustrated the Three Stages of Great Achievement using three Song lyrics—from solitary aspiration, to relentless devotion, to sudden enlightenment amid fading lantern light.',
          quote: {
            quoteZh: '詞以境界為最上。有境界則自成高格，自有名句。',
            quoteEn: 'In lyric poetry, the highest attainment is the poetic realm (jingjie). Where a true realm exists, lofty style and unforgettable lines naturally follow.',
            source: '《人間詞話》',
            langNote: '近代中國詩詞美學里程碑'
          },
          moves: {
            light:    { nameZh: '無我之境・靜觀物象', name: 'Selfless Realm Observation', src: '《人間詞話》', poemZh: '以物觀物，不知何者為我，何者為物。', poem: 'A serene, crystal-clear strike from the realm of pure contemplation.' },
            heavy:    { nameZh: '有我之境・物皆著色', name: 'Self-Imbued Realm Palm', src: '《人間詞話》', poemZh: '以我觀物，故物皆著我之色彩！', poem: 'Every stroke carries the full weight of scholarly passion and philosophy!' },
            special:  { nameZh: '二重證據・甲骨青銅印', name: 'Dual-Evidence Oracle Strike', src: '《古史新證》', poemZh: '地下之新材料與紙上之材料互相補正！', poem: 'Ancient oracle-bone script bursts forward with incisive historical proof!', spType: 'fast_proj', glyph: '境' },
            special2: { nameZh: '衣帶漸寬・不悔孤燈', name: 'Second Realm: Unwavering Vigil', src: '《人間詞話》', poemZh: '衣帶漸寬終不悔，為伊消得人憔悴。', poem: 'A pillar of scholarly resolve rises through the twilight mist!', spType: 'antiair_pillar', glyph: '學' },
            super:    { nameZh: '人間詞話・古今成學三重境', name: 'Three Realms of Poetic Enlightenment', src: '《人間詞話》', poemZh: '獨上高樓、終不悔悟、燈火闌珊——三重境界金光洞穿古今！', poem: 'From lofty solitude to sudden revelation in fading lantern light—three luminous realms converge!', superType: 'global_echo' }
          },
          stage: {
            id: 'wang_guowei_kunming_lake_dusk',
            name: 'BEIJING · KUNMING LAKE AUTUMN DUSK',
            nameZh: '燕京・頤和園昆明湖煙雨',
            region: 'china',
            hasArt: true,
            lore: 'Misty autumn dusk along the carved marble balustrade of Kunming Lake, looking toward the Seventeen-Arch Bridge and Longevity Hill.',
            loreZh: '暮秋薄霧中的頤和園昆明湖白石長堤，遠眺十七孔橋與佛香閣倒影。'
          }
        },

        // 5. 鄭國江
        {
          id: 'cheng_kwok_kong',
          name: 'CHENG KWOK-KONG',
          fullName: 'CHENG KWOK-KONG 鄭國江',
          nameZh: '鄭國江',
          country: 'HONG KONG',
          flag: '🇭🇰',
          years: '1941–',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'CANTOPOP GENTLE MASTER · 香港粵語詞壇「詞聖」溫情巨匠',
          style: 'HONG KONG CANTOPOP LYRIC',
          accentCol: '#f59e0b',
          geo: { lat: 22.29, lon: 114.17, placeZh: '香港・維多利亞港', birth: 1941, death: 2026 },
          faction: { primary: '香港粵語詞壇宗師', secondary: '八十年代粵語金曲黃金期' },
          bioZh: '香港殿堂級粵語流行詞人，與黃霑、盧國沾並稱香港樂壇早期三大詞宗。本身任職小學教師逾三十年，筆下作品超過二千首，涵蓋〈漫步人生路〉、〈偏偏喜歡你〉、〈分分鐘需要你〉、〈似水流年〉、〈風繼續吹〉及多首家喻戶曉的兒歌，以溫厚清雅、積極正向的文字陪伴數代香港人成長。',
          bio: 'One of the towering founding masters of Hong Kong Cantopop lyricism alongside James Wong and Jimmy Lo. A devoted primary school teacher for over three decades, Cheng Kwok-kong penned over 2,000 beloved songs—including "Walk Along Life’s Road," "Still Love You," and "Need You Every Minute"—radiating warmth, grace, and resilience.',
          knowledgeZh: '鄭國江曾獲香港電台十大中文金曲「金針獎」與香港演藝學院榮譽院士；他善以淺白親切的日常粵語提煉深遠人生哲理，被譽為最貼近香港市民心聲的溫情詞人。',
          knowledge: 'Honored with RTHK’s prestigious Golden Needle Award, Cheng Kwok-kong mastered the art of turning everyday Cantonese speech into timeless, uplifting poetry cherished across generations.',
          quote: {
            quoteZh: '在你身邊路雖遠未疲倦，伴你漫行一段接一段。',
            quoteEn: 'With you beside me, though the road is long I never tire—walking gently together, stretch after stretch.',
            source: '〈漫步人生路〉',
            langNote: '香港八十年代粵語流行詞壇經典'
          },
          moves: {
            light:    { nameZh: '分分鐘需要你・暖心微韻', name: 'Need You Every Minute', src: '〈分分鐘需要你〉', poemZh: '願我會揸火箭，帶你到天空去！', poem: 'A lighthearted, buoyant melody sweeps forward with affectionate charm.' },
            heavy:    { nameZh: '偏偏喜歡你・深情弦波', name: 'Still Love You Refrain', src: '〈偏偏喜歡你〉', poemZh: '明白到愛失去一切都不對，我又為何偏偏喜歡你。', poem: 'Heartfelt 1980s Cantopop chords reverberate across the harbour!' },
            special:  { nameZh: '風繼續吹・維港晚風', name: 'The Wind Blows On', src: '〈風繼續吹〉', poemZh: '風繼續吹，不忍遠離，心裡亦有淚不願流淚望著你。', poem: 'A tender twilight harbour breeze carries lyrical soundwaves forward!', spType: 'fast_proj', glyph: '風' },
            special2: { nameZh: '似水流年・金曲光柱', name: 'Homecoming Flowing Years', src: '〈似水流年〉', poemZh: '留下只有思念，一串串永遠纏。', poem: 'Golden nostalgic notes rise like Victoria Harbour lights at dusk!', spType: 'antiair_pillar', glyph: '韻' },
            super:    { nameZh: '漫步人生路・黃金歲月合唱陣', name: 'Walk Along Life’s Road: Golden Cantopop', src: '〈漫步人生路〉', poemZh: '路縱崎嶇亦不怕受磨練——萬千粵語金曲金音化作溫暖長虹！', poem: 'No matter how steep the road, golden Cantopop harmonies illuminate the entire harbour!', superType: 'global_echo' }
          },
          stage: {
            id: 'cheng_kwok_kong_victoria_harbour_80s',
            name: 'HONG KONG · 1980S VICTORIA HARBOUR',
            nameZh: '香港・八十年代維港霓虹渡輪',
            region: 'china',
            hasArt: true,
            lore: 'Nostalgic 1980s Hong Kong waterfront promenade at twilight with a classic Star Ferry gliding across shimmering Victoria Harbour.',
            loreZh: '懷舊八十年代香港維多利亞港暮色海濱，天星小輪劃過金紫波光與璀璨燈火。'
          }
        },

        // 6. 高村光太郎
        {
          id: 'takamura_kotaro',
          name: 'KOTARO TAKAMURA',
          fullName: 'KOTARO TAKAMURA 高村光太郎',
          nameZh: '高村光太郎',
          country: 'JAPAN',
          flag: '🇯🇵',
          years: '1883–1956',
          region: 'asia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SCULPTOR-POET OF THE TRUE SKY · 日本現代木雕詩人《智惠子抄》',
          style: 'JAPANESE MODERN FREE VERSE',
          accentCol: '#2563eb',
          geo: { lat: 37.62, lon: 140.28, placeZh: '日本東京・福島安達太良山', birth: 1883, death: 1956 },
          faction: { primary: '日本現代口語自由詩先驅', secondary: '彫刻與詩雙絕大家' },
          bioZh: '日本明治至昭和時期著名詩人與彫刻家，木雕巨匠高村光雲長子，曾赴歐美留學並深受羅丹雕塑精神影響。1914 年出版日本口語自由詩里程碑《道程》，而傾盡深情悼念愛妻智惠子的詩集《智惠子抄》更成為日本現代最感人肺腑的愛情詩經典。',
          bio: 'A pioneering Japanese modern poet and sculptor inspired by Auguste Rodin, Kōtarō Takamura helped establish colloquial free verse with "Journey" (1914). His deeply moving elegiac collection "Chieko’s Sky" remains one of Japan’s most beloved tributes to enduring love.',
          knowledgeZh: '在《智惠子抄》名篇〈あどけない話〉中，智惠子說「東京沒有天空」，唯有故鄉安達太良山上方的藍天才是「真正的天空」，成為日本文學最著名的意象之一。',
          knowledge: 'In "Chieko’s Sky," his wife Chieko declares that Tokyo has no real sky—only the deep blue sky above Mount Adatara in her homeland is "the real sky," an image etched into modern Japanese literature.',
          quote: {
            quoteZh: '我的前方沒有道路，我的後方才形成道路。',
            quoteEn: 'Before me there is no road; behind me, the road is formed.',
            source: '《道程》〈道程〉',
            langNote: '日本現代口語自由詩開山名句'
          },
          moves: {
            light:    { nameZh: '木雕鑿鋒・直刻本心', name: 'Sculptor’s Chisel Cut', src: '《道程》', poemZh: '以刻刀直削虛飾，雕出生命原形。', poem: 'A clean, uncompromising chisel strike carving away all illusion.' },
            heavy:    { nameZh: '冬日之友・鐵鎚破冰', name: 'Winter Mallet Impact', src: '《道程》', poemZh: '嚴冬風雪中揮鎚不輟，鍛造孤高魂魄！', poem: 'A thunderous wooden-mallet blow forged in winter discipline!' },
            special:  { nameZh: '檸檬哀歌・清香裂空', name: 'Lemon Elegy Spark', src: '《智惠子抄》〈檸檬哀歌〉', poemZh: '你用力咬下那顆檸檬，透徹清香照亮最後一瞬。', poem: 'A luminous burst of sharp lemon-gold light arcs across the arena!', spType: 'fast_proj', glyph: '彫' },
            special2: { nameZh: '安達太良・真正藍天', name: 'True Sky Above Adatara', src: '《智惠子抄》', poemZh: '安達太良山之上每日浮現的藍天，才是智惠子真正的天空！', poem: 'A dazzling cobalt-blue updraft lifts from the mountain ridge!', spType: 'antiair_pillar', glyph: '空' },
            super:    { nameZh: '道程與智惠子抄・無路之途刻刀陣', name: 'The Road Behind Me: Chieko’s True Sky', src: '《道程》《智惠子抄》', poemZh: '前方無路、後方成道——漫天木屑金芒與澄澈藍天劈開天地！', poem: 'No path ahead, only the road carved behind—wood-shaving light fills the cobalt sky!', superType: 'global_echo' }
          },
          stage: {
            id: 'takamura_kotaro_adatara_studio',
            name: 'FUKUSHIMA · MOUNT ADATARA SCULPTOR DECK',
            nameZh: '福島・安達太良山藍天木雕庭',
            region: 'asia',
            hasArt: true,
            lore: 'Weathered wooden deck outside a Japanese sculptor’s studio overlooking Mount Adatara beneath a crystal-clear cobalt sky.',
            loreZh: '遠眺福島安達太良山與澄澈藍天的日式木雕工作室露台，散落刻刀與雕像。'
          }
        },

        // 7. 伊姆魯·蓋斯
        {
          id: 'imru_al_qais',
          name: "IMRU' AL-QAIS",
          fullName: "IMRU' AL-QAIS 伊姆魯·蓋斯",
          nameZh: '伊姆魯·蓋斯',
          country: 'ARABIA (PRE-ISLAMIC)',
          flag: '🇸🇦',
          years: 'c. 501–544',
          region: 'mideast',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'KING OF THE MU’ALLAQAT · 阿拉伯「懸詩」之王流浪王子',
          style: 'PRE-ISLAMIC ARABIC QASIDA',
          accentCol: '#f59e0b',
          geo: { lat: 24.71, lon: 46.67, placeZh: '阿拉伯半島內志（Najd）・君士坦丁堡', birth: 501, death: 544 },
          faction: { primary: '前伊斯蘭七大「懸詩」詩人', secondary: '阿拉伯古典詩歌之父' },
          bioZh: '公元六世紀阿拉伯半島肯德王國王子，人稱「流浪之王」（Al-Malik al-Dillil），被譽為「阿拉伯詩歌之父」。父王遇害後，他誓言復仇並流亡大漠乃至拜占庭。其代表作位列前伊斯蘭時期最負盛名的七首「懸詩」（Mu’allaqat）之首，奠定阿拉伯長詩「卡西達」（Qasida）的經典結構。',
          bio: 'Known as "The Wandering King," sixth-century Arabian prince Imru’ al-Qais is revered as the father of Arabic poetry. His immortal ode stands first among the seven "Mu’allaqat" (Suspended Odes), establishing the classic qasida’s opening lament over abandoned desert campsites.',
          knowledgeZh: '伊姆魯·蓋斯〈懸詩〉開篇名句「停下來吧，朋友，讓我們憑弔摯愛與故居的遺跡」（Qifa nabki）成為千餘年來阿拉伯文學最家喻戶曉的起興典範。',
          knowledge: 'His opening line "Halt, friends both! Let us weep, recalling a love and a lodging" (Qifa nabki) became the most famous opening invocation in over a millennium of Arabic literature.',
          quote: {
            quoteZh: '停下來吧，兩位友人，讓我們憑弔摯愛與沙丘間故居的遺跡！',
            quoteEn: 'Halt, friends both! Let us weep, recalling a love and a lodging by the rim of the twisted sands!',
            source: '《懸詩》（Mu’allaqa）',
            langNote: '前伊斯蘭阿拉伯古典長詩開山絕唱'
          },
          moves: {
            light:    { nameZh: '沙丘遺跡・彎刀輕掠', name: 'Desert Camp Scimitar', src: '《懸詩》', poemZh: '風沙吹拂達胡勒與豪邁勒之間的舊營。', poem: 'A swift desert scimitar arc cutting across the twilight dunes.' },
            heavy:    { nameZh: '疾駒如磐・烈馬衝鋒', name: 'Thunder-Hoofed Warhorse', src: '《懸詩》', poemZh: '奔騰進退皆在一瞬，如山洪沖落巨石！', poem: 'Charging, wheeling, advancing and retreating at once like a boulder hurled by a flood!' },
            special:  { nameZh: '昂星長夜・星沙流矢', name: 'Pleiades Endless Night', src: '《懸詩》', poemZh: '長夜如海浪垂落帷幕，繁星彷彿繫於磐石不動。', poem: 'Starlit desert sand-blades streak across the endless night!', spType: 'fast_proj', glyph: '星' },
            special2: { nameZh: '大漠雷雨・雲光劈空', name: 'Arabian Desert Lightning', src: '《懸詩》', poemZh: '看那閃電如雙手在重雲冠冕間閃耀！', poem: 'Desert thunderbolts ignite above the ancient Najd mesas!', spType: 'antiair_pillar', glyph: '電' },
            super:    { nameZh: '懸詩之王・內志星夜烈沙騎', name: 'King of the Mu’allaqat: Najd Starstorm', src: '《懸詩》', poemZh: '金字懸詩刻於天際——流浪王子揮起彎刀捲起千年赤金沙暴！', poem: 'The Wandering King unleashes a storm of gilded Arabic verse and crimson desert blades!', superType: 'imru_al_qais_desert_muallaqa' }
          },
          stage: {
            id: 'imru_al_qais_najd_star_dunes',
            name: 'NAJD · STARLIT MU’ALLAQAT DUNES',
            nameZh: '內志・懸詩紅沙星夜古道',
            region: 'mideast',
            hasArt: true,
            lore: 'Sweeping crimson-gold Arabian sand dunes of Najd under a crescent moon, framed by ancient Bedouin camp ruins and glowing embers.',
            loreZh: '新月與星辰高掛的阿拉伯內志赤金沙丘，古營遺石與篝火餘燼映照大漠長夜。'
          }
        },

        // 8. 喬治·赫伯特
        {
          id: 'george_herbert',
          name: 'GEORGE HERBERT',
          fullName: 'GEORGE HERBERT 喬治·赫伯特',
          nameZh: '喬治·赫伯特',
          country: 'ENGLAND / WALES',
          flag: '🇬🇧',
          years: '1593–1633',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'METAPHYSICAL ARCHITECT · 英國玄學派聖殿詩人',
          style: 'METAPHYSICAL & PATTERN POETRY',
          accentCol: '#eab308',
          geo: { lat: 51.07, lon: -1.82, placeZh: '威爾斯蒙哥馬利・英國比默頓', birth: 1593, death: 1633 },
          faction: { primary: '英國十七世紀玄學派詩人', secondary: '圖像詩與宗教抒情大師' },
          bioZh: '十七世紀英國玄學派代表詩人、劍橋大學演講官與鄉村牧師，與約翰·鄧恩私交甚篤。生前將詩稿託付友人，辭世同年出版《聖殿》（The Temple），以精巧絕倫的圖像詩（如〈復活節的翅膀〉、〈祭壇〉）與澄澈謙卑的靈性對話震撼後世，深得柯爾律治、艾略特與奧登推崇。',
          bio: 'A master of seventeenth-century English Metaphysical poetry and country rector of Bemerton, George Herbert composed "The Temple" (1633). Celebrated for intricate visual pattern poems like "Easter Wings" and luminous devotional dialogue, he was admired by Coleridge, T.S. Eliot, and W.H. Auden.',
          knowledgeZh: '赫伯特的〈復活節的翅膀〉（Easter Wings）將詩行排版成兩對展開的鳥翼形狀，使文字視覺形式與「從卑微墜落到振翅飛升」的主題完美合一，是英語圖像詩（Pattern Poetry）的巔峰。',
          knowledge: 'Herbert’s "Easter Wings" shapes its stanzas on the page into two pairs of outstretched wings, marrying typography and theme in one of the most celebrated pattern poems in English.',
          quote: {
            quoteZh: '愛迎接了我，可我的靈魂卻步退縮，自覺身負塵垢與過錯。',
            quoteEn: 'Love bade me welcome: yet my soul drew back, / Guilty of dust and sin.',
            source: '《聖殿》〈愛（三）〉（Love III）',
            langNote: '英國玄學派宗教抒情詩巔峰名篇'
          },
          moves: {
            light:    { nameZh: '魯特清弦・聖殿微音', name: 'Bemerton Lute Chord', src: '《聖殿》', poemZh: '輕撥文藝復興魯特琴弦，清音滌盪心塵。', poem: 'A clear Renaissance lute chord resonates across the stone cloister.' },
            heavy:    { nameZh: '天平滑輪・靈魂引力', name: 'The Pulley’s Restless Pull', src: '〈滑輪〉（The Pulley）', poemZh: '若連安息亦賜予世人，誰還會抬頭仰望天穹？', poem: 'Metaphysical gravity pulls the opponent into a dazzling harmonic strike!' },
            special:  { nameZh: '祭壇石刻・圖像詩陣', name: 'The Altar Pattern Wave', src: '〈祭壇〉（The Altar）', poemZh: '破碎之心築成文字祭壇，銘刻不滅詩行！', poem: 'Structured geometric verses launch forward in crisp golden symmetry!', spType: 'fast_proj', glyph: '翼' },
            special2: { nameZh: '復活節之翼・振翅飛升', name: 'Easter Wings Ascension', src: '〈復活節的翅膀〉', poemZh: '讓我如雲雀般與你並肩歌唱、振翅高飛！', poem: 'Twin wings of stained-glass sunlight burst upward in radiant flight!', spType: 'antiair_pillar', glyph: '光' },
            super:    { nameZh: '聖殿與愛・復活節光翼交響', name: 'The Temple: Symphony of Easter Wings', src: '《聖殿》', poemZh: '萬物皆為聖殿琴弦——彩窗聖光與雙翼詩行照徹蒼穹！', poem: 'Cathedral sunbeams and luminous wings of verse soar across the entire battlefield!', superType: 'global_echo' }
          },
          stage: {
            id: 'george_herbert_bemerton_chapel',
            name: 'BEMERTON · THE TEMPLE CLOISTER',
            nameZh: '比默頓・聖殿彩窗豎琴庭',
            region: 'europe',
            hasArt: true,
            lore: 'Sunlit 17th-century English stone chapel cloister in Bemerton with stained-glass sunbeams, climbing roses, and Salisbury spire in the distance.',
            loreZh: '十七世紀英國比默頓石造教堂迴廊，彩窗金光灑落薔薇庭院，遠望索爾茲伯里尖塔。'
          }
        },

        // 9. 路易·阿拉貢
        {
          id: 'louis_aragon',
          name: 'LOUIS ARAGON',
          fullName: 'LOUIS ARAGON 路易·阿拉貢',
          nameZh: '路易·阿拉貢',
          country: 'FRANCE',
          flag: '🇫🇷',
          years: '1897–1982',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'PARISIAN RESISTANCE BARD · 法國超現實與抵抗運動詩人',
          style: 'SURREALISM & RESISTANCE LYRIC',
          accentCol: '#e11d48',
          geo: { lat: 48.85, lon: 2.34, placeZh: '法國巴黎・塞納河新橋', birth: 1897, death: 1982 },
          faction: { primary: '法國超現實主義共同創始人', secondary: '二戰地下抵抗運動詩歌旗手' },
          bioZh: '法國二十世紀重要詩人與小說家，與安德烈·布勒東、保羅·艾呂雅共同創立達達與超現實主義運動，著有現代巴黎散文詩經典《巴黎的農夫》。二戰納粹佔領法國期間，他與妻子愛爾莎投身地下抵抗運動，以《斷腸集》與《愛爾莎的眼睛》重新點燃法國愛國與愛情抒情詩的火焰。',
          bio: 'Co-founder of French Surrealism alongside André Breton and author of "Paris Peasant," Louis Aragon became the poetic voice of the French Resistance during World War II. His wartime collections "Heartbreak" and "Elsa’s Eyes" fused defiant patriotism with unforgettable lyric beauty.',
          knowledgeZh: '阿拉貢在 1943 年寫下的〈玫瑰與木犀草〉（La Rose et le Réséda）以「信天主者與不信天主者並肩抗敵」號召法國不分信仰團結抵抗法西斯，成為二戰歐洲最具影響力的抵抗名詩之一。',
          knowledge: 'Aragon’s 1943 Resistance poem "The Rose and the Mignonette" ("He who believed in heaven / He who did not") united Frenchmen of all faiths against Nazi occupation.',
          quote: {
            quoteZh: '你的雙眼如此深邃，當我俯身飲水，看見世間一切太陽皆來照影。',
            quoteEn: 'Your eyes are so deep that leaning to drink, / I saw all the suns come to mirror themselves there.',
            source: '《愛爾莎的眼睛》（Les Yeux d’Elsa）',
            langNote: '法國現代愛情與抵抗詩歌名句'
          },
          moves: {
            light:    { nameZh: '巴黎農夫・拱廊微影', name: 'Paris Peasant Arcade', src: '《巴黎的農夫》', poemZh: '漫步巴黎雨夜拱廊，捕捉現代神話微光。', poem: 'A sleek fountain-pen flourish born in Parisian twilight arcades.' },
            heavy:    { nameZh: '斷腸集・塞納河疾雨', name: 'Heartbreak Seine Squall', src: '《斷腸集》', poemZh: '戰火寒雨澆不熄塞納河畔的自由詩心！', poem: 'Driving rain and trench-coat wind sweep across the wet cobblestones!' },
            special:  { nameZh: '玫瑰與木犀草・地下傳單', name: 'Rose & Mignonette Leaflet', src: '〈玫瑰與木犀草〉', poemZh: '信奉天國者與不信者，皆在晨曦中為自由而戰！', poem: 'Crimson rose and mignonette sparks slice through the occupation fog!', spType: 'fast_proj', glyph: '玫' },
            special2: { nameZh: '愛爾莎之眼・萬陽映照', name: 'Elsa’s Eyes: Mirror of Suns', src: '《愛爾莎的眼睛》', poemZh: '世間一切太陽皆來映照你深邃的眸光！', poem: 'A dazzling crimson-gold beacon erupts from deep mirrored light!', spType: 'antiair_pillar', glyph: '眸' },
            super:    { nameZh: '自由巴黎・愛爾莎與抵抗詩潮', name: 'Resistance of Paris: Elsa’s Starlight', src: '《愛爾莎的眼睛》《法蘭西的起床號》', poemZh: '塞納河雨夜燃起萬盞街燈——超現實與抵抗詩魂席捲巴黎！', poem: 'Parisian streetlamps ignite in the rain as Resistance verses overwhelm the dark!', superType: 'global_echo' }
          },
          stage: {
            id: 'louis_aragon_paris_pont_neuf_rain',
            name: 'PARIS · PONT NEUF TWILIGHT RAIN',
            nameZh: '巴黎・塞納河雨夜新橋燈火',
            region: 'europe',
            hasArt: true,
            lore: 'Rain-slicked 1940s Paris Pont Neuf embankment along the Seine with golden vintage streetlamps and Notre-Dame in indigo mist.',
            loreZh: '一九四〇年代暮雨中的巴黎塞納河新橋河岸，暖黃街燈倒映濕潤石板與聖母院遠影。'
          }
        },

        // 10. 揚尼斯·里索斯
        {
          id: 'yannis_ritsos',
          name: 'YANNIS RITSOS',
          fullName: 'YANNIS RITSOS 揚尼斯·里索斯',
          nameZh: '揚尼斯·里索斯',
          country: 'GREECE',
          flag: '🇬🇷',
          years: '1909–1990',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'AEGEAN MOONLIGHT BARD · 希臘抗爭與《月光奏鳴曲》詩魂',
          style: 'MODERN GREEK EPIC & DRAMATIC MONOLOGUE',
          accentCol: '#38bdf8',
          geo: { lat: 36.68, lon: 23.05, placeZh: '希臘莫奈姆瓦夏・雅典・愛琴海諸島', birth: 1909, death: 1990 },
          faction: { primary: '現代希臘四大詩人', secondary: '地中海反法西斯抗爭詩人' },
          bioZh: '二十世紀希臘最偉大的詩人之一，與卡瓦菲斯、塞費里斯、埃利蒂斯並稱現代希臘詩壇四巨頭。一生歷經戰火、獨裁禁書與多次海島流放，仍在煙盒、石塊與碎紙上寫下逾百部詩集。代表作〈輓歌〉（Epitaphios）曾由作曲家提奧多拉基斯譜曲傳唱全國，〈月光奏鳴曲〉與〈希臘性〉更享譽國際。',
          bio: 'One of the four pillars of modern Greek poetry, Yannis Ritsos endured civil war, censorship, and years of island exile—writing poems on cigarette packs and stones. His "Epitaphios" (set to music by Mikis Theodorakis) and "Moonlight Sonata" became anthems of Greek dignity.',
          knowledgeZh: '1936 年希臘梅塔克薩斯獨裁政權曾在雅典宙斯神廟前公開焚燒里索斯的〈輓歌〉；數十年後他獲九度提名諾貝爾文學獎，阿拉貢更盛讚他為「當代最偉大的詩人」。',
          knowledge: 'After dictators publicly burned his "Epitaphios" before the Temple of Olympian Zeus in 1936, Ritsos went on to be nominated nine times for the Nobel Prize, hailed by Louis Aragon as "the greatest poet of our age."',
          quote: {
            quoteZh: '讓我隨你同去吧。今夜月色如此皎潔，足以照見每一道歲月的裂痕。',
            quoteEn: 'Let me come with you. What a moon there is tonight—good enough to see every crack in the walls.',
            source: '〈月光奏鳴曲〉（The Moonlight Sonata）',
            langNote: '現代希臘戲劇獨白詩不朽名篇'
          },
          moves: {
            light:    { nameZh: '橄欖枝影・愛琴清風', name: 'Aegean Olive Branch', src: '《希臘性》', poemZh: '手執海島橄欖枝，於海風中守望家國。', poem: 'A resolute sweep of silver-green Aegean olive leaves.' },
            heavy:    { nameZh: '石上刻詩・流放不屈', name: 'Poems Carved on Exile Stones', src: '《石頭・重複・鐵柵》', poemZh: '縱使流放荒島，仍將詩句刻於石上埋入泥土！', poem: 'Unbreakable exile verses strike with the weight of Monemvasia stone!' },
            special:  { nameZh: '輓歌長調・布祖基琴波', name: 'Epitaphios Anthem Wave', src: '〈輓歌〉（Epitaphios）', poemZh: '母親的悲慟化作全希臘街頭響徹雲霄的歌聲！', poem: 'Resonant Mediterranean melodies surge across the stone terrace!', spType: 'fast_proj', glyph: '月' },
            special2: { nameZh: '希臘性・白壁破曉', name: 'Romiosini Dawn Pillar', src: '《希臘性》（Romiosini）', poemZh: '這些樹木絕不屈從於狹窄的天空！', poem: 'These stones and olive trees rise unbroken into the silver sky!', spType: 'antiair_pillar', glyph: '海' },
            super:    { nameZh: '月光奏鳴曲・愛琴海銀月長夜', name: 'The Moonlight Sonata: Silver Aegean', src: '〈月光奏鳴曲〉', poemZh: '莫奈姆瓦夏的銀色滿月傾瀉萬丈清輝，照亮所有沉默與抗爭！', poem: 'Monemvasia’s luminous full moon floods the Aegean fortress in silver light!', superType: 'global_echo' }
          },
          stage: {
            id: 'yannis_ritsos_monemvasia_moonlight',
            name: 'MONEMVASIA · AEGEAN MOONLIGHT FORTRESS',
            nameZh: '莫奈姆瓦夏・愛琴海月光石城',
            region: 'europe',
            hasArt: true,
            lore: 'Whitewashed cliffside arches of Monemvasia overlooking the sapphire Aegean Sea under a huge luminous silver full moon.',
            loreZh: '銀白滿月高掛愛琴海上空的莫奈姆瓦夏臨海石城，白牆拱門與橄欖樹映著暖燈。'
          }
        },

        // 11. 埃德娜·聖文森特·米萊
        {
          id: 'edna_st_vincent_millay',
          name: 'EDNA ST. VINCENT MILLAY',
          fullName: 'EDNA ST. VINCENT MILLAY 埃德娜·聖文森特·米萊',
          nameZh: '埃德娜·聖文森特·米萊',
          country: 'USA',
          flag: '🇺🇸',
          years: '1892–1950',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'BOHEMIAN CANDLE FLAME · 美國咆哮二十年代「雙頭燃燭」詩后',
          style: 'AMERICAN MODERN SONNET & LYRIC',
          accentCol: '#f97316',
          geo: { lat: 40.73, lon: -74.00, placeZh: '美國緬因州・紐約格林威治村', birth: 1892, death: 1950 },
          faction: { primary: '美國普立茲詩歌獎首位女性得主', secondary: '格林威治村波希米亞抒情代表' },
          bioZh: '二十世紀初美國最具傳奇色彩的抒情女詩人與劇作家，1923 年成為首位榮獲普立茲詩歌獎的女性。她年僅十九歲即以長詩〈再生〉（Renascence）驚豔文壇，在紐約格林威治村以奔放獨立的現代女性姿態著稱，將古典十四行詩注入熾熱叛逆的爵士時代靈魂。',
          bio: 'The first woman to win the Pulitzer Prize for Poetry (1923), Edna St. Vincent Millay captivated Jazz Age America from her bohemian haunts in Greenwich Village. Fusing classical sonnet mastery with fierce modern independence, she immortalized the spirit of burning life brightly.',
          knowledgeZh: '米萊〈第一顆無花果〉中的四行短詩「我的蠟燭兩頭燃燒，它撐不到天明；但啊，我的敵人與朋友，它綻放何等可愛的光芒！」（My candle burns at both ends）成為英語世界最家喻戶曉的現代格言之一。',
          knowledge: 'Her four-line epigram "First Fig"—"My candle burns at both ends; / It will not last the night; / But ah, my foes, and oh, my friends— / It gives a lovely light!"—became an emblem of the Roaring Twenties.',
          quote: {
            quoteZh: '我的蠟燭兩頭燃燒，它撐不到天明；但啊，我的敵人與朋友，它綻放何等可愛的光芒！',
            quoteEn: 'My candle burns at both ends; / It will not last the night; / But ah, my foes, and oh, my friends— / It gives a lovely light!',
            source: '《無花果集》〈第一顆無花果〉（First Fig）',
            langNote: '美國咆哮二十年代波希米亞精神名句'
          },
          moves: {
            light:    { nameZh: '格林威治燭影・翡綠旋步', name: 'Greenwich Candle Flicker', src: '〈第一顆無花果〉', poemZh: '輕旋雙頭燃燭，在秋夜街頭揮灑熾熱金焰。', poem: 'A nimble bohemian sweep trailing sparks from a double-ended candle.' },
            heavy:    { nameZh: '所愛唇瓣・秋風嘆息', name: 'What Lips My Lips Have Kissed', src: '〈我的唇吻過哪些唇〉', poemZh: '雨打孤樹如往日幽魂低語，卻無悔盛夏繁花！', poem: 'Passionate sonnet cadence sweeps forward like an autumn wind!' },
            special:  { nameZh: '雙頭燃燭・赤金火弧', name: 'Candle Burning at Both Ends', src: '〈第一顆無花果〉', poemZh: '我的蠟燭兩頭燃燒——綻放何等可愛的光芒！', poem: 'Twin flames from both ends of the candle launch a fiery triple arc!', spType: 'millay_double_candle', glyph: '燭' },
            special2: { nameZh: '再生之詩・破土天光', name: 'Renascence Skyward Burst', src: '〈再生〉（Renascence）', poemZh: '靈魂如群山般壯闊，仰望無垠蒼穹重新呼吸！', poem: 'A radiant column of golden rebirth lifts off the Village cobblestones!', spType: 'antiair_pillar', glyph: '生' },
            super:    { nameZh: '無花果與十四行・雙頭熾燭燎原夜', name: 'Lovely Light: Double-Ended Flame Finale', src: '《無花果集》《豎琴織工》', poemZh: '寧願燦爛燃盡今宵，也不甘黯淡苟活——雙頭金焰照亮整個紐約秋夜！', poem: 'Burning brilliantly at both ends, golden sparks illuminate all of Greenwich Village!', superType: 'global_echo' }
          },
          stage: {
            id: 'edna_millay_greenwich_village_1920',
            name: 'NEW YORK · 1920S GREENWICH VILLAGE',
            nameZh: '紐約・格林威治村雙頭燭光巷',
            region: 'americas',
            hasArt: true,
            lore: 'Bohemian 1920s Greenwich Village brownstone courtyard at autumn twilight with warm studio windows, wrought-iron railings, and golden maple leaves.',
            loreZh: '一九二〇年代秋暮中的紐約格林威治村紅磚庭院，暖黃畫室窗燈與飄落楓葉。'
          }
        },

        // 12. A.D. 霍普
        {
          id: 'a_d_hope',
          name: 'A.D. HOPE',
          fullName: 'A.D. HOPE A.D. 霍普',
          nameZh: 'A.D. 霍普',
          country: 'AUSTRALIA',
          flag: '🇦🇺',
          years: '1907–2000',
          region: 'oceania',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'AUSTRALIAN SATIRICAL CLASSICIST · 澳洲現代古典諷刺詩宗',
          style: 'NEOCLASSICAL SATIRE & MYTHIC VERSE',
          accentCol: '#d97706',
          geo: { lat: -35.28, lon: 149.13, placeZh: '澳洲新南威爾斯・坎培拉', birth: 1907, death: 2000 },
          faction: { primary: '澳洲現代詩壇泰斗', secondary: '二十世紀英語新古典諷刺派' },
          bioZh: '全名亞歷克·德溫特·霍普（Alec Derwent Hope），澳洲二十世紀最具國際聲望的詩人與文學批評家，長年任教於澳洲國立大學。在自由詩盛行之際，他堅持以精嚴典雅的古典韻律結合犀利辛辣的現代諷刺與神話意象，名作〈澳大利亞〉與〈帝國之死〉以冷峻洞見剖析南半球大陸的孤絕與精神力量。',
          bio: 'One of Australia’s most celebrated twentieth-century poets and critics, A.D. Hope championed strict classical verse forms amid the rise of modernism. Blending Augustan wit, mythic grandeur, and biting satire in poems like "Australia" and "Imperial Adam," he reshaped Australian poetry’s global standing.',
          knowledgeZh: '霍普在名篇〈澳大利亞〉（1939）中一方面諷刺沿海城市的平庸模仿，一方面又滿懷期待地寫道：自己仍願回歸這片「野蠻的紅土大漠」，因為「先知往往自荒漠而來」。',
          knowledge: 'In his landmark 1939 poem "Australia," Hope tartly lampoons coastal conformity yet turns gladly back toward the vast red interior, hoping for "some spirit which escapes / The learned doubt" because prophets come from the desert.',
          quote: {
            quoteZh: '然而仍有若干人欣然自外歸來，只因荒漠之中仍可能走出先知。',
            quoteEn: 'Yet there are some like me turn gladly home / From the lush jungle of modern thought, to find / The Arabian desert of the human mind, / Hoping, if still from the deserts the prophets come.',
            source: '〈澳大利亞〉（Australia）',
            langNote: '澳洲現代詩歌最具代表性名篇'
          },
          moves: {
            light:    { nameZh: '奧古斯都筆鋒・銳利諷刺', name: 'Augustan Satire Jab', src: '《流浪島嶼》', poemZh: '以十八世紀般的精嚴韻律直刺浮誇虛偽。', poem: 'A razor-sharp classical pen thrust cutting through pretension.' },
            heavy:    { nameZh: '無歌之河・紅岩沉擊', name: 'River Without Songs', src: '〈澳大利亞〉', poemZh: '古老而沉默的紅土高原自有千鈞之力！', poem: 'Ancient sun-baked red sandstone power crashes forward!' },
            special:  { nameZh: '流浪島嶼・神話格律矢', name: 'Wandering Islands Meter', src: '〈流浪島嶼〉', poemZh: '靈魂如海上漂流之島，唯有詩行短暫交會。', poem: 'Crisp metered verses arc like golden desert light across the plains!', spType: 'fast_proj', glyph: '漠' },
            special2: { nameZh: '荒漠先知・赤土升陽', name: 'Prophet from the Desert', src: '〈澳大利亞〉', poemZh: '只因荒漠之中，仍能走出洞見未來的先知！', poem: 'A blazing ochre updraft rises from the Australian red mesa!', spType: 'antiair_pillar', glyph: '諷' },
            super:    { nameZh: '澳大利亞・紅岩大漠無邊天', name: 'Australia: Red Outback Awakening', src: '〈澳大利亞〉', poemZh: '逃離庸俗與喧囂——南半球紅土高原與無邊蒼穹喚醒荒漠先知之聲！', poem: 'Beneath an immense cobalt sky, red-desert gold and classical thunder sweep the field!', superType: 'global_echo' }
          },
          stage: {
            id: 'a_d_hope_outback_red_mesa',
            name: 'AUSTRALIA · RED OUTBACK MESA',
            nameZh: '澳洲・內陸紅岩大漠無邊天',
            region: 'oceania',
            hasArt: true,
            lore: 'Vast ancient Australian red sandstone outback and ochre mesas beneath a towering cobalt-and-gold sunset sky.',
            loreZh: '無邊藍天與金紅落日下的澳洲內陸紅岩高原，蒼勁尤加利樹守望遼闊大漠。'
          }
        }
      ]
    });
  }
})();
