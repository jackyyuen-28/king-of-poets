'use strict';

window.POET_EXPANSION_26 = [
  {
    slug: 'yin_jiang',
    sources: [{ title: 'Yin Jiang', url: 'https://zh.wikipedia.org/wiki/%E9%A3%B2%E6%B1%9F' }],
    character: {
      id: 'yin_jiang', name: 'YIN JIANG', fullName: 'YIN JIANG', nameZh: '飲江',
      country: 'HONG KONG / CHINA', flag: '🇭🇰', years: '1968–', region: 'eastasia', era: 'contemporary',
      movement: 'sinophone', archetype: 'URBAN WORDCUTTER · 城市斷句', style: 'HONG KONG STREET LANGUAGE',
      topCol: '#243A56', accentCol: '#F05D5E', pantsCol: '#111827', skin: '#D7A77E', hair: '#17161A', eyeCol: '#201C1D',
      outfit: 'modern', hairStyle: 'short', glasses: false, facial: 'none', prop: 'mic', companion: 'none', pitch: 0.93,
      stats: [4, 4, 4, 5], words: ['CITY! 城市', 'SLANG! 口語', 'CUT! 剪接', 'RIVER! 江流'],
      bio: 'Hong Kong poet and critic known for experimental, colloquial poetry and a sharp attention to urban life and cultural memory.',
      bioZh: '香港詩人、評論者，以實驗語言、口語節奏及對城市生活與文化記憶的敏銳觀察聞名。',
      knowledge: 'His work connects Hong Kong street speech, visual culture, and the instability of language.',
      knowledgeZh: '其作品將香港街頭語言、視覺文化與語言的不確定性連結。',
      moves: {
        light: { name: 'Street Syllable', nameZh: '街語切句', dmg: 7, range: 102, startup: .06, active: .08, recovery: .12, kb: 78, poem: 'A clipped phrase turns the corner first.', poemZh: '一句短句，先轉過街角。', src: 'Hong Kong poetry' },
        heavy: { name: 'Neon Punctuation', nameZh: '霓虹標點重擊', dmg: 15, range: 124, startup: .16, active: .11, recovery: .24, kb: 218, poem: 'A comma flashes where the traffic stops.', poemZh: '一枚逗號，在車流止處閃光。', src: 'Urban verse' },
        special: { name: 'River of Fragments', nameZh: '碎片江流', spType: 'lotus_bloom', dmg: 11, color: '#F05D5E', glyph: '江', poem: 'The river carries every discarded word.', poemZh: '江水載走每一個被丟棄的字。', src: 'Experimental poetry' },
        special2: { name: 'MTR Echo Cut', nameZh: '地鐵回聲剪接', spType: 'echo_chain', dmg: 12, color: '#67D6D3', glyph: '回', poem: 'One voice returns from the next carriage.', poemZh: '一個聲音，從下一節車廂回來。', src: 'Hong Kong urban poetry' },
        super: { name: 'Harbour Language Collapse', nameZh: '維港語言崩塌', superType: 'global_echo', dmg: 24, color: '#F05D5E', effectDesc: 'A layered word current sweeps across the harbour skyline.', effectDescZh: '多層語言潮流橫掃維港天際。', poem: 'Every sign becomes a sentence in the rain.', poemZh: '雨中每塊招牌，都成一句詩。', src: 'Hong Kong poetry' }
      }
    },
    stage: {
      id: 'yin_jiang_stage', name: 'HONG KONG DOUBLE-DECKER NIGHT', nameZh: '香港叮叮車・午夜字街',
      poet: 'YIN JIANG', sky: ['#07152B','#244B70','#A04455'], accent: '#F05D5E', floorCol: '#3F4652',
      gimmickId: 'typhoon', gimmick: 'CITY CURRENT · 城市字流 (Harbour gusts alter projectiles and jump arcs.)',
      lore: 'A neon tram crossing, wet shop signs, and harbour wind beneath a midnight Hong Kong skyline.',
      loreZh: '香港午夜街角的叮叮車、濕亮招牌與維港風聲，共構城市語言的高速交錯。'
    }
  },
  {
    slug: 'choi_yan_pui',
    sources: [{ title: 'Choi Yan-pui', url: 'https://zh.wikipedia.org/wiki/%E8%94%A1%E7%82%8E%E5%9F%B9' }],
    character: {
      id: 'choi_yan_pui', name: 'CHOI', fullName: 'CHOI YAN-PUI', nameZh: '蔡炎培',
      country: 'HONG KONG', flag: '🇭🇰', years: '1945–', region: 'eastasia', era: 'contemporary',
      movement: 'sinophone', archetype: 'BILINGUAL WARRIOR · 雙語詩劍', style: 'CITY & LANGUAGE',
      topCol: '#34506F', accentCol: '#FFD166', pantsCol: '#1A202C', skin: '#D4A37B', hair: '#252124', eyeCol: '#29201C',
      outfit: 'modern', hairStyle: 'short', glasses: true, facial: 'none', prop: 'book', companion: 'none', pitch: 0.9,
      stats: [3, 4, 4, 5], words: ['BILINGUAL! 雙語', 'SIGN! 招牌', 'PORT! 港口', 'VOICE! 聲線'],
      bio: 'Hong Kong poet and critic whose bilingual work explores the city, identity, language, and the changing cultural landscape.',
      bioZh: '香港詩人與評論者，作品以雙語視角探索城市、身份、語言及文化變遷。',
      knowledge: 'His poetry often examines the tension between local memory and globalized urban space.',
      knowledgeZh: '他的詩歌常探討本地記憶與全球化城市空間之間的張力。',
      moves: {
        light: { name: 'Bilingual Jab', nameZh: '雙語點刺', dmg: 6, range: 100, startup: .06, active: .08, recovery: .12, kb: 72, poem: 'Two languages meet at the same blade.', poemZh: '兩種語言，會於同一刀鋒。', src: 'Hong Kong verse' },
        heavy: { name: 'Signboard Breaker', nameZh: '招牌破擊', dmg: 14, range: 122, startup: .16, active: .11, recovery: .24, kb: 205, poem: 'A bright sign falls without losing its words.', poemZh: '亮麗招牌墜落，字句仍在。', src: 'City poetry' },
        special: { name: 'Cross-Harbour Verse', nameZh: '跨港詩潮', spType: 'tide_surge', dmg: 12, color: '#5CE1E6', glyph: '港', poem: 'The sentence crosses from one shore to another.', poemZh: '一句詩句，跨越兩岸。', src: 'Hong Kong poetry' },
        special2: { name: 'Paper Lantern Code', nameZh: '紙燈密碼', spType: 'paper_swarm', dmg: 11, color: '#FFD166', glyph: '燈', poem: 'Lanterns carry a language only the night can read.', poemZh: '紙燈承載夜色才能讀懂的語言。', src: 'Bilingual poetry' },
        super: { name: 'Two Shores, One Voice', nameZh: '兩岸一聲', superType: 'paper_universe', dmg: 23, color: '#FFD166', effectDesc: 'A bilingual manuscript unfolds into a storm of radiant characters.', effectDescZh: '雙語手稿展開，化為光字風暴。', poem: 'The city listens when two voices become one.', poemZh: '兩聲合一，城市才開始聆聽。', src: 'Hong Kong poetry' }
      }
    },
    stage: {
      id: 'choi_yan_pui_stage', name: 'CENTRAL BI-LINGUAL ARCHIVE', nameZh: '中環・雙語文字庫',
      poet: 'CHOI YAN-PUI', sky: ['#13233D','#4C6E8E','#D1A269'], accent: '#FFD166', floorCol: '#5D5B63',
      gimmickId: 'echo', gimmick: 'BILINGUAL ECHO · 雙語回聲 (Verse runes grant meter and speed.)',
      lore: 'A high-rise archive of handwritten bilingual pages, tram wires, and glowing harbor reflections.',
      loreZh: '高樓文字庫中雙語手稿、電車纜線與港灣倒影交疊，映照城市語言的流動。'
    }
  },
  {
    slug: 'yang_mu',
    sources: [{ title: 'Yang Mu', url: 'https://en.wikipedia.org/wiki/Yang_Mu' }],
    character: {
      id: 'yang_mu', name: 'YANG MU', fullName: 'YANG MU', nameZh: '楊牧',
      country: 'TAIWAN / UNITED STATES', flag: '🇹🇼🇺🇸', years: '1940–2020', region: 'eastasia', era: 'modern',
      movement: 'sinophone', archetype: 'CLASSIC-MODERN RHAPSODIST · 古今長歌', style: 'MYTH & MODERNITY',
      topCol: '#304A63', accentCol: '#D6B76B', pantsCol: '#252A34', skin: '#D6A77E', hair: '#30272C', eyeCol: '#2D2522',
      outfit: 'academic', hairStyle: 'parted', glasses: true, facial: 'none', prop: 'book', companion: 'none', pitch: 0.86,
      stats: [3, 3, 5, 5], words: ['MYTH! 神話', 'SEA! 海洋', 'CLASSIC! 古典', 'LIGHT! 光'],
      bio: 'Taiwanese-American poet, essayist, and scholar whose work joins classical Chinese memory with modern cosmopolitan experience.',
      bioZh: '臺灣裔美國詩人、散文家與學者，作品融合古典中文記憶與現代國際視野。',
      knowledge: 'His poetry combines mythology, travel, history, and formal experimentation.',
      knowledgeZh: '其詩歌融合神話、旅行、歷史與形式實驗。',
      moves: {
        light: { name: 'Scholar’s Cadence', nameZh: '學者節拍', dmg: 6, range: 104, startup: .06, active: .08, recovery: .12, kb: 74, poem: 'A measured step opens an old corridor.', poemZh: '沉着一步，打開一條古老長廊。', src: 'Taiwanese modern poetry' },
        heavy: { name: 'Aegean Column', nameZh: '愛琴石柱', dmg: 15, range: 128, startup: .17, active: .11, recovery: .25, kb: 226, poem: 'White stone rises through a sea of names.', poemZh: '白石穿過名姓之海升起。', src: 'Modern verse' },
        special: { name: 'Ancient-New Echo', nameZh: '古今回聲', spType: 'echo_chain', dmg: 12, color: '#D6B76B', glyph: '今', poem: 'The old song answers in a modern room.', poemZh: '古老歌聲，在現代房間回應。', src: 'Yang Mu poetry' },
        special2: { name: 'Sea Orbit', nameZh: '海洋軌道', spType: 'orbit_lattice', dmg: 11, color: '#6BC9D6', glyph: '海', poem: 'Blue orbits circle the memory of a shore.', poemZh: '藍色軌道，環繞海岸記憶。', src: 'Yang Mu poetry' },
        super: { name: 'The Long Classical Horizon', nameZh: '古典長天', superType: 'solar_constellation', dmg: 23, color: '#D6B76B', effectDesc: 'A constellation of classical motifs crosses a modern skyline.', effectDescZh: '古典意象星群跨越現代天際。', poem: 'Past and future meet where the horizon keeps no age.', poemZh: '過去與未來，在無歲月的天際相遇。', src: 'Yang Mu poetry' }
      }
    },
    stage: {
      id: 'yang_mu_stage', name: 'TAIPEI SEA & CLASSIC GALLERY', nameZh: '台北・海與古典畫廊',
      poet: 'YANG MU', sky: ['#10233A','#54758D','#D3B978'], accent: '#D6B76B', floorCol: '#555665',
      gimmickId: 'mutilatedsun', gimmick: 'CLASSIC SUN · 古典陽光 (Center light restores guard and health.)',
      lore: 'A coastal gallery where classical scrolls, modern glass, and an ocean horizon share the same light.',
      loreZh: '古典卷軸、現代玻璃與海平線共處一室，時間在陽光下交疊。'
    }
  },
  {
    slug: 'nalan_xingde',
    sources: [{ title: 'Nalan Xingde', url: 'https://en.wikipedia.org/wiki/Nalan_Xingde' }],
    character: {
      id: 'nalan_xingde', name: 'NALAN', fullName: 'NALAN XINGDE', nameZh: '納蘭性德',
      country: 'QING CHINA', flag: '🇨🇳', years: '1655–1685', region: 'eastasia', era: 'classical',
      movement: 'timeless', archetype: 'LONELY LYRIC DUELIST · 清詞孤影', style: 'CI POETRY & LONGING',
      topCol: '#35546B', accentCol: '#B5D6E8', pantsCol: '#25222C', skin: '#D6A982', hair: '#211E22', eyeCol: '#28231F',
      outfit: 'robes', hairStyle: 'topknot', glasses: false, facial: 'none', prop: 'fan', companion: 'none', pitch: 0.82,
      stats: [3, 4, 4, 5], words: ['LONGING! 相思', 'SNOW! 雪', 'LANTERN! 燈', 'DREAM! 夢'],
      bio: 'Qing dynasty poet from a prominent Manchu family, celebrated for lyrical ci poetry of longing, memory, and melancholy.',
      bioZh: '清代滿族詩人，出身顯赫，詞作以相思、記憶與哀愁聞名。',
      knowledge: 'His ci are often associated with the phrase “a person’s heart is like the autumn water.”',
      knowledgeZh: '其詞作常以秋水般的清澈與憂傷呈現人世離別。',
      moves: {
        light: { name: 'Snow-Lantern Jab', nameZh: '雪燈點刺', dmg: 6, range: 98, startup: .06, active: .08, recovery: .12, kb: 70, poem: 'A lantern trembles beneath the snowfall.', poemZh: '雪中燈影輕輕顫動。', src: 'Qing ci poetry' },
        heavy: { name: 'Autumn Water Break', nameZh: '秋水破勢', dmg: 14, range: 122, startup: .16, active: .11, recovery: .24, kb: 214, poem: 'The river carries a name beyond the bridge.', poemZh: '河水載著一個名字過橋。', src: 'Nalan ci' },
        special: { name: 'Lonely Lantern Orbit', nameZh: '孤燈軌道', spType: 'orbit_lattice', dmg: 11, color: '#B5D6E8', glyph: '燈', poem: 'One lantern circles the silence of the courtyard.', poemZh: '一盞孤燈，環繞庭院寂靜。', src: 'Nalan ci' },
        special2: { name: 'Dream-Thread Snare', nameZh: '夢絲纏縛', spType: 'heal_vine', dmg: 10, color: '#9FA4D9', glyph: '夢', poem: 'A silver thread gathers the edges of sleep.', poemZh: '銀絲收攏睡眠的邊界。', src: 'Nalan ci' },
        super: { name: 'Autumn Water Requiem', nameZh: '秋水長訣', superType: 'paper_universe', dmg: 23, color: '#B5D6E8', effectDesc: 'A storm of pale lanterns and folded verses crosses the arena.', effectDescZh: '淡色燈火與摺疊詩頁掠過擂台。', poem: 'The last lantern keeps a vanished road alive.', poemZh: '最後一盞燈，留下消逝的路。', src: 'Nalan ci' }
      }
    },
    stage: {
      id: 'nalan_xingde_stage', name: 'BEIJING AUTUMN WATER COURTYARD', nameZh: '北京・秋水雪庭',
      poet: 'NALAN XINGDE', sky: ['#1A2740','#586A7D','#C8CED2'], accent: '#B5D6E8', floorCol: '#69717A',
      gimmickId: 'whitesnow', gimmick: 'LANTERN SNOW · 燈雪 (Catch snow petals for healing and burn cleanse.)',
      lore: 'A Qing courtyard of snow, pale lanterns, frozen pond reflections, and willow shadows.',
      loreZh: '清代雪庭中淡燈、冰池與柳影交錯，秋水般的寂靜映照離別。'
    }
  },
  {
    slug: 'xu_zhimo',
    sources: [{ title: 'Xu Zhimo', url: 'https://en.wikipedia.org/wiki/Xu_Zhimo' }],
    character: {
      id: 'xu_zhimo', name: 'XU ZHIMO', fullName: 'XU ZHIMO', nameZh: '徐志摩',
      country: 'REPUBLIC OF CHINA', flag: '🇨🇳', years: '1897–1931', region: 'eastasia', era: 'modern',
      movement: 'sinophone', archetype: 'ROMANTIC AIR-DANCER · 康橋輕羽', style: 'ROMANTIC MODERNISM',
      topCol: '#3A4D70', accentCol: '#C8DFFF', pantsCol: '#282D3A', skin: '#D6A983', hair: '#2D2827', eyeCol: '#2D2825',
      outfit: 'academic', hairStyle: 'parted', glasses: false, facial: 'none', prop: 'pen', companion: 'butterfly', pitch: 1.05,
      stats: [3, 5, 4, 5], words: ['CAMBRIDGE! 康橋', 'CLOUD! 雲', 'LOVE! 愛', 'LIGHT! 光'],
      bio: 'Chinese modernist poet associated with the Crescent Moon Society, best known for lyrical poems about love, nature, and Cambridge.',
      bioZh: '中國新月派詩人，以愛情、自然與康橋記憶的抒情詩聞名。',
      knowledge: 'His poetry helped introduce Western romantic and modernist forms to modern Chinese verse.',
      knowledgeZh: '他的詩歌將浪漫主義與現代派形式帶入中國新詩。',
      moves: {
        light: { name: 'Cloud-Step Jab', nameZh: '雲步點刺', dmg: 6, range: 106, startup: .05, active: .08, recovery: .11, kb: 68, poem: 'A light step leaves no mark on the cloud.', poemZh: '輕盈一步，雲上不留痕。', src: 'Modern Chinese poetry' },
        heavy: { name: 'Cambridge Arc', nameZh: '康橋弧擊', dmg: 14, range: 126, startup: .15, active: .11, recovery: .23, kb: 208, poem: 'A river bends around a remembered bridge.', poemZh: '河流繞過一座記憶中的橋。', src: 'Xu Zhimo poetry' },
        special: { name: 'Soft Cloud Tide', nameZh: '柔雲潮流', spType: 'tide_surge', dmg: 11, color: '#C8DFFF', glyph: '雲', poem: 'A pale tide lifts the empty sky.', poemZh: '淡色潮流，托起無人的天空。', src: 'Xu Zhimo poetry' },
        special2: { name: 'Butterfly Letter', nameZh: '蝴蝶書箋', spType: 'homing_flock', dmg: 11, color: '#FFD6E7', glyph: '蝶', poem: 'Three folded letters flutter toward the sun.', poemZh: '三封摺疊書箋，向陽飛來。', src: 'Xu Zhimo poetry' },
        super: { name: 'Cambridge Farewell Current', nameZh: '康橋別離潮', superType: 'global_echo', dmg: 23, color: '#C8DFFF', effectDesc: 'Cloud ribbons and river light cross in a farewell arc.', effectDescZh: '雲帶與河光在告別弧線中交錯。', poem: 'The gentlest goodbye leaves the widest ripple.', poemZh: '最輕的告別，留下最寬的漣漪。', src: 'Xu Zhimo poetry' }
      }
    },
    stage: {
      id: 'xu_zhimo_stage', name: 'CAMBRIDGE RIVER & WEEPING WILLOW', nameZh: '康橋・河岸柳與雲影',
      poet: 'XU ZHIMO', sky: ['#526C91','#A8C7E5','#E4D8B7'], accent: '#C8DFFF', floorCol: '#7A796E',
      gimmickId: 'typhoon', gimmick: 'RIVER WIND · 河岸風 (Crosswinds extend jump and projectile travel.)',
      lore: 'A luminous Cambridge riverbank, weeping willows, old stone bridge, and drifting cloud reflections.',
      loreZh: '康橋河岸、垂柳、古石橋與雲影倒映，呈現徐志摩的浪漫現代詩境。'
    }
  },
  {
    slug: 'li_jinfa',
    sources: [{ title: 'Li Jinfa', url: 'https://zh.wikipedia.org/wiki/%E6%9D%8E%E9%87%91%E5%8F%91' }],
    character: {
      id: 'li_jinfa', name: 'LI JINFA', fullName: 'LI JINFA', nameZh: '李金髮',
      country: 'CHINA / FRANCE', flag: '🇨🇳🇫🇷', years: '1900–1976', region: 'eastasia', era: 'modern',
      movement: 'sinophone', archetype: 'SYMBOLIST SHADOW · 象徵幽影', style: 'FRENCH SYMBOLISM',
      topCol: '#30304A', accentCol: '#B89BFF', pantsCol: '#181722', skin: '#C99B7A', hair: '#1D1A20', eyeCol: '#24202B',
      outfit: 'longcoat', hairStyle: 'parted', glasses: false, facial: 'none', prop: 'cane', companion: 'none', pitch: 0.83,
      stats: [4, 4, 5, 5], words: ['SYMBOL! 象徵', 'SHADOW! 幽影', 'MASK! 面具', 'NIGHT! 夜'],
      bio: 'Chinese modernist poet associated with Symbolism, known for dense imagery and a dark, elusive poetic language.',
      bioZh: '中國象徵派詩人，以濃密意象、晦暗語言與新詩形式實驗聞名。',
      knowledge: 'His work helped bring French Symbolist techniques into early Chinese modern poetry.',
      knowledgeZh: '他的作品將法國象徵派技法引入中國早期現代詩。',
      moves: {
        light: { name: 'Black Rose Jab', nameZh: '黑玫瑰點刺', dmg: 7, range: 102, startup: .06, active: .08, recovery: .12, kb: 76, poem: 'A dark petal opens at the wrist.', poemZh: '一片暗色花瓣，從腕間展開。', src: 'Chinese Symbolist poetry' },
        heavy: { name: 'Veiled Statue', nameZh: '面紗雕像', dmg: 15, range: 126, startup: .17, active: .11, recovery: .25, kb: 225, poem: 'Stone remembers the face beneath the veil.', poemZh: '石頭記得面紗下的臉。', src: 'Li Jinfa poetry' },
        special: { name: 'Shadow-Step Mask', nameZh: '幽影換位', spType: 'shadow_step', dmg: 12, color: '#B89BFF', glyph: '影', poem: 'The shadow arrives before the body.', poemZh: '影子先於身體抵達。', src: 'Li Jinfa poetry' },
        special2: { name: 'French Night Paper', nameZh: '法夜紙頁', spType: 'paper_swarm', dmg: 11, color: '#7457C7', glyph: '夜', poem: 'Night folds into a letter of black paper.', poemZh: '夜色摺進一封黑紙書信。', src: 'Li Jinfa poetry' },
        super: { name: 'The Unspoken Statue', nameZh: '無聲雕像', superType: 'paper_universe', dmg: 24, color: '#B89BFF', effectDesc: 'A veiled statue splits into a storm of dark symbols.', effectDescZh: '蒙面雕像裂開，化作暗符風暴。', poem: 'What the statue cannot say, the shadow speaks.', poemZh: '雕像不能說的，影子替它說出。', src: 'Li Jinfa poetry' }
      }
    },
    stage: {
      id: 'li_jinfa_stage', name: 'PARIS BLACK-GARDEN SYMBOLIST NIGHT', nameZh: '巴黎・黑園象徵之夜',
      poet: 'LI JINFA', sky: ['#151422','#3D355A','#7B5FB5'], accent: '#B89BFF', floorCol: '#403B50',
      gimmickId: 'mirrors', gimmick: 'SYMBOLIST MIRROR · 象徵鏡界 (Edge mirrors reflect shots and warp fighters.)',
      lore: 'A Parisian black garden of veiled statues, violet mist, and mirrored water beneath moonlit ironwork.',
      loreZh: '巴黎黑園中蒙面雕像、紫霧與鏡面水池，映照象徵詩的晦暗美學。'
    }
  },
  {
    slug: 'guillaume_apollinaire',
    sources: [{ title: 'Guillaume Apollinaire', url: 'https://en.wikipedia.org/wiki/Guillaume_Apollinaire' }],
    character: {
      id: 'guillaume_apollinaire', name: 'APOLLINAIRE', fullName: 'GUILLAUME APOLLINAIRE', nameZh: '阿波利奈爾',
      country: 'FRANCE', flag: '🇫🇷', years: '1880–1918', region: 'europe', era: 'modern',
      movement: 'european', archetype: 'CALLIGRAMME STRIKER · 圖形詩戰士', style: 'AVANT-GARDE & WAR',
      topCol: '#334F72', accentCol: '#FFB703', pantsCol: '#222334', skin: '#D5A27D', hair: '#302824', eyeCol: '#352920',
      outfit: 'longcoat', hairStyle: 'parted', glasses: false, facial: 'mustache', prop: 'pen', companion: 'none', pitch: 0.96,
      stats: [4, 4, 5, 5], words: ['CALLIGRAM! 圖形詩', 'PARIS! 巴黎', 'WAR! 戰爭', 'PLANE! 飛機'],
      bio: 'French poet and art critic who helped shape Cubism and Surrealism, famous for calligrams and poems about modern Paris.',
      bioZh: '法國詩人與藝術評論者，推動立體派與超現實主義，作品以圖形詩與現代巴黎聞名。',
      knowledge: 'His collection Alcools is central to early twentieth-century French poetry.',
      knowledgeZh: '詩集《酒精》是二十世紀初法國詩歌的重要作品。',
      moves: {
        light: { name: 'Calligram Jab', nameZh: '圖形詩點刺', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 78, poem: 'A line bends into the shape of a blade.', poemZh: '一條線，彎成刀刃形狀。', src: 'Alcools (1913)' },
        heavy: { name: 'Paris Rooftop Break', nameZh: '巴黎屋頂破擊', dmg: 15, range: 124, startup: .16, active: .11, recovery: .24, kb: 220, poem: 'The rooftops open beneath a bright machine.', poemZh: '明亮機械下，屋頂敞開。', src: 'Alcools (1913)' },
        special: { name: 'Poem-Plane Paper Swarm', nameZh: '詩機紙群', spType: 'paper_swarm', dmg: 12, color: '#FFB703', glyph: '機', poem: 'Small planes carry verses across the sky.', poemZh: '小型飛機，載著詩句穿越天空。', src: 'Calligrammes (1918)' },
        special2: { name: 'Cubist Echo', nameZh: '立體回聲', spType: 'echo_chain', dmg: 11, color: '#5CE1E6', glyph: '面', poem: 'A single voice returns from many angles.', poemZh: '一個聲音，從多個角度回來。', src: 'Calligrammes (1918)' },
        super: { name: 'Calligramme City', nameZh: '圖形詩城市', superType: 'paper_universe', dmg: 24, color: '#FFB703', effectDesc: 'A vast calligram assembles into a flying Parisian city.', effectDescZh: '巨大圖形詩組成飛行巴黎。', poem: 'Paris becomes a sentence that can take flight.', poemZh: '巴黎化成一個能飛行的句子。', src: 'Calligrammes (1918)' }
      }
    },
    stage: {
      id: 'guillaume_apollinaire_stage', name: 'PARIS CALLIGRAMME AIRSHIP NIGHT', nameZh: '巴黎・圖形詩飛船夜',
      poet: 'GUILLAUME APOLLINAIRE', sky: ['#16263F','#4D6482','#D9A46A'], accent: '#FFB703', floorCol: '#625B60',
      gimmickId: 'typhoon', gimmick: 'AVANT-GARDE WIND · 前衛風 (Wind changes projectile paths.)',
      lore: 'A Paris rooftop with an airship, cubist signs, and calligrams unfolding across the night sky.',
      loreZh: '巴黎屋頂、飛船、立體招牌與夜空圖形詩，共構前衛時代的飛行幻想。'
    }
  },
  {
    slug: 'rene_char',
    sources: [{ title: 'René Char', url: 'https://en.wikipedia.org/wiki/Ren%C3%A9_Char' }],
    character: {
      id: 'rene_char', name: 'RENÉ CHAR', fullName: 'RENÉ CHAR', nameZh: '勒內・夏爾',
      country: 'FRANCE', flag: '🇫🇷', years: '1907–1988', region: 'europe', era: 'modern',
      movement: 'european', archetype: 'RESISTANCE FLAME · 抗戰火詩', style: 'SURREALISM & RESISTANCE',
      topCol: '#394A45', accentCol: '#E8A24C', pantsCol: '#202824', skin: '#D1A17C', hair: '#2C2925', eyeCol: '#2D2A24',
      outfit: 'longcoat', hairStyle: 'parted', glasses: false, facial: 'none', prop: 'flint', companion: 'none', pitch: 0.88,
      stats: [5, 3, 5, 5], words: ['FLAME! 火焰', 'STONE! 石', 'RESIST! 抗拒', 'DAWN! 黎明'],
      bio: 'French poet and Resistance member whose aphoristic poems join surrealist imagery with moral clarity and Provençal landscapes.',
      bioZh: '法國詩人與抵抗運動成員，作品以超現實意象、道德清明及普羅旺斯景觀聞名。',
      knowledge: 'His work often turns brief, compressed lines into declarations of freedom and endurance.',
      knowledgeZh: '其作品常以短促精煉的詩句宣告自由與堅持。',
      moves: {
        light: { name: 'Flint Spark', nameZh: '燧石火星', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 82, poem: 'A spark strikes where silence has hardened.', poemZh: '火星擊中已凝固的沉默。', src: 'René Char poetry' },
        heavy: { name: 'Stone-Hearth Break', nameZh: '石爐破擊', dmg: 16, range: 126, startup: .17, active: .11, recovery: .25, kb: 230, poem: 'The mountain answers with a wall of flame.', poemZh: '山嶺以火牆回應。', src: 'Fureur et mystère (1948)' },
        special: { name: 'Resistance Echo', nameZh: '抗戰回聲', spType: 'echo_chain', dmg: 12, color: '#E8A24C', glyph: '抗', poem: 'A quiet word returns with the force of a vow.', poemZh: '寂靜字句，以誓言之力回來。', src: 'Fureur et mystère (1948)' },
        special2: { name: 'Provence Flame Path', nameZh: '普羅旺斯火徑', spType: 'ground_eruption', dmg: 12, color: '#FF7B00', glyph: '火', poem: 'Red earth opens beneath the advancing light.', poemZh: '紅土在前行光線下裂開。', src: 'Feuillets d’Hypnos (1946)' },
        super: { name: 'Dawn of the Hidden Hammer', nameZh: '隱匠黎明', superType: 'solar_constellation', dmg: 25, color: '#E8A24C', effectDesc: 'Flame and stone converge in a radiant resistance constellation.', effectDescZh: '火焰與石頭凝成抗戰星群。', poem: 'At dawn, the hidden hammer strikes the future.', poemZh: '黎明時，隱匠錘擊未來。', src: 'Feuillets d’Hypnos (1946)' }
      }
    },
    stage: {
      id: 'rene_char_stage', name: 'PROVENCE HIDDEN HAMMER VALLEY', nameZh: '普羅旺斯・隱匠谷',
      poet: 'RENÉ CHAR', sky: ['#2C352F','#77613F','#E4A451'], accent: '#E8A24C', floorCol: '#76614E',
      gimmickId: 'mihyarfire', gimmick: 'RESISTANCE BRAZIERS · 抗戰火盆 (Flaming braziers coat attacks.)',
      lore: 'A Provençal stone valley, hidden resistance camps, olive groves, and orange flame at dawn.',
      loreZh: '普羅旺斯石谷、隱匿抵抗營、橄欖林與黎明火光交織。'
    }
  },
  {
    slug: 'czeslaw_milosz',
    sources: [{ title: 'Czesław Miłosz', url: 'https://en.wikipedia.org/wiki/Czes%C5%82aw_Mi%C5%82osz' }],
    character: {
      id: 'czeslaw_milosz', name: 'MIŁOSZ', fullName: 'CZESŁAW MIŁOSZ', nameZh: '米沃什',
      country: 'POLAND / UNITED STATES', flag: '🇵🇱🇺🇸', years: '1911–2004', region: 'europe', era: 'modern',
      movement: 'european', archetype: 'HISTORICAL WITNESS · 歷史見證', style: 'MEMORY & MORAL LIGHT',
      topCol: '#3D4D60', accentCol: '#E5C77F', pantsCol: '#22242B', skin: '#D1A17B', hair: '#2D2927', eyeCol: '#302A25',
      outfit: 'academic', hairStyle: 'parted', glasses: true, facial: 'none', prop: 'book', companion: 'none', pitch: 0.86,
      stats: [3, 3, 5, 5], words: ['WITNESS! 見證', 'LIGHT! 光', 'MEMORY! 記憶', 'CITY! 城市'],
      bio: 'Polish-American poet and Nobel laureate whose work examines history, exile, faith, and the moral power of attention.',
      bioZh: '波蘭裔美國詩人與諾貝爾獎得主，作品關注歷史、流亡、信仰與注視的道德力量。',
      knowledge: 'The Captive Mind analyzes intellectual life under twentieth-century authoritarian pressure.',
      knowledgeZh: '《被禁錮的頭腦》分析二十世紀威權壓力下的知識生活。',
      moves: {
        light: { name: 'Witness Jab', nameZh: '見證點刺', dmg: 6, range: 104, startup: .06, active: .08, recovery: .12, kb: 74, poem: 'Attention keeps one small truth alive.', poemZh: '注視讓一個小真實活著。', src: 'The Witness Tree (1949)' },
        heavy: { name: 'Captive Mind Break', nameZh: '禁錮頭腦破擊', dmg: 15, range: 126, startup: .17, active: .11, recovery: .25, kb: 222, poem: 'A heavy gate opens into a colder room.', poemZh: '沉重大門，開向更冷的房間。', src: 'The Captive Mind (1953)' },
        special: { name: 'Memory Orbit', nameZh: '記憶軌道', spType: 'orbit_lattice', dmg: 12, color: '#E5C77F', glyph: '記', poem: 'The past turns in a bright and orderly ring.', poemZh: '過去在明亮秩序的圓環中轉動。', src: 'The Separate Notebooks (1984)' },
        special2: { name: 'Moral Light Wave', nameZh: '道德光波', spType: 'piano_stasis_wave', dmg: 11, color: '#F6E8B1', glyph: '光', poem: 'A quiet light pauses the advancing shadow.', poemZh: '一線寂靜之光，暫停逼近的陰影。', src: 'Facing the River (1994)' },
        super: { name: 'A World of Witness', nameZh: '見證世界', superType: 'solar_constellation', dmg: 24, color: '#E5C77F', effectDesc: 'Historical images gather into a moral constellation.', effectDescZh: '歷史影像聚成道德星群。', poem: 'To see the world is to answer for it.', poemZh: '看見世界，也就是為它作答。', src: 'The Witness Tree (1949)' }
      }
    },
    stage: {
      id: 'czeslaw_milosz_stage', name: 'VILNIUS MEMORY & LIGHT ARCHIVE', nameZh: '維爾紐斯・記憶與光書庫',
      poet: 'CZESŁAW MIŁOSZ', sky: ['#1B2838','#4C6278','#C7B77D'], accent: '#E5C77F', floorCol: '#64636B',
      gimmickId: 'pianostill', gimmick: 'MEMORY STASIS · 記憶定格 (Piano chords freeze projectiles.)',
      lore: 'A Baltic archive of snow, old manuscripts, and golden windows across a remembered Vilnius.',
      loreZh: '波羅的海雪景、古老手稿與維爾紐斯金窗，映照記憶中的故城。'
    }
  },
  {
    slug: 'edith_sodergran',
    sources: [{ title: 'Edith Södergran', url: 'https://en.wikipedia.org/wiki/Edith_S%C3%B6dergran' }],
    character: {
      id: 'edith_sodergran', name: 'SÖDERGRAN', fullName: 'EDITH SÖDERGRAN', nameZh: '索德格朗',
      country: 'FINLAND', flag: '🇫🇮', years: '1892–1923', region: 'europe', era: 'modern',
      movement: 'european', archetype: 'NORDIC LIGHT-SEER · 北境光覺', style: 'MODERNISM & FUTURISM',
      topCol: '#455E72', accentCol: '#A9E4FF', pantsCol: '#252C38', skin: '#E1B08B', hair: '#B3B7B8', eyeCol: '#7AA4B6',
      outfit: 'dress', hairStyle: 'bob', glasses: false, facial: 'none', prop: 'mirror', companion: 'none', pitch: 1.08,
      stats: [3, 5, 5, 5], words: ['LIGHT! 光', 'FUTURE! 未來', 'SNOW! 雪', 'STAR! 星'],
      bio: 'Finnish-Swedish modernist poet whose terse, visionary work helped introduce Futurism and Expressionism to Nordic poetry.',
      bioZh: '芬蘭瑞典語現代詩人，以短促、遠見式語言將未來主義與表現主義帶入北歐詩歌。',
      knowledge: 'Her poems turn snow, light, and the future into vivid spiritual landscapes.',
      knowledgeZh: '她的詩將雪、光與未來轉化為鮮明的精神景觀。',
      moves: {
        light: { name: 'Star-Mirror Jab', nameZh: '星鏡點刺', dmg: 6, range: 102, startup: .05, active: .08, recovery: .11, kb: 70, poem: 'A white mirror catches a future star.', poemZh: '白色鏡面，捕捉未來星辰。', src: 'Dikter (1916)' },
        heavy: { name: 'Future Snow Break', nameZh: '未來雪破', dmg: 14, range: 124, startup: .15, active: .11, recovery: .23, kb: 210, poem: 'Snow rises toward a brighter horizon.', poemZh: '雪花向更明亮的地平線升起。', src: 'Septemberlyran (1918)' },
        special: { name: 'Nordic Lotus Light', nameZh: '北境蓮光', spType: 'lotus_bloom', dmg: 11, color: '#A9E4FF', glyph: '光', poem: 'A blue blossom opens inside the ice.', poemZh: '藍色花朵，在冰內綻放。', src: 'Dikter (1916)' },
        special2: { name: 'Future Orbit', nameZh: '未來軌道', spType: 'orbit_lattice', dmg: 11, color: '#D5F3FF', glyph: '未', poem: 'Bright paths circle a world not yet born.', poemZh: '明亮路徑，環繞尚未出生的世界。', src: 'Landet som icke är (1925)' },
        super: { name: 'The Country That Is Not', nameZh: '不存在之國', superType: 'solar_constellation', dmg: 23, color: '#A9E4FF', effectDesc: 'A northern constellation opens a luminous country beyond the horizon.', effectDescZh: '北境星群開啟地平線外的光之國。', poem: 'The future has a country, and its sky is ours.', poemZh: '未來有一個國度，天空屬於我們。', src: 'Landet som icke är (1925)' }
      }
    },
    stage: {
      id: 'edith_sodergran_stage', name: 'FINLAND WHITE-NIGHT STARFIELD', nameZh: '芬蘭・白夜星野',
      poet: 'EDITH SÖDERGRAN', sky: ['#14233A','#4F7292','#B8D9E5'], accent: '#A9E4FF', floorCol: '#6D7A83',
      gimmickId: 'pianostill', gimmick: 'WHITE-NIGHT STASIS · 白夜定格 (Piano chords freeze projectiles.)',
      lore: 'A Finnish white-night field of snow, distant stars, and a glowing mirror lake.',
      loreZh: '芬蘭白夜雪野、遠星與發光鏡湖，呈現未來詩人的極光視野。'
    }
  },
  {
    slug: 'gary_snyder',
    sources: [{ title: 'Gary Snyder', url: 'https://en.wikipedia.org/wiki/Gary_Snyder' }],
    character: {
      id: 'gary_snyder', name: 'SNYDER', fullName: 'GARY SNYDER', nameZh: '加利・史奈德',
      country: 'UNITED STATES', flag: '🇺🇸', years: '1930–', region: 'americas', era: 'contemporary',
      movement: 'beat', archetype: 'MOUNTAIN ECO-WALKER · 山林生態行者', style: 'BEAT & ECOPOETICS',
      topCol: '#3E5A49', accentCol: '#D7A94A', pantsCol: '#2D332D', skin: '#C69370', hair: '#3A332B', eyeCol: '#2E2A24',
      outfit: 'workwear', hairStyle: 'long', glasses: false, facial: 'beard', prop: 'axe', companion: 'none', pitch: 0.88,
      stats: [5, 3, 4, 4], words: ['MOUNTAIN! 山', 'FOREST! 林', 'EARTH! 地', 'ZEN! 禪'],
      bio: 'American poet, essayist, and environmental thinker associated with the Beat movement and ecological poetry.',
      bioZh: '美國詩人、散文家與環境思想者，與垮掉派及生態詩歌密切相關。',
      knowledge: 'His work draws on mountain life, Zen practice, Indigenous knowledge, and environmental ethics.',
      knowledgeZh: '其作品取材於山居生活、禪修、原住民知識與環境倫理。',
      moves: {
        light: { name: 'Trail-Step Jab', nameZh: '山徑踏刺', dmg: 7, range: 106, startup: .06, active: .08, recovery: .12, kb: 80, poem: 'A careful step opens the forest path.', poemZh: '小心一步，開出森林路徑。', src: 'Riprap (1965)' },
        heavy: { name: 'Granite Axe Break', nameZh: '花崗斧破', dmg: 16, range: 128, startup: .17, active: .11, recovery: .25, kb: 232, poem: 'Stone splits along the grain of the mountain.', poemZh: '石頭沿山脈纹理裂開。', src: 'Turtle Island (1974)' },
        special: { name: 'Tide-Surge Forest', nameZh: '潮湧森林', spType: 'tide_surge', dmg: 12, color: '#83C57A', glyph: '林', poem: 'Roots rise with the slow force of a tide.', poemZh: '根系隨緩慢潮力升起。', src: 'Riprap (1965)' },
        special2: { name: 'Mountain Orbit', nameZh: '山嶺軌道', spType: 'orbit_lattice', dmg: 11, color: '#D7A94A', glyph: '山', poem: 'The ridge circles the sky in silence.', poemZh: '山脊在沉默中環繞天空。', src: 'Turtle Island (1974)' },
        super: { name: 'Earth House of Many Rivers', nameZh: '萬川大地之家', superType: 'global_echo', dmg: 25, color: '#83C57A', effectDesc: 'River, forest, and mountain converge in an ecological wave.', effectDescZh: '河流、森林與山脈合成生態巨浪。', poem: 'A house is built where every river has a voice.', poemZh: '每條河都有聲音之處，便是家。', src: 'Turtle Island (1974)' }
      }
    },
    stage: {
      id: 'gary_snyder_stage', name: 'SIERRA HIGH-SUMMIT STREAM', nameZh: '內華達山・高峰溪流',
      poet: 'GARY SNYDER', sky: ['#183C3A','#58785C','#C6A865'], accent: '#D7A94A', floorCol: '#5B604D',
      gimmickId: 'roots', gimmick: 'FOREST ROOTS · 森林根系 (Guard reduces chip damage and counters.)',
      lore: 'A Sierra mountain stream, granite boulders, cedar forest, and a distant fire lookout.',
      loreZh: '內華達山溪、花崗岩、杉林與遠方瞭望塔，呈現山居生態詩境。'
    }
  },
  {
    slug: 'nicanor_parra',
    sources: [{ title: 'Nicanor Parra', url: 'https://en.wikipedia.org/wiki/Nicanor_Parra' }],
    character: {
      id: 'nicanor_parra', name: 'PARRA', fullName: 'NICANOR PARRA', nameZh: '尼卡諾爾・帕拉',
      country: 'CHILE', flag: '🇨🇱', years: '1914–2018', region: 'americas', era: 'modern',
      movement: 'vanguard', archetype: 'ANTI-POET TRICKSTER · 反詩術師', style: 'ANTIPOETRY & PARODY',
      topCol: '#514B54', accentCol: '#FF8F70', pantsCol: '#242229', skin: '#C48F68', hair: '#403730', eyeCol: '#2C2825',
      outfit: 'academic', hairStyle: 'messy', glasses: true, facial: 'none', prop: 'chalk', companion: 'none', pitch: 0.91,
      stats: [4, 4, 5, 5], words: ['ANTI! 反詩', 'CHAOS! 混亂', 'CHALK! 粉筆', 'JOKE! 玩笑'],
      bio: 'Chilean poet and mathematician who created antipoetry, breaking high poetic diction with ordinary speech and satire.',
      bioZh: '智利詩人與數學家，創造「反詩」，以日常語言與諷刺打破高雅詩歌語調。',
      knowledge: 'Poems and Antipoems transformed the language of modern Latin American poetry.',
      knowledgeZh: '《詩與反詩》改變了現代拉丁美洲詩歌的語言。',
      moves: {
        light: { name: 'Chalk Joke Jab', nameZh: '粉筆笑話', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 78, poem: 'A joke lands before the poem can begin.', poemZh: '詩還沒開始，笑話先落地。', src: 'Poems and Antipoems (1954)' },
        heavy: { name: 'Blackboard Collapse', nameZh: '黑板崩塌', dmg: 15, range: 126, startup: .16, active: .11, recovery: .24, kb: 220, poem: 'Every perfect line falls from the board.', poemZh: '每一行完美句子，都從黑板掉落。', src: 'Poems and Antipoems (1954)' },
        special: { name: 'Shadow-Step Antipoem', nameZh: '反詩瞬步', spType: 'shadow_step', dmg: 12, color: '#FF8F70', glyph: '反', poem: 'The poem appears where no poem should be.', poemZh: '詩出現在不該出現之處。', src: 'Antipoems (1965)' },
        special2: { name: 'Everyday Paper Burst', nameZh: '日常紙爆', spType: 'paper_swarm', dmg: 11, color: '#FFD166', glyph: '俗', poem: 'Ordinary words refuse to stay in a row.', poemZh: '日常詞語拒絕排成一列。', src: 'Antipoems (1965)' },
        super: { name: 'The End of the Poem', nameZh: '詩的終結', superType: 'global_echo', dmg: 24, color: '#FF8F70', effectDesc: 'The arena fractures into a chorus of absurd announcements.', effectDescZh: '擂台裂成荒誕公告合唱。', poem: 'Nothing is sacred, especially the final line.', poemZh: '沒有任何事神聖，尤其是最後一行。', src: 'Antipoems (1965)' }
      }
    },
    stage: {
      id: 'nicanor_parra_stage', name: 'SANTIAGO ANTIPOETRY BLACKBOARD', nameZh: '聖地亞哥・反詩黑板',
      poet: 'NICANOR PARRA', sky: ['#20202A','#514A56','#C16C60'], accent: '#FF8F70', floorCol: '#5A5456',
      gimmickId: 'heteronym', gimmick: 'ANTIPOETRY SHIFT · 反詩換陣 (Every nine seconds, power/speed/meter shifts.)',
      lore: 'A Chilean classroom of broken chalk equations, torn antipoems, and an urban skyline beyond the windows.',
      loreZh: '智利教室中粉筆方程、撕裂反詩與窗外城市天際交錯。'
    }
  },
  {
    slug: 'gabriela_mistral',
    sources: [{ title: 'Gabriela Mistral', url: 'https://en.wikipedia.org/wiki/Gabriela_Mistral' }],
    character: {
      id: 'gabriela_mistral', name: 'MISTRAL', fullName: 'GABRIELA MISTRAL', nameZh: '加夫列拉・米斯特拉爾',
      country: 'CHILE', flag: '🇨🇱', years: '1889–1957', region: 'americas', era: 'modern',
      movement: 'giants', archetype: 'MATERNAL EARTH-GUARDIAN · 大地母詩', style: 'MOTHERHOOD & LAND',
      topCol: '#4D5D45', accentCol: '#F2C14E', pantsCol: '#302B29', skin: '#B97F62', hair: '#332A26', eyeCol: '#30251F',
      outfit: 'dress', hairStyle: 'bun', glasses: false, facial: 'none', prop: 'flower', companion: 'none', pitch: 0.84,
      stats: [4, 3, 5, 5], words: ['EARTH! 大地', 'CHILD! 孩子', 'SONG! 歌', 'WINE! 酒'],
      bio: 'Chilean poet, educator, and Nobel laureate whose work centers on motherhood, the land, grief, and Latin American identity.',
      bioZh: '智利詩人、教育家與諾貝爾獎得主，作品關注母性、大地、哀傷與拉丁美洲身份。',
      knowledge: 'Desolación and Tala established her as a major voice in twentieth-century Latin American poetry.',
      knowledgeZh: '《荒涼》與《落葉》確立她在二十世紀拉丁美洲詩歌中的重要地位。',
      moves: {
        light: { name: 'Valley Flower Jab', nameZh: '谷花點刺', dmg: 6, range: 104, startup: .06, active: .08, recovery: .12, kb: 72, poem: 'A small flower protects the valley.', poemZh: '一朵小花，守護山谷。', src: 'Desolación (1922)' },
        heavy: { name: 'Andean Earth Break', nameZh: '安第斯大地破擊', dmg: 15, range: 128, startup: .17, active: .11, recovery: .25, kb: 228, poem: 'The earth rises under a mother’s song.', poemZh: '大地在母親歌聲下升起。', src: 'Tala (1938)' },
        special: { name: 'Lotus of the Andes', nameZh: '安第斯蓮華', spType: 'lotus_bloom', dmg: 12, color: '#F2C14E', glyph: '地', poem: 'Golden roots bloom beneath the mountain wind.', poemZh: '金色根系，在山風下綻放。', src: 'Tala (1938)' },
        special2: { name: 'Child-Song Echo', nameZh: '童歌回聲', spType: 'echo_chain', dmg: 11, color: '#E8D9A7', glyph: '孩', poem: 'A child’s song circles the old courtyard.', poemZh: '童歌環繞古老庭院。', src: 'Ternura (1924)' },
        super: { name: 'The Earth’s Tender Name', nameZh: '大地柔名', superType: 'solar_constellation', dmg: 24, color: '#F2C14E', effectDesc: 'Mountain, flower, and cradle light join in a radiant field.', effectDescZh: '山脈、花朵與搖籃之光合成輝域。', poem: 'Every land is a cradle held by the sun.', poemZh: '每片土地，都是太陽抱持的搖籃。', src: 'Ternura (1924)' }
      }
    },
    stage: {
      id: 'gabriela_mistral_stage', name: 'ELQUI VALLEY EARTH & FLOWER', nameZh: '埃爾基谷・大地與花',
      poet: 'GABRIELA MISTRAL', sky: ['#3A4B3C','#7E8F61','#E7BC73'], accent: '#F2C14E', floorCol: '#776A55',
      gimmickId: 'lotusmonsoon', gimmick: 'EARTH LOTUS · 大地蓮花 (Catch lotus blossoms for guard, power, and healing.)',
      lore: 'A Chilean Andean valley of vineyards, golden flowers, and a sunlit adobe schoolhouse.',
      loreZh: '智利安第斯谷地、葡萄園、金色花朵與陽光土屋學校交織。'
    }
  },
  {
    slug: 'nazim_hikmet',
    sources: [{ title: 'Nâzım Hikmet', url: 'https://en.wikipedia.org/wiki/N%C3%A2z%C4%B1m_Hikmet' }],
    character: {
      id: 'nazim_hikmet', name: 'HIKMET', fullName: 'NÂZIM HIKMET', nameZh: '納齊姆・希克梅特',
      country: 'TURKEY / USSR', flag: '🇹🇷', years: '1902–1963', region: 'middleeast', era: 'modern',
      movement: 'giants', archetype: 'REVOLUTIONARY RHYTHM · 革命節拍', style: 'FREE VERSE & HUMANISM',
      topCol: '#4A4C65', accentCol: '#FF6B6B', pantsCol: '#202330', skin: '#C99570', hair: '#2D2928', eyeCol: '#302A26',
      outfit: 'longcoat', hairStyle: 'parted', glasses: false, facial: 'mustache', prop: 'book', companion: 'none', pitch: 0.94,
      stats: [5, 4, 5, 5], words: ['RHYTHM! 節拍', 'SEA! 海', 'FREEDOM! 自由', 'SUN! 太陽'],
      bio: 'Turkish poet and playwright known for free verse, revolutionary ideals, and a vivid blend of personal love with public life.',
      bioZh: '土耳其詩人與劇作家，以自由詩、革命理想及個人愛情與公共生活的鮮明交織聞名。',
      knowledge: 'Human Landscapes from My Country is a landmark epic poem of modern Turkish literature.',
      knowledgeZh: '《我國的風景》是現代土耳其文學的重要長詩。',
      moves: {
        light: { name: 'Bosporus Jab', nameZh: '博斯普魯斯點刺', dmg: 7, range: 106, startup: .06, active: .08, recovery: .12, kb: 80, poem: 'A wave crosses the bridge in one beat.', poemZh: '一道浪花，在一拍中跨過橋。', src: 'Human Landscapes from My Country (1966)' },
        heavy: { name: 'Prison Wall Break', nameZh: '監牢牆破', dmg: 16, range: 128, startup: .17, active: .11, recovery: .25, kb: 232, poem: 'The wall shakes beneath a human name.', poemZh: '高牆在一個人名下顫動。', src: 'Poems of Nâzım Hikmet (1967)' },
        special: { name: 'Sea-Tide Revolution', nameZh: '海潮革命', spType: 'tide_surge', dmg: 13, color: '#FF6B6B', glyph: '潮', poem: 'The sea rises with a chorus of footsteps.', poemZh: '海潮隨腳步合唱升起。', src: 'Human Landscapes from My Country (1966)' },
        special2: { name: 'Freedom Rhythm', nameZh: '自由節拍', spType: 'echo_chain', dmg: 12, color: '#F7C59F', glyph: '自', poem: 'A strong beat refuses the locked door.', poemZh: '強烈節拍，拒絕鎖門。', src: 'Poems of Nâzım Hikmet (1967)' },
        super: { name: 'The Sun is a Poem', nameZh: '太陽是詩', superType: 'global_echo', dmg: 25, color: '#FF6B6B', effectDesc: 'A human-wave rises beneath an enormous red sun.', effectDescZh: '人潮在巨大紅日下升起。', poem: 'The sun keeps no borders, and neither do we.', poemZh: '太陽沒有疆界，我們也沒有。', src: 'Poems of Nâzım Hikmet (1967)' }
      }
    },
    stage: {
      id: 'nazim_hikmet_stage', name: 'ISTANBUL BOSPORUS RHYTHM', nameZh: '伊斯坦堡・博斯普魯斯節拍',
      poet: 'NÂZIM HIKMET', sky: ['#18243D','#4E5C7A','#D67A63'], accent: '#FF6B6B', floorCol: '#64616A',
      gimmickId: 'typhoon', gimmick: 'BOSPORUS WIND · 博斯普魯斯風 (Alternating gusts alter movement.)',
      lore: 'A Bosporus ferry terminal of red flags, sea mist, and city lights rising over the water.',
      loreZh: '博斯普魯斯渡輪碼頭、紅旗、海霧與城市燈火映照革命節拍。'
    }
  },
  {
    slug: 'nizar_qabbani',
    sources: [{ title: 'Nizar Qabbani', url: 'https://en.wikipedia.org/wiki/Nizar_Qabbani' }],
    character: {
      id: 'nizar_qabbani', name: 'QABBANI', fullName: 'NIZAR QABBANI', nameZh: '尼扎爾・卡巴尼',
      country: 'SYRIA', flag: '🇸🇾', years: '1923–1998', region: 'middleeast', era: 'modern',
      movement: 'giants', archetype: 'LOVE-Letter DUELIST · 情書決鬥', style: 'LOVE & POLITICAL VERSE',
      topCol: '#614A59', accentCol: '#FF8FAB', pantsCol: '#27212A', skin: '#C18D70', hair: '#302729', eyeCol: '#30252A',
      outfit: 'suit', hairStyle: 'parted', glasses: false, facial: 'mustache', prop: 'letter', companion: 'none', pitch: 0.95,
      stats: [3, 4, 5, 5], words: ['LOVE! 愛', 'LETTER! 信', 'CITY! 城', 'FREEDOM! 自由'],
      bio: 'Syrian poet and diplomat whose accessible verse joined romantic love with politics, exile, and Arab identity.',
      bioZh: '敘利亞詩人與外交官，以易懂而強烈的語言連結愛情、政治、流亡與阿拉伯身份。',
      knowledge: 'His poems became widely read across the Arab world and influenced popular modern Arabic poetry.',
      knowledgeZh: '他的詩歌在阿拉伯世界廣泛流傳，並影響現代阿拉伯通俗詩歌。',
      moves: {
        light: { name: 'Love-Letter Jab', nameZh: '情書點刺', dmg: 6, range: 102, startup: .06, active: .08, recovery: .12, kb: 74, poem: 'A folded word opens in the palm.', poemZh: '摺疊字句，在掌心展開。', src: 'Qabbani poetry' },
        heavy: { name: 'Damascus Seal Break', nameZh: '大馬士革封印破擊', dmg: 15, range: 124, startup: .16, active: .11, recovery: .24, kb: 216, poem: 'A red seal breaks over a silent room.', poemZh: '紅色封印，破開寂靜房間。', src: 'Qabbani poetry' },
        special: { name: 'Echoed Love Letter', nameZh: '回聲情書', spType: 'echo_chain', dmg: 12, color: '#FF8FAB', glyph: '愛', poem: 'One confession returns from every window.', poemZh: '一份告白，從每扇窗回來。', src: 'Nizar Qabbani poetry' },
        special2: { name: 'Rose-Paper Storm', nameZh: '玫瑰紙暴', spType: 'paper_swarm', dmg: 11, color: '#FFB3C6', glyph: '玫', poem: 'Rose petals carry the weight of a city.', poemZh: '玫瑰花瓣，載著一座城市的重量。', src: 'Nizar Qabbani poetry' },
        super: { name: 'A City Written in Love', nameZh: '愛寫之城', superType: 'global_echo', dmg: 24, color: '#FF8FAB', effectDesc: 'Love letters converge into a glowing Damascus skyline.', effectDescZh: '情書匯成發光的大馬士革天際。', poem: 'Love speaks louder than the walls around it.', poemZh: '愛說得比四周高牆更響亮。', src: 'Nizar Qabbani poetry' }
      }
    },
    stage: {
      id: 'nizar_qabbani_stage', name: 'DAMASCUS LOVE-LETTER COURTYARD', nameZh: '大馬士革・情書庭院',
      poet: 'NIZAR QABBANI', sky: ['#3B1E27','#7C3E46','#DCA06B'], accent: '#FF8FAB', floorCol: '#735B57',
      gimmickId: 'mihyarfire', gimmick: 'LOVE BRAZIERS · 情書火盆 (Braziers coat attacks with flame.)',
      lore: 'A Damascus courtyard of rose letters, carved stone arches, brass braziers, and evening jasmine.',
      loreZh: '大馬士革庭院中玫瑰書信、雕花石拱、銅火盆與夜茉莉交錯。'
    }
  },
  {
    slug: 'faiz_ahmed_faiz',
    sources: [{ title: 'Faiz Ahmed Faiz', url: 'https://en.wikipedia.org/wiki/Faiz_Ahmad_Faiz' }],
    character: {
      id: 'faiz_ahmed_faiz', name: 'FAIZ', fullName: 'FAIZ AHMED FAIZ', nameZh: '費茲・艾哈邁德・費茲',
      country: 'PAKISTAN', flag: '🇵🇰', years: '1911–1984', region: 'southasia', era: 'modern',
      movement: 'giants', archetype: 'REBEL ROMANTIC · 反抗浪漫', style: 'ROMANCE & RESISTANCE',
      topCol: '#3E4D5A', accentCol: '#D8A25F', pantsCol: '#20262C', skin: '#B98568', hair: '#2D2926', eyeCol: '#302823',
      outfit: 'longcoat', hairStyle: 'parted', glasses: false, facial: 'mustache', prop: 'pen', companion: 'none', pitch: 0.9,
      stats: [4, 4, 5, 5], words: ['LOVE! 愛', 'DAWN! 黎明', 'CHAIN! 鐵鏈', 'SONG! 歌'],
      bio: 'Pakistani poet and journalist whose verse combines romantic longing with political resistance and humane hope.',
      bioZh: '巴基斯坦詩人與記者，作品將浪漫渴望、政治抗拒與人道希望融合。',
      knowledge: 'His poems were widely sung and became part of South Asian protest and popular culture.',
      knowledgeZh: '他的詩歌廣為傳唱，並成為南亞抗議與大眾文化的一部分。',
      moves: {
        light: { name: 'Dawn-Line Jab', nameZh: '黎明詩線', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 78, poem: 'A thin line of dawn crosses the prison wall.', poemZh: '一線黎明，越過監牢高牆。', src: 'Dast-e-Saba (1952)' },
        heavy: { name: 'Chain-Breaker Verse', nameZh: '鐵鏈破詩', dmg: 16, range: 128, startup: .17, active: .11, recovery: .25, kb: 230, poem: 'Every chain remembers the hand that broke it.', poemZh: '每條鐵鏈，都記得打破它的手。', src: 'Zindan-Nama (1956)' },
        special: { name: 'Dawn Orbit', nameZh: '黎明軌道', spType: 'orbit_lattice', dmg: 12, color: '#D8A25F', glyph: '曙', poem: 'A golden orbit opens around the morning.', poemZh: '金色軌道，環繞清晨展開。', src: 'Dast-e-Saba (1952)' },
        special2: { name: 'Love & Resistance Echo', nameZh: '愛與抗議回聲', spType: 'echo_chain', dmg: 12, color: '#FF8F70', glyph: '愛', poem: 'Love answers resistance from the next room.', poemZh: '愛從隔壁回應抗議。', src: 'Zindan-Nama (1956)' },
        super: { name: 'Speak, the Dawn Has Come', nameZh: '說吧，黎明已來', superType: 'solar_constellation', dmg: 25, color: '#D8A25F', effectDesc: 'A sunrise constellation breaks a field of iron chains.', effectDescZh: '日出星群擊碎鐵鏈之場。', poem: 'The morning arrives with every unbroken voice.', poemZh: '晨光隨每個未斷聲音抵達。', src: 'Dast-e-Saba (1952)' }
      }
    },
    stage: {
      id: 'faiz_ahmed_faiz_stage', name: 'LAHORE DAWN & PRISON COURTYARD', nameZh: '拉合爾・黎明與監牢庭',
      poet: 'FAIZ AHMED FAIZ', sky: ['#2A3442','#5F625F','#D6A45D'], accent: '#D8A25F', floorCol: '#665F56',
      gimmickId: 'mutilatedsun', gimmick: 'DAWN SANCTUARY · 黎明聖域 (Center light restores guard and health.)',
      lore: 'A Lahore courtyard of iron bars, dawn light, red banners, and a large old neem tree.',
      loreZh: '拉合爾庭院中鐵欄、黎明、紅旗與古楝樹，共構浪漫抗議之場。'
    }
  },
  {
    slug: 'kamala_das',
    sources: [{ title: 'Kamala Das', url: 'https://en.wikipedia.org/wiki/Kamala_Das' }],
    character: {
      id: 'kamala_das', name: 'KAMALA DAS', fullName: 'KAMALA DAS', nameZh: '卡馬拉・達斯',
      country: 'INDIA', flag: '🇮🇳', years: '1934–2009', region: 'southasia', era: 'modern',
      movement: 'vanguard', archetype: 'CONFESSIONAL FIRE · 自白烈焰', style: 'CONFESSION & BODY',
      topCol: '#70484B', accentCol: '#FFB4A2', pantsCol: '#32252A', skin: '#B27B5E', hair: '#302522', eyeCol: '#342620',
      outfit: 'sari', hairStyle: 'long', glasses: false, facial: 'none', prop: 'flower', companion: 'none', pitch: 1.02,
      stats: [3, 4, 5, 5], words: ['BODY! 身體', 'VOICE! 聲音', 'LOVE! 愛', 'FIRE! 火'],
      bio: 'Indian poet and memoirist known for candid explorations of desire, marriage, identity, and the female self.',
      bioZh: '印度詩人與回憶錄作家，以坦率探索慾望、婚姻、身份與女性自我聞名。',
      knowledge: 'Her work writes in English and Malayalam and became influential in postcolonial Indian literature.',
      knowledgeZh: '她以英語及馬拉雅拉姆語寫作，對後殖民印度文學具有重要影響。',
      moves: {
        light: { name: 'Confessional Jab', nameZh: '自白點刺', dmg: 7, range: 102, startup: .06, active: .08, recovery: .12, kb: 78, poem: 'A truthful word steps out of the room.', poemZh: '一句真話，走出房間。', src: 'Summer in Calcutta (1965)' },
        heavy: { name: 'Anamalai Flame Break', nameZh: '安納馬來火擊', dmg: 15, range: 124, startup: .16, active: .11, recovery: .24, kb: 220, poem: 'A red flame opens the locked interior.', poemZh: '紅色火焰，打開緊鎖內心。', src: 'The Descendants (1967)' },
        special: { name: 'Paper-Sari Swarm', nameZh: '紙紗群舞', spType: 'paper_swarm', dmg: 12, color: '#FFB4A2', glyph: '身', poem: 'A silk sentence circles the honest body.', poemZh: '絲綢句子，環繞坦率身體。', src: 'Summer in Calcutta (1965)' },
        special2: { name: 'Self-Portrait Echo', nameZh: '自畫回聲', spType: 'echo_chain', dmg: 11, color: '#D7A8B4', glyph: '我', poem: 'The mirror answers with a second name.', poemZh: '鏡子以第二個名字回應。', src: 'The Descendants (1967)' },
        super: { name: 'The Wildest Body', nameZh: '最狂野的身體', superType: 'paper_universe', dmg: 24, color: '#FFB4A2', effectDesc: 'A red sari of words unfolds across the arena.', effectDescZh: '紅色詞語紗麗鋪展整座擂台。', poem: 'No silence can dress the self again.', poemZh: '沒有沉默能再次為自我穿衣。', src: 'Summer in Calcutta (1965)' }
      }
    },
    stage: {
      id: 'kamala_das_stage', name: 'KERALA MONSOON HOUSE', nameZh: '喀拉拉・季風家屋',
      poet: 'KAMALA DAS', sky: ['#243F3A','#667960','#D5A167'], accent: '#FFB4A2', floorCol: '#655C4F',
      gimmickId: 'whitesnow', gimmick: 'MONSOON BLOSSOM · 季風花瓣 (Catch petals for healing and burn cleanse.)',
      lore: 'A Kerala house in monsoon rain, red flowers, dark wood, and a flooded courtyard.',
      loreZh: '喀拉拉季風雨屋、紅花、深色木格與積水庭院交織。'
    }
  },
  {
    slug: 'forugh_farrokhzad',
    sources: [{ title: 'Forugh Farrokhzad', url: 'https://en.wikipedia.org/wiki/Forough_Farrokhzad' }],
    character: {
      id: 'forugh_farrokhzad', name: 'FARROKHZAD', fullName: 'FORUGH FARROKHZAD', nameZh: '福魯格・法羅赫扎德',
      country: 'IRAN', flag: '🇮🇷', years: '1934–1967', region: 'middleeast', era: 'modern',
      movement: 'vanguard', archetype: 'REBIRTH FLAME · 重生火焰', style: 'MODERNIST & FEMINIST',
      topCol: '#634551', accentCol: '#E68A6A', pantsCol: '#2B2228', skin: '#C18A70', hair: '#2E2525', eyeCol: '#302425',
      outfit: 'dress', hairStyle: 'bob', glasses: false, facial: 'none', prop: 'camera', companion: 'bird', pitch: 1.04,
      stats: [3, 5, 5, 5], words: ['REBIRTH! 重生', 'BIRD! 鳥', 'BODY! 身體', 'FIRE! 火'],
      bio: 'Iranian poet and filmmaker whose modernist poetry transformed the language of women, desire, and rebirth.',
      bioZh: '伊朗詩人與電影人，以現代主義語言重塑女性、慾望與重生的詩歌視野。',
      knowledge: 'Another Birth became a landmark of modern Persian poetry.',
      knowledgeZh: '《另一個出生》是現代波斯詩的重要里程碑。',
      moves: {
        light: { name: 'Bird-Feather Jab', nameZh: '鳥羽點刺', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 78, poem: 'A feather opens the first window of the morning.', poemZh: '一片羽毛，開啟清晨第一扇窗。', src: 'Another Birth (1964)' },
        heavy: { name: 'Rebirth Flame Break', nameZh: '重生火擊', dmg: 16, range: 126, startup: .17, active: .11, recovery: .25, kb: 230, poem: 'The old self burns into a new horizon.', poemZh: '舊我燃成新的地平線。', src: 'Another Birth (1964)' },
        special: { name: 'Shadow-Step Rebirth', nameZh: '重生瞬步', spType: 'shadow_step', dmg: 12, color: '#E68A6A', glyph: '生', poem: 'The self arrives from a different doorway.', poemZh: '自我從另一扇門抵達。', src: 'Another Birth (1964)' },
        special2: { name: 'Bird of the Window', nameZh: '窗中飛鳥', spType: 'homing_flock', dmg: 12, color: '#F5C6A5', glyph: '鳥', poem: 'Three birds carry the room toward the sky.', poemZh: '三隻鳥，把房間帶向天空。', src: 'The Captive (1955)' },
        super: { name: 'Another Birth', nameZh: '另一個出生', superType: 'paper_universe', dmg: 25, color: '#E68A6A', effectDesc: 'A flock of burning pages becomes a new human figure.', effectDescZh: '燃燒紙頁群化為新人形。', poem: 'I begin again where my former name ends.', poemZh: '我在舊名字終點，重新開始。', src: 'Another Birth (1964)' }
      }
    },
    stage: {
      id: 'forugh_farrokhzad_stage', name: 'TEHRAN WINDOW & BIRDS', nameZh: '德黑蘭・窗與飛鳥',
      poet: 'FORUGH FARROKHZAD', sky: ['#322A3A','#74555B','#D88B68'], accent: '#E68A6A', floorCol: '#66565A',
      gimmickId: 'duendemoon', gimmick: 'REBIRTH MOON · 重生月 (Green moon boosts aerial hits and special damage.)',
      lore: 'A Tehran apartment window, iron birds, wet rooftops, and a red dawn beyond the city.',
      loreZh: '德黑蘭公寓窗、鐵鳥、濕屋頂與城市外紅色黎明交織。'
    }
  },
  {
    slug: 'constantine_cavafy',
    sources: [{ title: 'Constantine P. Cavafy', url: 'https://en.wikipedia.org/wiki/Constantine_P._Cavafy' }],
    character: {
      id: 'constantine_cavafy', name: 'CAVAFY', fullName: 'CONSTANTINE P. CAVAFY', nameZh: '康斯坦丁・卡瓦菲斯',
      country: 'EGYPT / GREECE', flag: '🇪🇬🇬🇷', years: '1863–1933', region: 'europe', era: 'modern',
      movement: 'european', archetype: 'HISTORICAL MIRROR · 歷史之鏡', style: 'Hellenistic & URBAN MEMORY',
      topCol: '#3E4F58', accentCol: '#D1B36A', pantsCol: '#24272B', skin: '#C89270', hair: '#3D3430', eyeCol: '#302B26',
      outfit: 'suit', hairStyle: 'parted', glasses: true, facial: 'mustache', prop: 'book', companion: 'none', pitch: 0.84,
      stats: [3, 3, 5, 5], words: ['HISTORY! 歷史', 'CITY! 城市', 'WAIT! 等待', 'LIGHT! 光'],
      bio: 'Greek poet born in Alexandria, celebrated for spare poems of Hellenistic history, desire, exile, and urban memory.',
      bioZh: '生於亞歷山卓的希臘詩人，以簡潔詩句描寫希臘化歷史、慾望、流亡與城市記憶聞名。',
      knowledge: 'Poems such as “The City” and “Waiting for the Barbarians” are central to modern Greek poetry.',
      knowledgeZh: '《城市》與《等待野蠻人》是現代希臘詩歌的核心作品。',
      moves: {
        light: { name: 'Alexandria Jab', nameZh: '亞歷山卓點刺', dmg: 6, range: 104, startup: .06, active: .08, recovery: .12, kb: 74, poem: 'A city repeats the name of an old road.', poemZh: '城市重複一條古路的名字。', src: 'Cavafy poems' },
        heavy: { name: 'Barbarian Gate', nameZh: '野蠻人門擊', dmg: 15, range: 126, startup: .17, active: .11, recovery: .25, kb: 224, poem: 'The gate waits where history stops.', poemZh: '大門在歷史停住處等候。', src: 'Waiting for the Barbarians (1904)' },
        special: { name: 'Historical Orbit', nameZh: '歷史軌道', spType: 'orbit_lattice', dmg: 12, color: '#D1B36A', glyph: '史', poem: 'Old empires turn within a narrow circle.', poemZh: '古老帝國在狹窄圓圈中轉動。', src: 'Cavafy poems' },
        special2: { name: 'City Mirror', nameZh: '城市鏡像', spType: 'mirror_snipe', dmg: 11, color: '#8BC8D4', glyph: '城', poem: 'The city returns from another angle.', poemZh: '城市從另一角度回來。', src: 'The City (1910)' },
        super: { name: 'Waiting for the Barbarians', nameZh: '等待野蠻人', superType: 'solar_constellation', dmg: 24, color: '#D1B36A', effectDesc: 'An imperial constellation gathers around a silent gate.', effectDescZh: '帝國星群環繞沉默之門。', poem: 'When the hour comes, the throne has no answer.', poemZh: '時刻來臨時，王座沒有答案。', src: 'Waiting for the Barbarians (1904)' }
      }
    },
    stage: {
      id: 'constantine_cavafy_stage', name: 'ALEXANDRIA HISTORICAL WINDOW', nameZh: '亞歷山卓・歷史之窗',
      poet: 'CONSTANTINE P. CAVAFY', sky: ['#173444','#4D7180','#C8AD70'], accent: '#D1B36A', floorCol: '#69645E',
      gimmickId: 'mirrors', gimmick: 'HISTORICAL MIRROR · 歷史之鏡 (Edge mirrors reflect shots and warp fighters.)',
      lore: 'An Alexandria office of old maps, sunlit columns, harbor windows, and a waiting imperial gate.',
      loreZh: '亞歷山卓書房中古圖、陽光柱廊、港灣窗景與等候的帝國門。'
    }
  },
  {
    slug: 'george_seferis',
    sources: [{ title: 'George Seferis', url: 'https://en.wikipedia.org/wiki/George_Seferis' }],
    character: {
      id: 'george_seferis', name: 'SEFERIS', fullName: 'GEORGE SEFERIS', nameZh: '喬治・塞菲里斯',
      country: 'GREECE', flag: '🇬🇷', years: '1900–1971', region: 'europe', era: 'modern',
      movement: 'european', archetype: 'AEGEAN VOYAGER · 愛琴航行者', style: 'MYTH & EXILE',
      topCol: '#35607A', accentCol: '#84D7E8', pantsCol: '#232F3A', skin: '#C89370', hair: '#312A27', eyeCol: '#302B27',
      outfit: 'suit', hairStyle: 'parted', glasses: false, facial: 'none', prop: 'compass', companion: 'none', pitch: 0.88,
      stats: [4, 4, 5, 5], words: ['SEA! 海', 'MYTH! 神話', 'STONE! 石', 'RETURN! 回返'],
      bio: 'Greek poet and diplomat, Nobel laureate whose work joins Aegean landscapes, myth, exile, and modern history.',
      bioZh: '希臘詩人、外交官與諾貝爾獎得主，作品融合愛琴景觀、神話、流亡與現代歷史。',
      knowledge: 'The Mythistorema rewrites myth through the language of exile and a difficult return.',
      knowledgeZh: '《神話傳說》以流亡與艱難回返的語言重寫神話。',
      moves: {
        light: { name: 'Aegean Compass Jab', nameZh: '愛琴羅盤點刺', dmg: 7, range: 106, startup: .06, active: .08, recovery: .12, kb: 80, poem: 'A compass points toward an unfinished return.', poemZh: '羅盤指向尚未完成的回返。', src: 'Mythistorema (1935)' },
        heavy: { name: 'Stone Ship Break', nameZh: '石船破擊', dmg: 15, range: 128, startup: .17, active: .11, recovery: .25, kb: 228, poem: 'A ship of stone crosses a sea of silence.', poemZh: '石船穿越沉默之海。', src: 'Mythistorema (1935)' },
        special: { name: 'Aegean Tide Surge', nameZh: '愛琴潮湧', spType: 'tide_surge', dmg: 12, color: '#84D7E8', glyph: '海', poem: 'Blue water carries the myth toward shore.', poemZh: '藍色海水，把神話帶向岸邊。', src: 'Mythistorema (1935)' },
        special2: { name: 'Exile Echo', nameZh: '流亡回聲', spType: 'echo_chain', dmg: 11, color: '#C6E7E9', glyph: '返', poem: 'The road answers long after the traveler leaves.', poemZh: '旅人離開很久後，路仍回應。', src: 'Logbook III (1955)' },
        super: { name: 'The Myth of the Return', nameZh: '回返神話', superType: 'global_echo', dmg: 24, color: '#84D7E8', effectDesc: 'A sea of mythic echoes gathers around a stone ship.', effectDescZh: '神話回聲之海環繞石船。', poem: 'The return begins where the map ends.', poemZh: '回返從地圖終點開始。', src: 'Mythistorema (1935)' }
      }
    },
    stage: {
      id: 'george_seferis_stage', name: 'AEGEAN STONE-SHIP HARBOR', nameZh: '愛琴・石船港灣',
      poet: 'GEORGE SEFERIS', sky: ['#15384D','#4E7892','#C9D5C5'], accent: '#84D7E8', floorCol: '#6D7473',
      gimmickId: 'tide', gimmick: 'AEGEAN TIDE · 愛琴潮 (Periodic breakers sweep the ground.)',
      lore: 'A pale Aegean harbor of stone ships, olive groves, sea mist, and a half-sunken mythic prow.',
      loreZh: '愛琴港灣中石船、橄欖林、海霧與半沉神話船首交織。'
    }
  },
  {
    slug: 'philip_larkin',
    sources: [{ title: 'Philip Larkin', url: 'https://en.wikipedia.org/wiki/Philip_Larkin' }],
    character: {
      id: 'philip_larkin', name: 'LARKIN', fullName: 'PHILIP LARKIN', nameZh: '菲利普・拉金',
      country: 'ENGLAND', flag: '🇬🇧', years: '1922–1985', region: 'europe', era: 'modern',
      movement: 'european', archetype: 'MOURNING OBSERVER · 哀傷觀察者', style: 'MOVEMENT & DAILY LIFE',
      topCol: '#4A4D52', accentCol: '#CDB48B', pantsCol: '#24272B', skin: '#D1A17D', hair: '#3A332E', eyeCol: '#302C28',
      outfit: 'suit', hairStyle: 'parted', glasses: true, facial: 'none', prop: 'book', companion: 'none', pitch: 0.88,
      stats: [3, 3, 5, 5], words: ['TIME! 時間', 'TRAIN! 火車', 'LOSS! 失落', 'HOME! 家'],
      bio: 'English poet and librarian whose exact, unsentimental poems examine time, solitude, love, and ordinary life.',
      bioZh: '英格蘭詩人與圖書館員，以精確、不煽情的詩句觀察時間、孤獨、愛與日常生活。',
      knowledge: 'The Whitsun Weddings and High Windows are major collections of postwar British poetry.',
      knowledgeZh: '《聖靈降臨節婚禮》與《高窗》是戰後英國詩歌的重要詩集。',
      moves: {
        light: { name: 'Platform Jab', nameZh: '月台點刺', dmg: 6, range: 102, startup: .06, active: .08, recovery: .12, kb: 72, poem: 'A train leaves before the sentence is finished.', poemZh: '句子未完，火車已離站。', src: 'The Whitsun Weddings (1964)' },
        heavy: { name: 'Station Clock Break', nameZh: '車站鐘破擊', dmg: 15, range: 124, startup: .16, active: .11, recovery: .24, kb: 218, poem: 'The clock counts what the platform cannot keep.', poemZh: '鐘面計數月台無法留住的時間。', src: 'The Whitsun Weddings (1964)' },
        special: { name: 'Paper-Train Swarm', nameZh: '紙車群', spType: 'paper_swarm', dmg: 11, color: '#CDB48B', glyph: '車', poem: 'Small paper trains depart from every line.', poemZh: '小紙車從每一行詩離站。', src: 'The Whitsun Weddings (1964)' },
        special2: { name: 'Window Echo', nameZh: '高窗回聲', spType: 'echo_chain', dmg: 11, color: '#A9C8D5', glyph: '窗', poem: 'A distant voice returns through the glass.', poemZh: '遠方聲音穿過玻璃回來。', src: 'High Windows (1974)' },
        super: { name: 'The Long View of Time', nameZh: '時間遠景', superType: 'paper_universe', dmg: 23, color: '#CDB48B', effectDesc: 'Platform clocks unfold into a vast paper horizon.', effectDescZh: '月台鐘面展開成廣闊紙質地平線。', poem: 'Time passes, and the empty platform remains.', poemZh: '時間過去，空月台仍在。', src: 'The Whitsun Weddings (1964)' }
      }
    },
    stage: {
      id: 'philip_larkin_stage', name: 'HULL RAIN-STATION ARCHIVE', nameZh: '赫爾・雨月台書庫',
      poet: 'PHILIP LARKIN', sky: ['#26323D','#596773','#B7A886'], accent: '#CDB48B', floorCol: '#64636A',
      gimmickId: 'thursdayrain', gimmick: 'RAIN-STATION STORM · 雨站風暴 (Rain cleanses burn and triggers lightning.)',
      lore: 'A rain-dark Hull station, high library windows, empty benches, and a departing train beyond the glass.',
      loreZh: '赫爾雨站、圖書館高窗、空長椅與玻璃外離站列車交疊。'
    }
  },
  {
    slug: 'ted_hughes',
    sources: [{ title: 'Ted Hughes', url: 'https://en.wikipedia.org/wiki/Ted_Hughes' }],
    character: {
      id: 'ted_hughes', name: 'TED HUGHES', fullName: 'TED HUGHES', nameZh: '泰德・休斯',
      country: 'ENGLAND', flag: '🇬🇧', years: '1930–1998', region: 'europe', era: 'modern',
      movement: 'giants', archetype: 'WILD-SPEAKING PREDATOR · 野語掠獸', style: 'NATURE & MYTH',
      topCol: '#3A4438', accentCol: '#D49A4A', pantsCol: '#242824', skin: '#C48F6D', hair: '#332A24', eyeCol: '#302923',
      outfit: 'workwear', hairStyle: 'messy', glasses: false, facial: 'beard', prop: 'falcon', companion: 'hawk', pitch: 0.86,
      stats: [5, 3, 5, 5], words: ['HAWK! 鷹', 'EARTH! 地', 'BLOOD! 血', 'MOON! 月'],
      bio: 'English poet and Poet Laureate known for intense poems of animals, myth, landscape, and elemental force.',
      bioZh: '英格蘭詩人與桂冠詩人，以動物、神話、景觀與元素力量的強烈詩歌聞名。',
      knowledge: 'Crow and Birthday Letters are among his most influential collections.',
      knowledgeZh: '《烏鴉》與《生日信》是其最具影響力的詩集。',
      moves: {
        light: { name: 'Hawk-Claw Jab', nameZh: '鷹爪點刺', dmg: 7, range: 106, startup: .06, active: .08, recovery: .12, kb: 82, poem: 'A talon writes its name on the air.', poemZh: '利爪在空氣上寫下名字。', src: 'Hawk in the Rain (1957)' },
        heavy: { name: 'Crow-Wing Break', nameZh: '烏鴉翼破', dmg: 16, range: 128, startup: .17, active: .11, recovery: .25, kb: 235, poem: 'Black wings divide the earth from the sky.', poemZh: '黑翼將大地與天空劃開。', src: 'Crow (1970)' },
        special: { name: 'Shadow-Step Raptor', nameZh: '猛禽瞬步', spType: 'shadow_step', dmg: 13, color: '#D49A4A', glyph: '鷹', poem: 'The hunter lands where the eye cannot follow.', poemZh: '獵者落在目光追不上之處。', src: 'Hawk in the Rain (1957)' },
        special2: { name: 'Earth-Fang Swarm', nameZh: '大地獠牙群', spType: 'homing_flock', dmg: 12, color: '#7E6B48', glyph: '地', poem: 'The field lifts a pack of black shadows.', poemZh: '田野升起一群黑色影子。', src: 'Crow (1970)' },
        super: { name: 'The Crow’s Black Sun', nameZh: '烏鴉黑日', superType: 'solar_constellation', dmg: 26, color: '#D49A4A', effectDesc: 'A black sun gathers hawks and crow-wings around the arena.', effectDescZh: '黑日聚攏鷹翼與烏鸦群。', poem: 'Even the sun has a wild animal inside.', poemZh: '連太陽內部，也有一頭野獸。', src: 'Crow (1970)' }
      }
    },
    stage: {
      id: 'ted_hughes_stage', name: 'YORKSHIRE CROW & MOOR', nameZh: '約克郊野・烏鴉荒原',
      poet: 'TED HUGHES', sky: ['#202A24','#4A5142','#B98A53'], accent: '#D49A4A', floorCol: '#4D4D42',
      gimmickId: 'bogtremor', gimmick: 'MOOR TREMOR · 荒原震動 (Heavy blows erupt peat pillars.)',
      lore: 'A Yorkshire moor of dark peat, hawthorn, crows, and a storm-black horizon.',
      loreZh: '約克荒原的暗泥炭、山楂、烏鴉與風暴黑色地平線。'
    }
  },
  {
    slug: 'adrienne_rich',
    sources: [{ title: 'Adrienne Rich', url: 'https://en.wikipedia.org/wiki/Adrienne_Rich' }],
    character: {
      id: 'adrienne_rich', name: 'ADRIENNE RICH', fullName: 'ADRIENNE RICH', nameZh: '亞德里安・里奇',
      country: 'UNITED STATES', flag: '🇺🇸', years: '1929–2012', region: 'americas', era: 'contemporary',
      movement: 'vanguard', archetype: 'POLITICAL MIRROR · 政治之鏡', style: 'FEMINISM & SOCIAL TRUTH',
      topCol: '#4D4D65', accentCol: '#D5B4FF', pantsCol: '#252A34', skin: '#C99978', hair: '#4A3D39', eyeCol: '#302B28',
      outfit: 'academic', hairStyle: 'short', glasses: true, facial: 'none', prop: 'pen', companion: 'none', pitch: 0.92,
      stats: [3, 4, 5, 5], words: ['TRUTH! 真實', 'POWER! 權力', 'MIRROR! 鏡', 'VOICE! 聲音'],
      bio: 'American poet and essayist whose work links feminist politics, identity, language, and social responsibility.',
      bioZh: '美國詩人與散文家，作品連結女性主義政治、身份、語言與社會責任。',
      knowledge: 'Diving into the Wreck is a landmark of feminist and political poetry.',
      knowledgeZh: '《潛入沉船》是女性主義與政治詩歌的重要里程碑。',
      moves: {
        light: { name: 'Truth-Line Jab', nameZh: '真實詩線', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 78, poem: 'A clear line refuses the polished lie.', poemZh: '清晰詩線拒絕經修飪的謊言。', src: 'Diving into the Wreck (1973)' },
        heavy: { name: 'Wreckage Break', nameZh: '沉船破擊', dmg: 15, range: 126, startup: .16, active: .11, recovery: .24, kb: 220, poem: 'The old hull opens into a brighter archive.', poemZh: '老船體打開，露出更明亮的檔案。', src: 'Diving into the Wreck (1973)' },
        special: { name: 'Political Mirror', nameZh: '政治之鏡', spType: 'mirror_snipe', dmg: 12, color: '#D5B4FF', glyph: '鏡', poem: 'A mirror returns the power hidden in the room.', poemZh: '鏡子返還房間藏匿的權力。', src: 'Diving into the Wreck (1973)' },
        special2: { name: 'Voice Echo', nameZh: '聲音回聲', spType: 'echo_chain', dmg: 11, color: '#BBD4FF', glyph: '聲', poem: 'The withheld voice travels through the wall.', poemZh: '被壓下的聲音穿過高牆。', src: 'The Dream of a Common Language (1978)' },
        super: { name: 'Diving into the Wreck', nameZh: '潛入沉船', superType: 'global_echo', dmg: 24, color: '#D5B4FF', effectDesc: 'A mirrored wreck rises from the arena and reveals a radiant archive.', effectDescZh: '鏡像沉船升起，揭示發光檔案。', poem: 'We descend to see what the language kept.', poemZh: '我們下潛，查看語言保存了什麼。', src: 'Diving into the Wreck (1973)' }
      }
    },
    stage: {
      id: 'adrienne_rich_stage', name: 'NEW YORK WRECK-DIVING ARCHIVE', nameZh: '紐約・沉船潛水檔案',
      poet: 'ADRIENNE RICH', sky: ['#18233B','#465877','#B59BCA'], accent: '#D5B4FF', floorCol: '#606274',
      gimmickId: 'mirrors', gimmick: 'WRECK MIRROR · 沉船鏡 (Edge mirrors reflect shots and warp fighters.)',
      lore: 'A submerged archive of mirrors, old maps, diver lines, and a radiant wreck beneath the city.',
      loreZh: '城市下的沉船檔案：鏡面、古圖、潛水線與發光船體交疊。'
    }
  },
  {
    slug: 'marina_tsvetaeva',
    sources: [{ title: 'Marina Tsvetaeva', url: 'https://en.wikipedia.org/wiki/Marina_Tsvetaeva' }],
    character: {
      id: 'marina_tsvetaeva', name: 'TSVETAEVA', fullName: 'MARINA TSVETAEVA', nameZh: '瑪麗娜・茨維塔耶娃',
      country: 'RUSSIA / FRANCE', flag: '🇷🇺🇫🇷', years: '1892–1941', region: 'europe', era: 'modern',
      movement: 'european', archetype: 'FIERY LETTER-WARRIOR · 烈焰書信', style: 'PASSION & EXILE',
      topCol: '#58404E', accentCol: '#FF6B6B', pantsCol: '#29232A', skin: '#C99677', hair: '#372C29', eyeCol: '#302625',
      outfit: 'dress', hairStyle: 'long', glasses: false, facial: 'none', prop: 'letter', companion: 'none', pitch: 1.08,
      stats: [4, 5, 5, 5], words: ['FIRE! 火', 'LETTER! 信', 'EXILE! 流亡', 'VOICE! 聲'],
      bio: 'Russian poet known for intense lyricism, rapid rhythms, and letters and poems shaped by exile, loss, and passion.',
      bioZh: '俄羅斯詩人，以強烈抒情、急速節奏及流亡、失落與熱情塑造的書信與詩歌聞名。',
      knowledge: 'Her poems are distinguished by compressed syntax and a dramatic, fiercely personal voice.',
      knowledgeZh: '其詩以緊縮句法與戲劇化、強烈個人的聲音著稱。',
      moves: {
        light: { name: 'Letter-Flame Jab', nameZh: '書信火點', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 80, poem: 'A burning letter crosses the empty room.', poemZh: '燃燒書信，越過空房間。', src: 'Tsvetaeva poetry' },
        heavy: { name: 'Exile Wind Break', nameZh: '流亡風破', dmg: 16, range: 128, startup: .17, active: .11, recovery: .25, kb: 234, poem: 'A hard wind carries the sealed name away.', poemZh: '強風載走封住的名字。', src: 'Tsvetaeva poetry' },
        special: { name: 'Lotus Flame Rebirth', nameZh: '蓮火重生', spType: 'lotus_bloom', dmg: 12, color: '#FF6B6B', glyph: '火', poem: 'A red flower opens inside the winter letter.', poemZh: '紅花在冬日書信內綻放。', src: 'Tsvetaeva poetry' },
        special2: { name: 'Fierce Letter Echo', nameZh: '烈書回聲', spType: 'echo_chain', dmg: 12, color: '#FFB4A2', glyph: '書', poem: 'Every sentence returns with a sharper edge.', poemZh: '每一句都帶著更鋒利的邊界回來。', src: 'Tsvetaeva poetry' },
        super: { name: 'The Fiery Letter', nameZh: '烈焰書信', superType: 'paper_universe', dmg: 25, color: '#FF6B6B', effectDesc: 'A storm of burning letters assembles into a vast red bird.', effectDescZh: '燃燒書信風暴組成巨大紅鳥。', poem: 'No distance can cool the words I send.', poemZh: '沒有任何距離能冷卻我寄出的字。', src: 'Tsvetaeva poetry' }
      }
    },
    stage: {
      id: 'marina_tsvetaeva_stage', name: 'MOSCOW FIRE-LETTER ATTIC', nameZh: '莫斯科・烈焰書信閣樓',
      poet: 'MARINA TSVETAEVA', sky: ['#25202D','#64404A','#D66A61'], accent: '#FF6B6B', floorCol: '#66545A',
      gimmickId: 'nevabells', gimmick: 'LETTER BELLS · 書信鐘聲 (Bells release fighters and grant power.)',
      lore: 'A Moscow attic of burning letters, snow outside, red curtains, and a vast iron bell in the dusk.',
      loreZh: '莫斯科閣樓中燃燒書信、窗外白雪、紅幕與暮色鐵鐘交疊。'
    }
  },
  {
    slug: 'leopold_sedar_senghor',
    sources: [{ title: 'Léopold Sédar Senghor', url: 'https://en.wikipedia.org/wiki/L%C3%A9opold_S%C3%A9dar_Senghor' }],
    character: {
      id: 'leopold_sedar_senghor', name: 'SENGHOR', fullName: 'LÉOPOLD SÉDAR SENGHOR', nameZh: '利奧波德・塞達爾・桑戈爾',
      country: 'SENEGAL', flag: '🇸🇳', years: '1906–2001', region: 'africa', era: 'modern',
      movement: 'giants', archetype: 'NEGRITUDE DRUMMER · 黑性節拍', style: 'NEGRITUDE & RHYTHM',
      topCol: '#4A5535', accentCol: '#E7B64A', pantsCol: '#29291F', skin: '#77553E', hair: '#24201D', eyeCol: '#29221D',
      outfit: 'robes', hairStyle: 'short', glasses: false, facial: 'none', prop: 'drum', companion: 'none', pitch: 0.9,
      stats: [4, 4, 5, 5], words: ['RHYTHM! 節拍', 'BLACKNESS! 黑性', 'SEA! 海', 'LIGHT! 光'],
      bio: 'Senegalese poet, philosopher, and first president, central to Negritude and the celebration of African cultural identity.',
      bioZh: '塞內加爾詩人、哲學家與首任總統，是「黑人性」運動及非洲文化身份重要代表。',
      knowledge: 'His poetry connects French lyricism with African rhythm, memory, and a vision of cultural solidarity.',
      knowledgeZh: '其詩歌將法語抒情、非洲節拍、記憶與文化團結融合。',
      moves: {
        light: { name: 'Djembe Jab', nameZh: '金貝鼓點', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 80, poem: 'A handbeat opens the road of rhythm.', poemZh: '一記掌擊，開啟節拍之路。', src: 'Chants d’ombre (1945)' },
        heavy: { name: 'Sahel Drum Break', nameZh: '薩赫勒鼓破', dmg: 16, range: 128, startup: .17, active: .11, recovery: .25, kb: 234, poem: 'The drum strikes where the horizon begins.', poemZh: '鼓聲擊中地平線起點。', src: 'Hosties noires (1948)' },
        special: { name: 'Tide of Negritude', nameZh: '黑人性潮流', spType: 'tide_surge', dmg: 13, color: '#E7B64A', glyph: '節', poem: 'A deep rhythm rises across the shore.', poemZh: '深沉節拍，橫越海岸升起。', src: 'Chants d’ombre (1945)' },
        special2: { name: 'Drum Echo', nameZh: '鼓聲回響', spType: 'echo_chain', dmg: 12, color: '#F2D76F', glyph: '鼓', poem: 'One pulse returns from every village path.', poemZh: '一個脈衝，從每條村路回來。', src: 'Hosties noires (1948)' },
        super: { name: 'The Rhythm of the Earth', nameZh: '大地節拍', superType: 'global_echo', dmg: 25, color: '#E7B64A', effectDesc: 'Drum circles and golden roots become an African rhythm wave.', effectDescZh: '鼓圈與金根化成非洲節拍巨浪。', poem: 'The earth speaks in a rhythm older than borders.', poemZh: '大地以比疆界更古老的節拍說話。', src: 'Chants d’ombre (1945)' }
      }
    },
    stage: {
      id: 'leopold_sedar_senghor_stage', name: 'DAKAR ATLANTIC DRUM COURTYARD', nameZh: '達喀爾・大西洋鼓庭',
      poet: 'LÉOPOLD SÉDAR SENGHOR', sky: ['#1D3B3E','#6A7552','#D8A94E'], accent: '#E7B64A', floorCol: '#705D46',
      gimmickId: 'jazzbeat', gimmick: 'DRUM PULSE · 鼓點脈衝 (Hits in the beat window gain damage and meter.)',
      lore: 'A Dakar courtyard of drums, Atlantic waves, baobabs, and sunset-colored cloth.',
      loreZh: '達喀爾庭院中鼓聲、大西洋浪、猴麵包樹與日落布料交疊。'
    }
  },
  {
    slug: 'aime_cesaire',
    sources: [{ title: 'Aimé Césaire', url: 'https://en.wikipedia.org/wiki/Aim%C3%A9_C%C3%A9saire' }],
    character: {
      id: 'aime_cesaire', name: 'CÉSAIRE', fullName: 'AIMÉ CÉSAIRE', nameZh: '艾梅・塞澤爾',
      country: 'MARTINIQUE / FRANCE', flag: '🇲🇶🇫🇷', years: '1913–2008', region: 'americas', era: 'modern',
      movement: 'vanguard', archetype: 'NEGRITUDE VOLCANO · 黑人性火山', style: 'NEGRITUDE & SURREALISM',
      topCol: '#4A3D31', accentCol: '#F7B267', pantsCol: '#26241F', skin: '#75513A', hair: '#26201C', eyeCol: '#2D241F',
      outfit: 'suit', hairStyle: 'short', glasses: false, facial: 'none', prop: 'book', companion: 'none', pitch: 0.92,
      stats: [5, 4, 5, 5], words: ['VOLCANO! 火山', 'SEA! 海', 'FREEDOM! 自由', 'WIND! 風'],
      bio: 'Martinican poet and politician, co-founder of Negritude, whose surrealist verse forged a powerful anti-colonial language.',
      bioZh: '馬丁尼克詩人與政治家，「黑人性」共同創始人，以超現實詩歌建立強而有力的反殖民語言。',
      knowledge: 'Notebook of a Return to the Native Land is a landmark of modern Caribbean literature.',
      knowledgeZh: '《返回祖國筆記》是現代加勒比文學的重要里程碑。',
      moves: {
        light: { name: 'Volcano Spark', nameZh: '火山火星', dmg: 7, range: 104, startup: .06, active: .08, recovery: .12, kb: 82, poem: 'A spark rises from the island’s dark stone.', poemZh: '火星從島嶼暗石升起。', src: 'Notebook of a Return to the Native Land (1939)' },
        heavy: { name: 'Caribbean Earth Break', nameZh: '加勒比大地破擊', dmg: 16, range: 128, startup: .17, active: .11, recovery: .25, kb: 234, poem: 'The earth opens beneath the old empire.', poemZh: '大地在古老帝國下裂開。', src: 'Notebook of a Return to the Native Land (1939)' },
        special: { name: 'Volcanic Orbit', nameZh: '火山軌道', spType: 'orbit_lattice', dmg: 13, color: '#F7B267', glyph: '火', poem: 'A burning circle turns above the sea.', poemZh: '燃燒圓環在海上轉動。', src: 'Notebook of a Return to the Native Land (1939)' },
        special2: { name: 'Native-Land Echo', nameZh: '祖國回聲', spType: 'echo_chain', dmg: 12, color: '#7FCDBB', glyph: '祖', poem: 'The island answers from beneath the ocean.', poemZh: '島嶼從海底回應。', src: 'Notebook of a Return to the Native Land (1939)' },
        super: { name: 'Return to the Native Land', nameZh: '返回祖國', superType: 'solar_constellation', dmg: 26, color: '#F7B267', effectDesc: 'A volcanic constellation erupts through a radiant Caribbean sea.', effectDescZh: '火山星群穿越發光加勒比海。', poem: 'The island rises, and every broken name returns.', poemZh: '島嶼升起，每個破碎名字都回來。', src: 'Notebook of a Return to the Native Land (1939)' }
      }
    },
    stage: {
      id: 'aime_cesaire_stage', name: 'MARTINIQUE VOLCANIC RETURN', nameZh: '馬丁尼克・火山返鄉',
      poet: 'AIMÉ CÉSAIRE', sky: ['#302A25','#765640','#E7A35D'], accent: '#F7B267', floorCol: '#655447',
      gimmickId: 'sunstone', gimmick: 'VOLCANO PHASE · 火山相位 (Special attacks gain damage and solar rays fall.)',
      lore: 'A Martinican volcanic coast of black sand, sugar cane, blue sea, and a red sunrise above the mountain.',
      loreZh: '馬丁尼克火山海岸、黑沙、甘蔗、藍海與山頂紅日交織。'
    }
  }
];
