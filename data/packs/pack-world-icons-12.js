/* ============================================================================
   THE KING OF POETS — EXPANSION PACK: 12 WORLD POETRY ICONS
   新增 12 位中外古今知名詩人（含雙語簡介、真實詩句招式、專屬舞台、大圖與 4 格精靈圖）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬招式與大絕特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 元稹大絕：曾經滄海難為水（滄海巫雲雙潮）
    window.KOP_VFX.registerSuper('yuan_vast_ocean', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.85;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#b5838d', true);
        for (let k = 0; k < 7; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'swarm', x: f.x + dir * (40 + k * 34), y: 500 - (k % 3) * 52,
            vx: (560 + k * 42) * dir, vy: (k % 2 ? 1 : -1) * 60,
            dmg: 6, r: 21, color: k % 2 ? '#a8dadc' : '#d4a373', glyph: '海', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        ctx.strokeStyle = `rgba(168, 218, 220, ${0.82 * p})`;
        ctx.lineWidth = 7 * p;
        for (let w = 0; w < 3; w++) {
          ctx.beginPath();
          for (let x = 0; x <= W; x += 40) {
            const y = FLOOR - 70 - w * 40 + Math.sin(x * 0.015 + superFX.t * 6 + w) * 24;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
    });

    // 萩原朔太郎：月に吠える（月下青焰狼嗥）
    window.KOP_VFX.registerSpecial('hagiwara_moon_howl', ({ base, f, m, projectiles, spawnPopup, sfx }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#6fffe9', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (44 + idx * 18), y: f.y - 108 + k * 28,
              vx: (600 + idx * 35) * f.facing, vy: k * 20,
              dmg: Math.ceil(m.dmg * 0.45), r: 19, color: idx === 1 ? '#6fffe9' : '#5bc0be',
              glyph: m.glyph || '月', owner: f, life: 1.75, spin: 16, moveObj: m
            });
          });
          sfx.orb();
        }
      })
    );

    // 伊克巴爾大絕：自我的奧秘 Khudi（星月喚醒）
    window.KOP_VFX.registerSuper('iqbal_khudi_crescent', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#ffd166', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (32 + k * 36), y: 230 + (k % 4) * 76,
            vx: (620 + k * 30) * dir, vy: (k % 2 ? 18 : -18),
            dmg: 5, r: 18, color: k % 2 ? '#ffd166' : '#06d6a0', glyph: '星', owner: f, life: 2.0, spin: 18, moveObj: sm
          });
        }
        closeHit(16, -410);
      },
      draw({ ctx, superFX, p, W }) {
        ctx.strokeStyle = `rgba(255, 209, 102, ${0.85 * p})`;
        ctx.lineWidth = 4 * p;
        ctx.beginPath();
        ctx.arc(W * 0.5, 240, 120 + Math.sin(superFX.t * 4) * 14, 0.3, Math.PI * 1.7);
        ctx.stroke();
      }
    });
  }

  // ── 12 位中外古今知名詩人資料 ────────────────────────────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      packId: 'world-icons-12',
      enabled: true,
      poets: [
        // 1. 元稹
        {
          id: 'yuan_zhen',
          name: 'YUAN ZHEN',
          fullName: 'YUAN ZHEN 元稹',
          nameZh: '元稹',
          country: 'CHINA (TANG DYNASTY)',
          flag: '🇨🇳',
          years: '779–831',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'MID-TANG POET-MINISTER · 元白詩派領袖',
          style: 'NEW YUEFU & ELEGY',
          accentCol: '#b5838d',
          geo: { lat: 34.27, lon: 108.95, placeZh: '長安・洛陽', birth: 779, death: 831 },
          faction: { primary: '中唐新樂府運動', secondary: '元白詩派' },
          bioZh: '唐代著名詩人、政治家，字微之，與白居易並稱「元白」，同倡「新樂府運動」，主張「文章合為時而著，歌詩合為事而作」。其悼亡妻韋叢之作〈離思五首·其四〉與〈遣悲懷三首〉情深意切，「曾經滄海難為水，除卻巫山不是雲」傳誦千古。',
          bio: 'Mid-Tang poet and statesman who co-led the New Yuefu movement with Bai Juyi, championing verse grounded in social reality. Beyond his satires, his elegies for his late wife Wei Cong—"Five Poems on Parting" and "Dispelling Sorrow"—gave Chinese poetry one of its most enduring metaphors of devotion.',
          knowledgeZh: '元稹與白居易唱和極密，彼此詩筒往來動輒百韻；白居易聽聞元稹病逝武昌後寫下〈哭微之二首〉，自言「君埋泉下泥銷骨，我寄人間雪滿頭」。',
          knowledge: 'Yuan Zhen and Bai Juyi exchanged verse letters across thousands of miles for thirty years; upon Yuan’s death, Bai wrote one of the most moving friendship elegies in Tang literature.',
          quote: {
            quoteZh: '曾經滄海難為水，除卻巫山不是雲。',
            quoteEn: 'Once one has seen the vast ocean, no lesser water suffices; save for Mount Wu, no cloud is truly cloud.',
            source: '〈離思五首·其四〉',
            langNote: '唐代七絕／英譯'
          },
          moves: {
            light:    { nameZh: '菊花', name: 'Chrysanthemums', src: '〈菊花〉', poemZh: '不是花中偏愛菊，此花開盡更無花。', poem: 'Not that I favour chrysanthemums alone among flowers; once they fade, no blossoms remain.' },
            heavy:    { nameZh: '行宮', name: 'The Traveling Palace', src: '〈行宮〉', poemZh: '寥落古行宮，宮花寂寞紅。白頭宮女在，閒坐說玄宗。', poem: 'In the desolate old palace, flowers bloom in lonely red; white-haired ladies sit speaking of Xuanzong.' },
            special:  { nameZh: '遣悲懷・野草閑花', name: 'Dispelling Sorrow', src: '〈遣悲懷三首〉', poemZh: '唯將終夜長開眼，報答平生未展眉。', poem: 'Only by keeping my eyes open through the endless night can I repay your lifelong furrowed brow.', spType: 'fast_proj', glyph: '悲' },
            special2: { nameZh: '連昌宮詞', name: 'Song of Lianchang Palace', src: '〈連昌宮詞〉', poemZh: '連昌宮中滿宮竹，歲久無人森似束。', poem: 'Within Lianchang Palace bamboo fills the grounds, untended for years, dense as bound sheaves.', spType: 'antiair_pillar', glyph: '竹' },
            super:    { nameZh: '曾經滄海難為水', name: 'Vast Ocean & Mount Wu', src: '〈離思五首·其四〉', poemZh: '曾經滄海難為水，除卻巫山不是雲。', poem: 'Once one has crossed the vast sea, no river can compare.', superType: 'yuan_vast_ocean' }
          },
          stage: {
            id: 'yuan_zhen_changan',
            name: "CHANG'AN · MOONLIT LOTUS PAVILION",
            nameZh: '長安・月夜荷亭',
            region: 'eastasia',
            hasArt: true,
            lore: 'Moonlit Tang pavilion overlooking misty lotus waters in Chang’an.',
            loreZh: '唐代長安月夜飛簷與蓮池薄霧。'
          }
        },

        // 2. 朱淑真
        {
          id: 'zhu_shuzhen',
          name: 'ZHU SHUZHEN',
          fullName: 'ZHU SHUZHEN 朱淑真',
          nameZh: '朱淑真',
          country: 'CHINA (SONG DYNASTY)',
          flag: '🇨🇳',
          years: 'c.1135–c.1180',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SONG LYRICIST · 斷腸集婉約女詞人',
          style: 'MELANCHOLIC CI',
          accentCol: '#f28482',
          geo: { lat: 30.25, lon: 120.16, placeZh: '錢塘（杭州）', birth: 1135, death: 1180 },
          faction: { primary: '宋代閨秀詞派', secondary: '錢塘湖山詩脈' },
          bioZh: '宋代著名女詩人與詞人，錢塘（今杭州）人，與李清照並稱宋代兩大才女。她工詩善詞，亦通音律書畫，身後詩詞由魏仲恭輯為《斷腸集》流傳，筆下〈蝶戀花·送春〉、〈落花〉與〈減字木蘭花·春怨〉細膩幽怨、清俊自成一格。',
          bio: 'Song Dynasty poet and ci lyricist from Hangzhou, often paired with Li Qingzhao as one of the era’s two foremost women writers. Collected posthumously as "Heartbreak Verses" (Duanchang Ji), her lyrics combine delicate musicality with unflinching emotional candour.',
          knowledgeZh: '據宋人記載，朱淑真鬱鬱而終後手稿曾遭焚毀，幸賴親友與臨安書肆留存底本，方由魏仲恭編刻成《斷腸集》傳世。',
          knowledge: 'After Zhu Shuzhen’s untimely death, many of her manuscripts were reportedly burned; her surviving poems and lyrics were preserved from friends’ copies and printed as "Duanchang Ji."',
          quote: {
            quoteZh: '獨行獨坐，獨倡獨酬還獨臥。',
            quoteEn: 'Walking alone, sitting alone; singing alone, answering alone, and lying down alone.',
            source: '〈減字木蘭花·春怨〉',
            langNote: '宋詞／英譯'
          },
          moves: {
            light:    { nameZh: '春怨・獨行獨坐', name: 'Spring Resentment', src: '〈減字木蘭花·春怨〉', poemZh: '獨行獨坐，獨倡獨酬還獨臥。', poem: 'Walking alone, sitting alone, singing alone.' },
            heavy:    { nameZh: '落花', name: 'Falling Blossoms', src: '〈落花〉', poemZh: '連理枝頭花正開，妒花風雨便相催。', poem: 'Just as blossoms open on twin boughs, envious wind and rain hasten their fall.' },
            special:  { nameZh: '蝶戀花・送春', name: 'Seeing Off Spring', src: '〈蝶戀花·送春〉', poemZh: '樓外垂楊千萬縷，欲繫青春，少住春還去。', poem: 'Ten thousand willow strands outside the tower try to tether spring, yet spring departs.', spType: 'fast_proj', glyph: '花' },
            special2: { nameZh: '清平樂・夏日遊湖', name: 'Summer Boat on the Lake', src: '〈清平樂·夏日遊湖〉', poemZh: '惱煙撩露，留我須臾住。', poem: 'Teasing mist and dew, bidding me linger a moment longer.', spType: 'antiair_pillar', glyph: '湖' },
            super:    { nameZh: '斷腸集・花滿春城', name: 'Heartbreak Verses (Duanchang Ji)', src: '《斷腸集》', poemZh: '願教青帝常為主，莫遣紛紛點翠苔。', poem: 'Let the Spring Lord guard the petals before they scatter onto emerald moss.', superType: 'global_echo' }
          },
          stage: {
            id: 'zhu_shuzhen_westlake',
            name: 'WEST LAKE · TWILIGHT WILLOWS',
            nameZh: '西湖・暮春柳亭',
            region: 'eastasia',
            hasArt: true,
            lore: 'Song-era West Lake pavilion framed by weeping willows and drifting plum petals.',
            loreZh: '南宋西湖暮春垂柳與飄落梅瓣。'
          }
        },

        // 3. 萩原朔太郎
        {
          id: 'hagiwara_sakutaro',
          name: 'HAGIWARA SAKUTARŌ',
          fullName: 'HAGIWARA SAKUTARŌ 萩原朔太郎',
          nameZh: '萩原朔太郎',
          country: 'JAPAN',
          flag: '🇯🇵',
          years: '1886–1942',
          region: 'eastasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'FATHER OF MODERN JAPANESE VERSE · 日本現代口語詩之父',
          style: 'SYMBOLIST NOCTURNE',
          accentCol: '#6fffe9',
          geo: { lat: 36.39, lon: 139.06, placeZh: '群馬縣前橋・東京', birth: 1886, death: 1942 },
          faction: { primary: '日本現代自由詩', secondary: '象徵與病態美學' },
          bioZh: '日本現代詩最重要奠基人之一，生於群馬縣前橋。1917 年處女詩集《吠月》（月に吠える）以純熟的現代日語口語寫出近代人的神經焦慮、孤獨與月夜幻象，徹底確立日本現代自由詩的音樂性與象徵語法；後著《青貓》與《冰島》影響深遠。',
          bio: 'Widely hailed as the father of modern colloquial Japanese poetry. His 1917 debut "Howling at the Moon" broke free from classical metres to capture modern nervous alienation, eerie moonlight, and musical symbolism, followed by "Blue Cat" and "Iceland."',
          knowledgeZh: '萩原朔太郎年輕時精通曼陀林演奏，他認為詩的節奏就像樂曲的和弦，無須依賴文言格律也能產生催眠般的韻律。',
          knowledge: 'An accomplished mandolin player in his youth, Hagiwara treated colloquial Japanese syntax as musical phrasing rather than relying on traditional 5-7-5 syllabic counts.',
          quote: {
            quoteZh: '地面上生出竹子，銳利的竹子長出地面。',
            quoteEn: 'From the earth bamboo grows, sharp bamboo pierces up from beneath the ground.',
            source: '〈竹〉《月に吠える》(1917)',
            langNote: '日文原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '竹', name: 'Bamboo', src: '《月に吠える》(1917)', poemZh: '地面上生出竹子，純潔的根在地下伸展。', poem: 'Sharp bamboo shoots rise from the glowing soil.' },
            heavy:    { nameZh: '青貓', name: 'Blue Cat', src: '《青猫》(1923)', poemZh: '看那疲憊的青色大貓，在都心暮色中悄然走過。', poem: 'Look at that weary blue cat slipping through the twilight city.' },
            special:  { nameZh: '月に吠える（吠月）', name: 'Howling at the Moon', src: '《月に吠える》(1917)', poemZh: '在蒼白月光下，病弱的犬對著月亮長嗥。', poem: 'Under the pale moon, a lone hound howls at the luminous night.', spType: 'hagiwara_moon_howl', glyph: '月' },
            special2: { nameZh: '旅上', name: 'On a Journey', src: '《純情小曲集》(1925)', poemZh: '真想去法國啊，可是法國實在太遙遠了。', poem: 'How I wish to go to France, yet France lies too far away.', spType: 'antiair_pillar', glyph: '旅' },
            super:    { nameZh: '冰島', name: 'Iceland', src: '《氷島》(1934)', poemZh: '在荒涼的冰島漂泊，我的青春已如冰雪崩裂。', poem: 'Adrift in bleak Iceland, my youth shatters like glacial ice.', superType: 'global_echo' }
          },
          stage: {
            id: 'hagiwara_sakutaro_bamboo',
            name: 'MAEBASHI · MOONLIT BAMBOO GROVE',
            nameZh: '前橋・月夜竹林',
            region: 'eastasia',
            hasArt: true,
            lore: 'Taisho-era bamboo grove bathed in eerie emerald-silver moonlight.',
            loreZh: '大正時代蒼白月色下的幽寂竹林。'
          }
        },

        // 4. 赫爾曼·黑塞
        {
          id: 'hermann_hesse',
          name: 'HERMANN HESSE',
          fullName: 'HERMANN HESSE 赫爾曼・黑塞',
          nameZh: '赫爾曼・黑塞',
          country: 'GERMANY / SWITZERLAND',
          flag: '🇨🇭',
          years: '1877–1962',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'NOBEL POET & WANDERER · 諾貝爾靈性漫遊詩人',
          style: 'LYRIC CONTEMPLATION',
          accentCol: '#457b9d',
          geo: { lat: 45.98, lon: 8.92, placeZh: '卡爾夫・蒙塔尼奧拉', birth: 1877, death: 1962 },
          faction: { primary: '德語浪漫與現代詩', secondary: '諾貝爾文學獎得主' },
          bioZh: '德裔瑞士詩人與小說家，1946 年諾貝爾文學獎得主。除了《流浪者之歌》與《荒原狼》，黑塞一生寫下逾千首抒情詩；代表作〈階梯〉（Stufen）呼籲生命不斷告別與啟程，〈霧中〉（Im Nebel）寫盡人世孤獨，晚年隱居瑞士提契諾寫詩作畫。',
          bio: 'German-Swiss poet, painter, and 1946 Nobel laureate. Alongside novels like "Siddhartha" and "Steppenwolf," Hesse composed over a thousand lyrics, including "Stages" ("Every beginning holds a magic") and "In the Mist," from his hillside retreat in Montagnola.',
          knowledgeZh: '黑塞名詩〈階梯〉是《玻璃球遊戲》主角約瑟夫·克乃希特的遺詩，也是二十世紀德語世界最常被朗誦的人生哲理詩之一。',
          knowledge: 'Hesse’s beloved poem "Stages" ("Stufen") appears in "The Glass Bead Game" as the spiritual testament of its protagonist Josef Knecht.',
          quote: {
            quoteZh: '每一個開始之中，都居留著一種魔力，保護我們，幫助我們活下去。',
            quoteEn: 'And in every beginning dwells a magic that protects us and helps us to live.',
            source: 'Stufen (1941)',
            langNote: '德文原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '霧中', name: 'Im Nebel', src: 'Im Nebel (1905)', poemZh: '在霧中漫步多麼奇異！每棵樹石都孤單佇立。', poem: 'Strange to wander in the mist! Every bush and stone is alone.' },
            heavy:    { nameZh: '枯葉', name: 'Welkes Blatt', src: 'Welkes Blatt', poemZh: '每一朵花都想成為果實，每一個清晨都想成為黃昏。', poem: 'Every blossom wishes to become fruit, every morning evening.' },
            special:  { nameZh: '藍色蝴蝶', name: 'Blauer Schmetterling', src: 'Blauer Schmetterling', poemZh: '一隻藍色小蝶在風中飛舞，閃過即逝的純粹幸福。', poem: 'A small blue butterfly flutters across the breeze, a fleeting flash of joy.', spType: 'fast_proj', glyph: '蝶' },
            special2: { nameZh: '伊莉莎白', name: 'Elisabeth', src: 'Elisabeth (1900)', poemZh: '你像遠方白色雲朵，靜靜懸在深藍山谷之上。', poem: 'Like a distant white cloud, you rest above the deep blue valley.', spType: 'antiair_pillar', glyph: '雲' },
            super:    { nameZh: '階梯（Stufen）', name: 'Stufen', src: 'Stufen (1941)', poemZh: '我們必須穿越一個又一個空間，毫不留戀地向前邁進。', poem: 'Serenely we must step through space after space, clinging to none as home.', superType: 'global_echo' }
          },
          stage: {
            id: 'hermann_hesse_montagnola',
            name: 'MONTAGNOLA · ALPINE TERRACE',
            nameZh: '蒙塔尼奧拉・阿爾卑斯石台',
            region: 'europe',
            hasArt: true,
            lore: 'Stone terrace in Ticino overlooking misty Alpine lake and dawn peaks.',
            loreZh: '瑞士提契諾山居石台與晨霧湖山。'
          }
        },

        // 5. 格奧爾格·特拉克爾
        {
          id: 'georg_trakl',
          name: 'GEORG TRAKL',
          fullName: 'GEORG TRAKL 格奧爾格・特拉克爾',
          nameZh: '格奧爾格・特拉克爾',
          country: 'AUSTRIA',
          flag: '🇦🇹',
          years: '1887–1914',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'AUSTRIAN EXPRESSIONIST · 奧地利表現主義暮色詩人',
          style: 'TWILIGHT SYMBOLISM',
          accentCol: '#5c6b73',
          geo: { lat: 47.80, lon: 13.04, placeZh: '薩爾茨堡・因斯布魯克', birth: 1887, death: 1914 },
          faction: { primary: '德奧表現主義', secondary: '一次大戰輓歌' },
          bioZh: '奧地利表現主義最重要詩人，生於薩爾茨堡。其詩風幽暗澄澈，以藍、金、黑、銀等純粹色彩與孤寂秋夜意象著稱；1914 年以軍醫藥劑師身分目睹加利西亞格羅德克戰場慘狀後寫下絕筆〈格羅德克〉（Grodek），隨即於軍醫院逝世，年僅二十七歲。',
          bio: 'Major Austrian Expressionist poet born in Salzburg. Known for crystalline colour symbolism and autumnal twilight visions, Trakl served as a medical orderly on the Eastern Front in 1914, writing his haunting final masterpiece "Grodek" shortly before his death at twenty-seven.',
          knowledgeZh: '特拉克爾的詩集生前僅印行薄薄一冊，但里爾克讀後盛讚其詩歌「如同鏡面中的墜落，令人屏息」。',
          knowledge: 'Rilke deeply admired Trakl’s sparse, luminous poems, writing that reading them felt like gazing into a mirror from an unearthly height.',
          quote: {
            quoteZh: '夜晚，秋日的森林響起致命武器的轟鳴。',
            quoteEn: 'At nightfall the autumn woods resound with deadly weapons.',
            source: 'Grodek (1914)',
            langNote: '德文原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '衰落', name: 'Verfall', src: 'Verfall (1909)', poemZh: '傍晚鐘聲響起，我望著飛鳥成行掠過蒼穹。', poem: 'At evening, when the bells ring peace, I watch the long flight of birds.' },
            heavy:    { nameZh: '冬夜', name: 'Ein Winterabend', src: 'Ein Winterabend (1913)', poemZh: '雪花飄落窗前，晚鐘長鳴，屋內早已備好麵包與美酒。', poem: 'When snow falls at the window, the evening bell tolls long and bread and wine wait inside.' },
            special:  { nameZh: '米拉貝爾花園的音樂', name: 'Musik im Mirabell', src: 'Musik im Mirabell (1912)', poemZh: '噴泉唱著歌，白雲在澄藍天際輕輕飄過。', poem: 'A fountain sings; the clouds drift across the pure blue air.', spType: 'fast_proj', glyph: '秋' },
            special2: { nameZh: '夢中的塞巴斯蒂安', name: 'Sebastian im Traum', src: 'Sebastian im Traum (1915)', poemZh: '藍色的時刻降臨在森林與靜水之上。', poem: 'Blue hour descends gently over forest and still water.', spType: 'antiair_pillar', glyph: '暮' },
            super:    { nameZh: '格羅德克（Grodek）', name: 'Grodek', src: 'Grodek (1914)', poemZh: '金黃的原野與深藍的湖泊，群星在戰場上空無聲燃燒。', poem: 'Golden plains and blue lakes: silent stars gather above the dying soldiers.', superType: 'global_echo' }
          },
          stage: {
            id: 'georg_trakl_mirabell',
            name: 'SALZBURG · MIRABELL AUTUMN',
            nameZh: '薩爾茨堡・米拉貝爾秋暮',
            region: 'europe',
            hasArt: true,
            lore: 'Baroque Mirabell garden in Salzburg steeped in autumn blue mist and gold leaves.',
            loreZh: '薩爾茨堡巴洛克庭園的秋暮金葉與藍霧。'
          }
        },

        // 6. 朱塞佩·翁加雷蒂
        {
          id: 'giuseppe_ungaretti',
          name: 'GIUSEPPE UNGARETTI',
          fullName: 'GIUSEPPE UNGARETTI 朱塞佩・翁加雷蒂',
          nameZh: '朱塞佩・翁加雷蒂',
          country: 'ITALY',
          flag: '🇮🇹',
          years: '1888–1970',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'ITALIAN HERMETIC MASTER · 義大利隱逸派極簡詩宗',
          style: 'ESSENTIAL FRAGMENT',
          accentCol: '#e9c46a',
          geo: { lat: 31.20, lon: 29.92, placeZh: '亞歷山大・羅馬', birth: 1888, death: 1970 },
          faction: { primary: '義大利隱逸派', secondary: '現代極簡短詩' },
          bioZh: '二十世紀義大利現代詩核心奠基人、「隱逸派」（Ermetismo）先驅，生於埃及亞歷山大港。一戰戰壕中在碎紙片上寫成《被埋葬的港口》；代表極短詩〈清晨〉（Mattina）全文僅兩行四字：「M’illumino / d’immenso」（「我被無窮／照亮」），以極度凝練改變了義大利語詩歌。',
          bio: 'Architect of modern Italian poetry and pioneer of Hermeticism, born in Alexandria. Writing on scraps of paper in World War I trenches for "The Buried Harbour," Ungaretti distilled verse to stark essentiality—nowhere more famously than in the two-line "Mattina": "I illumine myself / with immensity."',
          knowledgeZh: '翁加雷蒂的〈清晨〉（Mattina）全詩只有兩個詩節四個字（M’illumino / d’immenso），卻被公認為二十世紀歐洲最有名的短詩之一。',
          knowledge: 'Ungaretti’s "Morning" ("Mattina") consists of just four Italian words—"M’illumino / d’immenso"—yet stands as a landmark of twentieth-century European lyric compression.',
          quote: {
            quoteZh: '我被無窮／照亮。',
            quoteEn: 'I illumine myself / with immensity.',
            source: 'Mattina (1917)',
            langNote: '義大利文原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '士兵（Soldati）', name: 'Soldati', src: 'Soldati (1918)', poemZh: '我們活得／就像秋天／樹上的葉子。', poem: 'We are / as autumn / leaves on the trees.' },
            heavy:    { nameZh: '卡爾索的聖馬蒂諾', name: 'San Martino del Carso', src: 'Il porto sepolto (1916)', poemZh: '這些房屋，只剩下幾片殘牆；我的心是受難最深的村莊。', poem: 'Of these houses nothing remains but shattered walls; my heart is the most battered village.' },
            special:  { nameZh: '守夜（Veglia）', name: 'Veglia', src: 'Il porto sepolto (1916)', poemZh: '整夜倚在戰友屍旁，我寫下充滿愛的信。', poem: 'A whole night beside a massacred comrade, I wrote letters full of love.', spType: 'fast_proj', glyph: '夜' },
            special2: { nameZh: '被埋葬的港口', name: 'Il porto sepolto', src: 'Il porto sepolto (1916)', poemZh: '詩人抵達那座被埋葬的港口，然後帶著詩歌重返光明。', poem: 'The poet arrives there and returns to the light with his songs.', spType: 'antiair_pillar', glyph: '港' },
            super:    { nameZh: '清晨（Mattina）', name: 'Mattina', src: 'Allegria di naufragi (1917)', poemZh: 'M’illumino / d’immenso（我被無窮／照亮）。', poem: 'M’illumino / d’immenso — bathed in boundless dawn.', superType: 'global_echo' }
          },
          stage: {
            id: 'giuseppe_ungaretti_harbour',
            name: 'ALEXANDRIA · RADIANT DAWN HARBOUR',
            nameZh: '亞歷山大港・無窮黎明',
            region: 'europe',
            hasArt: true,
            lore: 'Golden Mediterranean sunrise breaking over an ancient stone harbour pier.',
            loreZh: '地中海古城石砌港口與金色黎明晨光。'
          }
        },

        // 7. 雅克·普雷維爾
        {
          id: 'jacques_prevert',
          name: 'JACQUES PRÉVERT',
          fullName: 'JACQUES PRÉVERT 雅克・普雷維爾',
          nameZh: '雅克・普雷維爾',
          country: 'FRANCE',
          flag: '🇫🇷',
          years: '1900–1977',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'PARISIAN STREET POET · 巴黎日常奇蹟詩人',
          style: 'CONVERSATIONAL CHANT',
          accentCol: '#bc6c25',
          geo: { lat: 48.85, lon: 2.34, placeZh: '巴黎', birth: 1900, death: 1977 },
          faction: { primary: '法國超現實與日常詩', secondary: '香頌電影詩人' },
          bioZh: '法國二十世紀家喻戶曉的國民詩人與電影編劇。1946 年詩集《話語》（Paroles）暢銷百萬冊，他以巴黎咖啡館、街角與日常對話入詩，將反戰悲憫與溫柔幽默化為平白動人的名篇〈早餐〉、〈芭芭拉〉、〈畫一隻鳥〉與傳世香頌〈枯葉〉。',
          bio: 'Beloved French poet and screenwriter ("Children of Paradise"). His 1946 collection "Paroles" became a cultural phenomenon, turning everyday Paris cafés, rain-washed streets, and plainspoken wit into timeless poems like "Déjeuner du matin," "Barbara," and the chanson "Les Feuilles mortes."',
          knowledgeZh: '普雷維爾作詞的〈枯葉〉（Les Feuilles mortes / Autumn Leaves）經伊夫·蒙當與納特·金·科爾傳唱，成為全球爵士與香頌史上最著名的經典之一。',
          knowledge: 'Prévert’s lyric "Les Feuilles mortes" (music by Joseph Kosma) became "Autumn Leaves," one of the most recorded jazz standards of the twentieth century.',
          quote: {
            quoteZh: '他不發一語把咖啡倒進杯裡，他沒對我說話就離去。',
            quoteEn: 'He poured the coffee into the cup without a word; he left without speaking to me.',
            source: 'Déjeuner du matin (1946)',
            langNote: '法文原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '早餐（Déjeuner du matin）', name: 'Déjeuner du matin', src: 'Paroles (1946)', poemZh: '他點起香菸，吐出煙圈，我把臉埋進雙手哭泣。', poem: 'He lit a cigarette, blew rings of smoke; I put my head in my hands and wept.' },
            heavy:    { nameZh: '話語（Paroles）', name: 'Paroles', src: 'Paroles (1946)', poemZh: '語言從巴黎街角與雨滴之間自由起飛。', poem: 'Words take flight across the cobbled corners of Paris.' },
            special:  { nameZh: '如何畫一隻鳥', name: 'Pour faire le portrait d’un oiseau', src: 'Paroles (1946)', poemZh: '先畫一個開著門的鳥籠，再畫一些可愛又簡單的東西。', poem: 'First paint a cage with an open door, then paint something pretty and simple for the bird.', spType: 'fast_proj', glyph: '鳥' },
            special2: { nameZh: '芭芭拉（Barbara）', name: 'Barbara', src: 'Paroles (1946)', poemZh: '記得嗎，芭芭拉，那天下著不停的雨，在布雷斯特的街上。', poem: 'Remember, Barbara, it rained without stopping on Brest that day.', spType: 'antiair_pillar', glyph: '雨' },
            super:    { nameZh: '枯葉（Les Feuilles mortes）', name: 'Les Feuilles mortes', src: 'Les Feuilles mortes (1945)', poemZh: '啊！多想你還記得那段幸福時光，枯葉正一片片飄落。', poem: 'Oh, I wish you would remember the happy days when autumn leaves fall.', superType: 'global_echo' }
          },
          stage: {
            id: 'jacques_prevert_paris',
            name: 'PARIS LEFT BANK · AUTUMN CAFÉ',
            nameZh: '巴黎左岸・秋葉咖啡巷',
            region: 'europe',
            hasArt: true,
            lore: 'Rain-slicked Left Bank cobblestones glowing beside a corner Parisian café.',
            loreZh: '巴黎左岸暮雨石板路與溫暖街角咖啡館。'
          }
        },

        // 8. 謝爾蓋·葉賽寧
        {
          id: 'sergei_yesenin',
          name: 'SERGEI YESENIN',
          fullName: 'SERGEI YESENIN 謝爾蓋・葉賽寧',
          nameZh: '謝爾蓋・葉賽寧',
          country: 'RUSSIA',
          flag: '🇷🇺',
          years: '1895–1925',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'RUSSIAN BIRCH LYRICIST · 俄羅斯白樺鄉愁詩人',
          style: 'PASTORAL & IMAGISM',
          accentCol: '#e09f3e',
          geo: { lat: 54.85, lon: 39.60, placeZh: '梁贊康斯坦丁諾沃・莫斯科', birth: 1895, death: 1925 },
          faction: { primary: '俄國白銀時代', secondary: '意象派與田園抒情' },
          bioZh: '俄國白銀時代最受人民愛戴的抒情詩人，生於梁贊奧卡河畔農村。他以純淨如民歌的韻律歌頌白樺樹、金色秋林與農村暮色，留下〈白樺樹〉、〈給母親的信〉與〈金黃的樹林沉默了〉等不朽名篇；面對時代劇變的撕裂，三十歲英年早逝。',
          bio: 'Russia’s most beloved Silver Age lyricist, born in the village of Konstantinovo along the Oka River. Blending peasant folk music with modernist Imagism, Yesenin immortalized silver birches, golden autumn groves, and aching nostalgia in "The Birch," "Letter to Mother," and "The Golden Grove Has Fallen Silent."',
          knowledgeZh: '葉賽寧 1925 年在列寧格勒寫下的絕筆詩〈再見吧，我的朋友，再見吧〉（До свиданья, друг мой, до свиданья）至今仍被視為俄語詩史上最令人心碎的告別。',
          knowledge: 'Yesenin’s final eight-line farewell "Goodbye, my friend, goodbye" (1925) remains one of the most famous and poignant parting poems in Russian literature.',
          quote: {
            quoteZh: '金黃的樹林沉默了，用白樺歡快的語言。',
            quoteEn: 'The golden grove has ceased to speak in the cheerful language of the birch.',
            source: 'Отговорила роща золотая (1924)',
            langNote: '俄文原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '白樺樹', name: 'The Birch (Берёза)', src: 'Берёза (1913)', poemZh: '白色的樺樹就在我窗下，披上一層如銀的雪紗。', poem: 'A white birch stands beneath my window, draped in snow like silver.' },
            heavy:    { nameZh: '給母親的信', name: 'Letter to Mother', src: 'Письмо матери (1924)', poemZh: '你還活著嗎，我的老母親？我也還活著，問候你，問候你！', poem: 'Are you still alive, my old mother? I am alive too—greetings to you!' },
            special:  { nameZh: '黑色的男人', name: 'The Black Man', src: 'Чёрный человек (1925)', poemZh: '朋友啊，朋友，我病得好重，我不知道這痛苦從何而來。', poem: 'My friend, my friend, I am deeply ill, and know not where this anguish comes from.', spType: 'fast_proj', glyph: '樺' },
            special2: { nameZh: '再見吧，我的朋友', name: 'Goodbye, My Friend', src: 'До свиданья, друг мой (1925)', poemZh: '在這人世死並不新鮮，但活著當然也並不更奇特。', poem: 'In this life to die is nothing new, yet to live, of course, is no newer.', spType: 'antiair_pillar', glyph: '別' },
            super:    { nameZh: '金黃的樹林沉默了', name: 'The Golden Grove Has Fallen Silent', src: 'Отговорила роща золотая (1924)', poemZh: '在藍天飛翔的鶴群呀，再也不會為誰而惋惜。', poem: 'The cranes flying sadly past in the blue sky no longer pity anyone.', superType: 'global_echo' }
          },
          stage: {
            id: 'sergei_yesenin_ryazan',
            name: 'RYAZAN · GOLDEN BIRCH GROVE',
            nameZh: '梁贊・金秋白樺林',
            region: 'europe',
            hasArt: true,
            lore: 'Autumn silver-birch grove beside a wooden village fence and misty river.',
            loreZh: '俄羅斯梁贊奧卡河畔的金秋白樺林與木欄。'
          }
        },

        // 9. 格溫多琳·布魯克斯
        {
          id: 'gwendolyn_brooks',
          name: 'GWENDOLYN BROOKS',
          fullName: 'GWENDOLYN BROOKS 格溫多琳・布魯克斯',
          nameZh: '格溫多琳・布魯克斯',
          country: 'USA',
          flag: '🇺🇸',
          years: '1917–2000',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'FIRST BLACK PULITZER POET · 首位非裔普立茲獎詩人',
          style: 'BRONZEVILLE JAZZ SONNET',
          accentCol: '#2d6a4f',
          geo: { lat: 41.82, lon: -87.62, placeZh: '芝加哥青銅村', birth: 1917, death: 2000 },
          faction: { primary: '芝加哥黑人藝術運動', secondary: '普立茲詩歌獎得主' },
          bioZh: '美國二十世紀偉大詩人，1950 年以《安妮·艾倫》（Annie Allen）成為歷史上首位獲得普立茲獎的非裔美國人，並任美國桂冠詩人顧問。她的詩聚焦芝加哥南區「青銅村」（Bronzeville）的市井人物、貧窮與傲骨，八行短詩〈We Real Cool〉以爵士切分音成為美國現代詩必讀經典。',
          bio: 'Trailblazing American poet who became the first Black author to win the Pulitzer Prize in 1950 for "Annie Allen" and later served as U.S. Poet Laureate Consultant. Grounded in Chicago’s Bronzeville neighbourhood, her work pairs formal mastery with street rhythm, exemplified by the iconic "We Real Cool."',
          knowledgeZh: '〈We Real Cool〉每行故意把主詞「We」放在行末停頓，只有最後一行「Die soon.」沒有「We」，讀來宛如檯球撞擊與猝然終止的心跳。',
          knowledge: 'In "We Real Cool," Brooks places the word "We" at the end of every line except the last ("Die soon."), creating a breathless syncopation inspired by young pool players.',
          quote: {
            quoteZh: '我們七人在金鏟撞球室。／我們很酷。我們／逃了學。',
            quoteEn: 'The Pool Players. Seven at the Golden Shovel. We real cool. We / Left school.',
            source: 'We Real Cool (1960)',
            langNote: '英文原作／漢譯'
          },
          moves: {
            light:    { nameZh: 'We Real Cool', name: 'We Real Cool', src: 'The Bean Eaters (1960)', poemZh: '我們很酷。我們吹著爵士，深夜出沒。', poem: 'We real cool. We / Jazz June. We / Die soon.' },
            heavy:    { nameZh: '小廚房公寓樓', name: 'kitchenette building', src: 'A Street in Bronzeville (1945)', poemZh: '我們是乾枯的物件與無意的歲月，夾在付租與找工作之間。', poem: 'We are things of dry hours and the involuntary plan, grayed in, and gray.' },
            special:  { nameZh: '青銅村的一條街', name: 'A Street in Bronzeville', src: 'A Street in Bronzeville (1945)', poemZh: '青銅村的磚牆之間，每個普通名字都在發亮。', poem: 'Along Bronzeville’s brick steps, ordinary lives shine with fierce dignity.', spType: 'fast_proj', glyph: '爵' },
            special2: { nameZh: '母親（The Mother）', name: 'The Mother', src: 'A Street in Bronzeville (1945)', poemZh: '流產無法讓你忘記你未曾擁有過的孩子。', poem: 'Abortions will not let you forget. You remember the children you got that you did not get.', spType: 'antiair_pillar', glyph: '憶' },
            super:    { nameZh: '安妮・艾倫（Annie Allen）', name: 'Annie Allen', src: 'Annie Allen (1949)', poemZh: '在芝加哥金色暮光下，為無名者加冕的史詩。', poem: 'Mock-heroic brilliance crowning everyday Black womanhood in Chicago.', superType: 'global_echo' }
          },
          stage: {
            id: 'gwendolyn_brooks_bronzeville',
            name: 'CHICAGO BRONZEVILLE · GOLDEN HOUR',
            nameZh: '芝加哥青銅村・金色街角',
            region: 'americas',
            hasArt: true,
            lore: '1940s Chicago Bronzeville brownstones and jazz record shopfront in warm sunset light.',
            loreZh: '1940年代芝加哥青銅村紅磚街與唱片店金色暮光。'
          }
        },

        // 10. 瑪麗安·摩爾
        {
          id: 'marianne_moore',
          name: 'MARIANNE MOORE',
          fullName: 'MARIANNE MOORE 瑪麗安・摩爾',
          nameZh: '瑪麗安・摩爾',
          country: 'USA',
          flag: '🇺🇸',
          years: '1887–1972',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SYLLABIC MODERNIST · 音節幾何現代女詩神',
          style: 'PRECISION & BESTIARY',
          accentCol: '#2a9d8f',
          geo: { lat: 40.67, lon: -73.96, placeZh: '紐約布魯克林', birth: 1887, death: 1972 },
          faction: { primary: '美國現代主義', secondary: '普立茲與國家圖書獎得主' },
          bioZh: '美國現代主義詩歌代表人物，曾任《日晷》主編並獲普立茲詩歌獎與美國國家圖書獎。她常戴黑色三角帽與披風穿梭紐約，以精密的音節格律、博物館百科細節與動物寓言著稱；名作〈詩〉（Poetry）那句「在想像的花園裡放置真實的蟾蜍」成為現代詩學經典定義。',
          bio: 'Towering figure of American modernism, Pulitzer and National Book Award winner, and editor of "The Dial." Instantly recognizable in her black tricorn hat and cape, Moore crafted intricate syllabic stanzas teeming with natural history, famously defining poetry as "imaginary gardens with real toads in them."',
          knowledgeZh: '摩爾極愛看棒球比賽（特別是布魯克林道奇隊），甚至應福特汽車邀請替新款車型命名，她提了〈Utopian Turtletop〉等詩意怪名（最後福特選了 Edsel）。',
          knowledge: 'A passionate Brooklyn Dodgers fan, Moore was famously asked by Ford Motor Company in 1955 to suggest names for a new car—proposing "Utopian Turtletop" before Ford settled on Edsel.',
          quote: {
            quoteZh: '呈現供人檢視的／想像的花園，裡面有真實的蟾蜍。',
            quoteEn: 'imaginary gardens with real toads in them.',
            source: 'Poetry (1919)',
            langNote: '英文原作／漢譯'
          },
          moves: {
            light:    { nameZh: '致蒸汽壓路機', name: 'To a Steam Roller', src: 'Observations (1924)', poemZh: '你把一粒粒圓石壓平，卻不知如何像蝴蝶那樣輕盈。', poem: 'The illustration is nothing to you without the application.' },
            heavy:    { nameZh: '穿山甲（The Pangolin）', name: 'The Pangolin', src: 'What Are Years (1941)', poemZh: '另一個穿盔甲的動物——是夜行工匠的精巧造物。', poem: 'Another armoured animal—scale lapping scale with spruce-cone regularity.' },
            special:  { nameZh: '詩（Poetry）', name: 'Poetry', src: 'Poetry (1919)', poemZh: '我也一樣不喜歡它。然而在想像的花園裡，有真實的蟾蜍。', poem: 'I, too, dislike it: there are things that are important beyond all this fiddle.', spType: 'fast_proj', glyph: '園' },
            special2: { nameZh: '紙鸚鵡螺', name: 'The Paper Nautilus', src: 'What Are Years (1941)', poemZh: '為守護那薄如紙殼的卵室，牠以雙臂築起透明的堡壘。', poem: 'Giving her perishable souvenir of hope, a thin glass shell.', spType: 'antiair_pillar', glyph: '螺' },
            super:    { nameZh: '墳墓（A Grave）', name: 'A Grave', src: 'Observations (1924)', poemZh: '人望著大海彷彿在尋覓什麼，然而大海並無義務給你答案。', poem: 'Man looking into the sea, taking the view from those who have as much right to it as you have.', superType: 'global_echo' }
          },
          stage: {
            id: 'marianne_moore_brooklyn',
            name: 'BROOKLYN · GLASS CONSERVATORY',
            nameZh: '布魯克林・植物溫室',
            region: 'americas',
            hasArt: true,
            lore: 'Sunlit Brooklyn botanical glasshouse filled with ferns and stone fountains.',
            loreZh: '紐約布魯克林陽光植物溫室與石砌噴泉。'
          }
        },

        // 11. 穆罕默德·伊克巴爾
        {
          id: 'muhammad_iqbal',
          name: 'MUHAMMAD IQBAL',
          fullName: 'MUHAMMAD IQBAL 穆罕默德・伊克巴爾',
          nameZh: '穆罕默德・伊克巴爾',
          country: 'SOUTH ASIA (LAHORE)',
          flag: '🇵🇰',
          years: '1877–1938',
          region: 'southasia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'POET OF THE EAST · 東方哲學詩聖',
          style: 'KHUDI & COSMIC GHAZAL',
          accentCol: '#06d6a0',
          geo: { lat: 31.55, lon: 74.34, placeZh: '錫亞爾科特・拉合爾', birth: 1877, death: 1938 },
          faction: { primary: '烏爾都與波斯哲理詩', secondary: '東方現代覺醒詩學' },
          bioZh: '南亞最偉大的烏爾都語與波斯語哲學詩人，被尊為「東方詩聖」（Allama Iqbal）。留學劍橋與慕尼黑後，他在《自我的奧秘》（Asrar-e-Khudi）、〈怨訴〉（Shikwa）與《永恆之書》（Javid Nama）中提出核心哲學「自我」（Khudi），呼籲人以行動與創造喚醒內在星辰。',
          bio: 'Preeminent Urdu and Persian philosopher-poet known across South Asia as "Poet of the East" (Allama Iqbal). Educated in Cambridge and Munich, he forged the philosophy of "Khudi" (Selfhood) in "Secrets of the Self," "Shikwa," and "Javid Nama," inspiring spiritual and political awakening.',
          knowledgeZh: '伊克巴爾的童謠祈禱詩〈祈願來到我唇邊〉（Lab Pe Aati Hai Dua）與〈世上最美之邦〉（Sare Jahan se Accha）至今仍在南亞各地學校與音樂會傳唱。',
          knowledge: 'Iqbal’s lyrical poems "Lab Pe Aati Hai Dua" and "Sare Jahan se Accha" remain among the most widely sung verses across South Asian schools and cultural gatherings.',
          quote: {
            quoteZh: '將你的「自我」鍛鍊得如此崇高，以致在每次命運落筆前，上帝都要問你：你想要什麼？',
            quoteEn: 'Elevate your Selfhood so high that before every decree of fate, God Himself asks you: What is your desire?',
            source: 'Bal-e-Jibril (1935)',
            langNote: '烏爾都語原作／漢譯・英譯'
          },
          moves: {
            light:    { nameZh: '祈願來到我唇邊', name: 'Lab Pe Aati Hai Dua', src: 'Bang-e-Dra (1924)', poemZh: '願我生命化作一盞明燈，照亮世間所有黑暗。', poem: 'May my life be like a candle, illuminating the darkness of the world.' },
            heavy:    { nameZh: '世上最美之邦', name: 'Sare Jahan se Accha', src: 'Tarana-e-Hind (1904)', poemZh: '這片山河勝過世間萬邦，我們是這座花園裡的夜鶯。', poem: 'Better than the entire world is our homeland; we are its nightingales.' },
            special:  { nameZh: '怨訴（Shikwa）', name: 'Shikwa', src: 'Bang-e-Dra (1924)', poemZh: '我為何不敢開口向命運與蒼穹發問？', poem: 'Why should I stay silent when my heart burns with questions for heaven?', spType: 'fast_proj', glyph: '問' },
            special2: { nameZh: '加百列之翼', name: 'Bal-e-Jibril', src: 'Bal-e-Jibril (1935)', poemZh: '在群星之外仍有其他世界，愛之試煉遠未終結。', poem: 'Beyond the stars there are still other worlds; love’s trials are not yet over.', spType: 'antiair_pillar', glyph: '翼' },
            super:    { nameZh: '自我的奧秘（Asrar-e-Khudi）', name: 'Asrar-e-Khudi', src: 'Asrar-e-Khudi (1915)', poemZh: '醒來吧，以自我之光點燃無窮宇宙！', poem: 'Awaken Khudi—ignite the cosmos with the fire of selfhood!', superType: 'iqbal_khudi_crescent' }
          },
          stage: {
            id: 'muhammad_iqbal_lahore',
            name: 'LAHORE · SHALIMAR MOONLIGHT',
            nameZh: '拉合爾・沙利馬爾星夜',
            region: 'southasia',
            hasArt: true,
            lore: 'Lahore Mughal marble terrace under a glowing crescent moon and reflecting fountains.',
            loreZh: '拉合爾莫臥兒大理石花園與新月倒影池。'
          }
        },

        // 12. 奧科特·普比泰克
        {
          id: 'okot_pbitek',
          name: "OKOT P'BITEK",
          fullName: "OKOT P'BITEK 奧科特・普比泰克",
          nameZh: "奧科特・普比泰克",
          country: 'UGANDA',
          flag: '🇺🇬',
          years: '1931–1982',
          region: 'africa',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'EAST AFRICAN ACHOLI BARD · 東非阿喬利歌行詩人',
          style: 'ORAL DRAMATIC MONOLOGUE',
          accentCol: '#d97706',
          geo: { lat: 2.77, lon: 32.29, placeZh: '古盧（烏干達）', birth: 1931, death: 1982 },
          faction: { primary: '東非現代詩', secondary: '阿喬利口傳史詩復興' },
          bioZh: '烏干達最具開創性的現代詩人、人類學家與文化學者，生於古盧阿喬利族（Acholi）。1966 年他先以母語阿喬利語寫成再自譯成英語的長篇戲劇獨白詩《拉維諾之歌》（Song of Lawino），以犀利幽默而深情的非洲農村女性聲音批判盲目西化，轟動整個非洲文壇。',
          bio: 'Pioneering Ugandan poet and anthropologist of the Acholi people. Composed first in Acholi and self-translated into English in 1966, his breakthrough dramatic monologue "Song of Lawino" challenged uncritical colonial mimicry with unforgettable humour, oral cadence, and cultural pride.',
          knowledgeZh: '普比泰克年輕時曾是烏干達國家足球隊員，代表國家赴英比賽，後來將東非口頭歌謠節奏帶進現代世界文學。',
          knowledge: 'Before becoming a towering literary voice, Okot p’Bitek toured England as a member of Uganda’s national football team, later bringing Acholi oral song rhythms into world poetry.',
          quote: {
            quoteZh: '聽我說，我的丈夫，聽我說吧，你不要看不起阿喬利的歌聲。',
            quoteEn: 'Listen, Ocol, my old friend, the ways of your ancestors are good.',
            source: 'Song of Lawino (1966)',
            langNote: '阿喬利語／英文自譯・漢譯'
          },
          moves: {
            light:    { nameZh: '我愛的號角', name: 'Horn of My Love', src: 'Horn of My Love (1974)', poemZh: '吹響我心愛的號角，讓草原的鼓聲穿過黑夜。', poem: 'Sound the horn of my love across the savannah night.' },
            heavy:    { nameZh: '囚徒之歌', name: 'Song of a Prisoner', src: 'Two Songs (1971)', poemZh: '誰把我的歌聲鎖在石牆後面？風依然自由穿梭。', poem: 'Who locked my songs behind stone walls? The wind still travels free.' },
            special:  { nameZh: '奧科爾之歌', name: 'Song of Ocol', src: 'Song of Ocol (1970)', poemZh: '在古老與現代的激烈交鋒中，土地仍在發問。', poem: 'Between tradition and modernity, the soil raises its sharp reply.', spType: 'fast_proj', glyph: '角' },
            special2: { nameZh: '野兔與犀鳥', name: 'Hare and Hornbill', src: 'Hare and Hornbill (1978)', poemZh: '阿喬利篝火旁的寓言，在笑聲中刺穿傲慢。', poem: 'Fables around the Acholi fire pierce arrogance with laughter.', spType: 'antiair_pillar', glyph: '火' },
            super:    { nameZh: '拉維諾之歌（Song of Lawino）', name: 'Song of Lawino', src: 'Song of Lawino (1966)', poemZh: '不要連根拔起我們家園的南瓜！祖先的道路依然堅實。', poem: 'The pumpkin in the old homestead must not be uprooted!', superType: 'global_echo' }
          },
          stage: {
            id: 'okot_pbitek_acholi',
            name: 'GULU ACHOLI · SAVANNAH SUNSET',
            nameZh: '古盧阿喬利・草原落日',
            region: 'africa',
            hasArt: true,
            lore: 'Golden Acholi savannah at sunset with acacia trees and warm evening campfire.',
            loreZh: '烏干達古盧金黃草原落日、金合歡樹與暮色篝火。'
          }
        }
      ]
    });
  }
})();
