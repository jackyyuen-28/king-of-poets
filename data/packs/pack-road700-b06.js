/* ============================================================================
   THE KING OF POETS — ROAD TO 700 EXPANSION PACK B06 (660 POETS)
   新增 12 位中外古今殿堂級詩人（蜀箋才女、性靈袁枚、華語搖滾教父與歐美名師；免改 data.js 與 engine.js）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬大絕與必殺特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 薛濤大絕：十色蜀箋・望江紅箋飛花陣（緋紅十色箋片如刃飛舞）
    window.KOP_VFX.registerSuper('xue_tao_crimson_paper', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#fb7185', true);
        for (let k = 0; k < 9; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (34 + k * 30), y: 190 + (k % 5) * 58,
            vx: (640 + k * 26) * dir, vy: (k % 3 - 1) * 32,
            dmg: 4, r: 20, color: k % 2 ? '#fb7185' : '#fda4af', glyph: '箋', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(251, 113, 133, ${0.28 * p})`);
        grad.addColorStop(1, `rgba(16, 185, 129, ${0.14 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 林逋大絕：山園小梅・暗香疏影白鶴舞（月白梅瓣與清冷鶴影衝擊）
    window.KOP_VFX.registerSuper('lin_bu_plum_crane', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#e2e8f0', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (36 + k * 32), y: 195 + (k % 4) * 68,
            vx: (620 + k * 28) * dir, vy: (k % 2 ? 1 : -1) * 30,
            dmg: 5, r: 21, color: k % 2 ? '#f8fafc' : '#93c5fd', glyph: '梅', owner: f, life: 2.15, waveMove: true, moveObj: sm
          });
        }
        closeHit(17, -430);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(226, 232, 240, ${0.26 * p})`);
        grad.addColorStop(1, `rgba(56, 189, 248, ${0.15 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 羅大佑大絕：東方之珠・黑衣搖滾時代音浪（金紫吉他聲波震撼全場）
    window.KOP_VFX.registerSuper('lo_ta_yu_oriental_pearl_rock', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#f59e0b', true);
        for (let k = 0; k < 9; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'prism', x: f.x + dir * (36 + k * 32), y: 185 + (k % 5) * 60,
            vx: (660 + k * 28) * dir, vy: (k % 3 - 1) * 30,
            dmg: 4, r: 21, color: k % 2 ? '#f59e0b' : '#c084fc', glyph: '搖', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(18, -440);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(245, 158, 11, ${0.28 * p})`);
        grad.addColorStop(1, `rgba(147, 51, 234, ${0.18 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // W.S. 默溫必殺：茂宜島棕櫚風（三連翠綠生態葉風突擊）
    window.KOP_VFX.registerSpecial('merwin_palm_sanctuary', ({ base, f, m, projectiles, spawnPopup }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#10b981', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (42 + idx * 20), y: f.y - 108 + k * 24,
              vx: (630 + idx * 30) * f.facing, vy: k * 14,
              dmg: Math.ceil(m.dmg * 0.45), r: 19, color: idx === 1 ? '#6ee7b7' : '#10b981',
              glyph: m.glyph || '林', owner: f, life: 1.9, waveMove: true, moveObj: m
            });
          });
        }
      })
    );
  }

  // ── 註冊 12 位新詩人與 12 個專屬舞台 ───────────────────────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      id: 'road700-b06',
      title: 'Road to 700 — Batch 06 (660 Poets)',
      poets: [
        // 1. 薛濤
        {
          id: 'xue_tao',
          name: 'XUE TAO',
          fullName: 'XUE TAO 薛濤',
          nameZh: '薛濤',
          country: 'CHINA (MID-TANG)',
          flag: '🇨🇳',
          years: 'c. 768–832',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'CRIMSON PAPER POETESS · 中唐蜀箋女校書',
          style: 'TANG QUATRAIN & SHU PAPER ART',
          accentCol: '#fb7185',
          geo: { lat: 30.65, lon: 104.08, placeZh: '長安・蜀郡成都（望江樓）', birth: 768, death: 832 },
          faction: { primary: '唐代四大女詩人', secondary: '中唐蜀中詩壇領袖' },
          bioZh: '字洪度，原籍長安，隨父宦遊入蜀，與魚玄機、李冶、劉采春並稱「唐代四大女詩人」。才思敏捷、書法精妙，曾受劍南西川節度使韋皋賞識並以「女校書」名傳天下，與元稹、白居易、劉禹錫、杜牧皆有唱和。晚年隱居成都浣花溪畔，以芙蓉皮與木槿花汁創製精美小巧的緋紅「薛濤箋」，風靡唐宋文壇。',
          bio: 'One of the Four Great Female Poets of the Tang Dynasty, Xue Tao charmed Chengdu’s literary world with her sharp wit, calligraphy, and correspondence with Yuan Zhen and Bai Juyi. Beside Chengdu’s Brocade River she invented delicate crimson-dyed "Xue Tao stationery" treasured for centuries.',
          knowledgeZh: '成都望江樓公園至今保存「薛濤井」與百餘種翠竹，源自她一生愛竹、曾寫下「枝迎南北鳥，葉送往來風」及「風花日將老，佳期猶渺渺」等清麗深情之句。',
          knowledge: 'Chengdu’s Wangjianglou Park still preserves Xue Tao’s Well amidst a forest of over a hundred bamboo varieties, honoring her lifelong love of bamboo and her iconic crimson poetry paper.',
          quote: {
            quoteZh: '花開不同賞，花落不同悲。欲問相思處，花開花落時。',
            quoteEn: 'When flowers bloom we cannot admire them together; when they fall we cannot grieve together. If you ask where my longing dwells—whenever blossoms open and fall.',
            source: '〈春望詞・其一〉',
            langNote: '中唐女詩人清麗深情絕句代表'
          },
          moves: {
            light:    { nameZh: '芙蓉染箋・紅紙輕掠', name: 'Hibiscus Crimson Paper', src: '〈薛濤箋〉', poemZh: '以浣花溪水與芙蓉花汁染成小幅紅箋！', poem: 'A swift flick of crimson-dyed Shu paper cuts the air.' },
            heavy:    { nameZh: '春望詞・花開花落', name: 'Spring Longing Blossoms', src: '〈春望詞〉', poemZh: '欲問相思處，花開花落時！', poem: 'Swirling coral petals and silk sleeves strike with lyrical grace!' },
            special:  { nameZh: '罰赴邊・籌邊樓志', name: 'Choubian Tower Resolve', src: '〈籌邊樓〉', poemZh: '平臨雲鳥八窗秋，壯壓西川四十州。', poem: 'Crisp frontier brushwork launches forward with surprising martial grit!', spType: 'fast_proj', glyph: '竹' },
            special2: { nameZh: '柳絮飛・女校書筆陣', name: 'Female Collator’s Brush Pillar', src: '〈柳絮〉', poemZh: '二月楊花輕復微，春風搖蕩惹人衣。', poem: 'A rising vortex of crimson stationery lifts opponents skyward!', spType: 'antiair_pillar', glyph: '花' },
            super:    { nameZh: '十色蜀箋・望江紅箋飛花陣', name: 'Ten-Hue Shu Paper: Crimson Blossom Storm', src: '〈十離詩〉〈春望詞〉', poemZh: '十色紅箋乘錦江竹風漫天飛舞，以女校書清才壓倒群雄！', poem: 'Sheets of ten-hued crimson Xue Tao paper whirl across the bamboo pavilion!', superType: 'xue_tao_crimson_paper' }
          },
          stage: {
            id: 'xue_tao_wangjiang_bamboo_well',
            name: 'CHENGDU · WANGJIANGLOU BAMBOO WELL',
            nameZh: '成都・望江樓薛濤井竹林',
            region: 'china',
            hasArt: true,
            lore: 'Tang-era Chengdu riverside pavilion surrounded by towering emerald bamboo, coral hibiscus blossoms, and Xue Tao’s historic paper-dyeing well.',
            loreZh: '翠竹環繞的成都望江樓與薛濤井，芙蓉花落清泉，遠眺錦江煙波。'
          }
        },

        // 2. 劉長卿
        {
          id: 'liu_changqing',
          name: 'LIU CHANGQING',
          fullName: 'LIU CHANGQING 劉長卿',
          nameZh: '劉長卿',
          country: 'CHINA (MID-TANG)',
          flag: '🇨🇳',
          years: 'c. 726–786',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'FIVE-WORD GREAT WALL · 中唐「五言長城」風雪詩客',
          style: 'DALI ERA FIVE-SYLLABLE MASTER',
          accentCol: '#60a5fa',
          geo: { lat: 32.06, lon: 118.79, placeZh: '宣城・長沙・隨州', birth: 726, death: 786 },
          faction: { primary: '大曆詩壇領袖', secondary: '中唐五言詩宗師' },
          bioZh: '字文房，河間人，中唐大曆時期最負盛名的詩人，歷任轉運使判官、隨州刺史，世稱「劉隨州」。因性情剛直屢遭貶謫，詩風清冷深婉、善寫遷謫孤旅與蒼茫山水，極擅五言近體，自詡並獲唐人公認為「五言長城」，〈逢雪宿芙蓉山主人〉堪稱五言絕句的冰雪神品。',
          bio: 'Celebrated by contemporaries as the "Great Wall of Five-Syllable Verse," Mid-Tang poet Liu Changqing endured repeated political exile yet distilled solitude and wintry mountain quietude into immortal quatrains like "Seeking Shelter at Lotus Mountain in Snow."',
          knowledgeZh: '〈逢雪宿芙蓉山主人〉僅二十字——「日暮蒼山遠，天寒白屋貧。柴門聞犬吠，風雪夜歸人」，以聽覺與光影交錯寫盡旅途寒夜中的人間微暖。',
          knowledge: 'In just twenty Chinese characters, "Seeking Shelter at Lotus Mountain in Snow" conjures distant dark peaks, a poor snow-covered cottage, a barking dog at the brushwood gate, and a traveler returning through wind and snow.',
          quote: {
            quoteZh: '日暮蒼山遠，天寒白屋貧。柴門聞犬吠，風雪夜歸人。',
            quoteEn: 'At dusk the dark hills look far away; in bitter cold the thatched hut is poor. By the brushwood gate a dog barks—someone returns through the snowy night.',
            source: '〈逢雪宿芙蓉山主人〉',
            langNote: '中唐五言絕句冰雪絕唱'
          },
          moves: {
            light:    { nameZh: '蒼山暮色・寒杖輕點', name: 'Dusk Mountain Staff', src: '〈逢雪宿芙蓉山主人〉', poemZh: '日暮蒼山遠，孤杖踏雪而行。', poem: 'A crisp strike with a snow-dusted mountain walking staff.' },
            heavy:    { nameZh: '新年作・鄉心雪寒', name: 'Exile’s New Year Frost', src: '〈新年作〉', poemZh: '鄉心新歲切，天畔獨潸然！', poem: 'Bitter northern frost sweeps out from the exiled prefect’s cloak!' },
            special:  { nameZh: '彈琴・冷冷七弦風', name: 'Seven-String Cold Wind', src: '〈彈琴〉', poemZh: '泠泠七弦上，靜聽松風寒。', poem: 'Clear, icy guqin harmonics slice like mountain pine wind!', spType: 'fast_proj', glyph: '雪' },
            special2: { nameZh: '長沙過賈誼宅・秋草孤煙', name: 'Jia Yi’s Autumn Residence', src: '〈長沙過賈誼宅〉', poemZh: '秋草獨尋人去後，寒林空見日斜時。', poem: 'A towering swirl of wintry snow and twilight mist rises!', spType: 'antiair_pillar', glyph: '寒' },
            super:    { nameZh: '風雪夜歸人・五言長城暴雪陣', name: 'Snowy Night Return: Five-Word Great Wall', src: '〈逢雪宿芙蓉山主人〉', poemZh: '柴門孤燈映照漫天大雪——五言長城以千山冰雪封鎖天地！', poem: 'Blinding mountain snow and a lone cottage lantern envelop the entire battlefield!', superType: 'global_echo' }
          },
          stage: {
            id: 'liu_changqing_fuyong_snow_night',
            name: 'LOTUS MOUNTAIN · SNOWY NIGHT COTTAGE',
            nameZh: '芙蓉山・風雪夜歸柴門燈',
            region: 'china',
            hasArt: true,
            lore: 'Snow-covered mountain trail at deep twilight leading to a humble thatched cottage and brushwood gate lit by a lone warm lantern.',
            loreZh: '暮雪紛飛的芙蓉山古道，蒼茫寒山間柴門微啟、孤燈映雪。'
          }
        },

        // 3. 林逋
        {
          id: 'lin_bu',
          name: 'LIN BU',
          fullName: 'LIN BU 林逋',
          nameZh: '林逋',
          country: 'CHINA (NORTHERN SONG)',
          flag: '🇨🇳',
          years: '967–1028',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'PLUM & CRANE HERMIT · 北宋孤山「梅妻鶴子」隱逸詩仙',
          style: 'NORTHERN SONG RECLUSE LYRIC',
          accentCol: '#cbd5e1',
          geo: { lat: 30.25, lon: 120.14, placeZh: '浙江錢塘（杭州西湖孤山）', birth: 967, death: 1028 },
          faction: { primary: '北宋初期隱逸詩人', secondary: '詠梅詩千古絕唱宗師' },
          bioZh: '字君復，死後獲宋仁宗賜諡「和靖先生」。一生恬淡高潔、不慕榮利，結廬杭州西湖孤山二十年足不入城市，以種梅養鶴自娛，每有客至童子便放鶴召歸，世稱「梅妻鶴子」。其〈山園小梅〉「疏影橫斜水清淺，暗香浮動月黃昏」被歐陽修、王安石盛讚為千古詠梅第一絕唱。',
          bio: 'Posthumously titled "Master Hejing," Northern Song hermit Lin Bu lived for twenty years on Solitary Hill beside Hangzhou’s West Lake without entering the city. Famously taking "plum trees as his wife and cranes as his sons," his "Little Plum Trees in a Mountain Garden" stands as the supreme plum-blossom poem in Chinese literature.',
          knowledgeZh: '杭州西湖孤山至今留有「放鶴亭」與林和靖墓；他雖與北宋西崑體同時代，卻獨闢清幽雅淡的隱逸詩境，被視為宋代文人雅士品格的最高象徵之一。',
          knowledge: 'Hangzhou’s Solitary Hill still features the Crane-Releasing Pavilion honoring Lin Bu. Rejecting courtly ornament, his luminous twilight plum couplet became the eternal emblem of Song literati elegance.',
          quote: {
            quoteZh: '疏影橫斜水清淺，暗香浮動月黃昏。',
            quoteEn: 'Sparse shadows slant across clear shallow water; subtle fragrance drifts beneath the twilight moon.',
            source: '〈山園小梅〉',
            langNote: '北宋詠梅律詩千古第一聯'
          },
          moves: {
            light:    { nameZh: '疏影橫斜・梅枝輕點', name: 'Sparse Plum Shadows', src: '〈山園小梅〉', poemZh: '疏影橫斜水清淺，寒梅枝影清雅掠過。', poem: 'A delicate sweep of blossoming white plum branches.' },
            heavy:    { nameZh: '暗香浮動・月下清寒', name: 'Drifting Subtle Fragrance', src: '〈山園小梅〉', poemZh: '暗香浮動月黃昏——清冷幽香凝作月華！', poem: 'Moonlit plum fragrance swirls outward in a crisp silver arc!' },
            special:  { nameZh: '放鶴亭・白鶴傳信', name: 'Crane-Releasing Pavilion', src: '〈孤山放鶴〉', poemZh: '孤山童子放鶴招歸，雙翼掠過西湖煙水！', poem: 'Luminous crane-feather blades glide across the twilight lake!', spType: 'fast_proj', glyph: '鶴' },
            special2: { nameZh: '眾芳搖落・孤山傲雪', name: 'Lone Blossom in Frost', src: '〈山園小梅〉', poemZh: '眾芳搖落獨暄妍，占盡風情向小園。', poem: 'A rising pillar of white plum petals blossoms under the moon!', spType: 'antiair_pillar', glyph: '香' },
            super:    { nameZh: '山園小梅・暗香疏影白鶴舞', name: 'Plum & Crane: Twilight West Lake', src: '〈山園小梅〉', poemZh: '疏影橫斜、暗香浮動——孤山月色下千樹白梅與仙鶴共舞！', poem: 'Under West Lake’s moon, a tempest of white plum petals and soaring cranes fills the sky!', superType: 'lin_bu_plum_crane' }
          },
          stage: {
            id: 'lin_bu_gushan_plum_crane',
            name: 'HANGZHOU · SOLITARY HILL PLUM & CRANE',
            nameZh: '杭州・孤山暗香疏影鶴亭',
            region: 'china',
            hasArt: true,
            lore: 'Moonlit Solitary Hill on West Lake with gnarled white plum branches overhanging shallow water, a lone crane, and Crane-Releasing Pavilion.',
            loreZh: '月掛黃昏的杭州西湖孤山放鶴亭，清淺湖水映著疏影白梅與佇立仙鶴。'
          }
        },

        // 4. 袁枚
        {
          id: 'yuan_mei',
          name: 'YUAN MEI',
          fullName: 'YUAN MEI 袁枚',
          nameZh: '袁枚',
          country: 'CHINA (QING)',
          flag: '🇨🇳',
          years: '1716–1798',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SAGE OF PERSONALITY & GOURMET · 清代「性靈派」隨園盟主',
          style: 'QING XINGLING POETICS',
          accentCol: '#f59e0b',
          geo: { lat: 32.06, lon: 118.77, placeZh: '浙江錢塘・江蘇江寧（南京隨園）', birth: 1716, death: 1798 },
          faction: { primary: '清代乾嘉性靈派宗師', secondary: '乾隆江右三大家' },
          bioZh: '字子才，號簡齋、隨園老人，清代乾隆年間文壇領袖，與蔣士銓、趙翼並稱「江右三大家」。早年辭官隱居南京小倉山隨園，旗幟鮮明地倡導「性靈說」，反對泥古摹擬與道學束縛，主張詩歌應抒寫個人真性情與靈機；並廣收女弟子、撰寫《隨園詩話》與飲食經典《隨園食單》，風流灑脫冠絕清代。',
          bio: 'Leader of the Qing Dynasty’s "Xingling" (Native Sensibility) school, Yuan Mei retired early to his celebrated Suiyuan garden in Nanjing. Rejecting rigid imitation, he championed authentic emotion, mentored female poets, and authored both "Suiyuan Poetry Talks" and the classic gastronomic treatise "Recipes from the Garden of Contentment."',
          knowledgeZh: '袁枚最廣為傳誦的小詩〈苔〉寫道：「白日不到處，青春恰自來。苔花如米小，也學牡丹開。」以卑微苔花歌頌生命尊嚴，三百年後仍感動無數現代讀者。',
          knowledge: 'Yuan Mei’s beloved poem "Moss"—"Where daylight never reaches, youth still arrives on its own; moss blossoms tiny as grains of rice still learn to bloom like peonies"—remains an enduring anthem of quiet dignity.',
          quote: {
            quoteZh: '白日不到處，青春恰自來。苔花如米小，也學牡丹開。',
            quoteEn: 'Where the bright sun never reaches, spring still arrives of its own accord. Moss flowers tiny as rice grains still learn to bloom like peonies.',
            source: '〈苔〉',
            langNote: '清代性靈派機趣與生命哲理名篇'
          },
          moves: {
            light:    { nameZh: '隨園摺扇・機鋒微風', name: 'Suiyuan Folding Fan Flick', src: '《隨園詩話》', poemZh: '輕搖隨園摺扇，拂去腐儒泥古之氣！', poem: 'A witty snap of Yuan Mei’s folding fan sends brisk garden wind.' },
            heavy:    { nameZh: '所見牧童・林樾歌聲', name: 'Herdboy’s Forest Song', src: '〈所見〉', poemZh: '牧童騎黃牛，歌聲振林樾——意欲捕鳴蟬，忽然閉口立！', poem: 'Sudden, playful bursts of lively melody catch foes off guard!' },
            special:  { nameZh: '隨園食單・江南珍饈氣', name: 'Suiyuan Gourmet Gust', src: '《隨園食單》', poemZh: '真味只是淡，至人只是常——隨園奇風拂面！', poem: 'Playful amber calligraphy winds swirl across the peony pond!', spType: 'fast_proj', glyph: '靈' },
            special2: { nameZh: '苔花牡丹・幽處綻春', name: 'Moss Blooming Like Peonies', src: '〈苔〉', poemZh: '苔花如米小，也學牡丹開！', poem: 'A radiant burst of tiny moss-sparks blooms into towering peony light!', spType: 'antiair_pillar', glyph: '苔' },
            super:    { nameZh: '性靈獨運・隨園牡丹群英宴', name: 'Native Sensibility: Suiyuan Peony Banquet', src: '《隨園詩話》〈苔〉', poemZh: '詩寫性情不拘一格——南京隨園滿庭牡丹與筆鋒靈氣齊放！', poem: 'Unbound by dogma, Suiyuan’s peonies and spirited brushstrokes burst across the sky!', superType: 'global_echo' }
          },
          stage: {
            id: 'yuan_mei_nanjing_suiyuan_garden',
            name: 'NANJING · SUIYUAN PEONY GARDEN',
            nameZh: '金陵・隨園牡丹詩宴亭',
            region: 'china',
            hasArt: true,
            lore: 'Sunlit Qing-dynasty Suiyuan scholar garden in Nanjing with crimson peonies, Taihu rocks, lotus pond, and classical timber pavilions.',
            loreZh: '暖陽映照的金陵隨園荷池亭閣，太湖奇石與盛放牡丹見證乾嘉性靈詩會。'
          }
        },

        // 5. 羅大佑
        {
          id: 'lo_ta_yu',
          name: 'LO TA-YU',
          fullName: 'LO TA-YU 羅大佑',
          nameZh: '羅大佑',
          country: 'TAIWAN / HONG KONG',
          flag: '🇹🇼',
          years: '1954–',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'GODFATHER OF CHINESE ROCK · 華語「音樂教父」黑衣搖滾詩人',
          style: 'CHINESE ROCK & SOCIAL CRITIQUE LYRIC',
          accentCol: '#a855f7',
          geo: { lat: 25.03, lon: 121.56, placeZh: '台北・香港・華語搖滾詞壇', birth: 1954, death: 2026 },
          faction: { primary: '華語現代搖滾詞曲教父', secondary: '八九十年代港台時代見證者' },
          bioZh: '華語樂壇最具時代穿透力的創作歌手與詞曲作家，被尊稱為「華語流行音樂教父」。從台灣《之乎者也》以一襲黑衣墨鏡打破校園民歌的溫柔框架，到移居香港創辦音樂工廠、與林夕合作《皇后大道東》並寫下〈東方之珠〉、〈光陰的故事〉、〈童年〉、〈鹿港小鎮〉與〈亞細亞的孤兒〉，以尖銳深沉的詩意筆觸記錄整個大中華現代化浪潮的陣痛與鄉愁。',
          bio: 'Revered as the "Godfather of Chinese Rock," Taiwanese-born singer-songwriter Lo Ta-yu shattered gentle folk conventions with his 1982 debut "Zhi Hu Zhe Ye." Moving to Hong Kong to found Music Factory, he crafted defining socio-poetic anthems including "Pearl of the Orient," "Queen’s Road East," "Lukang Little Town," and "Story of Time."',
          knowledgeZh: '羅大佑在香港成立「音樂工廠」期間，發掘並推動了林夕、黃耀明、袁鳳瑛等香港音樂人，讓粵語與國語流行歌詞跨入更具批判意識與歷史深度的黃金年代。',
          knowledge: 'During his Hong Kong years leading Music Factory, Lo Ta-yu collaborated closely with Lin Xi and Anthony Wong, infusing both Cantopop and Mandopop with sharp historical irony and poetic depth.',
          quote: {
            quoteZh: '流水它帶走光陰的故事，改變了一個人，就在那多愁善感而初次等待的青春。',
            quoteEn: 'Flowing water carries away the story of time and changes a person—right in that tender, wistful youth of first waiting.',
            source: '〈光陰的故事〉',
            langNote: '華語現代搖滾與時代抒情經典歌詞'
          },
          moves: {
            light:    { nameZh: '童年・黑板粉筆節拍', name: 'Childhood Acoustic Riff', src: '〈童年〉', poemZh: '池塘邊的榕樹上，知了在聲聲叫著夏天。', poem: 'A crisp acoustic guitar riff kicks off with nostalgic energy.' },
            heavy:    { nameZh: '鹿港小鎮・霓虹失落', name: 'Lukang Little Town Rock', src: '〈鹿港小鎮〉', poemZh: '台北不是我的家，我的家鄉沒有霓虹燈！', poem: 'Raw rock-and-roll chords slam forward with fierce urban critique!' },
            special:  { nameZh: '之乎者也・墨鏡叛逆弦', name: 'Zhi Hu Zhe Ye Chord Wave', src: '〈之乎者也〉', poemZh: '知之為知之，在乎不在乎——黑衣搖滾劃破沉默！', poem: 'Electric-acoustic shockwaves pulse down the neon street!', spType: 'fast_proj', glyph: '弦' },
            special2: { nameZh: '皇后大道東・世紀鐘聲', name: 'Queen’s Road East Chime', src: '〈皇后大道東〉', poemZh: '皇后大道西又皇后大道東，皇后大道東轉皇后大道中！', poem: 'Iconic Hong Kong rhythmic chords erupt skyward in violet-gold!', spType: 'antiair_pillar', glyph: '珠' },
            super:    { nameZh: '東方之珠・黑衣搖滾時代音浪', name: 'Pearl of the Orient: Era-Defining Rock', src: '〈東方之珠〉〈光陰的故事〉', poemZh: '讓海風吹拂了五千年——吉他與萬千光陰合唱席捲維港與台北夜空！', poem: 'Five thousand years of sea breeze and golden rock chords shake the twilight skyline!', superType: 'lo_ta_yu_oriental_pearl_rock' }
          },
          stage: {
            id: 'lo_ta_yu_taipei_hk_neon_80s',
            name: 'TAIPEI · HONG KONG 1980S NEON AVENUE',
            nameZh: '台北・香港八十年代霓虹搖滾街',
            region: 'china',
            hasArt: true,
            lore: 'Nostalgic 1980s East Asian urban twilight boulevard blending Taipei streets and Victoria Harbour reflections beneath indigo sunset clouds.',
            loreZh: '融合八十年代台北街景與香港維港暮色的懷舊霓虹大道，街燈倒映濕潤石板。'
          }
        },

        // 6. 大伴家持
        {
          id: 'otomo_no_yakamochi',
          name: 'OTOMO NO YAKAMOCHI',
          fullName: 'OTOMO NO YAKAMOCHI 大伴家持',
          nameZh: '大伴家持',
          country: 'JAPAN (NARA)',
          flag: '🇯🇵',
          years: 'c. 718–785',
          region: 'asia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'COMPILER OF MAN’YOSHU · 日本奈良《萬葉集》編纂宗師',
          style: 'NARA WAKA & MAN’YOSHU',
          accentCol: '#ef4444',
          geo: { lat: 34.68, lon: 135.83, placeZh: '日本奈良（平城京）・越中國', birth: 718, death: 785 },
          faction: { primary: '日本《萬葉集》最後編纂者', secondary: '三十六歌仙・萬葉後期大家' },
          bioZh: '日本奈良時代名門大伴氏貴族、武官與歌人，被公認為日本現存最古老詩歌總集《萬葉集》的主要編纂者，書中收錄其和歌逾四百七十首，冠絕全集。他的詩風在豪邁樸質的萬葉古風中注入細膩纖敏的「春愁」美感，開啟了平安時代「物哀」抒情美學的先河。',
          bio: 'A Nara-period aristocrat and statesman, Ōtomo no Yakamochi is widely credited as the principal compiler of the "Man’yōshū," Japan’s oldest poetry anthology, contributing over 470 poems himself. His delicate sensibility of spring melancholy bridged early heroic verse and Heian court lyricism.',
          knowledgeZh: '大伴家持在天平勝寶五年（753 年）春日所作〈うらうらに照れる春日に雲雀あがり〉寫春光和煦、雲雀高飛而內心卻泛起無名哀愁，被譽為日本古典詩史上最纖細動人的名歌之一。',
          knowledge: 'Yakamochi’s celebrated 753 poem describing a lark soaring into luminous spring sunlight while a quiet sadness fills his heart is regarded as a turning point toward refined Japanese lyrical sensitivity.',
          quote: {
            quoteZh: '春光和煦麗日照，雲雀振翅上青霄；獨自凝神心緒黯，不知何處惹春愁。',
            quoteEn: 'In the soft radiance of the spring sun, a lark rises into the sky; alone, my heart grows heavy with quiet sorrow.',
            source: '《萬葉集》卷十九（4292）',
            langNote: '日本奈良時代《萬葉集》春愁和歌名篇'
          },
          moves: {
            light:    { nameZh: '萬葉古筆・朱衣輕拂', name: 'Man’yōshū Brush Stroke', src: '《萬葉集》', poemZh: '以奈良朝廷朱紅衣袖與毛筆揮灑萬葉古韻。', poem: 'A stately Nara-court brushstroke tracing ancient Japanese syllabics.' },
            heavy:    { nameZh: '海行兮・大伴武魂', name: 'Across the Sea: Otomo Vow', src: '《萬葉集》卷十八', poemZh: '海行兮水漬屍，山行兮草生屍——古族豪氣震動山河！', poem: 'Ancient clan resolve sweeps forward in vermilion light!' },
            special:  { nameZh: '越中春風・櫻花流詠', name: 'Etchū Spring Breeze', src: '《萬葉集》', poemZh: '越中海灣春風拂面，櫻花隨和歌翩然飛逝！', poem: 'Soft cherry petals and golden calligraphy ride the spring wind!', spType: 'fast_proj', glyph: '葉' },
            special2: { nameZh: '麗日雲雀・春愁沖霄', name: 'Soaring Lark of Spring', src: '《萬葉集》4292', poemZh: '麗日之中雲雀直衝青霄，清鳴震散薄霧！', poem: 'A soaring updraft of spring sunlight lifts skyward like a lark!', spType: 'antiair_pillar', glyph: '雀' },
            super:    { nameZh: '萬葉千秋・平城京櫻雲大歌陣', name: 'Ten Thousand Leaves: Nara Spring Symphony', src: '《萬葉集》', poemZh: '集四千五百首萬葉古歌於一卷——奈良漫天櫻雪與晨光映照千秋！', poem: 'Four thousand five hundred ancient verses bloom across the Nara valleys!', superType: 'global_echo' }
          },
          stage: {
            id: 'otomo_no_yakamochi_nara_spring_hills',
            name: 'NARA · MAN’YOSHU SPRING VERANDA',
            nameZh: '奈良・萬葉春日雲雀花丘',
            region: 'asia',
            hasArt: true,
            lore: 'Luminous Nara-period vermilion wooden pavilion overlooking misty Yamato valleys, cherry blossoms, and golden spring sunbeams.',
            loreZh: '平城京春光和煦的朱紅木構高台，櫻花滿枝、晨曦穿透大和群山薄霧。'
          }
        },

        // 7. 高銀
        {
          id: 'ko_un',
          name: 'KO UN',
          fullName: 'KO UN 高銀',
          nameZh: '高銀',
          country: 'SOUTH KOREA',
          flag: '🇰🇷',
          years: '1933–',
          region: 'asia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'EPIC CHRONICLER OF TEN THOUSAND LIVES · 韓國《萬人譜》史詩巨匠',
          style: 'KOREAN MODERN EPIC & ZEN LYRIC',
          accentCol: '#14b8a6',
          geo: { lat: 35.97, lon: 126.73, placeZh: '韓國全羅北道群山・首爾', birth: 1933, death: 2026 },
          faction: { primary: '韓國現代民衆詩與史詩巨匠', secondary: '禪意短詩與歷史見證詩人' },
          bioZh: '韓國當代最具國際知名度的詩人之一，青年時歷經韓戰創傷，曾出家為禪僧十年，還俗後投身韓國民主化運動並多次入獄。在獄中構思宏大詩歌工程《萬人譜》（Maninbo），歷時三十年完成三十卷、超過四千首詩，為古今韓國上至義士下至販夫走卒的無數平凡生命立傳。',
          bio: 'One of modern Korea’s most internationally recognized poets, Ko Un spent a decade as a Buddhist monk after the Korean War before joining the pro-democracy movement. Conceived in prison, his monumental thirty-volume epic "Ten Thousand Lives" (Maninbo) memorializes over four thousand ordinary and historical Koreans.',
          knowledgeZh: '高銀的短詩〈那一朵花〉（그 꽃）僅有三行：「下去的時候看見了，上去的時候沒看見的那一朵花。」以極簡禪意道出回望人生的頓悟，成為韓國最家喻戶曉的現代詩之一。',
          knowledge: 'His famous three-line Zen poem "That Flower"—"Going down I saw it / that flower / I hadn’t seen going up"—is one of the most cherished modern lyrics in Korea.',
          quote: {
            quoteZh: '下去的時候看見了，上去的時候沒看見的那一朵花。',
            quoteEn: 'Going down I saw it—that flower I hadn’t seen going up.',
            source: '〈那一朵花〉（That Flower）',
            langNote: '韓國現代禪意短詩經典名句'
          },
          moves: {
            light:    { nameZh: '那一朵花・禪意一瞥', name: 'That Flower Glance', src: '〈那一朵花〉', poemZh: '下去的時候看見了，上去時未見的那一朵花。', poem: 'A deceptively simple, Zen-sharp fountain-pen strike.' },
            heavy:    { nameZh: '箭・萬衆齊發', name: 'Arrows of the People', src: '〈箭〉', poemZh: '化作一枝枝箭，射向一切虛妄與高牆！', poem: 'A forceful surge of poetic conviction breaks through defense!' },
            special:  { nameZh: '須彌山風・禪僧墨痕', name: 'Zen Ink Wind', src: '《彼岸感性》', poemZh: '十年禪門修行化作澄澈剛勁的墨線！', poem: 'Clean calligraphic ink-waves sweep across the mountain courtyard!', spType: 'fast_proj', glyph: '禪' },
            special2: { nameZh: '白頭山曉・雲海破霧', name: 'Dawn Over Granite Peaks', src: '《白頭山》', poemZh: '在晨霞與雲海之間喚醒半島千年的山河記憶！', poem: 'Golden Korean mountain dawn erupts from below!', spType: 'antiair_pillar', glyph: '山' },
            super:    { nameZh: '萬人譜・四千凡人眾生星河', name: 'Ten Thousand Lives: Chorus of History', src: '《萬人譜》（Maninbo）', poemZh: '為每一張平凡臉龐立傳——四千詩魂在群山朝霞間匯成壯闊星河！', poem: 'Four thousand remembered lives resonate together in a towering dawn chorus!', superType: 'global_echo' }
          },
          stage: {
            id: 'ko_un_baekdu_han_dawn',
            name: 'KOREA · GRANITE PEAKS GOLDEN DAWN',
            nameZh: '韓國・萬人譜雪嶽朝霞石庭',
            region: 'asia',
            hasArt: true,
            lore: 'Misty Korean mountain temple granite terrace at golden dawn overlooking rugged granite peaks, red pines, and a sea of clouds.',
            loreZh: '朝霞滿天的韓國山寺花崗岩石庭，蒼松石塔俯瞰雲海與巍峨山巒。'
          }
        },

        // 8. 約翰·德萊頓
        {
          id: 'john_dryden',
          name: 'JOHN DRYDEN',
          fullName: 'JOHN DRYDEN 約翰·德萊頓',
          nameZh: '約翰·德萊頓',
          country: 'ENGLAND (RESTORATION)',
          flag: '🇬🇧',
          years: '1631–1700',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'FIRST POET LAUREATE · 英國首位桂冠詩人・新古典諷刺大師',
          style: 'RESTORATION NEOCLASSICAL SATIRE',
          accentCol: '#be123c',
          geo: { lat: 51.51, lon: -0.12, placeZh: '英國倫敦・北安普頓郡', birth: 1631, death: 1700 },
          faction: { primary: '英國首位官方桂冠詩人', secondary: '新古典主義與英雄雙韻體宗師' },
          bioZh: '十七世紀英國王政復辟時期文壇無可爭議的盟主，1668 年獲封英國歷史上首位官方「桂冠詩人」（Poet Laureate），被沃爾特·司各特稱為「光榮的約翰」（Glorious John）。他將「英雄雙韻體」（Heroic Couplet）磨礪得精準犀利，以〈押沙龍與亞希多弗〉、〈麥克·弗萊克諾〉開創英語政治與文學諷刺詩典範，並被譽為「英國現代散文與文學批評之父」。',
          bio: 'Appointed England’s first official Poet Laureate in 1668, John Dryden dominated Restoration literature as poet, playwright, translator, and the father of English literary criticism. Mastering the razor-sharp heroic couplet in satires like "Absalom and Achitophel" and "Mac Flecknoe," he paved the way for Alexander Pope and neoclassical elegance.',
          knowledgeZh: '德萊頓與後來的蒲柏（Alexander Pope）共同奠定了十八世紀英國「奧古斯都時期」的新古典美學；他翻譯的維吉爾《埃涅阿斯紀》更成為英語古典翻譯的不朽豐碑。',
          knowledge: 'Together with his successor Alexander Pope, Dryden defined the neoclassical Augustan age in English letters; his translation of Virgil’s "Aeneid" remains a landmark of English verse.',
          quote: {
            quoteZh: '偉大的才智確實與瘋狂為鄰，兩者之間只隔著一道極薄的牆。',
            quoteEn: 'Great wits are sure to madness near allied, / And thin partitions do their bounds divide.',
            source: '〈押沙龍與亞希多弗〉（Absalom and Achitophel）',
            langNote: '英國王政復辟時期英雄雙韻體諷刺名句'
          },
          moves: {
            light:    { nameZh: '英雄雙韻・鵝毛銳刺', name: 'Heroic Couplet Thrust', src: '《英雄雙韻體》', poemZh: '工整犀利的十音節雙韻如西洋劍般精準直刺！', poem: 'A razor-balanced heroic couplet thrust with Restoration poise.' },
            heavy:    { nameZh: '麥克弗萊克諾・愚昧加冕', name: 'Mac Flecknoe Mock-Epic', src: '〈麥克·弗萊克諾〉', poemZh: '以莊嚴史詩語調將庸才送上「愚鈍帝國」王座！', poem: 'Biting mock-heroic wit crashes down with classical weight!' },
            special:  { nameZh: '押沙龍諷刺・倫敦機鋒', name: 'Absalom Satire Dart', src: '〈押沙龍與亞希多弗〉', poemZh: '才智與瘋狂只隔一線——精妙諷刺箭矢破空而出！', poem: 'Witty Restoration couplets fly forward like gilded quills!', spType: 'fast_proj', glyph: '諷' },
            special2: { nameZh: '聖西西莉亞頌・音樂之力', name: 'Alexander’s Feast Crescendo', src: '〈亞歷山大的盛宴〉', poemZh: '天籟樂聲點燃帝王豪情，震動倫敦古典柱廊！', poem: 'Grand Baroque choral harmonies erupt skyward in crimson-gold!', spType: 'antiair_pillar', glyph: '桂' },
            super:    { nameZh: '桂冠詩人・復辟時期古典柱廊頌', name: 'Glorious John: First Laureate’s Ode', src: '〈亞歷山大的盛宴〉〈押沙龍與亞希多弗〉', poemZh: '英國首位桂冠詩人高舉金月桂——新古典黃金韻律照耀倫敦！', poem: 'England’s first Poet Laureate raises the golden laurel in neoclassical splendor!', superType: 'global_echo' }
          },
          stage: {
            id: 'john_dryden_restoration_london_square',
            name: 'LONDON · RESTORATION COLONNADE PIAZZA',
            nameZh: '倫敦・復辟時期古典柱廊廣場',
            region: 'europe',
            hasArt: true,
            lore: 'Grand 17th-century Restoration London neoclassical stone piazza and colonnade beneath St. Paul’s dome at amber twilight.',
            loreZh: '十七世紀英國王政復辟時期的倫敦新古典柱廊廣場，夕陽映照聖保羅大教堂圓頂。'
          }
        },

        // 9. 馬修·阿諾德
        {
          id: 'matthew_arnold',
          name: 'MATTHEW ARNOLD',
          fullName: 'MATTHEW ARNOLD 馬修·阿諾德',
          nameZh: '馬修·阿諾德',
          country: 'ENGLAND (VICTORIAN)',
          flag: '🇬🇧',
          years: '1822–1888',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'VICTORIAN ELEGIST OF DOVER · 英國維多利亞時代〈多佛海灘〉詩哲',
          style: 'VICTORIAN ELEGIAC & CULTURAL CRITICISM',
          accentCol: '#64748b',
          geo: { lat: 51.12, lon: 1.31, placeZh: '英國多佛・牛津・倫敦', birth: 1822, death: 1888 },
          faction: { primary: '維多利亞三大詩人之一', secondary: '現代文化批評奠基者' },
          bioZh: '十九世紀英國維多利亞時期與丁尼生、勃朗寧齊名的三大詩人之一，同時也是影響深遠的文化評論家與教育督學，著有《文化與無政府狀態》。面對工業革命與達爾文時代帶來的信仰動搖，他以冷峻清澈的悲歌筆調寫下〈多佛海灘〉（Dover Beach），成為現代人精神危機最動人的詩學預言。',
          bio: 'Alongside Tennyson and Browning one of the three great Victorian poets—and a towering cultural critic who wrote "Culture and Anarchy"—Matthew Arnold captured the modern crisis of faith in his immortal moonlit elegy "Dover Beach."',
          knowledgeZh: '〈多佛海灘〉中「信仰之海曾一度盈滿，如今我只聽見它憂鬱而悠長地退潮」被譽為十九世紀英語詩歌最具現代性的意象，直接預告了二十世紀現代主義的孤獨感。',
          knowledge: 'Arnold’s haunting image in "Dover Beach"—"The Sea of Faith / Was once, too, at the full... But now I only hear / Its melancholy, long, withdrawing roar"—foreshadowed twentieth-century modernism.',
          quote: {
            quoteZh: '愛人啊，讓我們彼此真誠！因為我們置身於這片昏暗的平原，無知的軍隊正在黑夜裡互相衝撞。',
            quoteEn: 'Ah, love, let us be true / To one another! ... And we are here as on a darkling plain / Swept with confused alarms of struggle and flight, / Where ignorant armies clash by night.',
            source: '〈多佛海灘〉（Dover Beach）',
            langNote: '維多利亞時期現代性精神危機名篇'
          },
          moves: {
            light:    { nameZh: '白崖手杖・月夜輕擊', name: 'Chalk Cliff Cane Strike', src: '〈多佛海灘〉', poemZh: '英倫紳士手杖劃開多佛海峽的清冷海霧。', poem: 'A poised Victorian walking-cane sweep through coastal mist.' },
            heavy:    { nameZh: '礫石潮聲・永恆悲音', name: 'Grating Roar of Pebbles', src: '〈多佛海灘〉', poemZh: '海浪捲動鵝卵石往復進退，奏出索福克勒斯也曾聽見的悲音！', poem: 'Surging silver tidewater crashes forward with elegiac resonance!' },
            special:  { nameZh: '學者吉普賽・牛津微光', name: 'The Scholar-Gipsy Light', src: '〈學者吉普賽〉', poemZh: '越過牛津尖塔與田野，追尋不被塵囂磨滅的靈光！', poem: 'Silver moonlight ripples launch across the shingle shore!', spType: 'fast_proj', glyph: '潮' },
            special2: { nameZh: '文化與無政府・清光立柱', name: 'Sweetness and Light Pillar', src: '《文化與無政府狀態》', poemZh: '以「溫雅與光明」對抗時代的盲目與喧囂！', poem: 'A luminous column of moonlit sea-spray rises against the dark!', spType: 'antiair_pillar', glyph: '崖' },
            super:    { nameZh: '多佛海灘・信仰之海月夜退潮', name: 'Dover Beach: Ebb of the Sea of Faith', src: '〈多佛海灘〉', poemZh: '多佛白崖在滿月下巍然矗立——銀藍海峽巨潮與永恆悲歌震撼人心！', poem: 'Under a luminous full moon over Dover’s white cliffs, the retreating Sea of Faith roars across the stage!', superType: 'global_echo' }
          },
          stage: {
            id: 'matthew_arnold_dover_beach_moonlight',
            name: 'DOVER · MOONLIT WHITE CLIFFS BEACH',
            nameZh: '英國・多佛海灘月夜白崖',
            region: 'europe',
            hasArt: true,
            lore: 'Moonlit Dover Beach beneath towering English white chalk cliffs, silver Channel waves, and a faint distant light on the French coast.',
            loreZh: '銀月映照下的英國多佛海灘與巍峨白崖，海峽浪濤拍打礫石，遠方法國海岸微光閃爍。'
          }
        },

        // 10. 加布里埃萊·鄧南遮
        {
          id: 'gabriele_dannunzio',
          name: "GABRIELE D'ANNUNZIO",
          fullName: "GABRIELE D'ANNUNZIO 加布里埃萊·鄧南遮",
          nameZh: '加布里埃萊·鄧南遮',
          country: 'ITALY',
          flag: '🇮🇹',
          years: '1863–1938',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'PRINCE OF DECADENT SENSATION · 義大利世紀末唯美與頹廢派巨擘',
          style: 'ITALIAN DECADENTISM & SYMBOLIST LYRIC',
          accentCol: '#dc2626',
          geo: { lat: 45.43, lon: 12.33, placeZh: '義大利佩斯卡拉・威尼斯・加爾達湖', birth: 1863, death: 1938 },
          faction: { primary: '義大利唯美頹廢派（Decadentismo）領袖', secondary: '世紀末音樂性抒情大師' },
          bioZh: '十九世紀末至二十世紀初義大利最具爭議也最具才華的詩人、小說家與戲劇家，被譽為義大利「唯美頹廢派」（Decadentismo）的巔峰代表。十六歲即以詩集驚動全國，代表作《讚歌集・阿爾奇奧內》（Alcyone）以登峰造極的語音音樂性與泛神感官描寫革新義大利現代詩語言，名篇〈松林之雨〉更被視為將文字化為交響樂的奇蹟。',
          bio: 'The flamboyant titan of Italian Decadentism, Gabriele D’Annunzio revolutionized Italian poetic language through intoxicating musicality and sensuous imagery. His masterpiece "Alcyone" (1903), anchored by "Rain in the Pinewood," transformed words into an orchestral symphony of nature.',
          knowledgeZh: '鄧南遮的〈松林之雨〉（La pioggia nel pineto）運用大量擬聲、疊韻與交錯短句，讓讀者在朗誦時彷彿親耳聽見夏雨落在松針、桃金孃與杜松葉上的節奏變化，深刻影響了二十世紀義大利詩歌音律。',
          knowledge: 'In "Rain in the Pinewood," D’Annunzio orchestrated assonance, alliteration, and varied line lengths so vividly that reciting the poem mimics the shifting percussion of summer rain on pine needles and myrtle leaves.',
          quote: {
            quoteZh: '噤聲。在樹林邊緣我不再聽見人類的言語；我聽見更嶄新的話語，由遠方的雨滴與綠葉娓娓道來。',
            quoteEn: 'Hush. On the threshold of the wood I do not hear the human words you speak; I hear newer words spoken by drops and leaves afar.',
            source: '《阿爾奇奧內》〈松林之雨〉（La pioggia nel pineto）',
            langNote: '義大利唯美頹廢派語音音樂性巔峰之作'
          },
          moves: {
            light:    { nameZh: '金桂輕揚・威尼斯絲絨步', name: 'Venetian Velvet Flourish', src: '《愉悅》', poemZh: '揮動金色月桂與緋紅圍巾，盡顯世紀末唯美氣派。', poem: 'A theatrical sweep of velvet cape and gilded laurel.' },
            heavy:    { nameZh: '火之狂想・大運河歌劇潮', name: 'The Flame Operatic Surge', src: '《火》（Il fuoco）', poemZh: '威尼斯秋夜的大理石倒影與熾熱藝術激情奔湧而出！', poem: 'Fiery Venetian decadence sweeps across the marble terrace!' },
            special:  { nameZh: '松林之雨・擬聲交響雨箭', name: 'Rain in the Pinewood Cadence', src: '〈松林之雨〉', poemZh: '聽那夏雨滴落松針、杜松與桃金孃的萬千音色！', poem: 'Musical silver-gold droplets cascade forward in orchestral rhythm!', spType: 'fast_proj', glyph: '韻' },
            special2: { nameZh: '阿爾奇奧內・夏日神話柱', name: 'Alcyone Summer Myth', src: '《阿爾奇奧內》', poemZh: '人與松林在盛夏光芒中融為神話般的自然生命！', poem: 'Dazzling Adriatic sunlight and golden laurels burst upward!', spType: 'antiair_pillar', glyph: '魅' },
            super:    { nameZh: '威尼斯夜宴・阿爾奇奧內金桂交響', name: 'Alcyone Symphony: Venetian Grand Canal', src: '《阿爾奇奧內》〈松林之雨〉', poemZh: '大運河月色與松林雨聲化作華麗絕倫的義大利文字交響樂！', poem: 'Venetian palace lanterns and orchestral verse flood the Grand Canal!', superType: 'global_echo' }
          },
          stage: {
            id: 'gabriele_dannunzio_venice_grand_canal_night',
            name: 'VENICE · MOONLIT GRAND CANAL PALAZZO',
            nameZh: '威尼斯・大運河月夜大理石露台',
            region: 'europe',
            hasArt: true,
            lore: 'Opulent moonlit Venetian marble palazzo terrace overlooking the Grand Canal, Gothic arches, and gondolas glowing with lantern light.',
            loreZh: '月夜下的威尼斯大運河大理石露台，哥德石拱、貢多拉與暖黃宮燈倒映湛藍水波。'
          }
        },

        // 11. 約翰·貝里曼
        {
          id: 'john_berryman',
          name: 'JOHN BERRYMAN',
          fullName: 'JOHN BERRYMAN 約翰·貝里曼',
          nameZh: '約翰·貝里曼',
          country: 'USA',
          flag: '🇺🇸',
          years: '1914–1972',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'ARCHITECT OF THE DREAM SONGS · 美國自白派《夢歌》奇才',
          style: 'AMERICAN CONFESSIONAL & DREAM SONGS',
          accentCol: '#6366f1',
          geo: { lat: 44.97, lon: -93.26, placeZh: '美國奧克拉荷馬・明尼阿波利斯', birth: 1914, death: 1972 },
          faction: { primary: '美國自白派詩歌核心巨匠', secondary: '1965 普立茲詩歌獎得主' },
          bioZh: '二十世紀美國最具獨創性的自白派詩人之一，與羅伯特·洛威爾、西爾維亞·普拉斯齊名。以三百八十五首十八行詩組成的史詩式長組詩《夢歌》（The Dream Songs）榮獲 1965 年普立茲詩歌獎及美國國家圖書獎，他創造了名為「亨利」（Henry）的分裂自我化身，以跳躍的爵士口語、黑色幽默與撕心裂肺的孤獨感重塑了戰後美國詩歌語彙。',
          bio: 'A vital pillar of American Confessional poetry alongside Robert Lowell and Sylvia Plath, John Berryman won the 1965 Pulitzer Prize for "77 Dream Songs." Through his fractured alter ego "Henry," he forged an electrifying voice blending jazz slang, dark comedy, erudition, and raw vulnerability.',
          knowledgeZh: '貝里曼在《夢歌》中刻意打破常規語法與人稱切換，將「我」、「他」與「亨利」交織在同一首詩裡，以戲劇化的喜劇面具承載現代靈魂的深沉悲痛。',
          knowledge: 'In "The Dream Songs," Berryman famously shifted between first, second, and third person through his persona Henry, using manic wit and fractured syntax to confront modern grief.',
          quote: {
            quoteZh: '生活，朋友們，真是件無聊透頂的事。我們不該說這樣的話。',
            quoteEn: 'Life, friends, is boring. We must not say so. / After all, the sky flashes, the great sea yearns, / we ourselves flash and yearn.',
            source: '《夢歌・第 14 首》（Dream Song 14）',
            langNote: '美國自白派黑色幽默與生命反思名句'
          },
          moves: {
            light:    { nameZh: '夢歌碎片・手稿飛頁', name: 'Dream Song Manuscript', src: '《夢歌》', poemZh: '散落的十八行手稿在明尼阿波利斯寒風中翻飛。', poem: 'A jagged flurry of handwritten Dream Song pages.' },
            heavy:    { nameZh: '亨利獨白・爵士口語衝擊', name: 'Henry’s Jazz Syntax', src: '《夢歌》', poemZh: '第一人稱與第三人稱在爵士節奏中劇烈碰撞！', poem: 'Fractured syntax and dark humor slam forward unexpectedly!' },
            special:  { nameZh: '第14首・蒼穹閃電與大海渴望', name: 'Sky Flashes & Sea Yearns', src: '《夢歌・第 14 首》', poemZh: '畢竟蒼穹仍在閃耀，大海仍在渴望，我們自身也在閃耀與渴望！', poem: 'Crackling twilight sparks leap across the frozen river!', spType: 'fast_proj', glyph: '夢' },
            special2: { nameZh: '致敬安·布拉德斯特里特・跨世呼喚', name: 'Homage to Anne Bradstreet', src: '《向布拉德斯特里特致敬》', poemZh: '跨越三百年與美國第一位女詩人展開靈魂對話！', poem: 'A swirling column of manuscript pages rises into the snow!', spType: 'antiair_pillar', glyph: '歌' },
            super:    { nameZh: '三百八十五首夢歌・密西西比雪橋迴響', name: 'The Dream Songs: Mississippi Snow Echo', src: '《夢歌》（The Dream Songs）', poemZh: '蒼穹閃耀、大海渴望——三百八十五首夢歌在密西西比雪橋暮色中齊鳴！', poem: 'Three hundred eighty-five Dream Songs echo across the snow-swept Mississippi bridge!', superType: 'global_echo' }
          },
          stage: {
            id: 'john_berryman_minneapolis_snow_bridge',
            name: 'MINNEAPOLIS · MISSISSIPPI WINTER BRIDGE',
            nameZh: '明尼阿波利斯・密西西比雪橋黃昏',
            region: 'americas',
            hasArt: true,
            lore: 'Winter twilight stone overlook beside a steel-arch bridge spanning the ice-flecked Mississippi River in Minneapolis.',
            loreZh: '冬雪紛飛的明尼阿波利斯密西西比河鋼拱橋畔，暮色暖燈映照冰河與石堤。'
          }
        },

        // 12. W.S. 默溫
        {
          id: 'w_s_merwin',
          name: 'W.S. MERWIN',
          fullName: 'W.S. MERWIN W.S. 默溫',
          nameZh: 'W.S. 默溫',
          country: 'USA',
          flag: '🇺🇸',
          years: '1927–2019',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'GUARDIAN OF THE PALM FOREST · 兩屆普立茲獎美國生態詩學桂冠',
          style: 'ECOPOETRY & UNPUNCTUATED MYSTIC VERSE',
          accentCol: '#10b981',
          geo: { lat: 20.88, lon: -156.33, placeZh: '美國紐約・夏威夷茂宜島棕櫚保護區', birth: 1927, death: 2019 },
          faction: { primary: '兩屆普立茲詩歌獎與美國桂冠詩人', secondary: '當代生態詩學（Ecopoetry）先驅' },
          bioZh: '美國當代最受敬重的詩人與翻譯家之一，兩度榮獲普立茲詩歌獎（1971《梯子的搬運者》、2009《天狼星之影》）並出任美國桂冠詩人。他以徹底摒棄標點符號、如呼吸與河流般流動的深沉冥想風格聞名；1976 年移居夏威夷茂宜島後，耗時四十年親手將一片貧瘠的廢棄鳳梨園復育成擁有近三千棵珍稀棕櫚樹的生態雨林聖地。',
          bio: 'Two-time Pulitzer Prize winner and U.S. Poet Laureate W.S. Merwin pioneered contemporary ecopoetry with luminous, unpunctuated verse that flows like breath and memory. Moving to Maui in 1976, he spent four decades hand-planting nearly 3,000 rare palms to restore a barren hillside into a living rainforest sanctuary.',
          knowledgeZh: '默溫在獲獎名作〈致地球最後一棵樹〉及《雨之影》中呼籲人類傾聽萬物沉默的聲音；他與中國古典詩也有深厚淵源，曾與學者合作翻譯大量唐宋禪詩。',
          knowledge: 'A prolific translator of Chinese Zen poetry and European classics, Merwin abandoned punctuation in his mature work so poems could unfold like oral song and living forest wind.',
          quote: {
            quoteZh: '在世界的最後一天，我要種下一棵樹。',
            quoteEn: 'On the last day of the world / I would want to plant a tree.',
            source: '〈場域〉（Place）',
            langNote: '當代生態詩學最著名宣言'
          },
          moves: {
            light:    { nameZh: '無標點呼吸・棕櫚輕拂', name: 'Unpunctuated Breath', src: '《虱子》（The Lice）', poemZh: '捨棄標點符號，讓詩行如熱帶山風自然呼吸流動。', poem: 'A fluid, unpunctuated sweep of emerald palm fronds.' },
            heavy:    { nameZh: '天狼星之影・林間古光', name: 'Shadow of Sirius Beam', src: '《天狼星之影》', poemZh: '穿透茂宜島雨林晨霧的金色光柱沉穩落下！', poem: 'Golden morning light filters through ancient canopy leaves!' },
            special:  { nameZh: '茂宜棕櫚風・萬葉復甦', name: 'Maui Palm Sanctuary Wind', src: '〈場域〉', poemZh: '親手種下三千株珍稀棕櫚，讓荒坡重現翠綠生機！', poem: 'Three cascading gusts of emerald palm leaves sweep forward!', spType: 'merwin_palm_sanctuary', glyph: '林' },
            special2: { nameZh: '最後一棵樹・破土生機', name: 'Planting the Last Tree', src: '〈場域〉（Place）', poemZh: '在世界的最後一天，我要種下一棵樹！', poem: 'A luminous pillar of forest life springs from volcanic earth!', spType: 'antiair_pillar', glyph: '樹' },
            super:    { nameZh: '茂宜島聖林・無盡棕櫚生態交響', name: 'Maui Sanctuary: Forest of Three Thousand Palms', src: '《梯子的搬運者》《天狼星之影》', poemZh: '在世界最後一天種下一棵樹——翠綠雨林與萬物低語覆蓋整片天地！', poem: 'Three thousand rare palms awaken in golden Maui sunlight, restoring the entire arena!', superType: 'global_echo' }
          },
          stage: {
            id: 'w_s_merwin_maui_palm_sanctuary',
            name: 'MAUI · MERWIN PALM FOREST SANCTUARY',
            nameZh: '茂宜島・棕櫚林生態聖地',
            region: 'americas',
            hasArt: true,
            lore: 'Lush tropical Hawaiian palm forest sanctuary in Maui bathed in golden morning sunbeams over mossy volcanic stone.',
            loreZh: '晨光穿透層層珍稀棕櫚葉的夏威夷茂宜島雨林聖地，火山石徑與遠山雲霧相映。'
          }
        }
      ]
    });
  }
})();
