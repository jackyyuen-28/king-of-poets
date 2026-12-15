/* ============================================================================
   THE KING OF POETS — ROAD TO 700 EXPANSION PACK B04 (636 POETS)
   新增 12 位中外古今殿堂級詩人（楓橋夜泊、維多利亞女聲與捷克諾獎；免改 data.js 與 engine.js）
   ============================================================================ */
(function () {
  'use strict';

  // ── 專屬大絕與必殺特效註冊（免改 engine.js）───────────────────────────────
  if (window.KOP_VFX) {
    // 鄭板橋大絕：咬定青山・板橋勁竹墨陣（翠墨竹葉與破岩勁風）
    window.KOP_VFX.registerSuper('banqiao_bamboo_ink', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#10b981', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'slash', x: f.x + dir * (36 + k * 34), y: 210 + (k % 4) * 68,
            vx: (650 + k * 28) * dir, vy: (k % 2 ? 1 : -1) * 30,
            dmg: 5, r: 21, color: k % 2 ? '#10b981' : '#e2e8f0', glyph: '竹', owner: f, life: 2.05, moveObj: sm
          });
        }
        closeHit(17, -430);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(16, 185, 129, ${0.28 * p})`);
        grad.addColorStop(1, `rgba(15, 23, 42, ${0.18 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 奈瓦爾大絕：黑日與魯特琴・巴黎幻夢蝕（黑日金冕日蝕衝擊波）
    window.KOP_VFX.registerSuper('nerval_black_sun', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.90;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#8b5cf6', true);
        for (let k = 0; k < 8; k++) {
          projectiles.push({
            shape: 'prism', x: f.x + dir * (38 + k * 34), y: 195 + (k % 4) * 70,
            vx: (630 + k * 30) * dir, vy: (k % 2 ? 1 : -1) * 38,
            dmg: 5, r: 22, color: k % 2 ? '#8b5cf6' : '#f59e0b', glyph: '蝕', owner: f, life: 2.15, waveMove: true, moveObj: sm
          });
        }
        closeHit(17, -440);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(88, 28, 135, ${0.32 * p})`);
        grad.addColorStop(1, `rgba(245, 158, 11, ${0.15 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });

    // 米格爾·埃爾南德斯必殺：不息的雷電（三連金白閃電突擊）
    window.KOP_VFX.registerSpecial('hernandez_unending_lightning', ({ base, f, m, projectiles, spawnPopup }) =>
      Object.assign(base, {
        startup: 0.11, recovery: 0.21,
        onFire() {
          spawnPopup(f.x, f.y - 195, m.nameZh, m.name, '#facc15', false);
          [-1, 0, 1].forEach((k, idx) => {
            projectiles.push({
              shape: 'slash', x: f.x + f.facing * (44 + idx * 20), y: f.y - 108 + k * 24,
              vx: (660 + idx * 34) * f.facing, vy: k * 14,
              dmg: Math.ceil(m.dmg * 0.45), r: 19, color: idx === 1 ? '#fef08a' : '#f59e0b',
              glyph: m.glyph || '雷', owner: f, life: 1.85, moveObj: m
            });
          });
        }
      })
    );

    // 哈特·克萊恩大絕：布魯克林大橋・鋼索豎琴（暮光金索共鳴波）
    window.KOP_VFX.registerSuper('crane_brooklyn_harp', {
      execute({ f, sm, dir, projectiles, spawnPopup, closeHit }) {
        f.invuln = 0.88;
        spawnPopup(f.x, f.y - 220, sm.nameZh, sm.name, '#f97316', true);
        for (let k = 0; k < 9; k++) {
          projectiles.push({
            vfxKey: 'saxwave', shape: 'prism', x: f.x + dir * (36 + k * 32), y: 185 + (k % 5) * 60,
            vx: (640 + k * 26) * dir, vy: (k % 3 - 1) * 30,
            dmg: 4, r: 20, color: k % 2 ? '#f97316' : '#38bdf8', glyph: '橋', owner: f, life: 2.15, waveMove: true, moveObj: sm
          });
        }
        closeHit(16, -420);
      },
      draw({ ctx, superFX, p, W, FLOOR }) {
        const grad = ctx.createLinearGradient(0, 120, 0, FLOOR);
        grad.addColorStop(0, `rgba(249, 115, 22, ${0.28 * p})`);
        grad.addColorStop(1, `rgba(56, 189, 248, ${0.14 * p})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 120, W, FLOOR - 120);
      }
    });
  }

  // ── 註冊 12 位新詩人與 12 個專屬舞台 ───────────────────────────────────────
  if (window.KOP_PACKS) {
    window.KOP_PACKS.registerPack({
      id: 'road700-b04',
      title: 'Road to 700 — Batch 04 (636 Poets)',
      poets: [
        // 1. 張繼
        {
          id: 'zhang_ji_tang',
          name: 'ZHANG JI',
          fullName: 'ZHANG JI 張繼',
          nameZh: '張繼',
          country: 'CHINA (MID-TANG)',
          flag: '🇨🇳',
          years: 'c. 715–779',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'MAPLE BRIDGE TRAVELER · 楓橋夜泊寒山鐘客',
          style: 'TANG SEVEN-SYLLABLE QUATRAIN',
          accentCol: '#3b82f6',
          geo: { lat: 31.31, lon: 120.57, placeZh: '襄州（湖北襄陽）・蘇州楓橋', birth: 715, death: 779 },
          faction: { primary: '盛中唐詩人', secondary: '唐詩七絕傳世名家' },
          bioZh: '字懿孫，襄州人，天寶十二年進士，歷任檢校祠部員外郎等職。安史之亂期間流寓江南，於蘇州城外泊舟寫下〈楓橋夜泊〉，全詩僅二十八字便將秋夜寒霜、江楓漁火與寒山寺夜半鐘聲化為東亞家喻戶曉的永恆風景。',
          bio: 'A Tang dynasty scholar-official who traveled south during the An Lushan Rebellion, Zhang Ji achieved literary immortality with a single twenty-eight-character quatrain, "Mooring by Maple Bridge at Night," revered across China and Japan.',
          knowledgeZh: '〈楓橋夜泊〉不僅是中國最負盛名的七言絕句之一，更長年入選日本小學國語課本，令蘇州寒山寺與楓橋成為中日文化交流的經典地標。',
          knowledge: '"Mooring by Maple Bridge at Night" has been taught for generations in both Chinese and Japanese schools, making Suzhou’s Hanshan Temple a cherished cultural bridge across East Asia.',
          quote: {
            quoteZh: '月落烏啼霜滿天，江楓漁火對愁眠。姑蘇城外寒山寺，夜半鐘聲到客船。',
            quoteEn: 'The moon sets, crows cry, frost fills the sky; river maples and fishing lamps face my sleepless sorrow. Outside Suzhou, the midnight bell of Hanshan Temple reaches my boat.',
            source: '〈楓橋夜泊〉',
            langNote: '盛中唐七言絕句千古名篇'
          },
          moves: {
            light:    { nameZh: '江楓漁火・秋岸微燈', name: 'River Maples & Fishing Lamps', src: '〈楓橋夜泊〉', poemZh: '江楓漁火對愁眠，一燈映照姑蘇秋水。', poem: 'River maples and glowing fishing lamps shimmer across autumn waters.' },
            heavy:    { nameZh: '月落烏啼・寒霜滿天', name: 'Setting Moon & Frosty Sky', src: '〈楓橋夜泊〉', poemZh: '月落烏啼霜滿天——清冷霜氣席捲長江！', poem: 'The moon sinks and frost fills the sky in a sweeping chill!' },
            special:  { nameZh: '閶門即事・水市燈波', name: 'Changmen Canal Lanterns', src: '〈閶門即事〉', poemZh: '耕夫召募愛樓船，春草青青萬頃田。', poem: 'Lantern waves ripple down the canals outside Suzhou’s Changmen Gate.', spType: 'fast_proj', glyph: '燈' },
            special2: { nameZh: '寒山夜鐘・清音震霧', name: 'Hanshan Temple Midnight Bell', src: '〈楓橋夜泊〉', poemZh: '姑蘇城外寒山寺，夜半鐘聲到客船。', poem: 'The midnight temple bell reverberates through the frosty mist!', spType: 'antiair_pillar', glyph: '鐘' },
            super:    { nameZh: '楓橋夜泊・寒山百里鐘聲', name: 'Mooring by Maple Bridge: Midnight Resonance', src: '〈楓橋夜泊〉', poemZh: '夜半鐘聲穿雲裂霧，楓紅漁火與滿天秋霜共鳴天地！', poem: 'Hanshan’s midnight bell echoes through crimson maples and frosted skies!', superType: 'global_echo' }
          },
          stage: {
            id: 'zhang_ji_maple_bridge_night',
            name: 'SUZHOU · MAPLE BRIDGE MIDNIGHT CANAL',
            nameZh: '蘇州・楓橋夜泊寒山鐘',
            region: 'china',
            hasArt: true,
            lore: 'Frosty autumn canal at Suzhou’s Maple Bridge with crimson maples, a moored lantern boat, and Hanshan Temple pagoda.',
            loreZh: '蘇州楓橋霜夜古運河、紅楓、漁火烏篷船與遠方寒山寺塔影。'
          }
        },

        // 2. 張九齡
        {
          id: 'zhang_jiuling',
          name: 'ZHANG JIULING',
          fullName: 'ZHANG JIULING 張九齡',
          nameZh: '張九齡',
          country: 'CHINA (HIGH TANG)',
          flag: '🇨🇳',
          years: '678–740',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'HIGH TANG STATESMAN · 嶺南名相海上明月',
          style: 'HIGH TANG FIVE-SYLLABLE CLASSIC',
          accentCol: '#0d9488',
          geo: { lat: 24.81, lon: 113.59, placeZh: '韶州曲江（廣東韶關）・長安', birth: 678, death: 740 },
          faction: { primary: '開元盛世名相', secondary: '盛唐詩風奠基者' },
          bioZh: '字子壽，廣東韶關曲江人，唐玄宗開元盛世最後一位賢相，開鑿梅關古道連通嶺南與中原。詩風清淡高遠、寄託深微，〈望月懷遠〉「海上生明月，天涯共此時」與〈感遇〉十二首開盛唐清雅剛健之先聲。',
          bio: 'Born in Lingnan (Guangdong), Zhang Jiuling was the last great upright prime minister of Emperor Xuanzong’s Kaiyuan golden age. His luminous lines "Over the sea rises the bright moon; across the ends of earth we share this hour" stand among the finest of High Tang poetry.',
          knowledgeZh: '張九齡任宰相時曾極力反對重用奸相李林甫與安祿山，預言安祿山必反；安史之亂爆發後，唐玄宗逃往蜀中時痛悔未聽其言，遣使祭奠。',
          knowledge: 'As prime minister, Zhang Jiuling warned Emperor Xuanzong against trusting An Lushan; years later, fleeing the An Lushan Rebellion, the emperor wept in regret and sent envoys to honor Zhang’s tomb.',
          quote: {
            quoteZh: '海上生明月，天涯共此時。',
            quoteEn: 'Over the sea rises the bright moon; at the ends of the earth we share this very hour.',
            source: '〈望月懷遠〉',
            langNote: '盛唐五言律詩名聯'
          },
          moves: {
            light:    { nameZh: '草木有本心', name: 'Pure Heart of Orchids', src: '〈感遇・蘭葉春葳蕤〉', poemZh: '草木有本心，何求美人折！', poem: 'Orchids bloom from their own pure nature—never begging to be plucked.' },
            heavy:    { nameZh: '曲江風度・朝笏生威', name: 'Dignity of Qujiang', src: '〈感遇〉', poemZh: '江南有丹橘，經冬猶綠林。', poem: 'Southern red tangerines stay evergreen through the harshest winter.' },
            special:  { nameZh: '相思無盡・滅燭憐光', name: 'Candle-Out Moonlight', src: '〈望月懷遠〉', poemZh: '滅燭憐光滿，披衣覺露滋。', poem: 'Blowing out the candle to cherish the flooding moonlight.', spType: 'fast_proj', glyph: '明' },
            special2: { nameZh: '梅關古道・嶺南清風', name: 'Meiguan Pass Gale', src: '〈開大庾嶺路〉', poemZh: '鑿開大庾嶺，嶺南中原一脈相通！', poem: 'Carving open Meiguan Pass to unite Lingnan and the Central Plains!', spType: 'antiair_pillar', glyph: '關' },
            super:    { nameZh: '海上生明月・天涯共此時', name: 'Bright Moon Rising Over the Sea', src: '〈望月懷遠〉', poemZh: '海上生明月，天涯共此時——一輪浩瀚銀月從滄海升起照徹四海！', poem: 'A colossal full moon rises straight from the ocean, uniting the ends of earth!', superType: 'global_echo' }
          },
          stage: {
            id: 'zhang_jiuling_sea_bright_moon',
            name: 'LINGNAN · SEA-RISING FULL MOON TERRACE',
            nameZh: '嶺南・海上生明月望海臺',
            region: 'china',
            hasArt: true,
            lore: 'Grand High Tang carved coastal stone terrace overlooking a vast night ocean with a colossal full moon rising on the horizon.',
            loreZh: '盛唐濱海石臺、蒼松石燈與滄海平線升起的浩瀚明月。'
          }
        },

        // 3. 吳文英
        {
          id: 'wu_wenying',
          name: 'WU WENYING',
          fullName: 'WU WENYING 吳文英',
          nameZh: '吳文英',
          country: 'CHINA (SOUTHERN SONG)',
          flag: '🇨🇳',
          years: 'c. 1200–1260',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'JEWELED DREAM-WINDOW · 夢窗七寶樓臺詞聖',
          style: 'SOUTHERN SONG DENSE IMAGIST CI',
          accentCol: '#a855f7',
          geo: { lat: 29.87, lon: 121.55, placeZh: '四明（浙江寧波）・臨安・蘇州', birth: 1200, death: 1260 },
          faction: { primary: '南宋格律詞派', secondary: '夢窗詞宗' },
          bioZh: '字君特，號夢窗，浙江寧波人，南宋格律詞派集大成者，留存《夢窗詞》三百四十餘首。其詞意象瑰麗密緻、時空跳躍如現代意識流，代表作〈風入松・聽風聽雨過清明〉與〈八聲甘州・靈巖陪庾幕諸公遊〉歷久彌新。',
          bio: 'Known as "Dream Window" (Mengchuang), Wu Wenying was Southern Song China’s most dazzling craftsman of dense, jewel-like ci poetry. His nonlinear shifts of memory and lush sensory imagery anticipate modern stream-of-consciousness poetics.',
          knowledgeZh: '南宋詞論家張炎雖曾評夢窗詞「如七寶樓臺，眩人眼目，碎拆下來，不成片段」，卻反而使「七寶樓臺」成為讚譽吳文英華麗意象密度的千古美稱。',
          knowledge: 'Critics famously likened Wu Wenying’s ornate verse to a "Tower of Seven Treasures"—dazzling to the eye as a shimmering whole, an emblem of Southern Song aesthetic brilliance.',
          quote: {
            quoteZh: '聽風聽雨過清明，愁草瘞花銘。樓前綠暗分攜路，一絲柳、一寸柔情。',
            quoteEn: 'Listening to wind and rain through Qingming, mourning fallen blossoms; along the shaded parting road, every willow thread holds an inch of tenderness.',
            source: '〈風入松・聽風聽雨過清明〉',
            langNote: '南宋夢窗詞代表名篇'
          },
          moves: {
            light:    { nameZh: '一絲柳・一寸柔情', name: 'Thread of Willow Tenderness', src: '〈風入松〉', poemZh: '一絲柳、一寸柔情，料峭春寒中酒。', poem: 'Every swaying willow thread carries an inch of tender memory.' },
            heavy:    { nameZh: '箭穿雁落・靈巖懷古', name: 'Arrow Through Autumn Geese', src: '〈八聲甘州〉', poemZh: '渺空煙四遠，是何年、青天墜長星？', poem: 'Vast mist stretches afar—what year did a bright star fall from azure skies?' },
            special:  { nameZh: '玉笛穿煙・西湖細雨', name: 'Jade Flute Through West Lake Mist', src: '〈鶯啼序〉', poemZh: '殘寒正欺病酒，掩沉香繡戶。', poem: 'Jade flute notes weave like golden threads through West Lake mist.', spType: 'fast_proj', glyph: '笛' },
            special2: { nameZh: '清明細雨・瘞花銘', name: 'Qingming Rain Blossom Elegy', src: '〈風入松〉', poemZh: '黃蜂頻撲秋千索，有當時、纖手香凝。', poem: 'Fine Qingming rain lifts swirling petals into a luminous veil.', spType: 'antiair_pillar', glyph: '窗' },
            super:    { nameZh: '七寶樓臺・夢窗時空幻境', name: 'Tower of Seven Treasures: Dream Window', src: '《夢窗詞》〈鶯啼序〉', poemZh: '千燈琥珀、碧荷流螢，南宋七寶樓臺在意識流光影中璀璨降臨！', poem: 'Amber lanterns, lotus mist, and fireflies—the Tower of Seven Treasures blazes!', superType: 'global_echo' }
          },
          stage: {
            id: 'wu_wenying_west_lake_dream_window',
            name: 'LIN’AN · SEVEN-TREASURE DREAM PAVILION',
            nameZh: '臨安・夢窗七寶樓臺夜',
            region: 'china',
            hasArt: true,
            lore: 'Jewel-like Southern Song multi-tiered lakeside pavilion at West Lake glowing with amber windows, lotus mist, and fireflies.',
            loreZh: '南宋臨安西湖七寶水榭、琥珀窗光、荷塘霧氣與點點流螢。'
          }
        },

        // 4. 鄭板橋
        {
          id: 'zheng_banqiao',
          name: 'ZHENG BANQIAO',
          fullName: 'ZHENG BANQIAO 鄭板橋',
          nameZh: '鄭板橋',
          country: 'CHINA (QING)',
          flag: '🇨🇳',
          years: '1693–1766',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'YANGZHOU ECCENTRIC · 揚州八怪竹石詩畫仙',
          style: 'QING POET-PAINTER & FOLK BALLAD',
          accentCol: '#10b981',
          geo: { lat: 32.39, lon: 119.41, placeZh: '興化（江蘇）・揚州・濰縣', birth: 1693, death: 1766 },
          faction: { primary: '揚州八怪', secondary: '清代詩書畫三絕' },
          bioZh: '名燮，字克柔，號板橋，江蘇興化人，清代「揚州八怪」代表人物，詩、書、畫號稱「三絕」。曾任山東濰縣縣令，開倉賑災而罷官，一生愛畫墨竹蘭石，〈竹石〉「千磨萬擊還堅勁，任爾東西南北風」與〈濰縣署中畫竹呈年伯包大中丞括〉展現深厚民本風骨。',
          bio: 'Leader of the "Eight Eccentrics of Yangzhou," Qing poet-painter Zheng Banqiao achieved mastery of the "Three Perfections" (poetry, calligraphy, ink-bamboo painting). Dismissed from office for opening granaries to feed famine victims, his poem "Bamboo on Rock" became a timeless emblem of resilience.',
          knowledgeZh: '鄭板橋寫給家人的名句「難得糊塗」與「吃虧是福」膾炙人口，而他在〈畫竹〉中寫的「衙齋臥聽蕭蕭竹，疑是民間疾苦聲」更是古代清官愛民的典範。',
          knowledge: 'Banqiao coined the famous maxim "Rare is wise foolishness" (Nándé hútú), and wrote that hearing bamboo rustle outside his magistrate’s office sounded to him like the cries of suffering commoners.',
          quote: {
            quoteZh: '千磨萬擊還堅勁，任爾東西南北風。',
            quoteEn: 'After a thousand blows and trials it stands unyielding still—let winds roar from east, west, north, or south!',
            source: '〈竹石〉',
            langNote: '清代題畫詩千古名句'
          },
          moves: {
            light:    { nameZh: '難得糊塗・六分半書', name: 'Six-and-a-Half Script', src: '《板橋題畫》', poemZh: '聰明難，糊塗難，由聰明而轉入糊塗更難！', poem: 'Eccentric brush calligraphy sweeps with effortless wit!' },
            heavy:    { nameZh: '咬定青山不放鬆', name: 'Gripping the Green Crag', src: '〈竹石〉', poemZh: '咬定青山不放鬆，立根原在破岩中！', poem: 'Clinging fast to the green mountain, roots anchored deep in split rock!' },
            special:  { nameZh: '蕭蕭竹聲・民間疾苦', name: 'Rustling Bamboo of Compassion', src: '〈濰縣署中畫竹〉', poemZh: '一枝一葉總關情，墨竹化劍破長風！', poem: 'Every branch and leaf carries care for the people!', spType: 'fast_proj', glyph: '墨' },
            special2: { nameZh: '揚州八怪・破岩蘭石', name: 'Yangzhou Eccentric Rock-Split', src: '〈題畫竹〉', poemZh: '四十年來畫竹枝，日間揮寫夜間思。', poem: 'Forty years painting bamboo—ink turns to solid emerald force!', spType: 'antiair_pillar', glyph: '石' },
            super:    { nameZh: '咬定青山・板橋勁竹墨陣', name: 'Unbending Bamboo: Four-Winds Ink Storm', src: '〈竹石〉', poemZh: '千磨萬擊還堅勁，任爾東西南北風——萬竿墨竹破岩而出！', poem: 'Unshaken by winds from all four quarters—an ink-bamboo tempest erupts!', superType: 'banqiao_bamboo_ink' }
          },
          stage: {
            id: 'zheng_banqiao_yangzhou_bamboo_rock',
            name: 'YANGZHOU · BAMBOO & TAIHU ROCK GARDEN',
            nameZh: '揚州・咬定青山竹石園',
            region: 'china',
            hasArt: true,
            lore: 'Classic Qing dynasty Yangzhou scholar garden with craggy Taihu rocks, tall swaying ink-bamboo groves, and a circular moon gate.',
            loreZh: '清代揚州文人園林、太湖奇石、青翠勁竹林與白牆月洞門。'
          }
        },

        // 5. 冰心
        {
          id: 'bing_xin',
          name: 'BING XIN',
          fullName: 'BING XIN 冰心',
          nameZh: '冰心',
          country: 'CHINA (MODERN)',
          flag: '🇨🇳',
          years: '1900–1999',
          region: 'china',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'STARRY LYRICIST · 繁星春水小橘燈母愛詩人',
          style: 'MAY FOURTH SHORT-VERSE LYRICISM',
          accentCol: '#38bdf8',
          geo: { lat: 37.54, lon: 121.39, placeZh: '福州・煙台・北京', birth: 1900, death: 1999 },
          faction: { primary: '五四新文學詩派', secondary: '愛與繁星哲理小詩' },
          bioZh: '原名謝婉瑩，福建長樂人，筆名取自王昌齡「一片冰心在玉壺」。五四新文化運動時期受泰戈爾《飛鳥集》啟發，創作短詩集《繁星》與《春水》，以母愛、童真與自然構築「愛的哲學」，與散文《寄小讀者》、〈小橘燈〉共同滋養了數代華文讀者。',
          bio: 'Born Xie Wanying and taking her pen name from Wang Changling’s "ice-pure heart in a jade vase," Bing Xin pioneered May Fourth short-verse poetry in Stars and Spring Waters, inspired by Rabindranath Tagore to celebrate maternal love, nature, and childhood.',
          knowledgeZh: '冰心童年長期隨海軍父親居於山東煙台海濱，大海與繁星成為她一生詩歌最核心的意象；她與泰戈爾的跨文化詩學對話開啟了中國現代「小詩體」熱潮。',
          knowledge: 'Growing up by the sea in Yantai with her naval-officer father, Bing Xin infused Stars and Spring Waters with ocean light and constellations, sparking China’s 1920s short-poem wave.',
          quote: {
            quoteZh: '成功的花，人們只驚羨她現時的明豔！然而當初她的芽兒，浸透了奮鬥的淚泉，灑遍了犧牲的血雨。',
            quoteEn: 'People marvel only at the bright bloom of success—forgetting its bud was steeped in springs of tears and showers of sacrifice.',
            source: '《繁星・五五》',
            langNote: '五四哲理小詩名篇'
          },
          moves: {
            light:    { nameZh: '紙船・寄母親', name: 'Paper Boats to Mother', src: '〈紙船——寄母親〉', poemZh: '我從不肯妄棄了一張紙，總是留著疊成小船放進大海。', poem: 'Folding white paper boats on the ocean to carry love home to mother.' },
            heavy:    { nameZh: '小橘燈・暗夜微光', name: 'Little Tangerine Lantern', src: '〈小橘燈〉', poemZh: '這朦朧的橘紅的光，實在照不了多遠，卻讓人感到溫暖與希望！', poem: 'A small glowing tangerine lantern warms the darkest mountain night!' },
            special:  { nameZh: '繁星閃爍・銀河星雨', name: 'Constellation of Stars', src: '《繁星》', poemZh: '繁星閃爍著——深藍的太空，何曾聽得見他們對語？', poem: 'Countless stars shimmer silently across the deep blue vault!', spType: 'fast_proj', glyph: '星' },
            special2: { nameZh: '春水微瀾・愛之漣漪', name: 'Ripples of Spring Water', src: '《春水》', poemZh: '牆角的花，你孤芳自賞時，天地便小了。', poem: 'Spring ripples expand gently across the starry harbor!', spType: 'antiair_pillar', glyph: '燈' },
            super:    { nameZh: '繁星春水・萬千紙船橘燈海', name: 'Stars & Spring Waters: Paper Boats of Light', src: '《繁星》《春水》〈小橘燈〉', poemZh: '銀河繁星映照春水，萬千白紙船與小橘燈點亮愛與希望的海洋！', poem: 'Constellations mirror spring seas as paper boats and warm lanterns glow!', superType: 'global_echo' }
          },
          stage: {
            id: 'bing_xin_starry_harbor_lantern',
            name: 'YANTAI · STARRY PIER & TANGERINE LANTERN',
            nameZh: '煙台・繁星春水小橘燈岸',
            region: 'china',
            hasArt: true,
            lore: 'Serene starry coastal wooden pier at Yantai with a warm hanging tangerine lantern and white paper boats drifting on spring waters.',
            loreZh: '山東煙台星空木碼頭、溫暖小橘燈與浮於春水上的點點白紙船。'
          }
        },

        // 6. 韓龍雲
        {
          id: 'han_yong_un',
          name: 'HAN YONG-UN',
          fullName: 'HAN YONG-UN 韓龍雲',
          nameZh: '韓龍雲',
          country: 'KOREA',
          flag: '🇰🇷',
          years: '1879–1944',
          region: 'asia',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'ZEN RESISTANCE MONK · 萬海禪詩獨立義僧',
          style: 'MODERN KOREAN ZEN & RESISTANCE LYRIC',
          accentCol: '#a16207',
          geo: { lat: 38.16, lon: 128.37, placeZh: '洪城・雪嶽山百潭寺・漢城', birth: 1879, death: 1944 },
          faction: { primary: '韓國現代詩先驅', secondary: '三一獨立運動詩僧' },
          bioZh: '號萬海（Manhae），韓國現代詩奠基人、佛教改革家與抗日獨立運動領袖，1919 年《三一獨立宣言》三十三位民族代表之一。1926 年在雪嶽山百潭寺完成代表詩集《你的沉默》（님의 침묵），以禪宗空有辯證書寫對戀人、佛法與亡國祖國的深沉守望。',
          bio: 'Known by his monastic name Manhae, Korean Zen Buddhist reformer and 1919 March First Independence signer Han Yong-un composed The Silence of Love (1926) at Baekdamsa Temple—fusing Buddhist paradox with luminous devotion to his colonized homeland.',
          knowledgeZh: '韓龍雲在《你的沉默》序言中寫道：「『你』不僅指戀人，凡我所思念的一切皆是『你』——眾生是釋迦之『你』，祖國亦是詩人之『你』。」',
          knowledge: 'In his preface to The Silence of Love, Manhae explained that the beloved "You" signifies not only a lover, but everything cherished—from the Buddha’s compassion to a lost homeland.',
          quote: {
            quoteZh: '你走了，啊，親愛的你走了；然而我未曾送走你，我無法抑制的愛之歌仍縈繞你的沉默。',
            quoteEn: 'Love is gone, ah, my beloved is gone; yet I have not sent you away—my irrepressible song of love still encircles your silence.',
            source: '《你的沉默》（님의 침묵）',
            langNote: '韓國現代詩不朽經典'
          },
          moves: {
            light:    { nameZh: '百潭禪掌・清溪印月', name: 'Baekdam Zen Palm', src: '《你的沉默》', poemZh: '百潭山溪流過白石，映出不動如山的禪心。', poem: 'Crystal mountain streams flow over granite boulders with Zen stillness.' },
            heavy:    { nameZh: '念珠破執・萬海長吟', name: 'Manhae Prayer-Bead Strike', src: '《你的沉默》', poemZh: '我們在相逢時已預見離別，故離別之日亦懷相逢之信！', poem: 'At parting we already believe in reunion—breaking every chain of despair!' },
            special:  { nameZh: '渡船與旅人', name: 'The Ferryboat and the Traveler', src: '〈渡船與旅人〉', poemZh: '我是渡船，你是旅人；縱使你踏過我而去，我仍日夜等候。', poem: 'I am the ferryboat, you are the traveler—waiting faithfully through wind and snow.', spType: 'fast_proj', glyph: '禪' },
            special2: { nameZh: '三一宣言・無畏獅吼', name: 'March First Lion’s Roar', src: '《三一獨立宣言》', poemZh: '寧為自由之魂，不作屈膝之奴！', poem: 'An unbreakable vow of dignity and independence resounds across the peaks!', spType: 'antiair_pillar', glyph: '海' },
            super:    { nameZh: '你的沉默・雪嶽百潭萬海鐘', name: 'The Silence of Love: Baekdam Resonance', src: '《你的沉默》（님의 침묵）', poemZh: '我未曾送走你——雪嶽紅葉與萬海禪音化作不滅的希望之光！', poem: 'Across Seoraksan’s autumn peaks, the song encircling silence blazes eternally!', superType: 'global_echo' }
          },
          stage: {
            id: 'han_yong_un_baekdam_temple_autumn',
            name: 'SEORAKSAN · BAEKDAMSA AUTUMN BRIDGE',
            nameZh: '雪嶽・百潭寺禪林紅葉橋',
            region: 'asia',
            hasArt: true,
            lore: 'Tranquil Baekdamsa Buddhist temple in Korea’s Seoraksan mountains with a granite bridge over crystal rapids and autumn foliage.',
            loreZh: '韓國雪嶽山百潭寺石橋、清冽溪石與滿山金紅秋楓古剎。'
          }
        },

        // 7. 雅羅斯拉夫·塞弗爾特
        {
          id: 'jaroslav_seifert',
          name: 'JAROSLAV SEIFERT',
          fullName: 'JAROSLAV SEIFERT 塞弗爾特',
          nameZh: '雅羅斯拉夫·塞弗爾特',
          country: 'CZECHIA',
          flag: '🇨🇿',
          years: '1901–1986',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'PRAGUE NOBEL BARD · 諾獎布拉格百塔抒情詩人',
          style: 'CZECH POETISM & LYRIC MEMORY',
          accentCol: '#be123c',
          geo: { lat: 50.09, lon: 14.42, placeZh: '布拉格（捷克）', birth: 1901, death: 1986 },
          faction: { primary: '諾貝爾文學獎殿堂', secondary: '捷克詩意主義與七七憲章' },
          bioZh: '捷克民族桂冠詩人，1984 年成為首位榮獲諾貝爾文學獎的捷克作家。早年為捷克前衛「詩意主義」健將，一生歌詠布拉格的伏爾塔瓦河、查理大橋、丁香與愛情。1968 年「布拉格之春」遭鎮壓後勇敢簽署《七七憲章》，代表作《鼠疫紀念柱》與《世界一切之美》溫柔而堅韌。',
          bio: 'The first Czech winner of the Nobel Prize in Literature (1984), Jaroslav Seifert sang Prague’s spires, lilac trees, and everyday grace for six decades. After the 1968 Prague Spring was crushed, he became a fearless signer of Charter 77.',
          knowledgeZh: '1984 年塞弗爾特獲頒諾貝爾文學獎時，捷克斯洛伐克當局一度冷處理並禁止他親赴斯德哥爾摩領獎，由其女兒代領；這場頒獎成為冷戰時期中歐自由精神的象徵。',
          knowledge: 'When Seifert won the 1984 Nobel Prize while hospitalized under Communist censorship, his daughter accepted it in Stockholm on his behalf—a poignant triumph of Central European lyric freedom.',
          quote: {
            quoteZh: '當人墜入愛河，就算頭頂是布拉格陰沉的天空，每一座鐘樓也都在為你敲響。',
            quoteEn: 'When we fall in love, even beneath Prague’s shadowed skies, every bell tower rings out in celebration.',
            source: '《世界一切之美》',
            langNote: '1984 年諾貝爾文學獎得主'
          },
          moves: {
            light:    { nameZh: '布拉格之歌・伏爾塔瓦微風', name: 'Song of Prague', src: '《身披光衣》', poemZh: '查理大橋的石欄映著黃昏金波與百塔鐘聲。', poem: 'Golden twilight and hundred-spired bells shimmer over Charles Bridge.' },
            heavy:    { nameZh: '哈雷彗星・歲月流光', name: 'Halley’s Comet', src: '《哈雷彗星》', poemZh: '一生能見兩次彗星的人，已見證了整個世紀的悲歡！', poem: 'To witness Halley’s Comet across a lifetime of love and history!' },
            special:  { nameZh: '鼠疫紀念柱・不屈記憶', name: 'The Plague Column', src: '《鼠疫紀念柱》', poemZh: '不要匆匆忘記那些曾為自由挺身而立的靈魂。', poem: 'Never forget those who stood upright in dark times of silence.', spType: 'fast_proj', glyph: '塔' },
            special2: { nameZh: '七七憲章・布拉格良知', name: 'Charter 77 Conscience', src: '《鑄鐘》', poemZh: '即使鐘聲被禁，詩歌仍會在每個窗台悄悄迴響。', poem: 'Even when bells are silenced, poetry rings from every Prague window.', spType: 'antiair_pillar', glyph: '鐘' },
            super:    { nameZh: '世界一切之美・布拉格百塔暮鐘', name: 'All the Beauties of the World: Prague Bells', src: '《世界一切之美》《鼠疫紀念柱》', poemZh: '伏爾塔瓦河金光奔湧，布拉格百塔齊鳴獻給自由與愛！', poem: 'All hundred spires of Prague chime across the golden Vltava!', superType: 'global_echo' }
          },
          stage: {
            id: 'seifert_prague_charles_bridge',
            name: 'PRAGUE · CHARLES BRIDGE TWILIGHT SPIRES',
            nameZh: '布拉格・查理大橋百塔暮鐘',
            region: 'europe',
            hasArt: true,
            lore: 'Prague’s historic Charles Bridge at golden twilight with gothic bridge towers, glowing lanterns, and Vltava Castle spires.',
            loreZh: '捷克布拉格查理大橋黃金暮色、哥德式橋塔、街燈與伏爾塔瓦河城堡遠景。'
          }
        },

        // 8. 伊麗莎白·巴雷特·勃朗寧
        {
          id: 'elizabeth_barrett_browning',
          name: 'E. B. BROWNING',
          fullName: 'ELIZABETH BARRETT BROWNING 勃朗寧夫人',
          nameZh: '伊麗莎白·巴雷特·勃朗寧',
          country: 'UNITED KINGDOM',
          flag: '🇬🇧',
          years: '1806–1861',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'VICTORIAN SONNET QUEEN · 維多利亞十四行愛神',
          style: 'VICTORIAN SONNET & SOCIAL REFORM EPIC',
          accentCol: '#059669',
          geo: { lat: 43.77, lon: 11.25, placeZh: '倫敦・佛羅倫斯（圭迪宅邸）', birth: 1806, death: 1861 },
          faction: { primary: '維多利亞詩壇巨擘', secondary: '英語情詩十四行經典' },
          bioZh: '英國維多利亞時代最負盛名的女詩人，與丈夫羅伯特·勃朗寧並稱文壇伉儷。曾被視為桂冠詩人熱門人選，其《葡萄牙十四行詩集》第 43 首「我怎樣愛你？讓我逐一細數」成為英語世界最家喻戶曉的愛情名篇；同時亦以〈孩子們的哭聲〉與長詩《奧羅拉·李》猛烈抨擊童工與奴隸制。',
          bio: 'The most celebrated female poet of Victorian Britain, Elizabeth Barrett Browning wrote the immortal Sonnets from the Portuguese ("How do I love thee? Let me count the ways") while campaigning fiercely against child labor and slavery in poems like "The Cry of the Children" and Aurora Leigh.',
          knowledgeZh: '伊麗莎白早年因病長期被專制父親軟禁於倫敦家中，直到詩人羅伯特·勃朗寧讀完她的詩後寫信求愛，兩人秘密結婚並私奔至意大利佛羅倫斯定居，譜寫維多利亞時代最動人的文壇佳話。',
          knowledge: 'Long confined by her controlling father in London, Elizabeth eloped to Florence with fellow poet Robert Browning after he fell in love with her verses—inspiring her secret Sonnets from the Portuguese.',
          quote: {
            quoteZh: '我怎樣愛你？讓我逐一細數：我愛你至我靈魂所能觸及的深度、廣度與高度。',
            quoteEn: 'How do I love thee? Let me count the ways. I love thee to the depth and breadth and height my soul can reach.',
            source: '《葡萄牙十四行詩集》第 43 首',
            langNote: 'Sonnets from the Portuguese, XLIII'
          },
          moves: {
            light:    { nameZh: '鵝毛十四行・佛羅倫斯夕照', name: 'Quill of Florence', src: '《葡萄牙十四行詩集》', poemZh: '十四行韻腳如托斯卡納陽光流轉筆尖。', poem: 'Fourteen crystalline lines gleam like Tuscan sunlight from her quill.' },
            heavy:    { nameZh: '孩子們的哭聲・社會良知', name: 'The Cry of the Children', src: '〈孩子們的哭聲〉', poemZh: '你聽見維多利亞工廠裡孩子們的哭聲了嗎？', poem: 'Do you hear the children weeping, O my brothers, in the factory roar?' },
            special:  { nameZh: '奧羅拉·李・女性詩心', name: 'Aurora Leigh: Poet’s Vision', src: '《奧羅拉·李 Aurora Leigh》', poemZh: '女性同樣能以史詩之筆書寫整個時代！', poem: 'A woman’s epic quill claims the full breadth of the modern age!', spType: 'fast_proj', glyph: '愛' },
            special2: { nameZh: '圭迪宅邸之窗・意大利自由頌', name: 'Casa Guidi Windows', src: '《圭迪宅邸之窗》', poemZh: '從佛羅倫斯的陽臺望去，自由的火炬正在燃燒。', poem: 'From Casa Guidi’s balcony, Italy’s banners of liberty rise!', spType: 'antiair_pillar', glyph: '詩' },
            super:    { nameZh: '第 43 首十四行・靈魂的深度廣度與高度', name: 'Sonnet 43: Depth, Breadth & Height', src: '《葡萄牙十四行詩集》第 43 首', poemZh: '我愛你至靈魂所能觸及的深度、廣度與高度——金色十四行光翼綻放！', poem: 'To the depth and breadth and height my soul can reach—radiant sonnets soar!', superType: 'global_echo' }
          },
          stage: {
            id: 'ebb_florence_casa_guidi',
            name: 'FLORENCE · CASA GUIDI SUNSET BALCONY',
            nameZh: '佛羅倫斯・圭迪宅邸十四行陽臺',
            region: 'europe',
            hasArt: true,
            lore: 'Sunlit Renaissance Florentine stone balcony at Casa Guidi overlooking the Duomo dome and Tuscan hills at sunset.',
            loreZh: '意大利佛羅倫斯圭迪宅邸大理石拱廊陽臺、百花聖母大教堂與托斯卡納夕陽。'
          }
        },

        // 9. 熱拉爾·德·奈瓦爾
        {
          id: 'gerard_de_nerval',
          name: 'GÉRARD DE NERVAL',
          fullName: 'GÉRARD DE NERVAL 奈瓦爾',
          nameZh: '熱拉爾·德·奈瓦爾',
          country: 'FRANCE',
          flag: '🇫🇷',
          years: '1808–1855',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'BLACK SUN VISIONARY · 憂鬱黑日魯特琴詩人',
          style: 'FRENCH ROMANTICISM & PROTO-SYMBOLISM',
          accentCol: '#8b5cf6',
          geo: { lat: 48.86, lon: 2.35, placeZh: '巴黎（法國）', birth: 1808, death: 1855 },
          faction: { primary: '法國浪漫與象徵先驅', secondary: '超現實主義精神之父' },
          bioZh: '法國十九世紀浪漫主義與象徵主義先驅詩人，曾將歌德《浮士德》譯成法文並獲歌德盛讚。晚年代表作《幻影集》（Les Chimères）與〈失勢的王子〉（El Desdichado）創造出「憂鬱的黑日」等深邃神秘意象，深刻啟發波德萊爾、普魯斯特、T.S. 艾略特與超現實主義運動。',
          bio: 'A visionary bridge between French Romanticism, Symbolism, and Surrealism, Gérard de Nerval translated Goethe’s Faust at nineteen and forged the haunting sonnet "El Desdichado"—whose "Black Sun of Melancholia" echoed into Eliot’s The Waste Land.',
          knowledgeZh: '艾略特在《荒原》結尾直接引用了奈瓦爾〈失勢的王子〉中的法文名句「Le Prince d’Aquitaine à la tour abolie」（被毀高塔的阿基坦王子），向這位夢境詩人致敬。',
          knowledge: 'T. S. Eliot quoted Nerval’s iconic line "Le Prince d’Aquitaine à la tour abolie" directly in the finale of The Waste Land, cementing Nerval’s mythic stature.',
          quote: {
            quoteZh: '我是幽暗者、鰥夫、無可慰藉之人，被毀高塔的阿基坦王子：我唯一的星辰已隕，我的魯特琴刻著憂鬱的黑日。',
            quoteEn: 'I am the shadowed one, the widower, the unconsoled, Prince of Aquitaine of the ruined tower: my sole star is dead, and my constellated lute bears the Black Sun of Melancholia.',
            source: '〈失勢的王子〉（El Desdichado）',
            langNote: '法國象徵主義先聲名篇'
          },
          moves: {
            light:    { nameZh: '星辰魯特琴・幽暗撥弦', name: 'Constellated Lute Chord', src: '〈失勢的王子〉', poemZh: '魯特琴一聲撥響，星塵與憂鬱隨弦音震盪。', poem: 'A chord from the constellated lute sends shimmering melancholy waves.' },
            heavy:    { nameZh: '阿基坦廢塔・古堡餘暉', name: 'Ruined Tower of Aquitaine', src: '〈失勢的王子〉', poemZh: '被毀高塔的阿基坦王子，於午夜巴黎重拾失落王冠！', poem: 'The Prince of Aquitaine rises from the ruined tower in dark splendor!' },
            special:  { nameZh: '奧蕾莉亞・夢境第二人生', name: 'Aurélia: Second Life of Dreams', src: '《奧蕾莉亞 Aurélia》', poemZh: '夢是第二人生——無形世界的門扉悄然開啟。', poem: 'The dream is a second life—gates of the invisible world swing wide.', spType: 'fast_proj', glyph: '夢' },
            special2: { nameZh: '金詩・萬物皆有靈', name: 'Vers Dorés: Golden Verses', src: '〈金詩 Vers Dorés〉', poemZh: '人啊，你以為唯有自己能思？一切石塊與花朵皆凝視著你！', poem: 'Every stone, every flower hides a spirit watching over the world!', spType: 'antiair_pillar', glyph: '星' },
            super:    { nameZh: '黑日與魯特琴・巴黎幻夢蝕', name: 'Le Soleil Noir: Eclipse of the Lute', src: '〈失勢的王子 El Desdichado〉', poemZh: '憂鬱的黑日高懸聖雅克高塔之上，千重星蝕音波橫掃午夜！', poem: 'The Black Sun of Melancholia blazes above Paris as lute shockwaves erupt!', superType: 'nerval_black_sun' }
          },
          stage: {
            id: 'nerval_paris_black_sun_tower',
            name: 'PARIS · BLACK SUN TOUR SAINT-JACQUES',
            nameZh: '巴黎・黑日高塔夢遊石街',
            region: 'europe',
            hasArt: true,
            lore: 'Surreal midnight Parisian stone square beneath the gothic Tour Saint-Jacques with a radiant black-sun solar eclipse overhead.',
            loreZh: '巴黎聖雅克哥德式高塔午夜石街、煤氣燈與夜空懸浮的熾烈黑日日蝕。'
          }
        },

        // 10. 米格爾·埃爾南德斯
        {
          id: 'miguel_hernandez',
          name: 'MIGUEL HERNÁNDEZ',
          fullName: 'MIGUEL HERNÁNDEZ 埃爾南德斯',
          nameZh: '米格爾·埃爾南德斯',
          country: 'SPAIN',
          flag: '🇪🇸',
          years: '1910–1942',
          region: 'europe',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'SHEPHERD OF LIGHTNING · 西班牙牧羊雷電詩人',
          style: 'SPANISH GENERATION OF ’36 & RESISTANCE',
          accentCol: '#d97706',
          geo: { lat: 38.08, lon: -0.94, placeZh: '奧里韋拉（西班牙）・馬德里', birth: 1910, death: 1942 },
          faction: { primary: '西班牙三六年代詩群', secondary: '反法西斯人民詩人' },
          bioZh: '西班牙二十世紀最具悲劇光輝的「牧羊人詩人」。出身貧苦牧羊家庭，全憑自學寫出驚世十四行詩集《不息的雷電》（El rayo que no cesa），獲洛爾卡與聶魯達大力賞識。西班牙內戰期間寫下慷慨激昂的《人民之風》，戰後遭佛朗哥政權囚禁，獄中為飢餓幼子寫下〈洋蔥搖籃曲〉後病逝獄中，年僅三十一歲。',
          bio: 'A self-taught Spanish goatherd hailed by Lorca and Neruda, Miguel Hernández electrified Madrid with The Unending Lightning (1936). Fighting for the Republic in the Spanish Civil War, he wrote the heartbreaking "Lullaby of the Onion" from Franco’s prison before dying at thirty-one.',
          knowledgeZh: '米格爾·埃爾南德斯在獄中得知妻子與繈褓中的幼子窮得只能靠麵包與洋蔥度日，遂含淚寫下〈洋蔥搖籃曲〉（Nanas de la cebolla），成為西班牙語世界最令人動容的父愛詩篇。',
          knowledge: 'Learning in prison that his wife and infant son had only bread and onions to eat, Hernández wrote "Lullaby of the Onion"—one of the most heartbreaking poems in Spanish literature.',
          quote: {
            quoteZh: '帶著三道傷口前來：愛的傷口、死的傷口、生命的傷口。',
            quoteEn: 'I arrived with three wounds: that of love, that of death, that of life.',
            source: '〈帶著三道傷口前來〉',
            langNote: 'Llegó con tres heridas'
          },
          moves: {
            light:    { nameZh: '橄欖之風・牧羊人突擊', name: 'Shepherd’s Olive Gust', src: '《人民之風》', poemZh: '安達盧西亞的橄欖樹與泥土賦予詩人鋼鐵般的雙手！', poem: 'Andalusian olive trees and earth forge the shepherd-poet’s strength!' },
            heavy:    { nameZh: '三道傷口・愛死與生', name: 'Three Wounds: Love, Death, Life', src: '〈帶著三道傷口前來〉', poemZh: '愛的傷口、死的傷口、生命的傷口化作不屈重擊！', poem: 'The wounds of love, death, and life strike with blazing passion!' },
            special:  { nameZh: '不息的雷電・三連閃擊', name: 'The Unending Lightning', src: '《不息的雷電 El rayo que no cesa》', poemZh: '胸膛裡奔騰著一道永不停息的雷電！', poem: 'An unending bolt of lightning erupts straight from the poet’s heart!', spType: 'hernandez_unending_lightning', glyph: '雷' },
            special2: { nameZh: '洋蔥搖籃曲・獄中星霜', name: 'Lullaby of the Onion', src: '〈洋蔥搖籃曲〉', poemZh: '洋蔥是冰霜，卻映出孩子如黎明般清澈的笑聲。', poem: 'Frost of the onion turns into a luminous shield of paternal love.', spType: 'antiair_pillar', glyph: '歌' },
            super:    { nameZh: '人民之風・奧里韋拉雷電狂潮', name: 'Winds of the People: Orihuela Storm', src: '《人民之風》《不息的雷電》', poemZh: '人民之風托舉著我前行——雷電與橄欖枝照亮整個西班牙原野！', poem: 'The winds of the people lift the storm—lightning blazes across the olive hills!', superType: 'global_echo' }
          },
          stage: {
            id: 'hernandez_orihuela_olive_storm',
            name: 'ORIHUELA · OLIVE GROVE LIGHTNING RIDGE',
            nameZh: '奧里韋拉・橄欖林不息雷電原',
            region: 'europe',
            hasArt: true,
            lore: 'Sun-baked Spanish threshing terrace framed by gnarled Orihuela olive trees and dramatic white-gold lightning clouds.',
            loreZh: '西班牙奧里韋拉古橄欖林山脊、紅土麥場與不息金白雷電風雲。'
          }
        },

        // 11. 哈特·克萊恩
        {
          id: 'hart_crane',
          name: 'HART CRANE',
          fullName: 'HART CRANE 哈特·克萊恩',
          nameZh: '哈特·克萊恩',
          country: 'UNITED STATES',
          flag: '🇺🇸',
          years: '1899–1932',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'BROOKLYN BRIDGE MYTHMAKER · 爵士時代大橋史詩詩人',
          style: 'AMERICAN HIGH MODERNIST VISIONARY',
          accentCol: '#f97316',
          geo: { lat: 40.71, lon: -74.00, placeZh: '俄亥俄・紐約布魯克林', birth: 1899, death: 1932 },
          faction: { primary: '美國現代主義詩派', secondary: '惠特曼浪漫史詩傳人' },
          bioZh: '美國二十世紀最具狂喜語言魔力的現代主義詩人。為了回應艾略特《荒原》的悲觀基調，他承繼惠特曼的精神，以紐約布魯克林大橋為核心意象寫成現代史詩《橋》（The Bridge, 1930），將鋼鐵懸索化作跨越美國神話、爵士樂與大西洋的「豎琴與祭壇」。',
          bio: 'Answering T. S. Eliot’s bleak Waste Land with ecstatic Whitmanesque vision, Hart Crane turned New York’s Brooklyn Bridge into "harp and altar" in his towering 1930 modernist epic The Bridge, forging one of the richest lyric idioms in American poetry.',
          knowledgeZh: '創作《橋》期間，哈特·克萊恩曾租住於布魯克林高地 110 Columbia Heights——巧合的是，那正是當年建造布魯克林大橋的總工程師華盛頓·羅布林養病督工的同一間窗前房間！',
          knowledge: 'While writing The Bridge, Crane lived in the exact Brooklyn Heights apartment from which chief engineer Washington Roebling had once watched the Brooklyn Bridge being built.',
          quote: {
            quoteZh: '喔豎琴與祭壇，狂怒熔鑄而成！你以懸索跨越怒海，向我們低語那無名的神話。',
            quoteEn: 'O harp and altar, of the fury fused, (How could mere toil align thy choiring strings!)—lend a myth to God.',
            source: '《橋・序詩：致布魯克林大橋》',
            langNote: 'The Bridge: To Brooklyn Bridge'
          },
          moves: {
            light:    { nameZh: '海鷗展翼・東河晨弧', name: 'Seagull’s Inviolate Curve', src: '〈致布魯克林大橋〉', poemZh: '海鷗在紐約港灣劃出白銀般不可侵犯的弧線。', poem: 'A seagull sheds white rings of tumult above the East River.' },
            heavy:    { nameZh: '白色建築・爵士狂想', name: 'White Buildings Resonance', src: '《白色建築 White Buildings》', poemZh: '在爵士時代的鋼鐵與海浪之間迸發熾烈詞鋒！', poem: 'Jazz-Age steel and ocean light ignite in ecstatic cadence!' },
            special:  { nameZh: '航海・加勒比蔚藍波', name: 'Voyages: Azure Undertow', src: '〈航海 Voyages〉', poemZh: '愛啊，在蔚藍深海的潮汐之上托起不沉的詞句！', poem: 'Permit me voyage, love, into your hands across the azure swell!', spType: 'fast_proj', glyph: '帆' },
            special2: { nameZh: '地鐵隧道・大都會火光', name: 'The Tunnel: Subway Surge', src: '《橋・隧道》', poemZh: '穿過曼哈頓地底的鋼鐵長龍，重見星光與黎明！', poem: 'Thundering through Manhattan’s iron tunnel back toward the dawn!', spType: 'antiair_pillar', glyph: '鋼' },
            super:    { nameZh: '布魯克林大橋・鋼索豎琴', name: 'The Bridge: Harp & Altar of Steel', src: '《橋 The Bridge》', poemZh: '喔豎琴與祭壇！布魯克林大橋千道鋼索在暮光中齊聲共鳴！', poem: 'O harp and altar—Brooklyn Bridge’s steel cables sing in golden twilight!', superType: 'crane_brooklyn_harp' }
          },
          stage: {
            id: 'crane_brooklyn_bridge_dusk',
            name: 'NEW YORK · BROOKLYN BRIDGE HARP DUSK',
            nameZh: '紐約・布魯克林大橋鋼索黃昏',
            region: 'americas',
            hasArt: true,
            lore: 'Wooden promenade of the Brooklyn Bridge at dramatic 1920s amber twilight with soaring gothic arches and glowing steel cables.',
            loreZh: '1920 年代紐約布魯克林大橋木質步道、哥德式巨塔、暮光鋼索與曼哈頓天際線。'
          }
        },

        // 12. 塞西莉亞·梅雷萊斯
        {
          id: 'cecilia_meireles',
          name: 'CECÍLIA MEIRELES',
          fullName: 'CECÍLIA MEIRELES 梅雷萊斯',
          nameZh: '塞西莉亞·梅雷萊斯',
          country: 'BRAZIL',
          flag: '🇧🇷',
          years: '1901–1964',
          region: 'americas',
          hasPortrait: true,
          hasSprite: true,
          archetype: 'LUSOPHONE LYRIC MIRROR · 巴西音樂抒情魔鏡女詩人',
          style: 'BRAZILIAN NEO-SYMBOLIST & HISTORICAL BALLAD',
          accentCol: '#2563eb',
          geo: { lat: -20.38, lon: -43.50, placeZh: '里約熱內盧・歐魯普雷圖（巴西）', birth: 1901, death: 1964 },
          faction: { primary: '巴西現代主義女聲', secondary: '葡語音樂抒情大師' },
          bioZh: '巴西二十世紀最傑出的女詩人、教育家與記者，以空靈音樂性與深邃時間感聞名葡語世界。代表詩集《旅行》（Viagem）榮獲巴西文學院大獎，長篇歷史敘事詩《米納斯起義謠曲》（Romanceiro da Inconfidência）以歐魯普雷圖黃金山城為背景，歌詠十八世紀巴西爭取獨立的自由烈士。',
          bio: 'Brazil’s foremost twentieth-century woman poet, Cecília Meireles fused luminous musicality with philosophical depth in Voyage (Viagem) and the monumental historical ballad cycle Romanceiro da Inconfidência, honoring the freedom martyrs of colonial Ouro Preto.',
          knowledgeZh: '塞西莉亞·梅雷萊斯也是巴西兒童圖書館運動的先驅，在里約熱內盧創辦了巴西第一座公共兒童圖書館，她筆下的〈肖像〉（Retrato）是葡語世界最常被朗誦的抒情名詩。',
          knowledge: 'A tireless educator who founded Brazil’s first public children’s library in Rio de Janeiro, Meireles wrote "Portrait" (Retrato)—one of the most recited lyric poems in the Portuguese language.',
          quote: {
            quoteZh: '自由——這個詞語餵養著人類的夢想：無人能完全解釋它，卻也沒有人不懂它的意思。',
            quoteEn: 'Liberty—that word which nourishes human dreams: there is no one who can explain it, and no one who does not understand it.',
            source: '《米納斯起義謠曲》（Romanceiro da Inconfidência）',
            langNote: '巴西獨立精神名句'
          },
          moves: {
            light:    { nameZh: '肖像・時間之鏡', name: 'Portrait in the Mirror', src: '〈肖像 Retrato〉', poemZh: '我曾有過另一副容顏——光陰在古鏡中悄然流逝。', poem: 'An antique golden mirror reflects the swift, tender passage of time.' },
            heavy:    { nameZh: '主題曲・如風歌唱', name: 'Motivo: I Sing Because the Moment Exists', src: '〈主題曲 Motivo〉', poemZh: '我歌唱，因為此刻存在，而我的生命是完整的！', poem: 'I sing because the moment exists and my life is complete!' },
            special:  { nameZh: '旅行 Viagem・蔚藍絲浪', name: 'Viagem: Sapphire Silk Wave', src: '《旅行 Viagem》', poemZh: '風與音樂交織成無形的絲波穿越山谷。', poem: 'Wind and music weave shimmering sapphire waves across the hills.', spType: 'fast_proj', glyph: '鏡' },
            special2: { nameZh: '歐魯普雷圖暮鐘', name: 'Ouro Preto Baroque Bells', src: '《米納斯起義謠曲》', poemZh: '黃金山城的教堂暮鐘喚醒兩百年的自由記憶。', poem: 'Baroque church bells of Ouro Preto awaken two centuries of liberty.', spType: 'antiair_pillar', glyph: '鐘' },
            super:    { nameZh: '米納斯起義謠曲・自由金霧頌', name: 'Romanceiro: Golden Mist of Liberty', src: '《米納斯起義謠曲》〈主題曲〉', poemZh: '自由是餵養人類夢想的詞語——歐魯普雷圖金霧與鏡光齊耀天際！', poem: 'Liberty nourishes all human dreams—Ouro Preto blazes in golden twilight!', superType: 'global_echo' }
          },
          stage: {
            id: 'meireles_ouro_preto_gold_dusk',
            name: 'OURO PRETO · GOLDEN MIST BAROQUE PLAZA',
            nameZh: '歐魯普雷圖・金霧巴洛克山城',
            region: 'americas',
            hasArt: true,
            lore: 'Historic colonial plaza in Ouro Preto, Brazil with whitewashed baroque twin-tower churches and misty golden-hour mountains.',
            loreZh: '巴西米納斯吉拉斯歐魯普雷圖殖民石板廣場、巴洛克雙塔教堂與金霧山巒。'
          }
        }
      ]
    });
  }
})();
