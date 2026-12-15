/* ============================================================================
   THE KING OF POETS — ROAD TO 700 EXPANSION PACK B02 (612 POETS)
   新增 12 位中外古今殿堂級詩人（初唐四傑、兩宋晏詞、諾獎星光；免改 data.js 與 engine.js）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬大絕與必殺特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 唐寅大絕：桃花庵歌・醉墨千瓣（粉櫻桃花與水墨旋風）
    window.KOP_VFX.registerSuper('tang_yin_peach_storm', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#f472b6', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'swarm', x: f.x + dir * (36 + k * 32), y: 220 + (k % 4) * 68,
            vx: (620 + k * 32) * dir, vy: (k % 2 ? 1 : -1) * 40,
            dmg: 5, r: 20, color: k % 2 ? '#f472b6' : '#fef08a', glyph: '桃', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(17, -430);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(244, 114, 182, ${0.30 * p})`);
        grad.addColorStop(1, `rgba(254, 240, 138, ${0.14 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 倉央嘉措大絕：不負如來不負卿（雪域滿月銀輝光輪）
    window.KOP_VFX.registerSuper('tsangyang_lhasa_moon', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#fbbf24', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (38 + k * 34), y: 215 + (k % 4) * 70,
            vx: (635 + k * 28) * dir, vy: (k % 2 ? 15 : -15),
            dmg: 5, r: 19, color: k % 2 ? '#fbbf24' : '#e0f2fe', glyph: '月', owner: f, life: 2.0, spin: 18, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W }) {
        ctx.strokeStyle = `rgba(224, 242, 254, ${0.85 * p})`;
        ctx.lineWidth = 5 * p;
        ctx.beginPath();
        ctx.arc(W * 0.5, 225, 92 + Math.sin(superFX.t * 5) * 14, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    // 奈莉·薩克斯大絕：蝴蝶星塵・灰燼重生（北歐星夜金蝶光瀑）
    window.KOP_VFX.registerSuper('sachs_golden_butterflies', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#fde047', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'swarm', x: f.x + dir * (34 + k * 32), y: 225 + (k % 4) * 68,
            vx: (610 + k * 30) * dir, vy: (k % 2 ? 1 : -1) * 36,
            dmg: 5, r: 19, color: k % 2 ? '#fde047' : '#818cf8', glyph: '蝶', owner: f, life: 2.1, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createRadialGradient(W * 0.5, 240, 20, W * 0.5, 240, 240);
        grad.addColorStop(0, `rgba(253, 224, 71, ${0.36 * p})`);
        grad.addColorStop(1, `rgba(129, 140, 248, ${0.12 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 100, W, FLOOR - 100);
      }
    });

    // 紀廉專屬必殺：松戈鼓韻三連拍（古巴節奏金波）
    window.KOP_VFX.registerSpecial('guillen_songo_rhythm', ({ base, f, m, projectiles, spawnPopup }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#fb923c', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'prism', x: f.x + f.facing * (44 + idx * 18), y: f.y - 108 + k * 26,
              vx: (625 + idx * 30) * f.facing, vy: k * 18,
              dmg: Math.ceil(m.dmg * 0.45), r: 18, color: idx === 1 ? '#fde047' : '#fb923c',
              glyph: m.glyph || '鼓', owner: f, life: 1.75, spin: 18, moveObj: m
            });
          });
        }
      })
    );
  }

  // ── 12 位中外古今殿堂級詩人資料（Road to 700 · Batch 02）────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      packId: 'road700-b02',
      enabled: true,
      poets: [
        // 1. 駱賓王
        {
          id: 'luo_binwang',
          name: 'LUO BINWANG',
          fullName: 'LUO BINWANG 駱賓王',
          nameZh: '駱賓王',
          country: 'CHINA (EARLY TANG)',
          flag: '🇨🇳',
          years: 'c. 619–684',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'EARLY TANG PRODIGY · 初唐四傑檄文劍筆',
          style: 'EARLY TANG SEVEN-SYLLABLE BALLAD',
          accentCol: '#2563eb',
          geo: { lat: 29.31, lon: 120.07, placeZh: '義烏（浙江）・長安', birth: 619, death: 684 },
          faction: { primary: '初唐四傑', secondary: '唐詩革新先驅' },
          bioZh: '字觀光，浙江義烏人，與王勃、楊炯、盧照鄰並稱「初唐四傑」。七歲即賦〈詠鵝〉傳誦千年，長於氣勢磅礴的七言歌行〈帝京篇〉與淒清高潔的〈在獄詠蟬〉。起兵反武則天時所作〈代李敬業傳檄天下文〉令武則天亦歎「宰相之過也」。',
          bio: 'One of the Four Paragons of the Early Tang, Luo Binwang composed the famous "Ode to the Goose" at age seven and later forged sweeping ballads and his legendary anti-Wu Zetian proclamation, admired even by the Empress herself.',
          knowledgeZh: '相傳武則天讀到駱賓王〈討武曌檄〉中「一抔之土未乾，六尺之孤何託」時大驚失色，連聲責問宰相為何讓此等奇才流落民間。',
          knowledge: 'Empress Wu Zetian was reportedly so stunned by the eloquence of Luo Binwang’s rebel manifesto that she rebuked her ministers for letting such talent go unemployed.',
          quote: {
            quoteZh: '露重飛難進，風多響易沉。無人信高潔，誰為表予心？',
            quoteEn: 'Heavy dew hinders my flight; strong winds drown my voice. No one trusts my purity—who will speak for my heart?',
            source: '〈在獄詠蟬〉',
            langNote: '初唐五言律詩經典'
          },
          moves: {
            light:    { nameZh: '詠鵝・白毛浮綠水', name: 'Ode to the White Goose', src: '〈詠鵝〉', poemZh: '白毛浮綠水，紅掌撥清波。', poem: 'White feathers float on emerald water; red webbed feet stir clear ripples.' },
            heavy:    { nameZh: '易水送別・壯士悲風', name: 'Parting at Yi River', src: '〈於易水送人〉', poemZh: '此地別燕丹，壯士髮衝冠。昔時人已沒，今日水猶寒。', poem: 'Here the hero parted from Prince Dan—the river remains cold today.' },
            special:  { nameZh: '在獄詠蟬・秋露清聲', name: 'Cicada in Prison', src: '〈在獄詠蟬〉', poemZh: '西陸蟬聲唱，南冠客思深。', poem: 'Autumn cicadas sing in the west as the captive’s thoughts run deep.', spType: 'fast_proj', glyph: '蟬' },
            special2: { nameZh: '帝京篇・雲霞長歌', name: 'Ballad of the Imperial Capital', src: '〈帝京篇〉', poemZh: '山河千里國，城闕九重門。', poem: 'A realm of mountains and rivers stretching a thousand miles.', spType: 'antiair_pillar', glyph: '檄' },
            super:    { nameZh: '討武曌檄・劍筆震九州', name: 'Proclamation Shaking the Empire', src: '〈代李敬業傳檄天下文〉', poemZh: '試看今日之域中，竟是誰家之天下！', poem: 'Look across the realm today—whose empire shall this be!', superType: 'global_echo' }
          },
          stage: {
            id: 'luo_binwang_yiwu_moon',
            name: 'YIWU · AUTUMN MOON GOOSE STREAM',
            nameZh: '義烏・秋蟬白鵝月溪臺',
            region: 'china',
            hasArt: true,
            lore: 'Moonlit Early Tang riverside pavilion in Yiwu with white geese gliding across silver autumn waters.',
            loreZh: '浙江義烏初唐月夜溪亭、清波白鵝與秋柳蟬聲。'
          }
        },

        // 2. 晏殊
        {
          id: 'yan_shu',
          name: 'YAN SHU',
          fullName: 'YAN SHU 晏殊',
          nameZh: '晏殊',
          country: 'CHINA (NORTHERN SONG)',
          flag: '🇨🇳',
          years: '991–1055',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'CHANCELLOR OF CI · 北宋太平宰相詞宗',
          style: 'REFINED NORTHERN SONG XIAOLING',
          accentCol: '#9d174d',
          geo: { lat: 27.95, lon: 116.36, placeZh: '臨川（江西）・汴京', birth: 991, death: 1055 },
          faction: { primary: '宋代婉約詞派', secondary: '北宋小令宗師' },
          bioZh: '字同叔，江西臨川人，十四歲以神童賜同進士出身，官至北宋宰相，提拔范仲淹、歐陽修等一代名臣。其《珠玉詞》雍容閒雅、溫潤含蓄，〈浣溪沙〉「無可奈何花落去，似曾相識燕歸來」為千古傳誦之名對。',
          bio: 'A child prodigy who rose to Prime Minister of the Northern Song and mentored Fan Zhongyan and Ouyang Xiu, Yan Shu crafted poised, luminous xiaoling lyrics—above all the unforgettable couplet on falling blossoms and returning swallows.',
          knowledgeZh: '王國維《人間詞話》將晏殊〈蝶戀花〉中「昨夜西風凋碧樹，獨上高樓，望盡天涯路」列為古今成大事業、大學問之「第一境界」。',
          knowledge: 'Critic Wang Guowei chose Yan Shu’s lines—"Ascending the high tower alone to gaze to the ends of the earth"—as the First Realm of great artistic achievement.',
          quote: {
            quoteZh: '無可奈何花落去，似曾相識燕歸來。',
            quoteEn: 'Helplessly the blossoms fall away; familiarly the swallows return.',
            source: '〈浣溪沙·一曲新詞酒一杯〉',
            langNote: '北宋《珠玉詞》'
          },
          moves: {
            light:    { nameZh: '一曲新詞酒一杯', name: 'New Lyric & Cup of Wine', src: '〈浣溪沙〉', poemZh: '一曲新詞酒一杯，去年天氣舊亭台。', poem: 'A new lyric, a cup of wine—last year’s weather in the old pavilion.' },
            heavy:    { nameZh: '獨上高樓・望盡天涯路', name: 'Gazing to the Horizon', src: '〈蝶戀花〉', poemZh: '昨夜西風凋碧樹，獨上高樓，望盡天涯路。', poem: 'Last night’s west wind stripped the green trees; alone on the high tower I scan the horizon.' },
            special:  { nameZh: '落花歸燕雙影', name: 'Falling Blossoms, Returning Swallows', src: '〈浣溪沙〉', poemZh: '無可奈何花落去，似曾相識燕歸來。', poem: 'Helplessly the flowers fall; familiarly the swallows come home.', spType: 'fast_proj', glyph: '燕' },
            special2: { nameZh: '清商秋風破', name: 'Autumn West Wind Pillar', src: '〈蝶戀花〉', poemZh: '欲寄彩箋兼尺素，山長水闊知何處？', poem: 'Where can I send this painted letter across endless mountains and rivers?', spType: 'antiair_pillar', glyph: '珠' },
            super:    { nameZh: '珠玉詞・小園香徑獨徘徊', name: 'Pearls & Jade of Song Ci', src: '〈浣溪沙〉〈蝶戀花〉', poemZh: '無可奈何花落去，似曾相識燕歸來，小園香徑獨徘徊！', poem: 'Blossoms drift, swallows return—timeless poise echoing through the fragrant garden!', superType: 'global_echo' }
          },
          stage: {
            id: 'yan_shu_swallow_courtyard',
            name: 'BIANJING · SWALLOW & BLOSSOM COURTYARD',
            nameZh: '汴京・落花歸燕相府庭',
            region: 'china',
            hasArt: true,
            lore: 'Moonlit Northern Song chancellor’s courtyard garden where petals drift and swallows skim the pond.',
            loreZh: '北宋汴京宰相府春暮月庭，粉瓣飄落、燕影穿廊與靜謐荷池。'
          }
        },

        // 3. 唐寅
        {
          id: 'tang_yin',
          name: 'TANG YIN',
          fullName: 'TANG YIN 唐寅',
          nameZh: '唐寅',
          country: 'CHINA (MING DYNASTY)',
          flag: '🇨🇳',
          years: '1470–1524',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'JIANGNAN GENIUS · 江南第一風流才子',
          style: 'MING FREE-SPIRITED VERSE',
          accentCol: '#ec4899',
          geo: { lat: 31.30, lon: 120.58, placeZh: '蘇州・桃花塢（江蘇）', birth: 1470, death: 1524 },
          faction: { primary: '明代吳門四才子', secondary: '詩書畫三絕' },
          bioZh: '字伯虎，號六如居士，明代「吳門四才子」與「明四家」之首。早年高中南京解元，遭科場案牽連後絕意仕途，築室蘇州桃花塢，賣畫沽酒、嘯傲紅塵。〈桃花庵歌〉「別人笑我太瘋癲，我笑他人看不穿」狂放通透，家喻戶曉。',
          bio: 'Known as Tang Bohu, the foremost genius of Ming-dynasty Suzhou in poetry, painting, and calligraphy. After an exam scandal ended his official career, he retreated to Peach Blossom Cottage, penning the beloved defiant anthem "Song of Peach Blossom Cottage."',
          knowledgeZh: '唐寅晚年自印「江南第一風流才子」朱文印章，其〈桃花庵歌〉全詩不用晦澀典故，卻字字瀟灑如畫，成為明代傳唱度最高的名篇。',
          knowledge: 'Tang Yin famously carved a seal proclaiming himself "First Free-Spirited Talent of Jiangnan," and his "Song of Peach Blossom Cottage" remains Ming poetry’s most quoted work.',
          quote: {
            quoteZh: '別人笑我太瘋癲，我笑他人看不穿。',
            quoteEn: 'Others laugh that I am too mad; I laugh that they cannot see through the world.',
            source: '〈桃花庵歌〉',
            langNote: '明代吳門才子名篇'
          },
          moves: {
            light:    { nameZh: '酒醒只在花前坐', name: 'Sober Before the Blossoms', src: '〈桃花庵歌〉', poemZh: '酒醒只在花前坐，酒醉還來花下眠。', poem: 'Sober, I sit before the blossoms; drunk, I sleep beneath their shade.' },
            heavy:    { nameZh: '丹青狂草掃千軍', name: 'Drunken Brushstroke Sweep', src: '〈言志〉', poemZh: '不煉金丹不坐禪，不為商賈不耕田，閒來寫幅丹青賣。', poem: 'Neither alchemist nor merchant—at leisure I paint scrolls to buy my wine.' },
            special:  { nameZh: '桃花仙人種桃樹', name: 'Peach Blossom Immortal', src: '〈桃花庵歌〉', poemZh: '桃花塢裡桃花庵，桃花庵下桃花仙。', poem: 'In Peach Blossom Valley stands the cottage of the Peach Blossom Immortal.', spType: 'fast_proj', glyph: '桃' },
            special2: { nameZh: '半醒半醉日復日', name: 'Half-Drunk Ink Pillar', src: '〈桃花庵歌〉', poemZh: '半醒半醉日復日，花落花開年復年。', poem: 'Half-sober, half-drunk day after day; blossoms fall and bloom year after year.', spType: 'antiair_pillar', glyph: '醉' },
            super:    { nameZh: '桃花庵歌・醉墨千瓣', name: 'Song of Peach Blossom Cottage', src: '〈桃花庵歌〉', poemZh: '別人笑我太瘋癲，我笑他人看不穿——不見五陵豪傑墓，無花無酒鋤作田！', poem: 'They call me mad, I laugh at their blindness—blossoms and ink sweep the stage!', superType: 'tang_yin_peach_storm' }
          },
          stage: {
            id: 'tang_yin_peach_blossom_cottage',
            name: 'SUZHOU · PEACH BLOSSOM COTTAGE',
            nameZh: '姑蘇・桃花庵酒醒春園',
            region: 'china',
            hasArt: true,
            lore: 'Suzhou spring courtyard of Peach Blossom Cottage framed by blooming peach trees and a wine table.',
            loreZh: '明代蘇州桃花塢粉牆黛瓦、滿園灼灼桃花、小橋流水與石桌酒壺。'
          }
        },

        // 4. 倉央嘉措
        {
          id: 'tsangyang_gyatso',
          name: 'TSANGYANG GYATSO',
          fullName: 'TSANGYANG GYATSO 倉央嘉措',
          nameZh: '倉央嘉措',
          country: 'TIBET / CHINA',
          flag: '🇨🇳',
          years: '1683–1706',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'HIMALAYAN LYRICIST · 雪域傳奇情歌詩魂',
          style: 'TIBETAN GUR / FOLK LYRIC',
          accentCol: '#d97706',
          geo: { lat: 29.65, lon: 91.12, placeZh: '門隅・拉薩（西藏）', birth: 1683, death: 1706 },
          faction: { primary: '藏族古典詩歌', secondary: '高原抒情詩魂' },
          bioZh: '藏族文學史上最具傳奇色彩的抒情詩人，留下數十首清澈真摯的藏語民歌體「道歌」（《倉央嘉措情歌》）。其詩融雪山、明月、白鶴與人間深情於一爐，曾緘漢譯「曾慮多情損梵行，入山又恐別傾城。世間安得兩全法，不負如來不負卿」傳誦整個華文世界。',
          bio: 'The legendary Tibetan lyric poet whose luminous folk-style love songs weave Himalayan moonlight, white cranes, and heartfelt longing into some of the most cherished verses across Tibetan and Chinese literature.',
          knowledgeZh: '倉央嘉措名作〈潔白的仙鶴〉寫道「潔白的仙鶴，請把雙翅借給我，不飛遙遠的地方，只到理塘轉一轉就回」，成為藏族詩歌最動人的意象。',
          knowledge: 'His famous poem asking a white crane to lend its wings just to circle Litang and return is one of Tibetan poetry’s most beloved images.',
          quote: {
            quoteZh: '世間安得兩全法，不負如來不負卿。',
            quoteEn: 'Where in this world is there a way to keep both—betraying neither the Buddha nor you?',
            source: '《倉央嘉措情歌》（曾緘譯）',
            langNote: '藏族古典抒情詩'
          },
          moves: {
            light:    { nameZh: '東山頂上・皎潔明月', name: 'Moon Over the Eastern Peak', src: '《倉央嘉措情歌》', poemZh: '在那東方山頂，升起潔白的月亮。', poem: 'Above the eastern mountain peak rises the pure white moon.' },
            heavy:    { nameZh: '雪域經幡掌', name: 'Himalayan Prayer-Flag Palm', src: '《倉央嘉措情歌》', poemZh: '雪山清風拂過高原石臺，帶走無盡思念。', poem: 'Highland winds sweep prayer flags across the snow peaks.' },
            special:  { nameZh: '潔白的仙鶴', name: 'Lend Me Your Wings, White Crane', src: '《倉央嘉措情歌》', poemZh: '潔白的仙鶴，請把雙翅借給我，只到理塘轉一轉就回。', poem: 'White crane, lend me your wings—just to circle Litang and return.', spType: 'fast_proj', glyph: '鶴' },
            special2: { nameZh: '高原雪蓮光柱', name: 'Snow Lotus Moonbeam', src: '《倉央嘉措情歌》', poemZh: '拉薩夜月澄明如鏡，照徹雪域人間。', poem: 'Lhasa’s full moon shines clear as a mirror over the snowland.', spType: 'antiair_pillar', glyph: '雪' },
            super:    { nameZh: '不負如來不負卿・雪月長歌', name: 'Neither Buddha Nor Beloved', src: '《倉央嘉措情歌》', poemZh: '曾慮多情損梵行，入山又恐別傾城——世間安得兩全法，不負如來不負卿！', poem: 'Beneath the colossal Himalayan moon, devotion and longing shine as one!', superType: 'tsangyang_lhasa_moon' }
          },
          stage: {
            id: 'tsangyang_gyatso_lhasa_moon',
            name: 'LHASA · HIMALAYAN FULL MOON TERRACE',
            nameZh: '拉薩・瑪吉阿米雪月高臺',
            region: 'china',
            hasArt: true,
            lore: 'Highland stone terrace in Lhasa beneath a colossal silver moon and fluttering prayer flags.',
            loreZh: '西藏拉薩雪山明月高臺、五彩風馬經幡與紅白宮牆剪影。'
          }
        },

        // 5. 林振強
        {
          id: 'richard_lam',
          name: 'RICHARD LAM',
          fullName: 'RICHARD LAM 林振強',
          nameZh: '林振強',
          country: 'HONG KONG',
          flag: '🇭🇰',
          years: '1947–2003',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'HK WITTY LYRICIST · 香港鬼才洋蔥頭詞宗',
          style: 'CANTOPOP IMAGIST & WITTY LYRIC',
          accentCol: '#06b6d4',
          geo: { lat: 22.30, lon: 114.17, placeZh: '香港・尖沙咀', birth: 1947, death: 2003 },
          faction: { primary: '香港文學與詞壇', secondary: '粵語流行詞宗' },
          bioZh: '香港八、九十年代最具創意與魔力的「鬼才」填詞人、專欄作家及漫畫家（筆下「洋蔥頭」深入民心）。他既能寫出〈每天愛你多一些〉、〈千千闋歌〉、〈空凳〉的極致深情，又能以奇想幽默創作〈壞女孩〉、〈傻女〉與〈追憶〉，詞風靈動多變。',
          bio: 'Hong Kong’s beloved "maverick genius" lyricist and cartoonist of the 1980s–90s Cantopop golden age. Richard Lam mastered both aching tenderness ("Loving You More Each Day," "Empty Stool") and playful urban surrealism.',
          knowledgeZh: '林振強憑〈空凳〉以一張木凳懷念亡父，全篇不著一個「哭」字卻催人淚下，被譽為香港粵語詞壇最純粹的散文詩級傑作之一。',
          knowledge: 'His lyric "Empty Stool" (Hung Dang), mourning his father through the image of an empty wooden chair, is hailed as one of Cantopop’s purest poetic achievements.',
          quote: {
            quoteZh: '每過一天，每一天，這醉者，便愛你多些，再多些。',
            quoteEn: 'With every passing day, this enchanted heart loves you a little more, and more again.',
            source: '〈每天愛你多一些〉',
            langNote: '香港粵語流行詞經典'
          },
          moves: {
            light:    { nameZh: '洋蔥頭妙筆', name: 'Onion-Head Cartoon Flick', src: '《洋蔥頭》專欄', poemZh: '用最鬼馬的幽默，拆解城市霓虹下的喜怒哀樂。', poem: 'Playful Hong Kong wit cutting through neon-lit city nights.' },
            heavy:    { nameZh: '空凳・木椅無聲', name: 'The Empty Stool', src: '〈空凳〉', poemZh: '一張凳，仍舊擺於舊角落，靜聽往昔笑聲。', poem: 'An empty wooden stool standing quietly where laughter once lived.' },
            special:  { nameZh: '千千闋歌・夜星飛箋', name: 'Ten Thousand Songs', src: '〈千千闋歌〉', poemZh: '徐徐回望，曾屬於彼此的晚上，紅紅仍是你贈我的心中豔陽。', poem: 'Looking back gently at nights we shared, glowing like a crimson sun.', spType: 'fast_proj', glyph: '歌' },
            special2: { nameZh: '追憶・童真旋轉', name: 'Spinning Memories', src: '〈追憶〉', poemZh: '童年在那日照裡旋轉，歲月如膠片流光。', poem: 'Childhood spinning in sunlit memory like golden film reels.', spType: 'antiair_pillar', glyph: '憶' },
            super:    { nameZh: '每天愛你多一些・香江金曲夜', name: 'Loving You More Each Day', src: '〈每天愛你多一些〉〈千千闋歌〉', poemZh: '來日縱是千千闋歌，飄於遠方我路上——每天愛你多一些！', poem: 'Though ten thousand songs drift down the road ahead, love grows deeper every day!', superType: 'global_echo' }
          },
          stage: {
            id: 'richard_lam_tst_neon_street',
            name: 'TSIM SHA TSUI · 1980S NEON RECORD STREET',
            nameZh: '尖沙咀・八十年代霓虹唱片街',
            region: 'china',
            hasArt: true,
            lore: 'Rain-slicked 1980s Hong Kong street glowing with retro neon lights and a vintage vinyl shop.',
            loreZh: '八十年代香港尖沙咀微雨霓虹夜街、懷舊黑膠唱片舖與紅的剪影。'
          }
        },

        // 6. 紀貫之
        {
          id: 'ki_no_tsurayuki',
          name: 'KI NO TSURAYUKI',
          fullName: 'KI NO TSURAYUKI 紀貫之',
          nameZh: '紀貫之',
          country: 'JAPAN',
          flag: '🇯🇵',
          years: 'c. 872–945',
          region: 'asia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'FATHER OF KANA POETICS · 古今和歌假名序宗師',
          style: 'HEIAN IMPERIAL WAKA',
          accentCol: '#6366f1',
          geo: { lat: 35.01, lon: 135.77, placeZh: '平安京（京都）・土佐', birth: 872, death: 945 },
          faction: { primary: '日本和歌經典', secondary: '平安王朝文學' },
          bioZh: '日本平安時代最舉足輕重的和歌宗師與散文先驅，奉敕主編第一部敕撰和歌集《古今和歌集》，並撰寫日本詩學開山宣言〈假名序〉（「大和歌以人心為種子，化作萬千言葉」）。其《土佐日記》更開創日本假名日記文學傳統。',
          bio: 'Chief compiler of Japan’s first imperial poetry anthology, the "Kokin Wakashu," and author of its landmark Kana Preface declaring that poetry springs from the human heart into myriad leaves of words. His "Tosa Diary" pioneered vernacular Japanese prose.',
          knowledgeZh: '紀貫之在《古今和歌集》〈假名序〉開篇名句「やまとうたは、人の心を種として、万の言の葉とぞなれりける」，至今仍是日本文學史最著名的詩論開端。',
          knowledge: 'Tsurayuki’s opening manifesto—"Japanese poetry takes the human heart as its seed and blossoms into ten thousand leaves of words"—anchors Japanese literary theory.',
          quote: {
            quoteZh: '大和之歌，以人心為種子，化作萬千言葉。',
            quoteEn: 'Japanese poetry takes the human heart as its seed, blossoming into myriad leaves of words.',
            source: '《古今和歌集・假名序》',
            langNote: '日本平安時代和歌詩論'
          },
          moves: {
            light:    { nameZh: '人心為種・櫻瓣扇', name: 'Seed of the Human Heart', src: '《古今和歌集》', poemZh: '人心為種，化作萬千言葉隨春風起舞。', poem: 'From the seed of the human heart spring ten thousand leaves of words.' },
            heavy:    { nameZh: '梅香猶在・故園花影', name: 'Plum Fragrance Remains', src: '《小倉百人一首》', poemZh: '人心難測不可知，唯有故鄉梅花香如舊。', poem: 'Human hearts are hard to fathom, yet the old village plum blossoms smell the same.' },
            special:  { nameZh: '曲水落櫻流光', name: 'Floating Sakura Stream', src: '《古今和歌集》', poemZh: '落櫻逐水而去，春色化作流光短歌。', poem: 'Cherry petals drift down the palace stream as waka lines take flight.', spType: 'fast_proj', glyph: '櫻' },
            special2: { nameZh: '土佐歸舟月潮', name: 'Tosa Diary Moonlit Tide', src: '《土佐日記》', poemZh: '自土佐乘舟歸京，波光月色盡入假名筆端。', poem: 'Sailing home from Tosa beneath the moon, every ripple turned to verse.', spType: 'antiair_pillar', glyph: '序' },
            super:    { nameZh: '古今和歌・萬千言葉盛開', name: 'Kokinshu: Myriad Leaves of Words', src: '《古今和歌集・假名序》', poemZh: '不動天地、感鬼神、和男女之心——萬千言葉於平安京夜空綻放！', poem: 'Moving heaven and earth without force—ten thousand poetic words bloom across Kyoto!', superType: 'global_echo' }
          },
          stage: {
            id: 'tsurayuki_heian_sakura_stream',
            name: 'HEIAN-KYO · SAKURA POETRY STREAM',
            nameZh: '平安京・古今曲水櫻花庭',
            region: 'asia',
            hasArt: true,
            lore: 'Aristocratic Heian Kyoto palace garden with a winding cherry-blossom stream and vermilion bridge.',
            loreZh: '平安京皇宮曲水櫻花夜庭、朱紅木橋、紙燈與落櫻流水。'
          }
        },

        // 7. 奈莉·薩克斯
        {
          id: 'nelly_sachs',
          name: 'NELLY SACHS',
          fullName: 'NELLY SACHS 奈莉·薩克斯',
          nameZh: '奈莉·薩克斯',
          country: 'GERMANY / SWEDEN',
          flag: '🇸🇪',
          years: '1891–1970',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'NOBEL STARLIGHT POET · 1966 諾獎金蝶詩魂',
          style: 'GERMAN METAPHYSICAL ELEGY',
          accentCol: '#eab308',
          geo: { lat: 59.33, lon: 18.07, placeZh: '柏林（德國）・斯德哥爾摩（瑞典）', birth: 1891, death: 1970 },
          faction: { primary: '諾貝爾文學獎得主', secondary: '德語戰後現代詩' },
          bioZh: '1966 年諾貝爾文學獎得主，出生於柏林猶太家庭，1940 年在瑞典作家塞爾瑪·拉格洛夫協助下流亡斯德哥爾摩。她以極致純淨、充滿神秘光輝的德語詩句為苦難作見證，並與保羅·策蘭結下深厚詩誼，〈蝴蝶〉與《在死亡的寓所》感人至深。',
          bio: 'Co-winner of the 1966 Nobel Prize in Literature, Berlin-born Nelly Sachs escaped to Stockholm in 1940 and forged incandescent German lyrics of grief, memory, and spiritual transfiguration, celebrated in poems like "Butterfly."',
          knowledgeZh: '奈莉·薩克斯與保羅·策蘭長年書信往來，彼此稱對方為「靈魂的姊弟」，兩人共同重塑了戰後德語詩歌的良知與美學高度。',
          knowledge: 'Nelly Sachs shared a profound lifelong poetic correspondence with Paul Celan, together reshaping postwar German lyric poetry.',
          quote: {
            quoteZh: '多麼美麗的遠方，繪在你的雙翼之上！',
            quoteEn: 'What lovely otherworld is painted in your dust!',
            source: '〈蝴蝶 Schmetterling〉',
            langNote: '德語原詩／1966 諾獎'
          },
          moves: {
            light:    { nameZh: '星塵微光', name: 'Stardust Ember', src: '《星蝕》', poemZh: '在黑夜的邊緣，點燃一粒不滅的星火。', poem: 'At the edge of night, a single inextinguishable spark awakens.' },
            heavy:    { nameZh: '沙漏的記憶', name: 'Memory of the Hourglass', src: '《在死亡的寓所》', poemZh: '流沙記住每一個消逝的名字，化為無聲詩行。', poem: 'The sand remembers every lost name and turns it into silent verse.' },
            special:  { nameZh: '蝴蝶雙翼之遠方', name: 'Wings of the Butterfly', src: '〈蝴蝶〉', poemZh: '多麼美麗的遠方，繪在你的雙翼之上！', poem: 'What lovely otherworld is painted upon your golden dust!', spType: 'fast_proj', glyph: '蝶' },
            special2: { nameZh: '北歐極光守夜', name: 'Stockholm Aurora Vigil', src: '《逃亡與蛻變》', poemZh: '流亡者的夜空下，極光如祈禱升起。', poem: 'Above the exile’s harbor, aurora rises like a quiet prayer.', spType: 'antiair_pillar', glyph: '星' },
            super:    { nameZh: '蝴蝶星塵・灰燼重生', name: 'Butterfly Stardust & Rebirth', src: '〈蝴蝶〉《逃亡與蛻變》', poemZh: '從灰燼與黑夜中振翅，金蝶星塵照亮整個北歐夜空！', poem: 'Rising from night and ash, golden butterflies illuminate the Nordic sky!', superType: 'sachs_golden_butterflies' }
          },
          stage: {
            id: 'sachs_stockholm_starlight',
            name: 'STOCKHOLM · AURORA BUTTERFLY QUAY',
            nameZh: '斯德哥爾摩・星塵金蝶北歐海堤',
            region: 'europe',
            hasArt: true,
            lore: 'Starlit Stockholm granite quay beneath soft emerald aurora and drifting golden butterflies.',
            loreZh: '瑞典斯德哥爾摩星夜花崗岩海堤、極光微暈與翩飛金蝶。'
          }
        },

        // 8. 喬蘇埃·卡爾杜奇
        {
          id: 'giosue_carducci',
          name: 'GIOSUÈ CARDUCCI',
          fullName: 'GIOSUÈ CARDUCCI 喬蘇埃·卡爾杜奇',
          nameZh: '喬蘇埃·卡爾杜奇',
          country: 'ITALY',
          flag: '🇮🇹',
          years: '1835–1907',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'ITALY’S FIRST NOBEL POET · 1906 諾獎托斯卡納獅魂',
          style: 'ITALIAN CLASSICAL BARBARIAN ODES',
          accentCol: '#b45309',
          geo: { lat: 44.49, lon: 11.34, placeZh: '托斯卡納・博洛尼亞（意大利）', birth: 1835, death: 1907 },
          faction: { primary: '諾貝爾文學獎得主', secondary: '意大利古典復興' },
          bioZh: '意大利首位諾貝爾文學獎得主（1906 年），被尊為近代意大利民族詩人。他執教博洛尼亞大學四十餘年，將古希臘羅馬格律熔鑄於現代意大利語，創作出雄渾壯麗的《蠻族頌歌》與托斯卡納懷鄉名篇〈聖圭多前〉。',
          bio: 'Italy’s first Nobel Prize in Literature laureate (1906), revered as the national poet of unified Italy. Giosuè Carducci fused classical Greco-Roman meters with fierce modern vitality in his "Barbarian Odes" and "Before San Guido."',
          knowledgeZh: '卡爾杜奇代表作〈聖圭多前〉描寫托斯卡納博爾蓋里綿延五公里的筆直古柏大道，這條「柏樹之路」至今仍是意大利最具詩意的地標。',
          knowledge: 'His beloved poem "Before San Guido" immortalized Bolgheri’s five-kilometer avenue of towering Tuscan cypresses.',
          quote: {
            quoteZh: '從博爾蓋里筆直延伸的雙排高大柏樹，如年少巨人般迎面奔來。',
            quoteEn: 'The tall, straight cypresses running in double file from Bolgheri rush toward me like young giants.',
            source: '〈聖圭多前 Davanti San Guido〉',
            langNote: '意大利首位諾貝爾文學獎（1906）'
          },
          moves: {
            light:    { nameZh: '博洛尼亞古塔杖', name: 'Bologna Tower Cane', src: '《蠻族頌歌》', poemZh: '古磚雙塔見證千年學府的雄渾詩韻。', poem: 'Ancient brick towers echo with classical rhythmic power.' },
            heavy:    { nameZh: '蠻族頌歌・古典雷霆', name: 'Barbarian Ode Thunder', src: '《蠻族頌歌》', poemZh: '以古羅馬格律喚醒沉睡的亞平寧大地！', poem: 'Classical Latin cadence roaring through modern Italian verse!' },
            special:  { nameZh: '博爾蓋里柏樹風', name: 'Bolgheri Cypress Wind', src: '〈聖圭多前〉', poemZh: '雙排高大古柏迎風低語，喚起托斯卡納的金色童年。', poem: 'Double rows of Tuscan cypresses whispering in golden afternoon wind.', spType: 'fast_proj', glyph: '柏' },
            special2: { nameZh: '古石榴樹悲歌', name: 'Ancient Pomegranate Lament', src: '〈古代的哀歌〉', poemZh: '綠葉紅花依然盛開，在陽光中記憶逝去的春天。', poem: 'Green leaves and scarlet blossoms still bloom in the silent garden.', spType: 'antiair_pillar', glyph: '頌' },
            super:    { nameZh: '蠻族頌歌・亞平寧驕陽', name: 'Odi Barbare: Tuscan Sun', src: '《蠻族頌歌》〈聖圭多前〉', poemZh: '托斯卡納烈日與古典頌歌合鳴，震徹亞平寧山河！', poem: 'Tuscan sunlight and classical odes thunder across the Apennines!', superType: 'global_echo' }
          },
          stage: {
            id: 'carducci_bolgheri_cypresses',
            name: 'BOLGHERI · AVENUE OF CYPRESSES',
            nameZh: '博爾蓋里・托斯卡納古柏大道',
            region: 'europe',
            hasArt: true,
            lore: 'Golden late-afternoon Avenue of Cypresses in Bolgheri leading toward historic Tuscan red-brick towers.',
            loreZh: '意大利托斯卡納博爾蓋里雙排古柏大道、金色葡萄園與紅磚古塔。'
          }
        },

        // 9. 薄伽丘
        {
          id: 'boccaccio',
          name: 'BOCCACCIO',
          fullName: 'GIOVANNI BOCCACCIO 薄伽丘',
          nameZh: '薄伽丘',
          country: 'ITALY',
          flag: '🇮🇹',
          years: '1313–1375',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'RENAISSANCE HUMANIST · 文藝復興三傑說書人',
          style: 'OTTAVA RIMA & HUMANIST VERSE',
          accentCol: '#dc2626',
          geo: { lat: 43.77, lon: 11.25, placeZh: '切爾塔爾多・佛羅倫斯（意大利）', birth: 1313, death: 1375 },
          faction: { primary: '意大利文藝復興三傑', secondary: '人文主義先驅' },
          bioZh: '與但丁、彼特拉克並稱「意大利文藝復興三傑」。除不朽名著《十日談》外，薄伽丘亦是將八行詩體（Ottava Rima）推向藝術巔峰的大詩人，著有《菲洛斯特拉托》、《特塞伊達》與百餘首抒情十四行詩，並首位公開講授但丁《神曲》。',
          bio: 'Alongside Dante and Petrarch, one of the Three Crowns of the Italian Renaissance. Beyond his immortal "Decameron," Giovanni Boccaccio perfected the ottava rima narrative poem and delivered the first public lectures on Dante’s Divine Comedy.',
          knowledgeZh: '薄伽丘在佛羅倫斯主持全球首次公開講解但丁《神曲》的講座，並為這部巨著加上了「神聖」（Divina）二字，從此《神曲》之名傳揚天下。',
          knowledge: 'Boccaccio gave the first public lectures on Dante’s "Commedia" in Florence and bestowed the epithet "Divina" (Divine) upon it.',
          quote: {
            quoteZh: '與其事後追悔，不如為曾經做過而活得無怨。',
            quoteEn: 'Better to act and repent than not to act and regret.',
            source: '《十日談 Decameron》',
            langNote: '意大利文藝復興人文主義'
          },
          moves: {
            light:    { nameZh: '八行詩體・韻律翻頁', name: 'Ottava Rima Page Flick', src: '《特塞伊達》', poemZh: '明快的八行詩節奏，為整個文藝復興史詩開路。', poem: 'Brisk ottava rima stanzas paving the road for Renaissance epics.' },
            heavy:    { nameZh: '菲耶索萊山莊笑談', name: 'Fiesole Villa Wit', src: '《十日談》', poemZh: '在佛羅倫斯山丘的花園裡，以機智與人性戰勝陰霾。', poem: 'In hillside gardens above Florence, wit and humanity outshine the dark.' },
            special:  { nameZh: '十日談・百篇手稿旋風', name: 'Decameron Hundred Tales', src: '《十日談》', poemZh: '十日百篇人間百態，如金頁旋風席捲舞台！', poem: 'A hundred lively tales of human folly and love swirling like golden pages!', spType: 'fast_proj', glyph: '談' },
            special2: { nameZh: '月桂冠人文光柱', name: 'Florentine Laurel Pillar', src: '《但丁傳》', poemZh: '為人文與詩神加冕的托斯卡納日光！', poem: 'Tuscan sunlight crowning humanism and vernacular poetry!', spType: 'antiair_pillar', glyph: '桂' },
            super:    { nameZh: '文藝復興・十日百物語', name: 'The Decameron: Dawn of Renaissance', src: '《十日談》', poemZh: '從黑死病陰影中綻放人性光輝——佛羅倫斯文藝復興全面甦醒！', poem: 'From shadow springs human joy—the Florentine Renaissance awakens in full glory!', superType: 'global_echo' }
          },
          stage: {
            id: 'boccaccio_fiesole_villa',
            name: 'FIESOLE · DECAMERON HILLSIDE VILLA',
            nameZh: '佛羅倫斯・菲耶索萊十日談莊園',
            region: 'europe',
            hasArt: true,
            lore: 'Sun-drenched Renaissance hillside villa garden in Fiesole overlooking the terracotta dome of Florence.',
            loreZh: '佛羅倫斯菲耶索萊山丘文藝復興莊園、石泉橄欖樹與遠處百花聖母大教堂穹頂。'
          }
        },

        // 10. 本·瓊生
        {
          id: 'ben_jonson',
          name: 'BEN JONSON',
          fullName: 'BEN JONSON 本·瓊生',
          nameZh: '本·瓊生',
          country: 'ENGLAND',
          flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
          years: '1572–1637',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'MERMAID TAVERN TITAN · 美人魚酒館桂冠豪傑',
          style: 'JACOBEAN CLASSICIST LYRIC',
          accentCol: '#92400e',
          geo: { lat: 51.51, lon: -0.10, placeZh: '倫敦・西敏寺（英國）', birth: 1572, death: 1637 },
          faction: { primary: '英國文藝復興', secondary: '古典主義詩派' },
          bioZh: '莎士比亞摯友兼最強勁對手，英國第一位領受王室年俸的桂冠詩人先驅。他既是《福爾蓬奈》與《煉金術士》的諷刺喜劇宗師，也是精雕細琢的抒情詩人——情詩〈致西莉亞〉（「只用眼神向我祝酒」）與哀悼長子之作傳誦四百年。',
          bio: 'Shakespeare’s fierce friend, rival, and Britain’s first de facto Poet Laureate. A towering satirist in "Volpone" and "The Alchemist," Ben Jonson also sculpted crystalline lyrics like "Song: To Celia" ("Drink to me only with thine eyes").',
          knowledgeZh: '本·瓊生為莎士比亞《第一對開本》寫下不朽悼詩，提出千古名句：「他不屬於一個時代，而屬於所有世紀」（He was not of an age, but for all time!）。',
          knowledge: 'In his elegy for Shakespeare’s First Folio, Jonson coined the immortal tribute: "He was not of an age, but for all time!"',
          quote: {
            quoteZh: '只用你的眼神向我祝酒，我亦將以目光回敬。',
            quoteEn: 'Drink to me only with thine eyes, and I will pledge with mine.',
            source: '〈致西莉亞 Song: To Celia〉',
            langNote: '英國詹姆斯一世時期抒情詩'
          },
          moves: {
            light:    { nameZh: '致西莉亞・眼神祝酒', name: 'Drink to Me Only With Thine Eyes', src: '〈致西莉亞〉', poemZh: '只用眼神向我祝酒，或在杯沿留下一吻，我便不求瓊漿。', poem: 'Leave a kiss but in the cup, and I’ll not look for wine.' },
            heavy:    { nameZh: '美人魚酒館劍擊', name: 'Mermaid Tavern Duel', src: '倫敦文人雅集', poemZh: '在美人魚酒館的燭光下，與莎翁唇槍舌劍交鋒！', poem: 'Crossing wits and blades beneath the candlelight of the Mermaid Tavern!' },
            special:  { nameZh: '煉金術士諷刺刃', name: 'The Alchemist’s Satire', src: '《煉金術士》', poemZh: '以犀利古典反諷戳破世間一切貪婪幻術。', poem: 'Razor-sharp satire piercing every golden illusion of greed.', spType: 'fast_proj', glyph: '諷' },
            special2: { nameZh: '他屬於所有世紀', name: 'For All Time Tribute', src: '〈悼念吾愛莎士比亞〉', poemZh: '他不屬於一個時代，而屬於所有世紀！', poem: 'He was not of an age, but for all time!', spType: 'antiair_pillar', glyph: '永' },
            super:    { nameZh: '美人魚酒館・桂冠豪飲劍陣', name: 'Mermaid Tavern Laureate Strike', src: '〈致西莉亞〉《森林集》', poemZh: '舉杯敬詩神與永恆古典——西敏寺石碑永銘「稀世本·瓊生」！', poem: 'Raise the golden cup to timeless craft—O Rare Ben Jonson!', superType: 'global_echo' }
          },
          stage: {
            id: 'jonson_mermaid_tavern',
            name: 'LONDON · MERMAID TAVERN HALL',
            nameZh: '倫敦・美人魚酒館燭光雅集廳',
            region: 'europe',
            hasArt: true,
            lore: 'Candlelit Jacobean oak-beamed hall of London’s legendary Mermaid Tavern where poets dueled in wit.',
            loreZh: '十七世紀倫敦美人魚酒館橡木燭光大廳、石砌壁爐與金杯手稿。'
          }
        },

        // 11. 拉爾夫·沃爾多·愛默生
        {
          id: 'ralph_waldo_emerson',
          name: 'RALPH WALDO EMERSON',
          fullName: 'RALPH WALDO EMERSON 愛默生',
          nameZh: '拉爾夫·沃爾多·愛默生',
          country: 'UNITED STATES',
          flag: '🇺🇸',
          years: '1803–1882',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'TRANSCENDENTAL SAGE · 美國超驗主義先知',
          style: 'AMERICAN TRANSCENDENTAL VERSE',
          accentCol: '#d97706',
          geo: { lat: 42.46, lon: -71.35, placeZh: '波士頓・康科德（美國）', birth: 1803, death: 1882 },
          faction: { primary: '美國超驗主義', secondary: '新英格蘭哲思詩人' },
          bioZh: '美國超驗主義運動領袖、哲學家與詩人，深刻啟發梭羅與惠特曼，奠定美國獨立精神與現代詩歌傳統。其〈康科德頌〉寫下舉世聞名的「響徹世界的槍聲」，哲理詩〈梵〉與〈雪暴〉更融東方智慧與北美自然靈光於一體。',
          bio: 'Leader of American Transcendentalism and mentor to Thoreau and Whitman. Ralph Waldo Emerson coined "the shot heard round the world" in his "Concord Hymn" and fused Eastern mysticism with New England nature in poems like "Brahma" and "The Snow-Storm."',
          knowledgeZh: '惠特曼出版《草葉集》第一版後，愛默生親筆回信讚歎「我在偉大事業的起點向你致意」，這封信一舉奠定了惠特曼在美國詩壇的地位。',
          knowledge: 'Emerson’s famous letter greeting Walt Whitman "at the beginning of a great career" launched "Leaves of Grass" into literary immortality.',
          quote: {
            quoteZh: '在橫跨洪流的簡陋木橋旁，農夫們打響了響徹世界的一槍。',
            quoteEn: 'Here once the embattled farmers stood, and fired the shot heard round the world.',
            source: '〈康科德頌 Concord Hymn〉',
            langNote: '美國超驗主義經典'
          },
          moves: {
            light:    { nameZh: '超靈清光掌', name: 'Over-Soul Light Palm', src: '《自然》', poemZh: '置身林野之中，我化作一隻透明的眼球，洞見萬物相連。', poem: 'Standing on the bare ground, I become a transparent eyeball seeing all.' },
            heavy:    { nameZh: '自立精神・破雲步', name: 'Self-Reliance Stride', src: '《自立》', poemZh: '相信你自己的思想——那便是天才的秘密。', poem: 'Trust thyself: every heart vibrates to that iron string.' },
            special:  { nameZh: '響徹世界的迴聲', name: 'Shot Heard Round the World', src: '〈康科德頌〉', poemZh: '簡陋木橋上的迴聲，震動整個世界！', poem: 'The echo from the rude bridge arching the flood rings round the world!', spType: 'fast_proj', glyph: '光' },
            special2: { nameZh: '梵・萬物合一光柱', name: 'Brahma Unity Pillar', src: '〈梵 Brahma〉', poemZh: '遠與近對我皆同一，影與光本為一體。', poem: 'Far or forgot to me is near; shadow and sunlight are the same.', spType: 'antiair_pillar', glyph: '梵' },
            super:    { nameZh: '康科德頌・超驗秋林大光', name: 'Concord Hymn: Transcendent Light', src: '〈康科德頌〉〈梵〉', poemZh: '自然、自由與心靈之光在康科德秋林中照耀四方！', poem: 'Nature, liberty, and transcendent light blaze across Concord’s autumn woods!', superType: 'global_echo' }
          },
          stage: {
            id: 'emerson_concord_bridge',
            name: 'CONCORD · OLD NORTH BRIDGE AUTUMN',
            nameZh: '康科德・超驗秋林古木橋',
            region: 'americas',
            hasArt: true,
            lore: 'Golden New England autumn afternoon beside Concord’s historic Old North Bridge.',
            loreZh: '美國麻薩諸塞康科德秋日金楓古木橋、靜流河岸與超驗晨曦。'
          }
        },

        // 12. 尼古拉斯·紀廉
        {
          id: 'nicolas_guillen',
          name: 'NICOLÁS GUILLÉN',
          fullName: 'NICOLÁS GUILLÉN 尼古拉斯·紀廉',
          nameZh: '尼古拉斯·紀廉',
          country: 'CUBA',
          flag: '🇨🇺',
          years: '1902–1989',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'AFRO-CUBAN RHYTHM KING · 古巴松戈鼓韻國寶',
          style: 'AFRO-CUBAN SON POETRY',
          accentCol: '#f97316',
          geo: { lat: 23.14, lon: -82.36, placeZh: '卡馬圭・哈瓦那（古巴）', birth: 1902, death: 1989 },
          faction: { primary: '拉丁美洲現代主義', secondary: '非裔古巴節奏詩' },
          bioZh: '古巴公認的國寶詩人（Poeta Nacional），非裔拉丁美洲詩歌運動「黑人詩派」靈魂人物。他革命性地將古巴傳統「松戈」（Son）舞曲鼓點與響棒節奏融入西班牙語詩行，〈松戈舞曲〉、〈兩個祖父之歌〉與〈牆〉充滿陽光、音樂性與反抗尊嚴。',
          bio: 'Cuba’s beloved National Poet and the pioneer of Afro-Cuban "son" poetry. Nicolás Guillén infused Spanish verse with the infectious syncopation of Cuban percussion in classics like "Sóngoro Cosongo," "Ballad of the Two Grandfathers," and "The Wall."',
          knowledgeZh: '紀廉名作〈牆〉（La Muralla）以「叮咚！誰在那裡？」的敲門互動節奏高唱向玫瑰與和平敞開大門、向仇恨緊閉城牆，在拉美廣被譜曲傳唱。',
          knowledge: 'His famous call-and-response poem "La Muralla" ("The Wall")—opening the gate to roses and doves while shutting out hatred—became a beloved anthem across Latin America.',
          quote: {
            quoteZh: '把你的手和我的手合在一起，築起一道從海濱伸向群山的牆——向玫瑰敞開，向利劍緊閉！',
            quoteEn: 'Join your hand with mine to build a wall from the beach to the mountain—open to the rose, closed to the sword!',
            source: '〈牆 La Muralla〉',
            langNote: '古巴西班牙語節奏詩'
          },
          moves: {
            light:    { nameZh: '響棒雙擊・哈瓦那拍', name: 'Havana Clave Beat', src: '《松戈舞曲》', poemZh: '木製響棒敲出加勒比海最熾熱的生命節拍。', poem: 'Wooden claves striking out the pulse of Caribbean life.' },
            heavy:    { nameZh: '兩個祖父之歌', name: 'Ballad of the Two Grandfathers', src: '〈兩個祖父之歌〉', poemZh: '黑人祖父與白人祖父並肩而立，在陽光下同聲高歌！', poem: 'Black grandfather and white grandfather standing tall, singing as one!' },
            special:  { nameZh: '松戈鼓韻三連拍', name: 'Sóngoro Cosongo Rhythm', src: '《松戈舞曲》', poemZh: '松戈洛、科松戈——非洲與加勒比的鼓點化作三連金波！', poem: 'Sóngoro Cosongo—Afro-Cuban drums erupt in triple golden soundwaves!', spType: 'guillen_songo_rhythm', glyph: '鼓' },
            special2: { nameZh: '牆・玫瑰與白鴿', name: 'The Wall: Open to the Rose', src: '〈牆 La Muralla〉', poemZh: '叮咚！誰在那裡？是玫瑰與白鴿——打開城牆！', poem: 'Tun, tun! Who is there? A rose and a carnation—open the wall!', spType: 'antiair_pillar', glyph: '牆' },
            super:    { nameZh: '哈瓦那頌・加勒比太陽鼓舞', name: 'Sóngoro Cosongo: Caribbean Sun', src: '《松戈舞曲》〈牆〉', poemZh: '雙手相握、鼓聲震天，整個加勒比海的陽光與自由隨詩行起舞！', poem: 'Hands joined, drums roaring—the Caribbean sun dances to Cuba’s rhythm!', superType: 'global_echo' }
          },
          stage: {
            id: 'guillen_old_havana_plaza',
            name: 'OLD HAVANA · SUNSET ARCHWAY PLAZA',
            nameZh: '哈瓦那・舊城拱廊鼓韻廣場',
            region: 'americas',
            hasArt: true,
            lore: 'Vibrant sunset colonial plaza in Old Havana with terracotta and turquoise arches and royal palms.',
            loreZh: '古巴哈瓦那舊城夕陽殖民拱廊廣場、棕櫚剪影與溫暖街燈。'
          }
        }
      ]
    });
  }
})();
