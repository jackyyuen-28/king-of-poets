/* ============================================================================
   THE KING OF POETS — DATA ARCHIVE (168 POETS & 170 STAGES — ONE HOME STAGE PER POET + 2 HIDDEN)
   ============================================================================ */
'use strict';

window.POET_DATA = (function(){

  const MOVEMENTS = [
    { id: 'all',       label: 'ALL POETS',             labelZh: '全部詩人',        color: '#ffd166' },
    { id: 'giants',    label: 'MODERN LAUREATES',     labelZh: '世界桂冠巨匠',   color: '#5ce1e6' },
    { id: 'beat',      label: 'BEAT & CONFESSIONAL',  labelZh: '垮掉與自白派',   color: '#ff6b6b' },
    { id: 'eastasia',  label: 'EAST ASIAN VANGUARD',  labelZh: '東亞當代先鋒',   color: '#80ed99' },
    { id: 'vanguard',  label: '21ST C. & MYTHIC',     labelZh: '廿一世紀新銳',   color: '#d5b8ff' },
    { id: 'sinophone', label: 'SINOPHONE MODERNISTS', labelZh: '華語現代群星',   color: '#ff9f43' },
    { id: 'european',  label: 'EURO-NORDIC & LATIN',  labelZh: '歐陸北歐拉美',   color: '#9bf6ff' },
    { id: 'timeless',  label: 'CLASSICS & ARCHONS',   labelZh: '經典與隱藏詩神', color: '#f72585' }
  ];

  // Interactive literary battlefields
  const STAGES = [
    {
      id: 'islanegra', name: 'ISLA NEGRA PACIFIC CLIFFS', nameZh: '智利黑島 · 太平洋懸崖',
      poet: 'Pablo Neruda · Derek Walcott',
      sky: ['#163b6e', '#5693c4', '#f2c17d'], accent: '#f3c65f', floorCol: '#9b866d',
      gimmickId: 'tide',
      gimmick: 'PACIFIC TIDE · 太平洋湧浪 (Periodic breaker wave sweeps & launches grounded fighters — jump to evade! 每10秒巨浪橫掃地面擊飛站立者)',
      lore: 'Neruda’s driftwood house perched above crashing Chilean breakers, lighthouse beams, and prow figureheads.',
      loreZh: '聶魯達面向太平洋的智利黑島故居：木造船首像陽台、燈塔光束，與不斷拍岸的巨型海浪交織海洋史詩。'
    },
    {
      id: 'sixgallery', name: 'SIX GALLERY JAZZ LOFT 1955', nameZh: '舊金山六畫廊 · 1955爵士夜',
      poet: 'Allen Ginsberg · Joy Harjo',
      sky: ['#1a0e29', '#4a1d3d', '#8c3b4a'], accent: '#ff9f1c', floorCol: '#594136',
      gimmickId: 'jazzbeat',
      gimmick: 'JAZZ BEAT PULSE · 爵士節拍共振 (Strikes on the golden Beat Pulse gain +20% DMG & +50% POW 閃燈節拍內命中增傷與雙倍集氣)',
      lore: 'The crowded San Francisco auto-shop gallery where Ginsberg premiered "Howl" amid saxophones and beatnik cheers.',
      loreZh: '1955年10月金斯堡首次公開朗誦《嚎叫》的舊金山磚牆畫廊，薩克斯風即興爵士與全場觀眾掌聲共振。'
    },
    {
      id: 'londonflat', name: '4 A.M. PRIMROSE STREET', nameZh: '倫敦凌晨四點 · 鐘罩書房街',
      poet: 'Sylvia Plath · Anne Carson',
      sky: ['#091326', '#1b3052', '#3c5678'], accent: '#ff5d73', floorCol: '#4b4e5e',
      gimmickId: 'fever4am',
      gimmick: '4 A.M. FEVER · 凌晨四點狂熱 (Below 45 HP awakens crimson Ariel Ember Aura: +25% DMG, +18% SPD & burn! 殘血觸發熾紅餘燼)',
      lore: 'Frosty London gaslamps and glowing 4 a.m. typewriter windows where Plath forged her incandescent Ariel verse.',
      loreZh: '寒冬凌晨四點的倫敦煤氣燈街道與暖黃窗燈，普拉斯於破曉前以疾書點燃《愛麗兒》的熾烈詩魂。'
    },
    {
      id: 'apollo', name: 'HARLEM APOLLO PROMENADE', nameZh: '紐約哈林 · 阿波羅霓虹大道',
      poet: 'Maya Angelou · Amanda Gorman',
      sky: ['#260d24', '#631d3d', '#b84b4b'], accent: '#ffd166', floorCol: '#574852',
      gimmickId: 'spotlight',
      gimmick: 'SOUL SPOTLIGHT · 靈魂聚光燈 (Roaming stage spotlight restores POW +8/s & gently heals standing poets 站在巡迴光柱內持續回氣補血)',
      lore: 'Art-deco theater marquee pulsing with golden bulbs along Harlem’s historic avenue of jazz and spoken-word fire.',
      loreZh: '閃爍著復古霓虹燈牌的紐約哈林區阿波羅劇院大街，安傑洛與新生代桂冠詩人在此發聲震撼世界。'
    },
    {
      id: 'galilee', name: 'GALILEE OLIVE TERRACE', nameZh: '加利利山丘 · 千年橄欖石階',
      poet: 'Mahmoud Darwish · Paul Celan',
      sky: ['#274640', '#6d8c6e', '#e6c88a'], accent: '#ede4cc', floorCol: '#b39c7d',
      gimmickId: 'roots',
      gimmick: 'OLIVE ROOTS · 大地根系庇佑 (Zero block chip DMG + every 2nd guard unleashes a counter-root shockwave 防禦零削血並反震)',
      lore: 'Sunlit limestone arches, gnarled olive groves, and fluttering parchment calligraphy across Mediterranean hills.',
      loreZh: '地中海金色陽光下的石灰岩古拱門、蒼勁橄欖樹與隨風飄揚的手寫詩行，銘刻故土記憶與不屈。'
    },
    {
      id: 'krakow', name: 'KRAKÓW CLOCKWORK SALON', nameZh: '克拉科夫 · 超現實拼貼時鐘廣場',
      poet: 'Wisława Szymborska · Miroslav Holub',
      sky: ['#1d354d', '#4c7380', '#b5c9b6'], accent: '#9bf6ff', floorCol: '#7f787d',
      gimmickId: 'clockwork',
      gimmick: 'NOTHING TWICE · 時空齒輪失重 (Every 11s the Clock chimes: spawns 2× Orbs + 3.5s Low-Gravity surreal float 每11秒雙倍靈感兼低重力)',
      lore: 'European cobblestone plaza beneath surrealist paper-collage skies, brass clockwork gears, and roaming black cats.',
      loreZh: '辛波絲卡鍾愛的超現實拼貼天空、巨大黃銅時鐘齒輪、哥德尖塔與屋頂漫步的黑貓共構時間謎題。'
    },
    {
      id: 'mossbawn', name: 'MOSSBAWN PEAT & STONES', nameZh: '愛爾蘭莫斯邦 · 泥炭古石陣',
      poet: 'Seamus Heaney · Dylan Thomas',
      sky: ['#162925', '#345443', '#8ca87d'], accent: '#e0b370', floorCol: '#5c4b3b',
      gimmickId: 'bogtremor',
      gimmick: 'BOG TREMORS · 地脈泥炭噴發 (Heavy blows & periodic earth surges erupt molten peat pillars across ground 重擊與地脈定期引爆土柱)',
      lore: 'Emerald Irish mist, megalithic standing stones, turf stacks, and glowing ancestral embers deep beneath the bog.',
      loreZh: '愛爾蘭翠綠霧靄中的遠古巨石陣與泥炭地脈，希尼以如槍之筆挖掘歷史層理與熾熱地底記憶。'
    },
    {
      id: 'coyoacan', name: 'COYOACÁN SUNSTONE TEMPLE', nameZh: '墨西哥太陽石 · 金星曆法神殿',
      poet: 'Octavio Paz · Ada Limón',
      sky: ['#4a150b', '#9e3819', '#f29f3d'], accent: '#ff9f43', floorCol: '#a67b5b',
      gimmickId: 'sunstone',
      gimmick: 'VENUS CYCLE 584 · 金星曆法太陽射線 (Solar Phase buffs Specials +25% & drops tracking sunbeams on foe 黃金相位強化必殺兼降太陽射線)',
      lore: 'Terracotta steps beneath the colossal rotating Piedra del Sol and swirling golden marigold petals.',
      loreZh: '赭紅陶瓦階梯與懸浮天際的阿茲特克太陽曆石，每當金星相位對齊即綻放灼熱詩光審判對手。'
    },
    {
      id: 'victoria', name: 'VICTORIA HARBOUR HKIPN', nameZh: '香港維多利亞港 · 國際詩歌之夜',
      poet: 'Bei Dao 北島 · Xi Xi 西西',
      sky: ['#091c3a', '#1b4978', '#5282ad'], accent: '#70d6ff', floorCol: '#697282',
      gimmickId: 'typhoon',
      gimmick: 'HARBOUR WIND · 維港詩風氣流 (Alternating East/West harbour gales push fighters, boost jumps & speed shots 陣風助推浮空與加速飛行道具)',
      lore: 'Neon Hong Kong waterfront, red-sail junk boat, mist-wrapped Lion Rock, and International Poetry Nights banners.',
      loreZh: '璀璨維港霓虹夜景、張保仔紅帆船與獅子山薄霧，「香港國際詩歌之夜」的傳奇水岸詩壇擂台。'
    },
    {
      id: 'seoul', name: 'SEOUL GLASS DRAWER SNOW', nameZh: '首爾韓屋雪庭 · 玻璃抽屜',
      poet: 'Han Kang 韓江 · Kim Hyesoon 金惠順',
      sky: ['#1c2738', '#4b5f7a', '#b8c8d8'], accent: '#e6ffe9', floorCol: '#8a8e99',
      gimmickId: 'whitesnow',
      gimmick: 'CAMELLIA SNOW · 山茶雪瓣治癒 (Catch falling crimson Camellia petals for +8 HP heal & hitstun relief 接住飄落山茶花瓣回血緩傷)',
      lore: 'Quiet Korean hanok eaves under drifting white snow, luminous glass drawers, and crimson camellia blossoms.',
      loreZh: '靜謐飄雪的傳統韓屋飛簷與發光玻璃抽屜，寒冬之中白山茶花瓣破雪飄落撫慰傷痛。'
    },
    {
      id: 'babel', name: 'THE LIBRARY OF BABEL', nameZh: '波赫士 · 巴別無限圖書館',
      poet: 'Jorge Luis Borges · Paul Celan',
      sky: ['#161021', '#2c1e3d', '#543b66'], accent: '#ffd166', floorCol: '#473a35',
      gimmickId: 'mirrors',
      gimmick: 'HEX MIRROR PORTALS · 六角鏡像瞬移門 (Edge mirrors reflect shots & warp touching fighters across the arena! 場邊雙鏡反彈飛彈兼空間瞬移)',
      lore: 'Infinite hexagonal bookshelves receding into eternity, floating brass astrolabes, and Aleph edge mirrors.',
      loreZh: '無限延伸的六角形書架迴廊、懸浮黃銅星盤與映照宇宙奇點「阿萊夫」的神秘空間傳送雙鏡。'
    },
    {
      id: 'wasteland', name: 'TWILIGHT BRIDGE & STARLIGHT', nameZh: '暮光詩橋 · 廿一世紀星河總決賽',
      poet: 'Ocean Vuong · Louise Glück · Tanikawa',
      sky: ['#0c0d24', '#2b1d47', '#73446e'], accent: '#c8d6f0', floorCol: '#59556e',
      gimmickId: 'echo',
      gimmick: 'VERSE ECHO RUNES · 星辰詩韻符陣 (Touch glowing bridge runes for +12% POW & speed burst; Supers leave power halos! 觸碰詩陣集氣加速)',
      lore: 'A luminous twilight bridge across glassy water where butterflies, iris petals, and starlight converge.',
      loreZh: '橫跨鏡面長河的暮光橋樑，帝王蝶、鳶尾花瓣與兩億光年的星塵在當代詩歌終極戰場交會。'
    },
    {
      id: 'yatou', name: 'YAU MA TEI NIGHT TEAHOUSE', nameZh: '香港油麻地 · 庶民茶室與夜市',
      poet: '也斯 Yesi · 廖偉棠 Liao Weitang',
      sky: ['#0f1829', '#23304f', '#594238'], accent: '#ff9f43', floorCol: '#594c42',
      gimmickId: 'teasteam',
      gimmick: 'DIM SUM STEAM & TEA HEAL · 蒸籠茶霧治癒 (Rising dim sum steam boosts air jumps & heals +4 HP periodically 蒸籠熱氣定期回復4HP並助跳)',
      lore: 'Clattering Hong Kong dai pai dong stalls, neon calligraphy signage, and jasmine tea steam beside antique bookshops.',
      loreZh: '閃爍漢字霓虹燈牌的油麻地街巷：大牌檔沸騰竹製點心蒸籠與老派茶樓雅座交織香港日常美學。'
    },
    {
      id: 'qinghai', name: 'DELINGHA WHEAT & OCEAN DAWN', nameZh: '青海德令哈 · 麥田與滄海日出',
      poet: '海子 Haizi · 鄭愁予 Zheng Chouyu',
      sky: ['#472814', '#b8681f', '#ffd166'], accent: '#ffd166', floorCol: '#8a6d46',
      gimmickId: 'wheatdawn',
      gimmick: 'GOLDEN WHEAT BLOOM · 春暖花開靈風 (Sunlight motes heal fighters below 40 HP & recharge +5% POW every 8s 春暖光風撫慰殘血兼回氣)',
      lore: 'Endless golden Highland wheat rippling right up to sunlit Pacific breakers and a lone timber house facing dawn.',
      loreZh: '無邊金色麥浪緊鄰湛藍大海與朝陽木屋：海子「面朝大海，春暖花開」的純淨黎明之地。'
    },
    {
      id: 'stockholm', name: 'STOCKHOLM BALTIC ICE PIANO', nameZh: '斯德哥爾摩 · 波羅的海冰原鋼琴',
      poet: 'Tomas Tranströmer 特朗斯特羅默',
      sky: ['#061324', '#103554', '#387791'], accent: '#9bf6ff', floorCol: '#698194',
      gimmickId: 'pianostill',
      gimmick: 'BLACK POSTCARD STASIS · 黑明信片琴韻瞬止 (Piano chords pause projectiles & double parry clarity every 10s 每10秒琴聲凝結飛彈)',
      lore: 'A frost-encrusted concert grand piano gleaming beneath green Nordic auroras and wooden Baltic archipelago piers.',
      loreZh: '極光輝映下的斯德哥爾摩冰封海域，木橋與結霜三角鋼琴共鳴北歐靜謐深沉的瞬間。'
    },
    {
      id: 'petersburg', name: 'ST. PETERSBURG NEVA CATHEDRAL', nameZh: '聖彼得堡 · 涅瓦河白銀大教堂',
      poet: 'Osip Mandelstam · Anna Akhmatova',
      sky: ['#0d182b', '#223654', '#587294'], accent: '#c8d6f0', floorCol: '#596170',
      gimmickId: 'nevabells',
      gimmick: 'ACMEIST CATHEDRAL BELLS · 聖詠鐘聲共振 (Resonant bells burst radial shockwaves freeing trapped fighters & +8% POW 鐘鳴爆出共鳴氣流)',
      lore: 'Imperial bronze domes above drifting Neva snowflakes where Russia’s Acmeist architects sculpted stone into sound.',
      loreZh: '大雪紛飛的涅瓦河花崗岩長堤與金頂聖堂，白銀時代詩人以建築大理石般的詞句對抗嚴寒。'
    },
    {
      id: 'lvov', name: 'LVOV SUNLIT SWIFT PLAZA', nameZh: '利沃夫 · 陽光雨燕廣場咖啡館',
      poet: 'Adam Zagajewski · R.M. Rilke',
      sky: ['#2e241b', '#755336', '#d49a56'], accent: '#f4d35e', floorCol: '#856e59',
      gimmickId: 'mutilatedsun',
      gimmick: 'PRAISE SUNLIGHT · 殘缺世界撫慰陽光 (Standing near center amber sunbeams restores Guard & +2 HP/s standing neutral 站在陽光柱中快速修復防禦條)',
      lore: 'Warm sandstone Habsburg arcades, glowing espresso windows, and wheeling evening swifts in Zagajewski’s childhood city.',
      loreZh: '奧匈帝國暖黃砂岩拱廊與暮色歸巢的雨燕群，映照〈嘗試讚美這殘缺的世界〉的溫厚微光。'
    },
    {
      id: 'taipei_deathroom', name: 'STONE CHAMBER & DRIFTWOOD HALL', nameZh: '台北超現實 · 死亡石室與漂木閣',
      poet: '洛夫 Lo Fu · 余光中 Yu Kwang-chung',
      sky: ['#0c0b14', '#231f33', '#493c5c'], accent: '#d5b8ff', floorCol: '#453e4f',
      gimmickId: 'driftwood',
      gimmick: 'SURREAL DRIFTWOOD RUNES · 漂木書法亂流 (Flying ink runes reverse knockback pressure or summon bursting black-ink orbs 飛舞墨符召喚爆裂水墨球)',
      lore: 'Cracked basalt stone archways, twisted driftwood totems, and floating obsidian mirrors suspended in nocturnal mist.',
      loreZh: '裂石拱門、千年枯木圖騰與懸浮墨鏡構築的東方超現實密室，迴盪著〈石室之死亡〉的低語。'
    },
    {
      id: 'lima_rain', name: 'LIMA & PARIS THURSDAY RAIN', nameZh: '巴黎與利馬 · 星期四黑石雨街',
      poet: 'César Vallejo 巴列霍 · Baudelaire',
      sky: ['#10141c', '#2b3342', '#525f73'], accent: '#70d6ff', floorCol: '#3f4754',
      gimmickId: 'thursdayrain',
      gimmick: 'THURSDAY STORM · 星期四雷雨洗禮 (Driving rain washes out fire burns & triggers lightning strikes every 11s 暴雨熄滅灼燒並定期落下黑石閃電)',
      lore: 'Rain-slick Parisian cobblestones and Peruvian Andean mist beneath somber storm clouds and black iron lamps.',
      loreZh: '大雨滂沱的巴黎石板街角與秘魯高地雲層，映證巴列霍預言「我將死在巴黎有雨的星期四」。'
    },
    {
      id: 'damascus', name: 'DAMASCUS MIHYAR COURTYARD', nameZh: '大馬士革 · 米赫亞爾煉金拱庭',
      poet: 'Adonis 阿多尼斯 · Mahmoud Darwish',
      sky: ['#33140b', '#7a3114', '#d97828'], accent: '#ffb703', floorCol: '#99744d',
      gimmickId: 'mihyarfire',
      gimmick: 'PHOENIX BRAZIERS · 煉金火盆增傷 (Passing through flaming desert braziers coats weapons in Phoenix Burn flame 穿過火盆為下一次重擊附加灼燒)',
      lore: 'Carved limestone muqarnas arches, flickering brass braziers, and desert phoenix embers beneath golden twilight.',
      loreZh: '金紅暮色下的古老阿拉伯雕花石拱與燃燒銅火盆，米赫亞爾在此以火焰重鑄語言的黎明。'
    },
    {
      id: 'lisbon', name: 'LISBON RUA DOS DOURADORES TRAM', nameZh: '里斯本 · 惶然錄黃電車海岸',
      poet: 'Fernando Pessoa 佩索阿 · Neruda',
      sky: ['#18293d', '#3e5e7d', '#e8a864'], accent: '#ffd166', floorCol: '#736c66',
      gimmickId: 'heteronym',
      gimmick: 'HETERONYM TRAM SHIFT · 異名電車換陣 (Yellow Tram chime shifts fighter stance bonus every 9s: Power/Speed/Meter 每9秒隨機輪換三位異名加成)',
      lore: 'Clanging vintage yellow No.28 trams climbing Atlantic cobblestones past Rua dos Douradores counting-house windows.',
      loreZh: '叮噹駛過大西洋岸斜坡的經典黃色電車與鍍金匠街書寫窗燈，佩索阿在此化身為數十個異名詩魂。'
    },
    {
      id: 'granada', name: 'GRANADA ALHAMBRA GREEN MOON', nameZh: '格拉納達 · 綠色月亮與杜恩德夜庭',
      poet: 'F. García Lorca · Emily Dickinson',
      sky: ['#051f18', '#0e4736', '#2a7d5c'], accent: '#80ed99', floorCol: '#3c544b',
      gimmickId: 'duendemoon',
      gimmick: 'GREEN WIND DUENDE · 綠風杜恩德月光 (Emerald Moon phases launch foes higher on aerial hits & +15% Special dmg 綠月升起延長浮空連段)',
      lore: 'Cypress silhouettes and Moorish fountains drenched in haunting "verde que te quiero verde" emerald moonlight.',
      loreZh: '絲柏樹影、吉他琴弦與摩爾噴泉籠罩在洛爾迦名句「綠啊，我多愛這片綠」的魔幻月光裡。'
    },
    {
      id: 'shantiniketan', name: 'SHANTINIKETAN BANYAN MONSOON', nameZh: '印度聖地尼克坦 · 榕樹蓮池聖境',
      poet: 'Rabindranath Tagore · Walt Whitman',
      sky: ['#2b1e08', '#785616', '#d6a338'], accent: '#fcbf49', floorCol: '#7d6647',
      gimmickId: 'lotusmonsoon',
      gimmick: 'GITANJALI LOTUS BLOOM · 蓮池誦歌祝福 (Golden lotus blossoms drift across stage restoring +12% Guard & +10% POW 蓮花祝福回復防禦並充能)',
      lore: 'Sun-dappled ancient banyan roots, serene lotus ponds, and saffron silk banners of Tagore’s open-air poetry university.',
      loreZh: '古老菩提榕樹垂根、金色蓮池與泰戈爾森林學院，吟誦著跨越萬物的〈吉檀迦利〉奉獻之歌。'
    },
    {
      id: 'changan', name: '★ CHANG’AN MILKY WAY PAVILION', nameZh: '盛唐長安 · 黃鶴銀河劍舞樓',
      poet: '★ 李白 Li Bai · 蘇軾 Su Shi',
      sky: ['#040717', '#101d42', '#2b4d82'], accent: '#70d6ff', floorCol: '#445169',
      gimmickId: 'celestialwine',
      gimmick: 'MILKY WAY WINE & SWORD · 九天酒劍仙氣 (Falling celestial gourds & sword-qi grant instant +25% POW & brief Super Armor 仙酒劍氣急遽回氣護體)',
      lore: 'Carved vermilion eaves floating above the cascade of the Milky Way and moonlit Yangtze clouds—apex arena of Classical Archons.',
      loreZh: '朱紅飛簷矗立於銀漢瀑布與長江明月之間，專為詩仙李白與東坡居士打造的東方浪漫巔峰殿堂。'
    },
    {
      id: 'dufu_cottage', name: 'CHENGDU DU FU THATCHED COTTAGE', nameZh: '成都杜甫草堂 · 秋風茅屋',
      poet: '杜甫 Du Fu · 白居易 Bai Juyi',
      sky: ['#202a36', '#53616c', '#c99b65'], accent: '#e6c27a', floorCol: '#665748',
      gimmickId: 'roots',
      gimmick: 'THATCHED ROOTS · 草堂根系守護 (Blocking removes chip damage; every second guard answers with a counter shockwave 防禦免削血並反震)',
      lore: 'A thatched cottage beside Huanhua Brook, where autumn leaves gather beneath old trees and a quiet scholar’s desk.',
      loreZh: '浣花溪畔的草堂竹籬與秋葉，茅簷在風雨間低伏，留下詩人關懷亂世蒼生的筆墨。'
    },
    {
      id: 'wangchuan_bamboo', name: 'WANGCHUAN BAMBOO RETREAT', nameZh: '終南山輞川 · 空翠竹林',
      poet: '王維 Wang Wei',
      sky: ['#102a32', '#376b65', '#a8b88b'], accent: '#9be0b0', floorCol: '#405749',
      gimmickId: 'bogtremor',
      gimmick: 'BAMBOO SHOOTS · 竹林地脈 (Periodic ground pillars interrupt camping and reward movement 竹根定時破土，逼使雙方走位)',
      lore: 'Misty bamboo groves and a secluded pavilion along Wangchuan, with mountain water glimmering through the leaves.',
      loreZh: '輞川山居雲霧繚繞，竹影、溪石與遠山層層相映，呈現王維詩畫相生的幽靜意境。'
    },
    {
      id: 'miluo_dragon_boat', name: 'MILUO RIVER DRAGON BOAT', nameZh: '汨羅江 · 端午龍舟競渡',
      poet: '屈原 Qu Yuan',
      sky: ['#102b42', '#39788b', '#a7c7af'], accent: '#70d6ff', floorCol: '#4d695f',
      gimmickId: 'tide',
      gimmick: 'MILUO RIVER SURGE · 汨羅江潮 (A periodic river surge sweeps across the floor; jump to evade 定時江潮橫掃地面，跳躍閃避)',
      lore: 'Dragon boats cut across a broad river beneath distant green hills, banners snapping in the wind.',
      loreZh: '青山遠列、龍舟競渡，汨羅江水映著天光與彩旗，化為紀念屈原的節日擂台。'
    },
    {
      id: 'jiangnan_rain_alley', name: 'JIANGNAN RAIN ALLEY', nameZh: '江南雨巷 · 青石長街',
      poet: '李清照 Li Qingzhao · 李商隱 Li Shangyin',
      sky: ['#17202b', '#495861', '#a2a19a'], accent: '#b8d5d3', floorCol: '#555b5a',
      gimmickId: 'typhoon',
      gimmick: 'ALLEY GUSTS · 巷口疾風 (Alternating winds shift fighters and speed projectiles 風向交替，推移格鬥者並加快飛行道具)',
      lore: 'Rain-dark flagstones, paper lanterns and tiled eaves recede into a narrow Jiangnan lane.',
      loreZh: '雨絲斜落青石板，紙傘與燈籠掩映在粉牆黛瓦之間，深巷盡頭仍有一線微光。'
    },
    {
      id: 'beigu_pavilion', name: 'BEIGU PAVILION BEACON', nameZh: '鎮江北固亭 · 烽火江天',
      poet: '辛棄疾 Xin Qiji',
      sky: ['#241b20', '#704638', '#d39b5d'], accent: '#ffb35c', floorCol: '#66534a',
      gimmickId: 'mihyarfire',
      gimmick: 'BEACON FIRE · 烽火增勢 (Cross the two beacon points to gain a brief damage boost 踏過兩處烽火位，短暫提升攻勢)',
      lore: 'A fortified hilltop pavilion overlooks the Yangtze as signal fires glow against a bronze evening sky.',
      loreZh: '北固亭高踞江岸，烽煙映照長江與遠山，辛棄疾登臨懷古的豪情化作戰場氣勢。'
    },
    {
      id: 'westlake_snow_bridge', name: 'WEST LAKE BROKEN BRIDGE SNOW', nameZh: '杭州西湖 · 斷橋殘雪',
      poet: '李清照 Li Qingzhao · 陶淵明 Tao Yuanming',
      sky: ['#293849', '#8297a2', '#d8d8d0'], accent: '#d8eff2', floorCol: '#747e82',
      gimmickId: 'whitesnow',
      gimmick: 'SNOWFALL PETALS · 雪瓣療癒 (Catch drifting snow-bright petals to recover health 接住飄落雪瓣可回復生命)',
      lore: 'The broken arch of West Lake’s bridge rests under fresh snow, with winter reeds fading into silver mist.',
      loreZh: '斷橋橫臥西湖，薄雪覆上橋欄與蘆岸，遠山沉入銀白水霧之中。'
    }
  ];

  // World poets
  const CHARS = [
    // === MOVEMENT 1: MODERN LAUREATES (6) ===
    {
      id:'neruda', name:'NERUDA', fullName:'PABLO NERUDA', nameZh:'巴勃羅·聶魯達',
      country:'CHILE', flag:'🇨🇱', years:'1904–1973', movement:'giants',
      archetype:'WAVE GRAPPLER · 海洋巨浪', style:'GREEN INK & OCEAN',
      topCol:'#1b5e3a', accentCol:'#f3c65f', pantsCol:'#e6dec8', skin:'#d99b66', hair:'#241f1c', eyeCol:'#1e1815',
      outfit:'longcoat', hairStyle:'beret', glasses:false, facial:'stache', prop:'pen', companion:'shell',
      homeStage:0, pitch:0.75, stats:[4,3,4,4],
      words:['GREEN INK! 綠墨','OCEAN! 滄海','ONION! 水晶','ANDES! 安第斯'],
      bio:'1971 Nobel Laureate from Chile. Moved seamlessly from sensual early love poems ("Twenty Love Poems") to elemental odes celebrating onions, salt, wood, and the monumental "Canto General" of Latin America.',
      bioZh:'1971年諾貝爾文學獎得主，智利人民詩人。詩風橫跨早期《二十首情詩》的熾熱浪漫、元素頌對日常萬物的深情，以及壯闊如史詩的《漫歌》與《黑島札記》。',
      knowledge:'Wrote his manuscripts exclusively in bright green ink—his personal symbol of hope—and turned his Isla Negra cliff house into a museum of ship prows and seashells.',
      knowledgeZh:'終生只用象徵希望的「綠墨水」手寫詩稿，並將智利黑島故居建造成船艙模樣，滿室收藏船首女神像與奇異海貝。',
      moves:{
        light:{name:'Green Ink Slash', nameZh:'綠墨疾劃', dmg:6, range:104, startup:0.06, active:0.09, recovery:0.12, kb:80,
          poem:'"Tonight I can write the saddest lines."', poemZh:'「今夜我可以寫出最悲傷的詩句。」', src:'Twenty Love Poems (1924)'},
        heavy:{name:'Cherry Anchor', nameZh:'春櫻重錨擊', dmg:15, range:128, startup:0.16, active:0.11, recovery:0.24, kb:230,
          poem:'"I want to do with you what spring does with the cherry trees."', poemZh:'「我想在你身上做春天在櫻桃樹上做的事。」', src:'Twenty Love Poems (1924)'},
        special:{name:'Crystal Onion Bomb', nameZh:'水晶洋蔥海嘯', spType:'bounce_wave', dmg:12, color:'#f3c65f', glyph:'蔥',
          poem:'"Onion, luminous flask, petal by petal your crystal was formed."', poemZh:'「洋蔥啊，發光的燒瓶，你的水晶由花瓣層層凝結。」', src:'Elemental Odes (1954)'},
        special2:{name:'Pacific Geyser', nameZh:'太平洋怒潮昇龍', spType:'antiair_pillar', dmg:13, color:'#2ec4b6', glyph:'浪',
          poem:'"I need the sea because it teaches me."', poemZh:'「我需要大海，因為它教導我一切。」', src:'The Sea (1964)'},
        super:{name:'Macchu Picchu Tidal Storm', nameZh:'馬丘比丘天潮洋蔥雨', superType:'onion_tsunami', dmg:22, color:'#f3c65f',
          effectDesc:'Surging Pacific wave + 5 bouncing Crystal Onions juggle enemies', effectDescZh:'太平洋湧浪擊飛＋五連水晶洋蔥彈跳追擊',
          poem:'"Rise up to be born with me, my brother! Give me silence, water, hope."', poemZh:'「與我一同崛起誕生吧，我的兄弟！賜給我沉默、潮水與希望。」', src:'Canto General (1950)'}
      }
    },
    {
      id:'angelou', name:'ANGELOU', fullName:'MAYA ANGELOU', nameZh:'瑪雅·安傑洛',
      country:'USA', flag:'🇺🇸', years:'1928–2014', movement:'giants',
      archetype:'COUNTER BRAWLER · 鋼鐵反擊', style:'MEMOIRIST AND POET',
      topCol:'#d47a14', accentCol:'#ffd166', pantsCol:'#4a1e08', skin:'#7d4620', hair:'#181210', eyeCol:'#18100d',
      outfit:'shawl', hairStyle:'turban', glasses:false, facial:'none', prop:'mic', companion:'bird',
      homeStage:3, pitch:1.08, stats:[4,3,3,5],
      words:['DIGNITY! 尊嚴','RHYTHM! 韻律','UNBOWED! 不屈','I RISE! 奮起'],
      bio:'American poet, memoirist, and civil rights champion. Her blues-infused stanzas ("Still I Rise", "Caged Bird") radiate rhythmic defiance, warmth, and ancestral resilience.',
      bioZh:'美國民權時代靈魂歌者與文學巨匠。曾任馬丁·路德·金恩夥伴，以融合藍調韻律與福音詩歌爆發力的〈我仍將奮起〉鼓舞全球無數世代。',
      knowledge:'Mute for five years after childhood trauma, she reclaimed her thunderous voice by memorizing Shakespeare, Dunbar, and world verse.',
      knowledgeZh:'童年遭遇創傷曾失語長達五年，憑藉大量背誦莎士比亞與黑人文學古典詩歌重拾語言力量，並登上克林頓總統就職大典朗誦史詩。',
      moves:{
        light:{name:'Calypso Whip', nameZh:'卡利普索旋擊', dmg:6, range:100, startup:0.06, active:0.09, recovery:0.12, kb:70,
          poem:'"A free bird leaps on the back of the wind."', poemZh:'「自由的鳥兒躍上風的脊背。」', src:'Caged Bird (1983)'},
        heavy:{name:'Unbowed Crown', nameZh:'昂首后冠重擊', dmg:15, range:120, startup:0.15, active:0.11, recovery:0.24, kb:225,
          poem:'"Leaving behind nights of terror and fear / I rise."', poemZh:'「將恐懼與驚駭的黑夜拋諸腦後／我奮起。」', src:'Still I Rise (1978)'},
        special:{name:'Still I Rise Parry', nameZh:'金沙當身反擊', spType:'counter', dmg:18, color:'#ffd166', glyph:'起',
          poem:'"You may trod me in the very dirt / But still, like dust, I’ll rise."', poemZh:'「你或許將我踐踏於泥土深處／但如塵土般，我仍將奮起。」', src:'Still I Rise (1978)'},
        special2:{name:'Golden Wing Upper', nameZh:'金翼昇空破', spType:'dash_upper', dmg:13, color:'#ffb703', glyph:'翼',
          poem:'"The caged bird sings with a fearful trill of things unknown."', poemZh:'「籠中鳥以顫抖的歌喉歌唱未知的自由。」', src:'Caged Bird (1983)'},
        super:{name:'Phenomenal Dawn Aura', nameZh:'非凡女性破籠雙向金光', superType:'golden_shockwave', dmg:24, color:'#ffd166',
          effectDesc:'Twin golden shockwaves + restores 12 HP & boosts attack aura', effectDescZh:'雙向金色震撼波＋回復12HP並強化攻擊氣場',
          poem:'"I’m a woman / Phenomenally. / Phenomenal woman, that’s me."', poemZh:'「我是個女人／非凡絕倫。／非凡的女性，那就是我。」', src:'Phenomenal Woman (1978)'}
      }
    },
    {
      id:'darwish', name:'DARWISH', fullName:'MAHMOUD DARWISH', nameZh:'馬哈茂德·達爾維什',
      country:'PALESTINE', flag:'🇵🇸', years:'1941–2008', movement:'giants',
      archetype:'TRAP SETPLAY · 書法陣地', style:'OLIVE & CALLIGRAPHY',
      topCol:'#355e3b', accentCol:'#ede4cc', pantsCol:'#e6dfd0', skin:'#c48a56', hair:'#302c29', eyeCol:'#1e1815',
      outfit:'longcoat', hairStyle:'keffiyeh', glasses:false, facial:'stache', prop:'olive', companion:'none',
      homeStage:4, pitch:0.78, stats:[3,3,5,5],
      words:['OLIVE! 橄欖','DAWN! 黎明','MURAL! 壁畫','MEMORY! 銘記'],
      bio:'Palestine’s preeminent national poet whose translucent metaphors—dawn coffee, mothers’ bread, ancient olive trees, and murals—built an indestructible homeland of words.',
      bioZh:'阿拉伯當代最受景仰的桂冠詩人。將流離歲月中的母親麵包、晨間咖啡、古老橄欖林與壁畫雕琢為跨越國界的抒情聖殿，〈壁畫〉堪稱世紀長詩。',
      knowledge:'Sold over a million volumes in Arabic and filled vast football stadiums where audiences recited his stanzas by heart in unison.',
      knowledgeZh:'阿拉伯世界詩集銷量逾百萬冊，公開朗誦會能擠滿整座大型體育館，數萬聽眾高舉燈火齊聲背誦他的詩行。',
      moves:{
        light:{name:'Olive Rapier', nameZh:'橄欖枝快劍', dmg:6, range:105, startup:0.07, active:0.08, recovery:0.12, kb:70,
          poem:'"On this earth what makes life worth living: the aroma of bread at dawn."', poemZh:'「這片大地上值得活下去的事物：黎明時分麵包的香氣。」', src:'On This Earth (1985)'},
        heavy:{name:'Mural Stele Cleave', nameZh:'壁畫石碑重斬', dmg:15, range:124, startup:0.17, active:0.11, recovery:0.25, kb:220,
          poem:'"One day I will become what I want: a thought that no sword can bear."', poemZh:'「總有一天我會成為我所願：連刀劍也無法承載的思想。」', src:'Mural (2000)'},
        special:{name:'Calligraphy Shield', nameZh:'書法詩牆佈陣', spType:'wall_trap', dmg:9, color:'#ede4cc', glyph:'碑',
          poem:'"We have on this earth what makes life worth living."', poemZh:'「我們在這片大地上擁有讓生命值得活下去的一切。」', src:'On This Earth (1985)'},
        special2:{name:'Paper Swallow Dart', nameZh:'紙燕書法穿刺', spType:'fast_proj', dmg:11, color:'#80ed99', glyph:'燕',
          poem:'"We travel like other people, but we return to nowhere."', poemZh:'「我們如他人般遠行，卻無處可歸。」', src:'We Travel Like Other People'},
        super:{name:'50,000 Identity Cards', nameZh:'五萬張書法碑陣囚籠', superType:'stele_fortress', dmg:21, color:'#ede4cc',
          effectDesc:'Traps enemy inside 4 Calligraphy Steles + 4 piercing darts', effectDescZh:'四座書法石碑前後夾擊封鎖＋四連紙燕貫穿',
          poem:'"Write down! I am an Arab / And my card number is fifty thousand."', poemZh:'「記下來！我是阿拉伯人／我的證件號碼是五萬號。」', src:'Identity Card (1964)'}
      }
    },
    {
      id:'szymborska', name:'SZYMBORSKA', fullName:'WISŁAWA SZYMBORSKA', nameZh:'維斯拉瓦·辛波絲卡',
      country:'POLAND', flag:'🇵🇱', years:'1923–2012', movement:'giants',
      archetype:'TRICKSTER TRAP · 奇術反諷', style:'COLLAGE & CLOCKWORK',
      topCol:'#256675', accentCol:'#bfe8ef', pantsCol:'#1c2b33', skin:'#edd2b8', hair:'#b8b2ae', eyeCol:'#3d5a6c',
      outfit:'academic', hairStyle:'bob', glasses:true, facial:'none', prop:'scissors', companion:'cat',
      homeStage:5, pitch:1.30, stats:[3,4,4,5],
      words:['IRONY! 反諷','COLLAGE! 拼貼','SAND! 沙粒','ONCE! 僅此一次'],
      bio:'1996 Nobel Laureate celebrated as the "Mozart of Poetry." Uses crystal irony, everyday miracles, onions, black cats, and historical skeptics to question human certainty.',
      bioZh:'1996年諾貝爾文學獎得主，被譽為「詩壇莫札特」。善用舉重若輕的幽默與冷靜奇詭的視角，透過空屋黑貓、一粒沙與減法反諷揭示宇宙深沉奧秘。',
      knowledge:'Cut newspapers into surrealist paper collages ("wyklejanki") to send to close friends, and opened her Nobel lecture praising "I don’t know."',
      knowledgeZh:'私下熱愛以報刊圖片剪貼幽默荒誕的「拼貼卡片」（wyklejanki），諾貝爾得獎演說更以讚頌〈我不知道〉為傲。',
      moves:{
        light:{name:'Collage Snip', nameZh:'拼貼銀剪連擊', dmg:5, range:100, startup:0.05, active:0.08, recovery:0.11, kb:60,
          poem:'"I prefer the absurdity of writing poems to the absurdity of not writing poems."', poemZh:'「我偏愛寫詩的荒謬，勝過不寫詩的荒謬。」', src:'Possibilities (1993)'},
        heavy:{name:'Empty Room Cat', nameZh:'空屋黑貓奇襲', dmg:14, range:118, startup:0.15, active:0.11, recovery:0.23, kb:205,
          poem:'"Die—you can’t do that to a cat."', poemZh:'「死——你不能這樣對待一隻貓。」', src:'Cat in an Empty Apartment (1993)'},
        special:{name:'Grain of Sand Prism', nameZh:'膨脹沙粒稜鏡', spType:'grow_arc', dmg:11, color:'#bfe8ef', glyph:'沙',
          poem:'"We call it a grain of sand, but it calls itself neither grain nor sand."', poemZh:'「我們稱它為一粒沙，但它既不自稱粒，也不自稱沙。」', src:'View with a Grain of Sand'},
        special2:{name:'Collage Teleport', nameZh:'剪紙空間換位', spType:'teleport_strike', dmg:11, color:'#ffd166', glyph:'剪',
          poem:'"Nothing twice, nothing quite so."', poemZh:'「沒有什麼事會發生兩次，沒有什麼完全相同。」', src:'Nothing Twice (1957)'},
        super:{name:'Nothing Twice Chronos', nameZh:'絕對時空凍結大審判', superType:'chronos_freeze', dmg:21, color:'#9bf6ff',
          effectDesc:'Slow-freezes enemy movement + 4 expanding collage prisms', effectDescZh:'凍結對手時間流速＋四枚膨脹拼貼稜鏡封殺',
          poem:'"Nothing can ever happen twice. We arrive improvised and depart without practice."', poemZh:'「沒有什麼事會發生兩次。我們即興降生，未經排練便離去。」', src:'Nothing Twice (1957)'}
      }
    },
    {
      id:'heaney', name:'HEANEY', fullName:'SEAMUS HEANEY', nameZh:'謝默斯·希尼',
      country:'IRELAND', flag:'🇮🇪', years:'1939–2013', movement:'giants',
      archetype:'HEAVY EARTH · 泥炭重裝', style:'SPADE & BOGLAND',
      topCol:'#6e4929', accentCol:'#e0b370', pantsCol:'#cfc4b4', skin:'#e3b88f', hair:'#cfcbc6', eyeCol:'#4a6b5d',
      outfit:'brawler', hairStyle:'flatcap', glasses:false, facial:'none', prop:'spade', companion:'none',
      homeStage:6, pitch:0.78, stats:[5,2,5,3],
      words:['SPADE! 鐵鍬','PEAT! 泥炭','DIG! 挖掘','BOG KING! 古王'],
      bio:'1995 Nobel Laureate from Northern Ireland. Transformed childhood farm labor, Iron Age peat bogs, and Anglo-Irish history into tactile acoustic music.',
      bioZh:'1995年諾貝爾文學獎得主，愛爾蘭當代詩壇巨柱。從童年農莊泥炭沼澤與北愛爾蘭歷史出發，將家族掘土勞動轉化為如槍般沉穩的詩學力量。',
      knowledge:'His final message to his wife Marie before dying simply read in Latin: "Noli timere"—"Do not be afraid."',
      knowledgeZh:'生前傳給妻子最後一封簡訊僅以拉丁文寫下：「Noli timere」（不要害怕），其詩作與〈掘〉長年入選世界經典教材。',
      moves:{
        light:{name:'Pen Bayonet', nameZh:'短筆如槍突刺', dmg:6, range:102, startup:0.07, active:0.08, recovery:0.13, kb:70,
          poem:'"Between my finger and my thumb / The squat pen rests; snug as a gun."', poemZh:'「在我的食指與拇指之間／短粗的鋼筆安臥；貼合如槍。」', src:'Digging (1966)'},
        heavy:{name:'Turf Spade Heave', nameZh:'祖傳鐵鍬掀地', dmg:16, range:132, startup:0.18, active:0.12, recovery:0.27, kb:245,
          poem:'"Nicking and slicing neatly, heaving sods over his shoulder."', poemZh:'「俐落地切入與剖開，將泥草塊甩過肩頭。」', src:'Digging (1966)'},
        special:{name:'Peat Quagmire', nameZh:'泥炭沼澤地陷', spType:'bog_trap', dmg:9, color:'#8a663d', glyph:'泥',
          poem:'"Between my finger and my thumb the squat pen rests. I’ll dig with it."', poemZh:'「短粗的鋼筆安臥指間。我將用這支筆挖掘。」', src:'Digging (1966)'},
        special2:{name:'Bog Boulder Lob', nameZh:'巨岩拋射重擊', spType:'boulder_arc', dmg:13, color:'#e0b370', glyph:'石',
          poem:'"We have no prairies to slice a big sun at evening—everywhere the eye concedes to encroaching horizon."', poemZh:'「我們沒有大草原可切落夕陽——地平線在泥沼盡頭逼近。」', src:'Bogland (1969)'},
        super:{name:'Tollund Bog Eruption', nameZh:'圖倫泥沼全地脈大噴發', superType:'bog_eruption', dmg:23, color:'#e0b370',
          effectDesc:'6 erupting peat geysers + leaves 2 lingering bog traps', effectDescZh:'六道連環地脈泥炭噴發＋兩處滯留沼澤陷阱',
          poem:'"Out there in Jutland, in the old man-killing parishes, I will feel lost, unhappy and at home."', poemZh:'「在日德蘭古老的獻祭之地，我感到迷失、悲傷，卻如歸故里。」', src:'The Tollund Man (1972)'}
      }
    },
    {
      id:'paz', name:'OCTAVIO PAZ', fullName:'OCTAVIO PAZ', nameZh:'奧克塔維奧·帕斯',
      country:'MEXICO', flag:'🇲🇽', years:'1914–1998', movement:'giants',
      archetype:'COSMIC ZONER · 太陽曆輪', style:'SOLAR GEOMETRY',
      topCol:'#9e3d1b', accentCol:'#ff9f43', pantsCol:'#e6dec8', skin:'#d69a68', hair:'#423c38', eyeCol:'#2b1e16',
      outfit:'academic', hairStyle:'parted', glasses:false, facial:'none', prop:'sunstone', companion:'none',
      homeStage:7, pitch:0.84, stats:[4,3,5,4],
      words:['WILLOW! 垂柳','SOLITUDE! 孤獨','VENUS! 金星','SUNSTONE! 太陽石'],
      bio:'1990 Nobel Laureate from Mexico. Bridged Aztec solar myth, European surrealism, Japanese haiku, and luminous meditation on time in "Piedra de Sol."',
      bioZh:'1990年諾貝爾文學獎得主，墨西哥文化靈魂人物。融合阿茲特克神話、超現實主義與東方禪意，在〈太陽石〉與〈孤獨的迷宮〉中重建循環時間宇宙觀。',
      knowledge:'Constructed his masterwork "Piedra de Sol" with 584 hendecasyllabic lines matching Venus’s 584-day cycle—its ending loops seamlessly into line 1.',
      knowledgeZh:'不朽長詩《太陽石》精確設定為584行，呼應金星584日曆法週期，全詩最後兩行與開頭兩行完全相同，如日輪無限循環。',
      moves:{
        light:{name:'Crystal Willow Whip', nameZh:'水晶垂柳鞭擊', dmg:6, range:106, startup:0.06, active:0.08, recovery:0.12, kb:70,
          poem:'"A willow of crystal, a poplar of water."', poemZh:'「一株水晶的垂柳，一棵水做的白楊。」', src:'Piedra de Sol (1957)'},
        heavy:{name:'Obsidian Burst', nameZh:'黑曜石迷宮爆裂', dmg:15, range:120, startup:0.17, active:0.11, recovery:0.25, kb:220,
          poem:'"Solitude is the profoundest fact of the human condition."', poemZh:'「孤獨是人類處境最深層的真相。」', src:'Labyrinth of Solitude'},
        special:{name:'Sunstone Chakram', nameZh:'迴旋太陽石飛輪', spType:'boomerang', dmg:12, color:'#ff9f43', glyph:'陽',
          poem:'"I go among galleries of sound, I flow among resonant presences."', poemZh:'「我穿行於聲音的長廊，流動於共鳴的存在之間。」', src:'Sunstone (1957)'},
        special2:{name:'Obsidian Reflector', nameZh:'黑曜石光環昇龍', spType:'antiair_pillar', dmg:12, color:'#ffd166', glyph:'耀',
          poem:'"To see the world as a poem, and the poem as a world."', poemZh:'「將世界視作一首詩，將詩歌視作整個世界。」', src:'The Bow and the Lyre'},
        super:{name:'584 Venus Solar Corona', nameZh:'金星584日天頂光束網', superType:'venus_laser', dmg:24, color:'#ff9f43',
          effectDesc:'Colossal spinning Sunstone + 4 crisscrossing solar beams', effectDescZh:'太陽曆石軌道巨輪＋四道斜向金星雷射交錯轟炸',
          poem:'"A tall fountain of wind that the wind arches, a tree that dances well-rooted."', poemZh:'「一柱被風彎曲的高聳水泉，一棵深扎根系而起舞的樹。」', src:'Sunstone (1957)'}
      }
    },

    // === MOVEMENT 2: BEAT, CONFESSIONAL & SURREALIST (6) ===
    {
      id:'plath', name:'PLATH', fullName:'SYLVIA PLATH', nameZh:'希薇亞·普拉斯',
      country:'USA / UK', flag:'🇺🇸', years:'1932–1963', movement:'confessional',
      archetype:'GLASS CANNON · 紅蓮疾風', style:'4 A.M. ARIEL',
      topCol:'#b81d33', accentCol:'#ff8fa3', pantsCol:'#1f1924', skin:'#f5d4b8', hair:'#e09f3e', eyeCol:'#2b4c5e',
      outfit:'trench', hairStyle:'flowing', glasses:false, facial:'none', prop:'typewriter', companion:'bees',
      homeStage:2, pitch:1.30, stats:[4,5,3,4],
      words:['4 A.M.! 破曉','ARIEL! 愛麗兒','STING! 蜂刺','PHOENIX! 浴火'],
      bio:'Leading voice of Confessional Poetry alongside Robert Lowell and Anne Sexton. Forged mythic archetypes—Lady Lazarus, Ariel, and the Bee Poems—out of razor-sharp sonic fury.',
      bioZh:'自白派詩歌最具震撼力的傳奇女詩人。以破曉疾馳的馬背韻律、養蜂人神話與〈拉撒路夫人〉的不死鳥烈焰，徹底重塑二十世紀英語抒情詩。',
      knowledge:'Penned most of "Ariel" between 4 and 6 a.m. in a freezing London flat once inhabited by W.B. Yeats, writing in sweeping, breathless handwriting.',
      knowledgeZh:'詩集《愛麗兒》絕大部分傑作誕生於寒冬倫敦凌晨四至六點的極速手稿，該屋舍亦曾是愛爾蘭詩人葉慈故居。',
      moves:{
        light:{name:'Typewriter Jab', nameZh:'打字機連打刺', dmg:5, range:96, startup:0.04, active:0.07, recovery:0.09, kb:55,
          poem:'"I am, I am, I am."', poemZh:'「我存在，我存在，我存在。」', src:'The Bell Jar (1963)'},
        heavy:{name:'Black Boot Stomp', nameZh:'黑靴烈焰踐踏', dmg:14, range:114, startup:0.14, active:0.10, recovery:0.22, kb:215,
          poem:'"You do not do, you do not do / Any more, black shoe."', poemZh:'「你再也不能，再也不能如此了，黑皮鞋。」', src:'Daddy (1962)'},
        special:{name:'Ariel Bee-Arrow', nameZh:'愛麗兒火矢與蜂群', spType:'dash_bees', dmg:12, color:'#ff8fa3', glyph:'蜂',
          poem:'"And I / Am the arrow, / The dew that flies, suicidal, at one with the drive."', poemZh:'「而我／就是那支箭，／飛濺的朝露，與衝動合而為一。」', src:'Ariel (1962)'},
        special2:{name:'Bell Jar Shatter', nameZh:'鐘罩碎裂昇空', spType:'antiair_pillar', dmg:12, color:'#ff4d6d', glyph:'碎',
          poem:'"To the person in the bell jar, blank and stopped as a dead baby, the world itself is the bad dream."', poemZh:'「對困在玻璃鐘罩裡的人而言，世界本身就是一場惡夢。」', src:'The Bell Jar (1963)'},
        super:{name:'Lady Lazarus Phoenix', nameZh:'拉撒路紅髮不死鳥突襲', superType:'phoenix_dive', dmg:22, color:'#ff4d6d',
          effectDesc:'Full-screen crimson Phoenix dash + burns foe & fires 5 bees', effectDescZh:'全屏紅髮不死鳥俯衝＋持續灼燒與五連蜂刺',
          poem:'"Out of the ash I rise with my red hair / And I eat men like air."', poemZh:'「我披著紅髮自灰燼中升起／我吞噬男人如呼吸空氣。」', src:'Lady Lazarus (1962)'}
      }
    },
    {
      id:'ginsberg', name:'GINSBERG', fullName:'ALLEN GINSBERG', nameZh:'艾倫·金斯堡',
      country:'USA', flag:'🇺🇸', years:'1926–1997', movement:'confessional',
      archetype:'SONIC ZONER · 垮掉音波', style:'BREATH & JAZZ HOWL',
      topCol:'#f0ece1', accentCol:'#d5b8ff', pantsCol:'#2b4570', skin:'#e8c39e', hair:'#241b2b', eyeCol:'#241b16',
      outfit:'academic', hairStyle:'wildcurl', glasses:true, facial:'beard', prop:'harmonium', companion:'none',
      homeStage:1, pitch:0.65, stats:[4,3,5,4],
      words:['BREATH! 呼吸','JAZZ! 爵士','MOLOCH! 摩洛','HOLY! 神聖'],
      bio:'Co-founder of the Beat Generation and visionary of "Howl" & "Kaddish." Replaced academic metrics with Hebraic-Whitmanesque long breath lines synchronized with bebop horn cadences.',
      bioZh:'「垮掉的一代」靈魂導師與反文化先驅。突破學院格律束縛，結合惠特曼式長句與爵士樂手換氣節奏，以《嚎叫》引爆戰後全球詩歌現場朗誦浪潮。',
      knowledge:'Accompanied readings on an Indian harmonium and finger cymbals; his 1957 obscenity trial victory reshaped American First Amendment literary law.',
      knowledgeZh:'朗誦常伴以印度小風琴與指鈸，1957年《嚎叫》猥褻案勝訴裁決更成為捍衛美國出版自由與文學前衛權的重要里程碑。',
      moves:{
        light:{name:'Cymbal Mantra Palm', nameZh:'指鈸真言掌', dmg:6, range:98, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"I’m with you in Rockland where you must feel very strange."', poemZh:'「我在洛克蘭與你同在，你在那裡一定感到無比陌生。」', src:'Howl (1956)'},
        heavy:{name:'Harmonium Roar', nameZh:'手風琴重音轟擊', dmg:15, range:124, startup:0.17, active:0.12, recovery:0.26, kb:235,
          poem:'"Angelheaded hipsters burning for the ancient heavenly connection!"', poemZh:'「天使頭顱的嬉皮士渴望那古老神聖的星夜連結！」', src:'Howl (1956)'},
        special:{name:'Six Gallery Howl', nameZh:'六畫廊文字巨浪', spType:'text_wave', dmg:12, color:'#d5b8ff', glyph:'嚎',
          poem:'"I saw the best minds of my generation destroyed by madness..."', poemZh:'「我看見我這一代最傑出的心靈毀於瘋狂……」', src:'Howl (1956)'},
        special2:{name:'Sunflower Sutra Burst', nameZh:'向日葵經螺旋衝擊', spType:'dash_upper', dmg:13, color:'#ffd166', glyph:'葵',
          poem:'"We’re not our skin of grime, we’re not our dread bleak dusty imageless locomotive!"', poemZh:'「我們不是滿身煤灰的外殼，我們內在閃耀著黃金向日葵！」', src:'Sunflower Sutra (1955)'},
        super:{name:'Moloch Iron Sonic Wave', nameZh:'摩洛神三連音波吸氣浪', superType:'sonic_howl', dmg:21, color:'#d5b8ff',
          effectDesc:'3 expanding sonic verse walls that siphon 25% enemy POW', effectDescZh:'三連擴散文字音波巨牆＋直接奪取對手25%氣條',
          poem:'"Moloch whose mind is pure machinery! Holy! Holy! Holy!"', poemZh:'「摩洛！其心智是純粹的機器！神聖！神聖！神聖！」', src:'Howl & Footnote (1956)'}
      }
    },
    {
      id:'thomas', name:'DYLAN THOMAS', fullName:'DYLAN THOMAS', nameZh:'狄蘭·湯瑪斯',
      country:'WALES', flag:'🏴󠁧󠁢󠁷󠁬󠁳󠁿', years:'1914–1953', movement:'confessional',
      archetype:'RAGE BRAWLER · 良夜狂拳', style:'VILLANELLE FURY',
      topCol:'#9e2a2b', accentCol:'#f5c256', pantsCol:'#e8dfd1', skin:'#e8b88a', hair:'#422819', eyeCol:'#2b3847',
      outfit:'brawler', hairStyle:'wildcurl', glasses:false, facial:'none', prop:'lantern', companion:'none',
      homeStage:6, pitch:0.68, stats:[5,3,3,3],
      words:['GREEN FUSE! 引信','BURN! 燃燒','RAGE! 怒吼','SUNLIGHT! 雙日'],
      bio:'Celebrated Welsh bard and radio dramatist ("Under Milk Wood"). Turned strict nineteen-line villanelles and Welsh hymns into booming symphonies of life against death.',
      bioZh:'威爾斯傳奇詩人與廣播劇大師（《牛奶樹下》）。將嚴謹的十九行維拉內拉體與狂放神話意象熔為一爐，其宏亮嗓音震動英美兩大洲詩壇。',
      knowledge:'Competed in fierce drinking-and-versifying marathons across Greenwich Village and famously inspired Bob Dylan’s stage surname.',
      knowledgeZh:'〈不要溫順地走入那良夜〉寫予臨終失明的父親；美國搖滾諾貝爾詩人巴布·狄倫（Bob Dylan）亦因仰慕他而改姓「狄倫」。',
      moves:{
        light:{name:'Green Fuse Hook', nameZh:'綠色引信左鉤拳', dmg:7, range:96, startup:0.07, active:0.09, recovery:0.12, kb:75,
          poem:'"The force that through the green fuse drives the flower drives my green age."', poemZh:'「穿過綠色引信催開鮮花的力量，也驅動我青翠的年華。」', src:'18 Poems (1934)'},
        heavy:{name:'Lantern Crusher', nameZh:'暮光提燈重鎚', dmg:16, range:118, startup:0.17, active:0.12, recovery:0.27, kb:245,
          poem:'"Rage, rage against the dying of the light."', poemZh:'「怒吼，怒吼，抗拒那將盡的光明。」', src:'Do Not Go Gentle (1951)'},
        special:{name:'Villanelle Rage Buff', nameZh:'良夜烈焰暴走衝鋒', spType:'rage_dash', dmg:13, color:'#f5c256', glyph:'怒',
          poem:'"Old age should burn and rave at close of day."', poemZh:'「暮年應在日落時分燃燒咆哮。」', src:'Do Not Go Gentle (1951)'},
        special2:{name:'Fern Hill Uppercut', nameZh:'蕨山昇龍破曉拳', spType:'dash_upper', dmg:14, color:'#80ed99', glyph:'昇',
          poem:'"Time held me green and dying / Though I sang in my chains like the sea."', poemZh:'「時間將我留於青翠與凋零之間／我仍如大海在鎖鏈中歌唱。」', src:'Fern Hill (1945)'},
        super:{name:'Twin Sun Supernova', nameZh:'雙日超新星狂暴隕擊', superType:'twin_suns', dmg:23, color:'#f5c256',
          effectDesc:'Twin crossing meteor sun-bombs + +45% Rage DMG buff (7s)', effectDescZh:'雙日太陽石交叉隕擊＋持續7秒+45%狂暴增傷',
          poem:'"Wild men who caught and sang the sun in flight!"', poemZh:'「狂人曾捕捉並歌唱飛馳的太陽！」', src:'Do Not Go Gentle (1951)'}
      }
    },
    {
      id:'celan', name:'PAUL CELAN', fullName:'PAUL CELAN', nameZh:'保羅·策蘭',
      country:'ROMANIA / FRANCE', flag:'🇫🇷', years:'1920–1970', movement:'confessional',
      archetype:'PHANTOM MIXUP · 結晶幻影', style:'BREATHTURN SILENCE',
      topCol:'#2c354d', accentCol:'#c8d6f0', pantsCol:'#181a24', skin:'#e3c7b1', hair:'#1f1e24', eyeCol:'#222836',
      outfit:'longcoat', hairStyle:'parted', glasses:false, facial:'none', prop:'crystal', companion:'none',
      homeStage:10, pitch:0.72, stats:[3,4,4,5],
      words:['BREATHTURN! 轉折','POPPY! 罌粟','CRYSTAL! 結晶','ASH! 灰燼'],
      bio:'German-language Holocaust survivor from Czernowitz who shattered complacency after WWII with crystalline syntax, compounds, and "Atemwende" (breathturn pauses).',
      bioZh:'戰後最重要的歐陸德語大詩人，大屠殺倖存者。透過凝練如水晶的語詞裂縫與「呼吸轉折」（Atemwende），寫出《死亡賦格》回應歷史最深創傷。',
      knowledge:'Described every poem as a "Flaschenpost" (message in a bottle) tossed into ocean currents toward an unknown "You"—never despairing of encounter.',
      knowledgeZh:'提出著名的詩學比喻：詩歌如同投向時間大海的「瓶中信」（Flaschenpost），永遠朝向某個未知的「你」（Du）漂流對話。',
      moves:{
        light:{name:'Breathturn Edge', nameZh:'呼吸轉折晶刃', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Breathturn—who knows whose crystal we dress?"', poemZh:'「呼吸轉折——誰知我們正為誰的水晶披衣？」', src:'Atemwende (1967)'},
        heavy:{name:'Poppy Memory Cleave', nameZh:'罌粟與記憶暗斬', dmg:15, range:118, startup:0.16, active:0.11, recovery:0.24, kb:215,
          poem:'"We love each other like poppy and memory."', poemZh:'「我們相愛，如罌粟與記憶。」', src:'Corona (1952)'},
        special:{name:'Five-Shard Vortex', nameZh:'五連冰晶折躍', spType:'crystal_fan', dmg:5, color:'#c8d6f0', glyph:'晶',
          poem:'"In the rivers north of the future / I cast out the net."', poemZh:'「在未來以北的河流裡／我撒下網。」', src:'Breathturn (1967)'},
        special2:{name:'Meridian Blink', nameZh:'子午線幻影突襲', spType:'teleport_strike', dmg:12, color:'#9fd8ff', glyph:'默',
          poem:'"A poem tends toward silence, yet calls out."', poemZh:'「詩傾向於沉默，卻依然在邊緣呼喚。」', src:'The Meridian (1960)'},
        super:{name:'Todesfuge Crystal Volley', nameZh:'死亡賦格七連冰晶夾擊', superType:'ash_blades', dmg:21, color:'#c8d6f0',
          effectDesc:'Shadow-blinks behind foe + 7 converging crystal shards', effectDescZh:'瞬移至身後＋兩側七連冰晶十字夾擊封鎖',
          poem:'"Black milk of daybreak we drink it at sundown / we shovel a grave in the air."', poemZh:'「破曉的黑牛奶我們在黃昏暢飲／我們在空中掘一座墳墓。」', src:'Todesfuge (1948)'}
      }
    },
    {
      id:'gluck', name:'LOUISE GLÜCK', fullName:'LOUISE GLÜCK', nameZh:'露易絲·格麗克',
      country:'USA', flag:'🇺🇸', years:'1943–2023', movement:'confessional',
      archetype:'GARDEN TRAP · 鳶尾冬霜', style:'WILD IRIS & AVERNO',
      topCol:'#4a3b69', accentCol:'#b8b8ff', pantsCol:'#211c2b', skin:'#eed2be', hair:'#5c4d45', eyeCol:'#3a3442',
      outfit:'shawl', hairStyle:'bun', glasses:false, facial:'none', prop:'iris', companion:'none',
      homeStage:11, pitch:1.18, stats:[3,3,5,5],
      words:['IRIS! 鳶尾','WINTER! 寒冬','AVERNO! 冥湖','BLOOM! 甦醒'],
      bio:'2020 Nobel Laureate ("for her unmistakable poetic voice that with austere beauty makes individual existence universal"). Merged Persephone myth with starkly intimate domestic gardens.',
      bioZh:'2020年諾貝爾文學獎得主，以冷冽而純淨的節制美學著稱。借泊瑟芬神話、阿維爾諾冥湖與庭院花卉對話，探索喪失、季節輪迴與自我重生。',
      knowledge:'Composed her Pulitzer-winning collection "The Wild Iris" in just ten summer weeks as an antiphonal choir of morning prayers and evening answers.',
      knowledgeZh:'普立茲獎經典《野鳶尾》僅於一個夏天的十週內一氣呵成，讓花草的「晨禱」、園丁獨白與造物主的「暮答」交織唱和。',
      moves:{
        light:{name:'Frost Petal Flick', nameZh:'霜瓣冷刺', dmg:5, range:104, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"At the end of my suffering there was a door."', poemZh:'「在我苦難的盡頭，曾有一扇門。」', src:'The Wild Iris (1992)'},
        heavy:{name:'Persephone Grasp', nameZh:'冥后陰影重摑', dmg:14, range:120, startup:0.16, active:0.11, recovery:0.24, kb:210,
          poem:'"Look at me, says the world, in my winter dress."', poemZh:'「看我吧，世界說，披著我冬日的長裙。」', src:'Averno (2006)'},
        special:{name:'Wild Iris Mine', nameZh:'野鳶尾地雷綻放', spType:'bog_trap', dmg:10, color:'#b8b8ff', glyph:'鳶',
          poem:'"Whatever returns from oblivion returns to find a voice."', poemZh:'「凡自遺忘中歸來者，必將尋回自己的聲音。」', src:'The Wild Iris (1992)'},
        special2:{name:'Winter Orchard Spear', nameZh:'寒冬果園冰矛', spType:'fast_proj', dmg:11, color:'#e0fbfc', glyph:'冬',
          poem:'"We look at the world once, in childhood. The rest is memory."', poemZh:'「我們只在童年看過世界一次。其餘皆是記憶。」', src:'Nostos (1996)'},
        super:{name:'Averno Iris Sanctuary', nameZh:'阿維爾諾三株鳶尾療癒陣', superType:'iris_bloom', dmg:21, color:'#b8b8ff',
          effectDesc:'Spawns 3 rooting Wild Iris traps + restores 16 HP', effectDescZh:'全場綻放三株定身野鳶尾花陣＋自體回復16HP',
          poem:'"From the center of my life came a great fountain, deep blue shadows on azure seawater."', poemZh:'「從我生命的中心湧出一道巨大泉水，蔚藍海面上投下深藍陰影。」', src:'The Wild Iris (1992)'}
      }
    },
    {
      id:'holub', name:'M. HOLUB', fullName:'MIROSLAV HOLUB', nameZh:'米羅斯拉夫·霍魯布',
      country:'CZECHIA', flag:'🇨🇿', years:'1923–1998', movement:'confessional',
      archetype:'SCIENCE ZONER · 顯微詩刃', style:'IMMUNOLOGIST VERSE',
      topCol:'#e8eef5', accentCol:'#48cae4', pantsCol:'#293241', skin:'#e8c8ae', hair:'#8d99ae', eyeCol:'#2b4162',
      outfit:'academic', hairStyle:'parted', glasses:true, facial:'none', prop:'microscope', companion:'none',
      homeStage:5, pitch:0.86, stats:[3,4,5,5],
      words:['DOOR! 開門','CELL! 細胞','FLY! 蒼蠅','DISCOVERY! 發現'],
      bio:'Czech poet and clinical immunologist who refused separation between microscope and metaphor, turning flies at Crécy and the Czech Velvet threshold into spare dry parables.',
      bioZh:'捷克重要當代詩人與免疫學博士。主張詩歌應如實驗室手術刀般精準冷靜，以黑色幽默與動物寓言書寫歷史荒誕，深受希尼與布羅茨基推崇。',
      knowledge:'Published over 140 immunology papers while his poem "The Door" became an anthem of curiosity—inspiring readers across continents to step out of routine.',
      knowledgeZh:'一生發表逾百篇醫學免疫論文，詩作〈門〉更成為無數教科書鼓勵年輕世代勇於打開心靈之門、擁抱未知的名篇。',
      moves:{
        light:{name:'Scalpel Beam', nameZh:'解剖雷射快刺', dmg:5, range:102, startup:0.06, active:0.08, recovery:0.11, kb:60,
          poem:'"Go and open the door. Maybe outside there’s a tree, or a wood, a garden..."', poemZh:'「去開那扇門吧。也許門外有棵樹、一座森林或花園……」', src:'The Door (1962)'},
        heavy:{name:'Centrifuge Slam', nameZh:'離心機震擊', dmg:14, range:118, startup:0.16, active:0.11, recovery:0.24, kb:215,
          poem:'"A fly sat on a willow-trunk watching the Battle of Crécy."', poemZh:'「一隻蒼蠅停在柳樹幹上，冷眼旁觀克雷西會戰。」', src:'The Fly (1967)'},
        special:{name:'The Door Portal', nameZh:'開門折躍奇襲', spType:'teleport_strike', dmg:12, color:'#48cae4', glyph:'門',
          poem:'"If only there’s a fog, go and open the door. At least there’ll be a draught."', poemZh:'「哪怕外面只有濃霧，去開門吧。至少會有陣微風。」', src:'The Door (1962)'},
        special2:{name:'History Fly Swarm', nameZh:'歷史蒼蠅彈幕', spType:'dash_bees', dmg:11, color:'#90e0ef', glyph:'蠅',
          poem:'"She rubbed her legs together as she sat on a disembowelled horse."', poemZh:'「她在戰場的灰燼中搓著腳，見證帝國的興衰。」', src:'The Fly (1967)'},
        super:{name:'Microscope Gamma Ray', nameZh:'顯微宇宙伽馬雷射彈陣', superType:'gamma_beam', dmg:22, color:'#48cae4',
          effectDesc:'Piercing Gamma Ray + 4 ricocheting cellular ice atoms', effectDescZh:'高能伽馬穿透雷射＋四顆彈跳細胞粒子彈幕',
          poem:'"A poem is a black hole of the mind where gravity turns darkness into light."', poemZh:'「詩是心靈的黑洞，在重力之中將黑暗逆轉為光芒。」', src:'Intensive Care (1996)'}
      }
    },

    // === MOVEMENT 3: EAST ASIAN CONTEMPORARY VANGUARD (6) ===
    {
      id:'beidao', name:'BEI DAO', fullName:'BEI DAO 北島', nameZh:'北島',
      country:'HONG KONG / CHINA', flag:'🇭🇰', years:'1949–', movement:'eastasia',
      archetype:'PIERCER / TELEKINESIS · 破曉回答', style:'MISTY HIEROGLYPH',
      topCol:'#1f4478', accentCol:'#70d6ff', pantsCol:'#dce3eb', skin:'#dec09c', hair:'#2b2b2b', eyeCol:'#1a1a1a',
      outfit:'longcoat', hairStyle:'parted', glasses:true, facial:'none', prop:'ironrose', companion:'none',
      homeStage:8, pitch:0.78, stats:[4,4,4,4],
      words:['ICE AGE! 冰川','IRON ROSE! 鐵玫瑰','ANSWER! 回答','AWAKE! 喚醒'],
      bio:'Pioneer of Chinese Misty Poetry and co-founder of Hong Kong International Poetry Nights. Defied hollow slogans with razor-edged parables like "The Answer" and "Declaration."',
      bioZh:'華語現代派朦朧詩開山巨擘、「香港國際詩歌之夜」創辦人。以〈回答〉「我不相信」與〈宣告〉打破虛妄教條，影響無數世代讀者。',
      knowledge:'Co-founded the landmark literary journal "Today" (今天) in 1978, winning the PEN/Barbara Goldsmith Freedom to Write Award in 1990 and lecturing across continents.',
      knowledgeZh:'1978年與芒克創辦傳奇文學刊物《今天》，定居香港中文大學後創立「香港國際詩歌之夜」，連結全球頂尖詩人來港對談朗誦。',
      moves:{
        light:{name:'Glacier Fang', nameZh:'冰川紀冰凌刺', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Is the Ice Age over now? Why is there ice everywhere?"', poemZh:'「冰川紀過去了，為什麼到處都是冰凌？」', src:'回答 The Answer (1976)'},
        heavy:{name:'Iron Rose Breaker', nameZh:'鐵色玫瑰破防擊', dmg:15, range:122, startup:0.16, active:0.11, recovery:0.24, kb:220,
          poem:'"In a world without heroes, I just want to be a human being."', poemZh:'「在沒有英雄的年代裡，我只想做一個人。」', src:'宣告 Declaration (1980)'},
        special:{name:'Cup Moves The Table', nameZh:'杯子推動念力桌', spType:'table_rush', dmg:12, color:'#70d6ff', glyph:'桌',
          poem:'"That is the dream of a cup / moving the table."', poemZh:'「那是杯子的夢想／推動桌子。」', src:'Midnight’s Gate (2005)'},
        special2:{name:'Bell-Time Pillar', nameZh:'敲鐘破曉昇龍柱', spType:'antiair_pillar', dmg:13, color:'#ffd166', glyph:'鐘',
          poem:'"Baseness is the passport of the base; nobility, the epitaph of the noble."', poemZh:'「卑鄙是卑鄙者的通行證，高尚是高尚者的墓誌銘。」', src:'回答 The Answer (1976)'},
        super:{name:'5,000 Hieroglyphs', nameZh:'五千年象形文字飛桌天印', superType:'telekinesis_tables', dmg:22, color:'#70d6ff',
          effectDesc:'Launches 4 telekinetic desks from both flanks + stele burst', effectDescZh:'左右四張念力木桌齊射夾擊＋墓誌銘石碑爆發',
          poem:'"I do not believe the sky is blue; five thousand years of hieroglyphs stare out!"', poemZh:'「我不相信天是藍的；五千年的象形文字正凝視著未來人的眼睛！」', src:'回答 The Answer (1976)'}
      }
    },
    {
      id:'hankang', name:'HAN KANG', fullName:'HAN KANG 韓江', nameZh:'韓江',
      country:'SOUTH KOREA', flag:'🇰🇷', years:'1970–', movement:'eastasia',
      archetype:'REGEN / FROST · 白雪植物', style:'BOTANICAL WHITE',
      topCol:'#2d6a4f', accentCol:'#e6ffe9', pantsCol:'#f0f4f1', skin:'#f2d9c4', hair:'#18161a', eyeCol:'#18161a',
      outfit:'hanbok', hairStyle:'flowing', glasses:false, facial:'none', prop:'snowbranch', companion:'none',
      homeStage:9, pitch:1.24, stats:[3,4,4,5],
      words:['EVENING! 傍晚','WHITE SNOW! 白雪','ROOTS! 根系','BLOOM! 綻放'],
      bio:'2024 Nobel Laureate. Debuted as a poet in 1993 ("Winter in Seoul") before weaving fragile white snow, botanical metamorphosis, and historical witness into "The White Book" & poetry.',
      bioZh:'2024年諾貝爾文學獎得主，首位榮膺諾貝爾文學獎的亞洲女性作家。1993年以詩人出道，在《把傍晚放進抽屜裡》與《白》中以白雪與植物意象直面生命創傷。',
      knowledge:'Winner of both the Man Booker International Prize ("The Vegetarian") and the 2024 Nobel Prize for poetic prose confronting historical fragility.',
      knowledgeZh:'繼詩集《把傍晚放進抽屜裡》與小說《素食者》後於2024年摘下諾貝爾桂冠，擅長以冷冽詩意凝視暴力與溫柔共生的人性。',
      moves:{
        light:{name:'Drawer Frost Slash', nameZh:'傍晚抽屜霜刃', dmg:5, range:100, startup:0.06, active:0.08, recovery:0.11, kb:60,
          poem:'"I took the evening and put it in the drawer."', poemZh:'「我把傍晚取下，放進了抽屜裡。」', src:'Evening in the Drawer (2013)'},
        heavy:{name:'Unmelting Snow Lash', nameZh:'不融白雪荊棘鞭', dmg:14, range:120, startup:0.15, active:0.11, recovery:0.24, kb:210,
          poem:'"Some memories never scar over; time does not touch them."', poemZh:'「有些記憶永遠不會結痂，時間也無法觸碰它們。」', src:'The White Book (2016)'},
        special:{name:'Photosynthesis Heal', nameZh:'植物光合藤蔓療癒', spType:'heal_vine', dmg:10, color:'#80ed99', glyph:'蔓',
          poem:'"All the trees of the world are like brothers and sisters."', poemZh:'「世上所有的樹木，都像是兄弟姊妹。」', src:'The Vegetarian / Poems'},
        special2:{name:'White Camellia Rise', nameZh:'白山茶破雪昇華', spType:'antiair_pillar', dmg:12, color:'#e6ffe9', glyph:'雪',
          poem:'"Do not die. Please do not die."', poemZh:'「請不要死。在所有白雪尚未融化之前。」', src:'The White Book (2016)'},
        super:{name:'World-Tree Snowfall', nameZh:'世界樹白花暴雪療癒', superType:'worldtree_snow', dmg:21, color:'#e6ffe9',
          effectDesc:'6 falling snow crystals slow foe + restores 14 HP', effectDescZh:'六道降雪霜瓣減速對手＋回復14HP與淨化灼傷',
          poem:'"Why is the world so violent and yet so overwhelmingly beautiful?"', poemZh:'「為何這個世界如此殘酷暴力，卻又美得令人屏息？」', src:'Nobel Lecture, Light and Thread (2024)'}
      }
    },
    {
      id:'kimhyesoon', name:'KIM HYESOON', fullName:'KIM HYESOON 金惠順', nameZh:'金惠順',
      country:'SOUTH KOREA', flag:'🇰🇷', years:'1955–', movement:'eastasia',
      archetype:'SHAMAN AERIAL · 幻鴉降靈', style:'PHANTOM BIRD MIRROR',
      topCol:'#241b35', accentCol:'#ff5d8f', pantsCol:'#161121', skin:'#f0d4be', hair:'#1b1921', eyeCol:'#24192b',
      outfit:'shawl', hairStyle:'bun', glasses:false, facial:'none', prop:'crow', companion:'crow',
      homeStage:9, pitch:1.15, stats:[4,5,4,5],
      words:['CROW! 渡鴉','RIBS! 肋骨','WINGS! 鳥翼','MIRROR! 羽鏡'],
      bio:'Griffin Poetry Prize & NBCC winner. Turns surreal corporeal metamorphosis, Korean shamanic ritual, and flocks of crows inside ribs into ferocious visionary flight.',
      bioZh:'韓國當代最重要的女性先鋒詩人，首位榮獲加拿大格里芬國際詩歌獎與美國書評人獎的韓國詩人。以薩滿降靈、黑鴉群飛與身體蛻變寫出震懾世人的暗黑美學。',
      knowledge:'Her haunting "Autobiography of Death" spans 49 lyric sequences—matching the 49 days a departed soul wanders before rebirth.',
      knowledgeZh:'代表作《死之自傳》精確由49首詩組成，呼應東亞民間文化中靈魂離體漂泊蛻變的四十九天儀軌。',
      moves:{
        light:{name:'Feather Scythe', nameZh:'鴉羽鐮刀連劃', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.10, kb:65,
          poem:'"You are not inside your body; your body is inside a bird."', poemZh:'「你不在你的身體裡；你的身體在一隻鳥的體內。」', src:'Autobiography of Death'},
        heavy:{name:'Phantom Wing Slam', nameZh:'薩滿雙翼重擊', dmg:14, range:120, startup:0.15, active:0.11, recovery:0.23, kb:220,
          poem:'"A bird flies through the mirror inside your ribs."', poemZh:'「一隻鳥飛穿過你肋骨之內的鏡面。」', src:'Phantom Pain Wings'},
        special:{name:'49-Day Crow Flock', nameZh:'四十九日黑鴉群襲', spType:'dash_bees', dmg:12, color:'#ff5d8f', glyph:'鴉',
          poem:'"Death’s forty-nine days are forty-nine feathers falling upward."', poemZh:'「死亡的四十九日，是四十九片逆風飛升的羽毛。」', src:'Autobiography of Death'},
        special2:{name:'Shamanic Crow Dive', nameZh:'神靈黑鴉空襲', spType:'dash_upper', dmg:13, color:'#c77dff', glyph:'翔',
          poem:'"I become a bird and I don’t even know which sky I’m flying in."', poemZh:'「我化身為鳥，甚至不知自己正飛越哪一片蒼穹。」', src:'All the Garbage of the World'},
        super:{name:'Wing-Mirror Crow Eclipse', nameZh:'羽鏡異次元七鴉狂飛', superType:'crow_eclipse', dmg:21, color:'#ff5d8f',
          effectDesc:'Darkens horizon + unleashes 7 swooping wave-pattern crows', effectDescZh:'薩滿暗幕降臨＋七隻波浪軌跡黑鴉交叉飛襲',
          poem:'"Open the ribcage window—ten thousand birds erupt into dawn!"', poemZh:'「推開肋骨之窗——萬千羽翼迎向黎明迸發！」', src:'Phantom Pain Wings (2023)'}
      }
    },
    {
      id:'tanikawa', name:'TANIKAWA', fullName:'SHUNTARŌ TANIKAWA 谷川俊太郎', nameZh:'谷川俊太郎',
      country:'JAPAN', flag:'🇯🇵', years:'1931–2024', movement:'eastasia',
      archetype:'COSMIC PLAYFUL · 星塵童心', style:'2 BILLION LIGHT-YEARS',
      topCol:'#1d3557', accentCol:'#a8dadc', pantsCol:'#457b9d', skin:'#edd0b4', hair:'#d9d9d9', eyeCol:'#1d2633',
      outfit:'academic', hairStyle:'silver', glasses:false, facial:'stache', prop:'planet', companion:'none',
      homeStage:11, pitch:0.86, stats:[3,4,4,5],
      words:['STARLIGHT! 星光','SOLITUDE! 孤獨','SNEEZE! 噴嚏','ORBIT! 軌道'],
      bio:'Beloved Japanese master of contemporary verse who united deep-space wonder ("Two Billion Light-Years of Solitude"), playful onomatopoeia, and crystal humanist clarity.',
      bioZh:'日本戰後最具代表性的國民級現代詩人，作品被廣泛編入教科書。從〈二十億光年的孤獨〉的宇宙凝望到擬聲詞童詩與和平反戰書寫，風格清澈深邃。',
      knowledge:'Debuted at just 21 in 1952 and penned iconic lyrics for Osamu Tezuka’s "Astro Boy" and Hayao Miyazaki’s "Howl’s Moving Castle."',
      knowledgeZh:'21歲處女作即震驚日本文壇，亦曾為手塚治蟲《原子小金剛》主題曲及宮崎駿《霍爾的移動城堡》主題曲〈世界的約定〉作詞。',
      moves:{
        light:{name:'Onomatopoeia Pop', nameZh:'擬聲詞彈跳快擊', dmg:5, range:96, startup:0.05, active:0.08, recovery:0.10, kb:60,
          poem:'"A little river laughs—koro koro—into the morning light."', poemZh:'「小河在晨光裡喀啦喀啦地笑著流過。」', src:'River (1952)'},
        heavy:{name:'Astro Orbit Smash', nameZh:'惑星軌道重鎚', dmg:14, range:118, startup:0.15, active:0.11, recovery:0.23, kb:215,
          poem:'"Humans on a small ball keep spinning together."', poemZh:'「小星球上的人們一同持續旋轉。」', src:'2 Billion Light-Years'},
        special:{name:'Cosmic Sneeze Star', nameZh:'二十億光年星塵彈', spType:'boomerang', dmg:11, color:'#a8dadc', glyph:'星',
          poem:'"Universal gravitation is the pull of loneliness toward one another."', poemZh:'「萬有引力，就是孤獨與孤獨彼此牽引的力量。」', src:'2 Billion Light-Years of Solitude'},
        special2:{name:'Paper Rocket Vault', nameZh:'紙火箭星際跳躍', spType:'dash_upper', dmg:12, color:'#ffd166', glyph:'宙',
          poem:'"Today I am living on the Earth—a tiny miracle in the dark."', poemZh:'「今天我活在地球上——漆黑宇宙中的微小奇蹟。」', src:'Minimal Poems'},
        super:{name:'2 Billion Light-Years', nameZh:'二十億光年雙向星辰迴旋', superType:'cosmic_orbit', dmg:21, color:'#a8dadc',
          effectDesc:'5 orbiting cosmic boomerangs slice through foe twice', effectDescZh:'五顆迴旋星辰去返雙重貫穿打擊全場',
          poem:'"So two billion light-years of solitude makes me sneeze all of a sudden."', poemZh:'「於是在兩億、二十億光年的孤獨之中，我突然打了個噴嚏。」', src:'2 Billion Light-Years of Solitude (1952)'}
      }
    },
    {
      id:'xixi', name:'XI XI', fullName:'XI XI 西西', nameZh:'西西',
      country:'HONG KONG', flag:'🇭🇰', years:'1937–2022', movement:'eastasia',
      archetype:'AIR TRICKSTER · 浮城紙藝', style:'FLOATING CITY ORIGAMI',
      topCol:'#d9534f', accentCol:'#ffe066', pantsCol:'#3a5a78', skin:'#f0d4b8', hair:'#6e6a68', eyeCol:'#222',
      outfit:'shawl', hairStyle:'bob', glasses:true, facial:'none', prop:'origami', companion:'crane',
      homeStage:8, pitch:1.22, stats:[3,5,4,5],
      words:['MY CITY! 我城','FLOATING! 浮城','CRANE! 紙鶴','TEDDY! 縫熊'],
      bio:'Iconic Hong Kong poet, essayist, and novelist ("My City", "Marvels of a Floating City") who built fantastical paper worlds out of urban tenderness and joyful imagination.',
      bioZh:'香港文壇永恆的「說故事人」與重要詩人，榮獲紐曼華語文學獎與香港藝術發展獎終身成就獎。以《我城》《浮城誌異》開創香港都市魔幻寫實與極簡詩學。',
      knowledge:'After right-hand nerve damage following breast cancer treatment, she taught herself to write and craft handmade teddy bears with her left hand.',
      knowledgeZh:'抗癌後遺症令右手受損，仍堅毅學會以左手書寫百萬字佳作，並親手縫製數十隻古典布熊與《縫熊志》，見證香港人的溫柔韌性。',
      moves:{
        light:{name:'Paper Crane Flick', nameZh:'紙鶴旋翼輕擊', dmg:5, range:100, startup:0.05, active:0.08, recovery:0.10, kb:60,
          poem:'"This is our city, hovering gently between cloud and harbour."', poemZh:'「這就是我們的城，輕輕懸浮於雲與海港之間。」', src:'我城 My City (1975)'},
        heavy:{name:'Sewn-Bear Guard Slam', nameZh:'手工縫熊反震槌', dmg:14, range:118, startup:0.15, active:0.11, recovery:0.24, kb:215,
          poem:'"With a left hand, stitch a whole new universe together."', poemZh:'「用左手一針一線，縫起整座嶄新的宇宙。」', src:'縫熊志'},
        special:{name:'Origami Paper Fleet', nameZh:'千紙鶴飛行陣列', spType:'crystal_fan', dmg:5, color:'#ffe066', glyph:'鶴',
          poem:'"Every balcony is an airport for paper airplanes."', poemZh:'「每一個陽台，都是紙飛機起飛的機場。」', src:'浮城誌異 Marvels of a Floating City'},
        special2:{name:'Floating City Hover', nameZh:'浮城升空反重力突襲', spType:'teleport_strike', dmg:12, color:'#ff8fa3', glyph:'浮',
          poem:'"Only the floating city remains anchored in the heart."', poemZh:'「唯有這座浮城，永遠錨定在我們心上。」', src:'浮城誌異'},
        super:{name:'Marvels of Floating City', nameZh:'浮城誌異千鶴騰空陣', superType:'crane_origami', dmg:21, color:'#ffe066',
          effectDesc:'Anti-gravity leap + 6 spread Origami Cranes sweep arena', effectDescZh:'浮城滯空升華＋六隻千紙鶴扇形覆蓋空地',
          poem:'"Open the sky-window: the whole floating city shines like a lantern!"', poemZh:'「推開天窗：整座浮城如巨型燈籠在雲端閃耀！」', src:'我城 / 浮城誌異'}
      }
    },
    {
      id:'walcott', name:'WALCOTT', fullName:'DEREK WALCOTT', nameZh:'德瑞克·沃爾科特',
      country:'SAINT LUCIA', flag:'🇱🇨', years:'1930–2017', movement:'eastasia',
      archetype:'HALBERD SWEEPER · 群島海風', style:'OMEROS ARCHIPELAGO',
      topCol:'#2a6f97', accentCol:'#f4d35e', pantsCol:'#ede6d6', skin:'#7a4822', hair:'#dcdcdc', eyeCol:'#1e1812',
      outfit:'longcoat', hairStyle:'silver', glasses:false, facial:'beard', prop:'oar', companion:'none',
      homeStage:0, pitch:0.74, stats:[4,3,5,3],
      words:['OMEROS! 奧梅羅斯','SEA GRAPES! 海葡萄','SALT! 鹽風','ISLANDS! 群島'],
      bio:'1992 Nobel Laureate from Saint Lucia. Reimagined Homer’s "Odyssey" among Caribbean fishermen in terza-rima epic "Omeros", fusing Creole rhythm with Renaissance oil-paint clarity.',
      bioZh:'聖露西亞1992年諾貝爾文學獎得主，加勒比海詩壇巨擘。在長篇史詩《奧梅羅斯》中將荷馬史詩移至加勒比漁村碧海，展現殖民歷史、大海與自我和解的深邃力量。',
      knowledge:'Simultaneously a painter in watercolor and oil; his verse plays founded the Trinidad Theatre Workshop and championed Caribbean dialect.',
      knowledgeZh:'同時是造詣深厚的水彩畫家與劇作家，名詩〈愛過之後再愛〉更提醒世人：「你終將欣喜地迎接自己歸來」。',
      moves:{
        light:{name:'Fisherman Oar Sweep', nameZh:'漁夫木槳橫掃', dmg:6, range:110, startup:0.07, active:0.09, recovery:0.13, kb:75,
          poem:'"The sea is history."', poemZh:'「大海即是歷史。」', src:'The Sea Is History (1979)'},
        heavy:{name:'Omeros Halberd Cleave', nameZh:'奧梅羅斯長槳重斬', dmg:16, range:136, startup:0.18, active:0.12, recovery:0.26, kb:240,
          poem:'"I am either nobody, or I am a nation."', poemZh:'「我要麼無足輕重，要麼就是一個國度。」', src:'The Schooner Flight'},
        special:{name:'Caribbean Salt Wave', nameZh:'加勒比海鹽浪波', spType:'bounce_wave', dmg:11, color:'#5ce1e6', glyph:'海',
          poem:'"Love after love—sit. Feast on your life."', poemZh:'「愛過之後再愛——坐下。享受你生命的盛宴。」', src:'Love After Love (1976)'},
        special2:{name:'Sea-Swift Rising', nameZh:'海燕破浪昇龍擊', spType:'antiair_pillar', dmg:13, color:'#f4d35e', glyph:'鷗',
          poem:'"Give back your heart to itself, to the stranger who has loved you."', poemZh:'「把你的心歸還給你自己，歸還給一直愛著你的陌生人。」', src:'Love After Love (1976)'},
        super:{name:'Omeros Maelstrom Pincer', nameZh:'奧梅羅斯左右夾擊海嘯', superType:'caribbean_maelstrom', dmg:22, color:'#f4d35e',
          effectDesc:'Dual surging ocean walls crush inward from left & right', effectDescZh:'左右雙向加勒比海巨浪合圍夾擊海嘯',
          poem:'"The time will come when, with elation, you will greet yourself arriving at your own door!"', poemZh:'「那時刻終將到來，你將欣喜地迎接自己抵達自己的門前！」', src:'Love After Love (1976)'}
      }
    },

    // === MOVEMENT 4: 21ST CENTURY VOICES & MYTHIC ARCHONS (6) ===
    {
      id:'carson', name:'ANNE CARSON', fullName:'ANNE CARSON', nameZh:'安妮·卡森',
      country:'CANADA', flag:'🇨🇦', years:'1950–', movement:'vanguard',
      archetype:'WINGED SCHOLAR · 火山紅翼', style:'RED AUTOBIOGRAPHY',
      topCol:'#8f1d2c', accentCol:'#ff7b54', pantsCol:'#1b1b24', skin:'#eed4be', hair:'#8c8885', eyeCol:'#334454',
      outfit:'academic', hairStyle:'short', glasses:true, facial:'none', prop:'volcano_wing', companion:'none',
      homeStage:4, pitch:1.10, stats:[4,4,4,5],
      words:['RED! 熾紅','BRACKET! [括號]','GERYON! 格里昂','VOLCANO! 火山'],
      bio:'MacArthur Genius & T.S. Eliot Prize-winning Canadian classicist who transformed ancient Greek fragments, Sapphic brackets, and myth into a winged red monster named Geryon.',
      bioZh:'麥克阿瑟天才獎與艾略特詩歌獎得主、加拿大傳奇古典學者與當代詩人。代表作《紅的自傳》重寫希臘神話中長著紅翅膀的怪物格里昂，將古典殘篇化為先鋒實驗詩篇。',
      knowledge:'In translating Sappho’s ancient papyri ("If Not, Winter"), she preserved empty square brackets [ ] wherever fragments had vanished—turning silence into music.',
      knowledgeZh:'翻譯古希臘女詩人莎孚殘篇《若非冬天》時，她刻意在紙莎草破損處保留空白方括號 [ ]，讓「遺失與沉默本身」成為節奏呼吸。',
      moves:{
        light:{name:'Papyrus Bracket Jab', nameZh:'莎草[括號]快刺', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"[ ] of Sappho—where the paper tore, the silence breathes."', poemZh:'「莎孚的 [ ] ——在紙頁撕裂之處，沉默開始呼吸。」', src:'If Not, Winter (2002)'},
        heavy:{name:'Geryon Wing Slam', nameZh:'格里昂紅翼重拍', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"Words bounce. Words, if you let them, will do what they want to do."', poemZh:'「文字會彈跳。只要你放手，文字會去做它想做的事。」', src:'Autobiography of Red (1998)'},
        special:{name:'[Erasure Bracket] Trap', nameZh:'[括號擦除]時空定身', spType:'grow_arc', dmg:11, color:'#ff7b54', glyph:'括',
          poem:'"Geryon was a monster everything about him was red."', poemZh:'「格里昂是個怪物，關於他的一切都是紅色的。」', src:'Autobiography of Red (1998)'},
        special2:{name:'Volcano Wing Dive', nameZh:'火山紅翼飛翔突擊', spType:'dash_upper', dmg:13, color:'#ff4d4d', glyph:'翼',
          poem:'"He stood on the lip of the volcano and opened his wings."', poemZh:'「他站在火山口邊緣，展開雙翼。」', src:'Autobiography of Red (1998)'},
        super:{name:'Volcanic Red Brackets', nameZh:'紅的自傳天降火山括號陣', superType:'volcano_brackets', dmg:22, color:'#ff595e',
          effectDesc:'Aerial Wing Dive + 4 falling volcanic meteor brackets [ ]', effectDescZh:'格里昂紅翼空襲＋四枚天降火山炙彈包夾[ ]',
          poem:'"We are amazing beings—we see the volcano and still step toward the light!"', poemZh:'「我們是不可思議的存在——凝視火山依然向光而行！」', src:'Autobiography of Red (1998)'}
      }
    },
    {
      id:'vuong', name:'OCEAN VUONG', fullName:'OCEAN VUONG 王鷗行', nameZh:'王鷗行',
      country:'VIETNAM / USA', flag:'🇺🇸', years:'1988–', movement:'vanguard',
      archetype:'BUTTERFLY MIXUP · 蝶翼幻閃', style:'NIGHT SKY & MONARCH',
      topCol:'#1e2749', accentCol:'#ff9f1c', pantsCol:'#161b33', skin:'#e8c19e', hair:'#18181f', eyeCol:'#18161a',
      outfit:'trench', hairStyle:'slick', glasses:false, facial:'none', prop:'butterfly', companion:'butterfly',
      homeStage:11, pitch:0.95, stats:[3,5,4,5],
      words:['MONARCH! 帝王蝶','NIGHT SKY! 夜空','FIRE ESCAPE! 逃生梯','WOUND! 蛻變'],
      bio:'T.S. Eliot Prize & MacArthur Fellow whose incandescent imagery of monarch butterfly migration, family war memory, and survival remade 21st-century queer American poetics.',
      bioZh:'越裔美籍當代詩壇新星、艾略特詩歌獎與麥克阿瑟天才獎得主。以帝王蝶遷徙、戰爭記憶與《夜空與出口傷口》寫出如星光般穿透苦難的廿一世紀情書。',
      knowledge:'First in his family to learn to read; transformed his grandmother’s oral folklore and Vietnam diaspora memories into luminous contemporary stanzas.',
      knowledgeZh:'家族第一位識字讀書的成員，自幼聆聽祖母口述越南民間故事長大，並將創傷比作夜空中透出光亮的星群。',
      moves:{
        light:{name:'Ink Brush Flick', nameZh:'墨筆輕揮', dmg:5, range:100, startup:0.05, active:0.08, recovery:0.10, kb:60,
          poem:'"Look how the light changes everything it touches."', poemZh:'「你看光芒如何改變了它所觸碰的一切。」', src:'Time Is a Mother (2022)'},
        heavy:{name:'Fire Escape Sweep', nameZh:'逃生梯旋踢', dmg:14, range:118, startup:0.14, active:0.10, recovery:0.22, kb:210,
          poem:'"I’m not telling you to make it. I’m telling you we’re already here."', poemZh:'「我不是告訴你去成功，而是告訴你我們早已抵達。」', src:'On Earth We’re Briefly Gorgeous'},
        special:{name:'Monarch Decoy Swarm', nameZh:'帝王蝶遷徙幻影', spType:'dash_bees', dmg:11, color:'#ff9f1c', glyph:'蝶',
          poem:'"Monarchs are only here for a blink—yet they cross an entire continent."', poemZh:'「帝王蝶只停留一瞬——卻能飛越整座大陸。」', src:'On Earth We’re Briefly Gorgeous'},
        special2:{name:'Exit Wound Counter', nameZh:'夜空星光當身反擊', spType:'counter', dmg:16, color:'#70d6ff', glyph:'星',
          poem:'"To stay alive is to keep turning wounds into windows."', poemZh:'「活下去，就是不斷將傷口化為透光的窗。」', src:'Night Sky with Exit Wounds'},
        super:{name:'Homing Monarch Constellation', nameZh:'夜空追蹤帝王蝶星陣', superType:'monarch_homing', dmg:20, color:'#ff9f1c',
          effectDesc:'Unleashes 6 homing Monarch Butterflies that pursue enemy', effectDescZh:'放出六隻自動追蹤黃金帝王蝶繞場鎖定對手',
          poem:'"Someday I’ll love Ocean Vuong—the sky opens wide with golden monarch wings!"', poemZh:'「總有一天我會愛上王鷗行——金黃蝶翼劃破整片夜空！」', src:'Someday I’ll Love Ocean Vuong'}
      }
    },
    {
      id:'harjo', name:'JOY HARJO', fullName:'JOY HARJO', nameZh:'喬伊·哈喬',
      country:'MVSKOKE / USA', flag:'🇺🇸', years:'1951–', movement:'vanguard',
      archetype:'TEMPO SAXOPHONE · 聖鷹爵士', style:'MUSKOGEE SUN-HAWK',
      topCol:'#a63a2b', accentCol:'#fcbf49', pantsCol:'#3d2b1f', skin:'#c98a5b', hair:'#241b18', eyeCol:'#1e1510',
      outfit:'shawl', hairStyle:'flowing', glasses:false, facial:'none', prop:'sax', companion:'none',
      homeStage:1, pitch:1.05, stats:[4,4,4,4],
      words:['SAX! 薩克斯','HAWK! 紅尾鷹','PRAISE! 讚美','TABLE! 餐桌'],
      bio:'Three-term U.S. Poet Laureate and member of the Muscogee (Creek) Nation. Blends oral prophecy, red-tailed hawk cosmology, and smoky alto saxophone lines into living song.',
      bioZh:'史上首位美洲原住民美國桂冠詩人（馬斯科吉族，連任三屆）。將原住民族宇宙觀、紅尾鷹靈性與薩克斯風爵士即興融為一體，銘刻大地與歷史記憶。',
      knowledge:'Launched the Library of Congress signature project "Living Nations, Living Words" mapping contemporary Native poets across North America.',
      knowledgeZh:'任美國桂冠詩人期間發起「活著的國度，活著的文字」地圖計畫，將美洲原住民族當代詩歌的聲音與音樂傳遍世界。',
      moves:{
        light:{name:'Sax Riff Jab', nameZh:'薩克斯音符刺擊', dmg:6, range:100, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"The world begins at a kitchen table. No matter what, we must eat to live."', poemZh:'「世界始於一張廚房餐桌。無論如何，我們都得活下去。」', src:'Perhaps the World Ends Here'},
        heavy:{name:'Red-Tailed Hawk Slam', nameZh:'紅尾鷹俯衝重擊', dmg:15, range:120, startup:0.16, active:0.11, recovery:0.24, kb:220,
          poem:'"Remember the sky that you were born under, know each of the star’s stories."', poemZh:'「記住你誕生時仰望的那片天空，認識每一顆星辰的故事。」', src:'Remember (1983)'},
        special:{name:'Jazz Sound-Ring', nameZh:'爵士靈音共振波', spType:'text_wave', dmg:12, color:'#fcbf49', glyph:'樂',
          poem:'"I am singing you now, into the morning."', poemZh:'「我此刻正為你歌唱，迎接嶄新的晨曦。」', src:'She Had Some Horses'},
        special2:{name:'Sun-Hawk Ascension', nameZh:'太陽鷹衝天昇龍', spType:'dash_upper', dmg:13, color:'#f77f00', glyph:'鷹',
          poem:'"We are all connected to the earth and sky."', poemZh:'「我們與大地和蒼穹萬物相連。」', src:'Conflict Resolution for Holy Beings'},
        super:{name:'Kitchen Table Brass Storm', nameZh:'薩克斯三連共振奪氣波', superType:'hawk_brass', dmg:21, color:'#fcbf49',
          effectDesc:'3 brass Saxophone shock-waves steal +15% enemy POW', effectDescZh:'三連薩克斯爵士震撼波推進牆角＋奪取15%氣條',
          poem:'"At this table we sing with joy, with sorrow. We pray of suffering and remorse."', poemZh:'「在這張餐桌旁，我們帶著歡欣與悲傷歌唱，為生命祈禱。」', src:'Perhaps the World Ends Here (1994)'}
      }
    },
    {
      id:'limon', name:'ADA LIMÓN', fullName:'ADA LIMÓN', nameZh:'艾達·利蒙',
      country:'USA / MEXICO', flag:'🇺🇸', years:'1976–', movement:'vanguard',
      archetype:'KINETIC NATURE · 繁星與原野', style:'BRIGHT DEAD THINGS',
      topCol:'#3d7068', accentCol:'#f4a261', pantsCol:'#26383b', skin:'#d9a074', hair:'#30221c', eyeCol:'#241b16',
      outfit:'blazer', hairStyle:'flowing', glasses:false, facial:'none', prop:'lasso', companion:'none',
      homeStage:7, pitch:1.12, stats:[3,5,4,4],
      words:['DEAD STARS! 死星','CARRYING! 承載','HORSES! 奔馬','WONDER! 驚奇'],
      bio:'24th U.S. Poet Laureate & National Book Critics Circle winner. Connects Kentucky horse farms, wild blossoms, grief, and NASA’s deep-space Europa Clipper mission.',
      bioZh:'第24任美國桂冠詩人、首位連任兩屆的拉丁裔美國桂冠詩人。以奔馬原野與星塵為題，擅長在脆弱感傷中開掘對世界恆久驚奇與深情。',
      knowledge:'Engraved her original poem "In Praise of Mystery" onto a tantalum plate aboard NASA’s Europa Clipper—now voyaging toward Jupiter’s icy moon.',
      knowledgeZh:'受美國太空總署 NASA 委託創作〈讚美奧秘〉，詩句全文已刻於鉭金屬板之上，隨「歐羅巴快船」探測器飛往木星衛星木衛二。',
      moves:{
        light:{name:'Wildflower Whip', nameZh:'野花套索輕擊', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.10, kb:65,
          poem:'"We are not made of light alone, we are made of dust and bone."', poemZh:'「我們不僅由光構成，也由星塵與骨骼鍛造。」', src:'The Carrying (2018)'},
        heavy:{name:'Kentucky Mustang Kick', nameZh:'草原野馬飛踢', dmg:14, range:120, startup:0.15, active:0.10, recovery:0.22, kb:215,
          poem:'"Oh, the bright dead things still galloping through our blood!"', poemZh:'「喔，那些燦爛的逝者仍在我們血脈中奔馳！」', src:'Bright Dead Things (2015)'},
        special:{name:'Dead Stars Boomerang', nameZh:'逝星塵埃迴旋鏢', spType:'boomerang', dmg:11, color:'#f4a261', glyph:'塵',
          poem:'"Look up, we are all made of dead stars!"', poemZh:'「抬頭仰望吧，我們全由逝去星辰的餘燼所造！」', src:'Dead Stars (2018)'},
        special2:{name:'Europa Clipper Surge', nameZh:'歐羅巴快船星際衝刺', spType:'rage_dash', dmg:13, color:'#70d6ff', glyph:'宇',
          poem:'"O second moon, we too are made of water, of vast and beckoning seas."', poemZh:'「啊第二輪明月，我們同樣由水與遼闊呼喚的大海構成。」', src:'In Praise of Mystery (NASA 2024)'},
        super:{name:'Europa Clipper Meteor Shower', nameZh:'歐羅巴快船六連星際流星雨', superType:'europa_meteor', dmg:21, color:'#f4a261',
          effectDesc:'6 diagonal Dead-Star meteors sweep from orbit across arena', effectDescZh:'歐羅巴快船六連斜向星際流星雨掃蕩全場',
          poem:'"We are creatures of constant awe, curious at beauty, at leaf and blossom, at grief and pleasure."', poemZh:'「我們是充滿恆久敬畏的生靈，好奇於美、花葉、悲傷與歡愉。」', src:'In Praise of Mystery (2024)'}
      }
    },
    {
      id:'gorman', name:'A. GORMAN', fullName:'AMANDA GORMAN', nameZh:'阿曼達·戈爾曼',
      country:'USA', flag:'🇺🇸', years:'1998–', movement:'vanguard',
      archetype:'INAUGURAL POET · 就職典禮詩人', style:'THE HILL WE CLIMB',
      topCol:'#e09f1f', accentCol:'#ff4d6d', pantsCol:'#1d1e2c', skin:'#78421d', hair:'#181414', eyeCol:'#1a120e',
      outfit:'blazer', hairStyle:'headband', glasses:false, facial:'none', prop:'laurel', companion:'none',
      homeStage:3, pitch:1.20, stats:[4,5,3,4],
      words:['BEACON! 燈塔','CLIMB! 攀登','BRAVE! 無畏','DAWN! 晨曦'],
      bio:'First Youth Poet Laureate of the United States and youngest inaugural poet in U.S. history, fusing spoken-word alliteration, civic urgency, and choral hope.',
      bioZh:'美國首位全國青年桂冠詩人與史上最年輕的總統就職典禮詩人。善用雙聲頭韻、舞台手勢律動與歷史反思，在〈我們攀登的山丘〉綻放青年曙光。',
      knowledge:'Shared Joe Biden’s childhood speech impediment struggle; practiced articulating "r" sounds with spoken-word rhymes until commanding global stages.',
      knowledgeZh:'曾同樣克服兒時語言障礙，藉由大聲反覆朗誦音樂劇與押韻詩鍛鍊口腔共鳴，22歲站在國會山莊以詩聲驚艷全世界。',
      moves:{
        light:{name:'Spoken-Word Snap', nameZh:'節拍手勢快打', dmg:6, range:98, startup:0.05, active:0.07, recovery:0.10, kb:60,
          poem:'"When day comes we ask ourselves, where can we find light in this never-ending shade?"', poemZh:'「當白晝來臨我們自問：在這無盡陰影中何處能尋得光明？」', src:'The Hill We Climb (2021)'},
        heavy:{name:'Crimson Laurel Slam', nameZh:'紅冠與黃袍重擊', dmg:14, range:118, startup:0.15, active:0.10, recovery:0.23, kb:215,
          poem:'"Being American is more than a pride we inherit—it’s the past we step into and how we repair it."', poemZh:'「我們踏入過去，並親手修復它。」', src:'The Hill We Climb (2021)'},
        special:{name:'Beacon Light Beam', nameZh:'晨曦燈塔閃光彈', spType:'fast_proj', dmg:11, color:'#ffd166', glyph:'光',
          poem:'"There is always light, if only we’re brave enough to see it."', poemZh:'「光明永遠存在，只要我們足夠勇敢去看見它。」', src:'The Hill We Climb (2021)'},
        special2:{name:'Hill Climb Ascension', nameZh:'山丘攀登昇龍破', spType:'dash_upper', dmg:13, color:'#ff4d6d', glyph:'登',
          poem:'"We will not march back to what was, but move to what shall be."', poemZh:'「我們絕不退回往昔，而要邁向未來。」', src:'The Hill We Climb (2021)'},
        super:{name:'Dawn Cascading Beacons', nameZh:'無畏晨曦四連光柱進擊', superType:'dawn_beacon', dmg:22, color:'#ffd166',
          effectDesc:'4 advancing Dawn Pillars sweep forward + grants Speed buff', effectDescZh:'四道連鎖推進晨曦聖光柱＋賦予自身加速祝福',
          poem:'"For there is always light, if only we’re brave enough to be it!"', poemZh:'「因為光明永遠存在，只要我們足夠勇敢地成為那道光！」', src:'The Hill We Climb (2021)'}
      }
    },
    {
      id:'borges', name:'BORGES', fullName:'JORGE LUIS BORGES', nameZh:'豪爾赫·路易斯·波赫士',
      country:'ARGENTINA', flag:'🇦🇷', years:'1899–1986', movement:'vanguard',
      archetype:'FICTION OF LABYRINTHS · 迷宮與鏡像', style:'MIRRORS & THE ALEPH',
      topCol:'#3d352e', accentCol:'#ffd166', pantsCol:'#211d1a', skin:'#dfc1a7', hair:'#c7c1b8', eyeCol:'#6b7a8c',
      outfit:'longcoat', hairStyle:'silver', glasses:false, facial:'none', prop:'aleph', companion:'tiger',
      homeStage:10, pitch:0.72, stats:[5,4,5,5],
      words:['MIRROR! 鏡像','TIGER! 猛虎','LABYRINTH! 迷宮','ALEPH! 阿萊夫'],
      bio:'Argentine visionary of infinite libraries, forking time labyrinths, golden tigers, and "The Aleph"—a single shimmering point containing every point in the cosmos simultaneously.',
      bioZh:'阿根廷當代文學與形上詩神殿級巨匠。編織無窮六角形《巴別圖書館》、時間分岔花園、夢中黃金猛虎與蘊藏宇宙一切方位的神秘奇點「阿萊夫」。',
      knowledge:'Appointed Director of Argentina’s National Library the very same year blindness overtook him—remarking wryly on "God’s magnificent irony: books and the night."',
      knowledgeZh:'雙目失明那年恰好獲任阿根廷國家圖書館館長，寫下〈關於天賜的詩〉讚歎上帝同時賜予他「書籍與黑夜」的壯麗反諷。',
      moves:{
        light:{name:'Forking Cane Thrust', nameZh:'小徑分岔手杖刺', dmg:6, range:108, startup:0.06, active:0.08, recovery:0.12, kb:70,
          poem:'"Time is the substance I am made of. Time is a river, and I am the river."', poemZh:'「時間是構成我的物質。時間是奔流的河，但我就是那條河。」', src:'A New Refutation of Time'},
        heavy:{name:'Dreamtiger Pounce', nameZh:'夢中黃金虎撲', dmg:16, range:128, startup:0.17, active:0.11, recovery:0.25, kb:235,
          poem:'"It is a tiger which destroys me, the tiger of stripe and shadow, but I am the tiger."', poemZh:'「那是一頭吞噬我的條紋猛虎，但我就是那頭猛虎。」', src:'Dreamtigers (1960)'},
        special:{name:'Hexagonal Mirror Split', nameZh:'巴別六角鏡像折射', spType:'crystal_fan', dmg:6, color:'#ffd166', glyph:'鏡',
          poem:'"The universe (which others call the Library) is composed of hexagonal galleries."', poemZh:'「宇宙（他人稱之為圖書館）由無數六角形迴廊所組成。」', src:'The Library of Babel'},
        special2:{name:'Labyrinth Blink', nameZh:'無限迷宮空間瞬移', spType:'teleport_strike', dmg:13, color:'#d5b8ff', glyph:'迷',
          poem:'"A labyrinth of symbols, an invisible labyrinth of time."', poemZh:'「一座符號的迷宮，一座看不見的時間迷宮。」', src:'The Garden of Forking Paths'},
        super:{name:'THE ALEPH SINGULARITY', nameZh:'阿萊夫重力奇點八向齊爆', superType:'aleph_singularity', dmg:24, color:'#ffd166',
          effectDesc:'Gravitational Aleph vortex pulls foe + 8-way radial prism burst', effectDescZh:'中心阿萊夫重力黑洞吸扯對手＋八向宇宙稜鏡爆發',
          poem:'"I saw the Aleph from every point and angle, and in the Aleph I saw the earth and all the cosmos!"', poemZh:'「我從每一個角度凝視阿萊夫，在阿萊夫之中我看見了大地與無窮宇宙！」', src:'The Aleph (1949)'}
      }
    },

    // === MOVEMENT 5: SINOPHONE MODERNISTS (6) ===
    {
      id:'yeshi', name:'YESI', fullName:'YESI 也斯', nameZh:'也斯',
      country:'HONG KONG', flag:'🇭🇰', years:'1949–2013', movement:'sinophone',
      archetype:'TEA & POSTCARD · 食詩茶道', style:'HONG KONG EVERYDAY',
      topCol:'#6b4423', accentCol:'#f4d35e', pantsCol:'#3a322c', skin:'#dec09c', hair:'#1f1c1a', eyeCol:'#1e1815',
      outfit:'academic', hairStyle:'parted', glasses:true, facial:'none', prop:'teacup', companion:'none',
      homeStage:12, pitch:0.90, stats:[3,4,4,5],
      words:['JASMINE! 茉莉','DIM SUM! 點心','POSTCARD! 明信片','BITTERMELON! 苦瓜'],
      bio:'Pioneer of Hong Kong urban modernism whose food poems, Prague postcards, and quiet compassion turned roast goose, vegetables, and teahouses into world literature.',
      bioZh:'香港現代詩與都市文化巨匠（梁秉鈞）。擅長以叉燒飯、茄子、普洱茶與布拉格明信片書寫香港人的日常溫情與歷史流變。',
      knowledge:'Edited "Thumbtack" and co-directed Hong Kong literature studies—celebrating how ordinary dim sum tables encode cross-cultural memory.',
      knowledgeZh:'長期於香港浸大及嶺南大學執教並創作《雷聲與蟬鳴》《游詩》《蔬菜的政治》，讓庶民飲食躍升為精緻現代詩典範。',
      moves:{
        light:{name:'Chopstick Flick', nameZh:'茶樓竹箸點擊', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Between steam baskets and morning news, poetry waits quietly beside the teapot."', poemZh:'「在騰起的蒸籠白霧與晨報之間，詩歌安靜地守候在茶壺旁。」', src:'飲食詩 Food Poems'},
        heavy:{name:'Porcelain Lid Bash', nameZh:'青花蓋碗震擊', dmg:15, range:120, startup:0.15, active:0.11, recovery:0.23, kb:215,
          poem:'"Every bitterness carries a cool aftertaste if steeped with patience."', poemZh:'「苦瓜與清茶皆然，只要耐心浸泡，總會回甘。」', src:'也斯看物詩'},
        special:{name:'Oolong Steam Cure', nameZh:'香茗霧氣療癒昇', spType:'tea_steam_heal', dmg:10, color:'#80ed99', glyph:'茶',
          poem:'"Drink tea as the city changes outside the window."', poemZh:'「窗外城市千變萬化，我們仍可斟一盞清茶對談。」', src:'半途'},
        special2:{name:'Prague Postcard Flurry', nameZh:'布拉格明信片投射', spType:'boomerang', dmg:11, color:'#f4d35e', glyph:'卡',
          poem:'"Postcards are paper birds carrying cities across borders."', poemZh:'「明信片是載著遠方城市飛越國境的紙鳥。」', src:'Postcards of Prague (2000)'},
        super:{name:'Hong Kong Culinary Feast', nameZh:'浮城茶室全席百味大陣', superType:'tea_dimsum_feast', dmg:20, color:'#f4d35e',
          effectDesc:'Twin rising tea steam pillars + heals 14 HP & showers postcards', effectDescZh:'雙道茶樓熱霧柱擊飛＋回復14HP與散落明信片彈幕',
          poem:'"No longer the same harbour, yet the tea stays warm in our palms!"', poemZh:'「維港雖幾經變遷，掌心中的這杯熱茶卻始終溫存！」', src:'也斯全集'}
      }
    },
    {
      id:'haizi', name:'HAIZI', fullName:'HAIZI 海子', nameZh:'海子',
      country:'CHINA', flag:'🇨🇳', years:'1964–1989', movement:'sinophone',
      archetype:'WHEAT & SUNFIRE · 麥田烈日', style:'OCEAN & BRONZE SPRING',
      topCol:'#556b2f', accentCol:'#ffd166', pantsCol:'#3b3222', skin:'#dfc19c', hair:'#18161a', eyeCol:'#18161a',
      outfit:'trench', hairStyle:'wildcurl', glasses:false, facial:'none', prop:'wheat', companion:'none',
      homeStage:13, pitch:0.95, stats:[4,4,4,4],
      words:['WHEAT! 麥地','SPRING! 春暖','OCEAN! 大海','DELINGHA! 德令哈'],
      bio:'Visionary Chinese lyricist of golden wheatfields, Delingha desert rain, and the famous vow "To face the sea with spring blossoms blooming."',
      bioZh:'1980年代中國詩壇傳奇抒情天才。以「面朝大海，春暖花開」〈亞洲銅〉〈日記〉書寫大地麥收與純粹到近乎燃燒的精神理想。',
      knowledge:'Wrote nearly 2 million characters of lyrical epics and short verses before age 25, turning Qilian Mountain stops into modern myth.',
      knowledgeZh:'廿五歲前創作近兩百萬字壯麗長詩與潔淨短章，〈姐姐，今夜我在德令哈〉更令青海古城成為世界詩迷朝聖之地。',
      moves:{
        light:{name:'Golden Wheat Slash', nameZh:'麥穗金芒斜劈', dmg:6, range:104, startup:0.06, active:0.08, recovery:0.11, kb:70,
          poem:'"From tomorrow on, be a happy person—grooming horses, chopping wood, traveling the world."', poemZh:'「從明天起，做一個幸福的人／餵馬，劈柴，周遊世界。」', src:'面朝大海，春暖花開 (1989)'},
        heavy:{name:'Asian Bronze Smash', nameZh:'亞洲銅鐘震地擊', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:230,
          poem:'"Asia Bronze! Asia Bronze! Where our grandfathers buried their voices."', poemZh:'「亞洲銅，亞洲銅！祖父死在這裡，父親死在這裡。」', src:'亞洲銅 (1984)'},
        special:{name:'Spring Blossom Wave', nameZh:'春暖花開金潮波', spType:'bounce_wave', dmg:11, color:'#ffd166', glyph:'麥',
          poem:'"I have a house facing the sea, with spring blossoms blooming."', poemZh:'「我有一所房子，面朝大海，春暖花開。」', src:'面朝大海，春暖花開'},
        special2:{name:'Delingha Night Rain', nameZh:'德令哈沙漠星夜昇', spType:'sword_dash_flurry', dmg:13, color:'#ff9f43', glyph:'海',
          poem:'"Sister, tonight in Delingha, the night breeze blows across rain."', poemZh:'「姐姐，今夜我在德令哈，夜色籠罩。」', src:'日記 (1988)'},
        super:{name:'Facing The Sea Sunrise', nameZh:'面朝大海春暖花開耀世', superType:'facing_sea_bloom', dmg:22, color:'#ffd166',
          effectDesc:'Dual golden sunrise waves + restores 10 HP radiant bloom', effectDescZh:'雙向麥田日出浪潮夾擊＋回復10HP春暖花開庇佑',
          poem:'"Strangers, I bless you too—may you have a brilliant future and bloom toward the sea!"', poemZh:'「陌生人，我也為你祝福——願你面朝大海，春暖花開！」', src:'面朝大海，春暖花開 (1989)'}
      }
    },
    {
      id:'liaowei', name:'LIAO WEITANG', fullName:'LIAO WEITANG 廖偉棠', nameZh:'廖偉棠',
      country:'HONG KONG / TAIWAN', flag:'🇭🇰', years:'1975–', movement:'sinophone',
      archetype:'NOCTURNAL CAMERA · 暗房詩影', style:'SPRING BOWL & LEICA',
      topCol:'#1d1e2c', accentCol:'#ff4d8d', pantsCol:'#14151f', skin:'#e0c1a0', hair:'#18181f', eyeCol:'#18181f',
      outfit:'trench', hairStyle:'wildcurl', glasses:true, facial:'none', prop:'camera', companion:'none',
      homeStage:12, pitch:0.92, stats:[4,5,3,4],
      words:['SHUTTER! 快門','SPRING CUP! 春盞','GHOST! 鬼語','REBEL! 少年游'],
      bio:'Renowned Hong Kong-Taiwan poet, essayist, and street photographer whose electric stanzas capture neon rain, wanderers, and nocturnal resistance.',
      bioZh:'當代最具代表性的跨港台詩人、攝影師與評論家（著有《春盞》《櫻桃與金剛》《半簿鬼語》），兼具浪漫幽微與街頭抗爭氣魄。',
      knowledge:'Winner of multiple Hong Kong Arts Development Awards and China Times Literary Awards; shoots black-and-white film alongside verse.',
      knowledgeZh:'屢獲時報文學獎、聯合報文學獎及香港中文文學雙年獎，以攝影底片的明暗光影呼應當代都市漂泊詩篇。',
      moves:{
        light:{name:'Film Frame Cut', nameZh:'黑白底片快剪', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.10, kb:65,
          poem:'"With eyes of darkness I seek the silver spark inside the rain."', poemZh:'「我用黑夜的眼睛尋找雨夜中的銀色微光。」', src:'八尺雪意'},
        heavy:{name:'Golden Vajra Fist', nameZh:'櫻桃與金剛破陣拳', dmg:15, range:120, startup:0.15, active:0.11, recovery:0.23, kb:225,
          poem:'"Between fragile cherry blossom and unyielding vajra lightning."', poemZh:'「在脆弱的櫻桃與不摧的金剛閃電之間起舞。」', src:'櫻桃與金剛 (2017)'},
        special:{name:'Leica Shutter Flash', nameZh:'萊卡夜間閃光定影', spType:'camera_flash', dmg:11, color:'#ff4d8d', glyph:'影',
          poem:'"One click traps the fleeting neon ghost inside silver halide."', poemZh:'「一記快門將奔逃的霓虹幽靈定格於銀鹽顯影。」', src:'春盞'},
        special2:{name:'Darkroom Ink Teleport', nameZh:'暗房顯影空間折躍', spType:'ink_rain_slash', dmg:13, color:'#70d6ff', glyph:'光',
          poem:'"Half a notebook of ghost-whispers glowing until morning."', poemZh:'「半簿鬼語點亮整夜，直到拂曉潮聲醒來。」', src:'半簿鬼語'},
        super:{name:'Nocturnal Aperture Matrix', nameZh:'暗房萬花快門連斬', superType:'leica_night_shutter', dmg:23, color:'#ff4d8d',
          effectDesc:'Strobe flashes freeze + 5 crisscrossing neon exposure beams', effectDescZh:'霓虹閃光定身＋五道縱橫銀鹽曝光光束連切',
          poem:'"Hold up the spring lantern-cup—let every shutter flash rewrite midnight!"', poemZh:'「舉起春盞之燈——讓每一次快門重寫午夜的輪廓！」', src:'春盞 / 少年游'}
      }
    },
    {
      id:'lofu', name:'LO FU', fullName:'LO FU 洛夫', nameZh:'洛夫',
      country:'TAIWAN / CANADA', flag:'🇹🇼', years:'1928–2018', movement:'sinophone',
      archetype:'SURREALIST POET · 超現實主義詩人', style:'DEATH OF A STONE CELL',
      topCol:'#14141c', accentCol:'#b8b8ff', pantsCol:'#1a1a24', skin:'#e0c4a8', hair:'#dcdce6', eyeCol:'#242038',
      outfit:'academic', hairStyle:'parted', glasses:true, facial:'none', prop:'stele', companion:'none',
      homeStage:17, pitch:0.70, stats:[5,3,5,4],
      words:['STONE CELL! 石室','DRIFTWOOD! 漂木','SURREAL! 詩魔','INK VOID! 墨獄'],
      bio:'Revered in Taiwan and world Sinophone letters as the "Poetry Devil" (詩魔) for the explosive surrealist compression of "Death of a Stone Cell" & "Driftwood."',
      bioZh:'台灣現代派詩壇一代巨擘，人稱「詩魔」（與「詩聖」余光中並稱）。戰地砲火掩體寫成的《石室之死亡》與晚年三千行長詩《漂木》震撼華語世界。',
      knowledge:'Composed "Death of a Stone Cell" under 1958 Kinmen artillery bombardment, later translating and authoring the 3,000-line "Driftwood."',
      knowledgeZh:'1958年八二三砲戰期間駐守金門坑道完成奇書《石室之死亡》，晚年移居溫哥華寫出三千行史詩級長詩《漂木》。',
      moves:{
        light:{name:'Calligraphy Claw', nameZh:'狂草書法碎爪', dmg:6, range:106, startup:0.06, active:0.08, recovery:0.12, kb:70,
          poem:'"Just by chance, I turned my head and met silence sharpened like ink."', poemZh:'「只因偶然回首，無盡沉鬱在眼前化作鋒利墨痕。」', src:'石室之死亡 (1965)'},
        heavy:{name:'Driftwood Pillar Slam', nameZh:'三千行漂木重鎚', dmg:16, range:130, startup:0.17, active:0.12, recovery:0.26, kb:245,
          poem:'"A piece of driftwood refuses the shore and carries the whole ocean inside its grain."', poemZh:'「一段漂木拒絕上岸，將整座大海收藏在木紋深處。」', src:'漂木 (2001)'},
        special:{name:'Stone Cell Monolith', nameZh:'石室墨碑鎮壓陣', spType:'ground_eruption', dmg:11, color:'#b8b8ff', glyph:'碑',
          poem:'"A door swings open inside bone—lightning writes across black marble."', poemZh:'「一扇門在骨骼深處推開——閃電書寫於黑石之上。」', src:'石室之死亡'},
        special2:{name:'Surreal Ink Descent', nameZh:'詩魔狂墨九天降', spType:'ink_rain_slash', dmg:14, color:'#d5b8ff', glyph:'魔',
          poem:'"Because stone cannot speak, poetry erupts from its fractures."', poemZh:'「正因為石頭沉默不語，詩從所有裂縫中轟然爆發！」', src:'洛夫詩選'},
        super:{name:'Fivefold Stone Cell Abyss', nameZh:'石室之死亡五雷墨獄', superType:'death_stone_void', dmg:23, color:'#b8b8ff',
          effectDesc:'5 cascading ink-lightning steles erupt ground corner-to-corner', effectDescZh:'五道黑墨天雷石碑從地底連鎖爆破震撼全場',
          poem:'"Lightless inside the stone chamber, only thunderous ink illuminates all shadows!"', poemZh:'「石室無光，唯有一筆驚雷狂墨照破萬重幽冥！」', src:'石室之死亡'}
      }
    },
    {
      id:'yugwongchung', name:'YU KWANG-CHUNG', fullName:'YU KWANG-CHUNG 余光中', nameZh:'余光中',
      country:'TAIWAN / HONG KONG', flag:'🇹🇼', years:'1928–2017', movement:'sinophone',
      archetype:'MODERN CHINESE POET · 白玉苦瓜', style:'NOSTALGIA & TOLO HARBOUR',
      topCol:'#243b61', accentCol:'#80ed99', pantsCol:'#dce3eb', skin:'#dfc3a5', hair:'#d9d9d9', eyeCol:'#1e2430',
      outfit:'academic', hairStyle:'silver', glasses:true, facial:'none', prop:'pen', companion:'none',
      homeStage:17, pitch:0.78, stats:[4,3,4,5],
      words:['NOSTALGIA! 鄉愁','BITTERMELON! 苦瓜','SHATIN! 沙田','BLUE STAR! 藍星'],
      bio:'Classical-modern master nicknamed "Sage of Poetry" across Taiwan & Hong Kong—uniting Tang-Song music, "Nostalgia," and "White Jade Bittermelon."',
      bioZh:'華語文壇享譽盛名的「詩聖」兼散文大家（藍星詩社領袖）。《白玉苦瓜》《聽聽那冷雨》《鄉愁》與吐露港沙田山居詩篇傳誦華人世界半世紀。',
      knowledge:'Taught eleven luminous years at CUHK’s Sha Tin hillside—describing Tolo Harbour mist, railway whistles, and white-jade museums.',
      knowledgeZh:'曾任教香港中文大學十一年並寫下名散文〈沙田山居〉，詩集《白玉苦瓜》更在台北故宮博物院實物前頓悟時間永恆之美。',
      moves:{
        light:{name:'Blue Star Quill Thrust', nameZh:'藍星筆鋒快點', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Listen to that cold rain—dripping through memory and porcelain rooftops."', poemZh:'「聽聽那冷雨——敲打記憶與古老琉璃瓦的回聲。」', src:'聽聽那冷雨'},
        heavy:{name:'Jade Bittermelon Strike', nameZh:'白玉苦瓜重震', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"Pale as a song never aged, chilled by centuries of museum glass."', poemZh:'「似醒似睡，緩緩的柔光裡，一隻白玉刻成清涼的時間。」', src:'白玉苦瓜 (1974)'},
        special:{name:'Postage Stamp Boomerang', nameZh:'鄉愁郵票迴旋射', spType:'boomerang', dmg:11, color:'#80ed99', glyph:'愁',
          poem:'"When I was small, nostalgia was a tiny postage stamp—me here, mother there."', poemZh:'「小時候，鄉愁是一枚小小的郵票／我在這頭，母親在那頭。」', src:'鄉愁 (1972)'},
        special2:{name:'Tolo Mist Pillar', nameZh:'吐露港冷雨昇龍', spType:'antiair_pillar', dmg:13, color:'#70d6ff', glyph:'雨',
          poem:'"Look down from Shatin mountain ridge toward the ferry lights of Tolo Harbour."', poemZh:'「從沙田山居俯瞰吐露港夜色，萬頃波濤皆成詩韻。」', src:'沙田山居'},
        super:{name:'White Jade Moonlight Surge', nameZh:'白玉苦瓜冷雨萬象潮', superType:'jade_gourd_nostalgia', dmg:22, color:'#80ed99',
          effectDesc:'Huge bouncing Jade Bittermelon orb + twin nostalgia cold waves', effectDescZh:'巨型白玉苦瓜稜鏡彈跳撞擊＋雙向冷雨海峽潮汐',
          poem:'"Across a shallow strait, countless white waves turn bitterness into luminous jade!"', poemZh:'「一灣淺淺的海峽之上，萬頃冷雨將歲月苦澀淬鍊為溫潤白玉！」', src:'白玉苦瓜 / 鄉愁'}
      }
    },
    {
      id:'zhengchouyu', name:'ZHENG CHOUYU', fullName:'ZHENG CHOUYU 鄭愁予', nameZh:'鄭愁予',
      country:'TAIWAN', flag:'🇹🇼', years:'1933–2025', movement:'sinophone',
      archetype:'ERRANT RIDER · 浪子馬蹄', style:'BEAUTIFUL MISTAKE',
      topCol:'#7a5a3a', accentCol:'#ff8fa3', pantsCol:'#262322', skin:'#dfc3a5', hair:'#24201f', eyeCol:'#1e1815',
      outfit:'trench', hairStyle:'parted', glasses:false, facial:'none', prop:'pen', companion:'none',
      homeStage:13, pitch:0.86, stats:[4,5,3,4],
      words:['MISTAKE! 錯誤','HOOVES! 馬蹄','PASSERBY! 過客','LOTUS! 蓮花'],
      bio:'"Poet of the wandering traveler" whose classic "Mistake" ("My clattering hooves are a beautiful mistake") echoes Classical Song ci inside modern free verse.',
      bioZh:'當代華語最負盛名的「浪子詩人」。一首〈錯誤〉「我達達的馬蹄是美麗的錯誤／我不是歸人，是個過客……」融古典婉約詞境於現代散文句法，傳唱半個世紀。',
      knowledge:'Combined wartime childhood crossings of China with Yale literary craft—writing poems carried in sailors’ pockets and textbooks.',
      knowledgeZh:'早年服務基隆港務局看遍商船汽笛，〈錯誤〉〈夢土上〉〈情婦〉等作以清亮音樂性深植跨世代讀者心田。',
      moves:{
        light:{name:'Scarf Whip Snap', nameZh:'旅人長巾拂袖擊', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.10, kb:65,
          poem:'"I passed through Jiangnan waiting for lotus faces to bloom."', poemZh:'「我打江南走過／那等在季節裡的容顏如蓮花的開落。」', src:'錯誤 (1954)'},
        heavy:{name:'Da-Da Hoof Charge', nameZh:'達達馬蹄飛踢', dmg:15, range:120, startup:0.14, active:0.11, recovery:0.22, kb:225,
          poem:'"East wind fails to arrive, March willow catkins do not fly."', poemZh:'「東風不來，三月的柳絮不飛。」', src:'錯誤 (1954)'},
        special:{name:'Lotus Season Trap', nameZh:'三月柳絮蓮影陣', spType:'bog_trap', dmg:9, color:'#ff8fa3', glyph:'蓮',
          poem:'"Your heart is like a tiny lonely city waiting toward dusk."', poemZh:'「你的心如小小的寂寞的城／恰若青石的街道向晚。」', src:'錯誤'},
        special2:{name:'Passerby Gallop', nameZh:'過客千里疾馳斬', spType:'sword_dash_flurry', dmg:13, color:'#ffd166', glyph:'蹄',
          poem:'"I am no returning traveler—I am only a passerby!"', poemZh:'「我不是歸人，是個過客……」', src:'錯誤 (1954)'},
        super:{name:'Beautiful Mistake Gallop', nameZh:'美麗的錯誤千里馬蹄踏', superType:'mistake_hooves_gallop', dmg:22, color:'#ff8fa3',
          effectDesc:'Cross-screen charging rush + drops blooming Lotus dusk traps', effectDescZh:'橫貫全場浪子疾馳連踢＋落地生出三月蓮花陷阱',
          poem:'"My da-da hooves are a beautiful mistake—blooming in mist across March!"', poemZh:'「我達達的馬蹄是美麗的錯誤——在三月的青石長街燦然綻放！」', src:'錯誤'}
      }
    },

    // === MOVEMENT 6: EURO-NORDIC, RUSSIAN & LATIN MODERNISTS (11) ===
    {
      id:'transtromer', name:'TRANSTRÖMER', fullName:'TOMAS TRANSTRÖMER', nameZh:'托馬斯·特朗斯特羅默',
      country:'SWEDEN', flag:'🇸🇪', years:'1931–2015', movement:'european',
      archetype:'NORDIC STASIS · 極光琴韻', style:'BALTIC & BLACK POSTCARDS',
      topCol:'#24303d', accentCol:'#9bf6ff', pantsCol:'#161e26', skin:'#ebd0b8', hair:'#dedede', eyeCol:'#334b63',
      outfit:'academic', hairStyle:'silver', glasses:false, facial:'none', prop:'ice', companion:'none',
      homeStage:14, pitch:0.78, stats:[3,3,5,5],
      words:['BALTICS! 波羅的海','PIANO! 鋼琴','POSTCARD! 明信片','SILENCE! 靜默'],
      bio:'2011 Nobel Laureate from Sweden ("condensed, translucent images give us fresh access to reality"). Psychologist & left-handed pianist bridging sleep, pine forests, and Baltic ice.',
      bioZh:'2011年諾貝爾文學獎得主，瑞典國寶級當代大詩人。身兼心理學家與鋼琴家，以如X光透視現實的超現實凝鍊意象書寫波羅的海松林、深眠與音樂。',
      knowledge:'After a 1990 stroke paralyzed his right side, he kept writing luminous haiku and performing piano works composed specially for the left hand.',
      knowledgeZh:'1990年中風失去右半身行動與語言能力後，仍每日以左手彈奏左手鋼琴專曲並發表精緻的北歐俳句體代表作《悲傷貢多拉》。',
      moves:{
        light:{name:'Left-Hand Arpeggio', nameZh:'左手鋼琴琶音刺', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Music is a glass house standing on a slope where the stones fly and roll."', poemZh:'「音樂是一座矗立在斜坡上的玻璃屋，石塊向它滾來卻穿牆而過。」', src:'Schubertiana'},
        heavy:{name:'Baltic Glacier Slam', nameZh:'波羅的海碎冰重壓', dmg:15, range:120, startup:0.16, active:0.11, recovery:0.24, kb:220,
          poem:'"Wake up! It is dark inside the body where the blood sails without compass."', poemZh:'「醒來吧！人體之內是漆黑大海，血液不帶羅盤地航行。」', src:'Baltics (1974)'},
        special:{name:'Half-Finished Heaven', nameZh:'未完成的天堂藍閃', spType:'piano_stasis_wave', dmg:11, color:'#9bf6ff', glyph:'鋼',
          poem:'"Despondency breaks off its course. Anguish breaks off its course."', poemZh:'「絕望中斷了航程，焦慮中斷了進程——人類在未完成的天堂前駐足。」', src:'The Half-Finished Heaven'},
        special2:{name:'Romanesque Arch Blink', nameZh:'羅馬拱門空間瞬間', spType:'teleport_strike', dmg:12, color:'#70d6ff', glyph:'拱',
          poem:'"Inside the huge Romanesque church tourists jostled in the half darkness."', poemZh:'「在幽暗的巨大羅馬教堂拱頂下，光芒從石縫無聲喚醒我們。」', src:'Romanesque Arches'},
        super:{name:'Baltic Black Postcards', nameZh:'黑明信片波羅的海冰奏曲', superType:'baltic_piano_stasis', dmg:21, color:'#9bf6ff',
          effectDesc:'Freezes enemy speed (1.5s) + 5 falling Baltic piano frost chords', effectDescZh:'凍結對手時間節奏＋五枚波羅的海極光琴鍵冰墜',
          poem:'"In the middle of life death comes to take your measurements—the calendar stays blank."', poemZh:'「在生命的中途，幽靈悄然來測量尺寸，隨後世界凝結於透明極光中！」', src:'Black Postcards (1983)'}
      }
    },
    {
      id:'mandelstam', name:'MANDELSTAM', fullName:'OSIP MANDELSTAM', nameZh:'奧西普·曼德爾施塔姆',
      country:'RUSSIA', flag:'🇷🇺', years:'1891–1938', movement:'european',
      archetype:'ACMEIST MARBLE · 石頭詩學', style:'TRISTIA & ARCHITECTURE',
      topCol:'#2d3448', accentCol:'#e8c87d', pantsCol:'#181b26', skin:'#e8cbb3', hair:'#755c42', eyeCol:'#2b3344',
      outfit:'longcoat', hairStyle:'parted', glasses:false, facial:'none', prop:'stele', companion:'none',
      homeStage:15, pitch:0.74, stats:[4,3,5,4],
      words:['STONE! 石頭','TRISTIA! 哀歌','NEVA! 涅瓦河','VIOLIN! 小提琴'],
      bio:'Leading architect of Russian Acmeism alongside Anna Akhmatova. Carved Petersburg granite, cathedral domes, Ovidian exile, and defiant courage into classical crystal.',
      bioZh:'俄羅斯白銀時代阿克梅派靈魂人物（與阿赫瑪托娃並稱雙璧）。《石頭》《憂傷》《沃羅涅日筆記》將語言視為堅實石塊與大教堂穹頂，寧折不彎至死吟詠。',
      knowledge:'Memorized verses orally with his wife Nadezhda ("Hope") during Stalinist exile—ensuring every poem survived tyranny intact.',
      knowledgeZh:'流放歲月中所有詩作皆靠妻子娜傑日達（「希望」）逐字背誦記憶才逃過毀滅，造就現代文學史最感人的〈反抗的記憶〉。',
      moves:{
        light:{name:'Acmeist Chisel Jab', nameZh:'阿克梅石匠快鑿', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"I have studied the science of parting in the bare-headed laments of night."', poemZh:'「我已在黑夜光禿的嘆息中，學會了告別的科學。」', src:'Tristia (1922)'},
        heavy:{name:'Notre Dame Arch Slam', nameZh:'哥德飛扶壁重震', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"From the cruel weight someday I too will create beauty."', poemZh:'「有朝一日，我也要從這沉重與冷石之中創造壯麗。」', src:'Notre Dame (1912)'},
        special:{name:'Petersburg Pillar Trap', nameZh:'聖彼得堡大教堂碑陣', spType:'wall_trap', dmg:10, color:'#e8c87d', glyph:'石',
          poem:'"In Petersburg we shall meet again, as if we had buried the sun there."', poemZh:'「我們會在彼得堡重逢，彷彿我們把太陽埋葬在那裡。」', src:'In Petersburg We Shall Meet Again'},
        special2:{name:'Tristia Violin Wave', nameZh:'涅瓦弦音穿透震波', spType:'split_shot', dmg:12, color:'#9bf6ff', glyph:'悲',
          poem:'"Preserving forever the last speech, I turn stone into ringing music."', poemZh:'「永遠銘記最後的話語，我將頑石鍛打成清脆琴音。」', src:'Voronezh Notebooks'},
        super:{name:'Cathedral Archway Requiem', nameZh:'聖彼得堡石拱雙提琴交擊', superType:'tristia_violin_arch', dmg:22, color:'#e8c87d',
          effectDesc:'Encircling granite cathedral walls + crisscrossing violin blades', effectDescZh:'聖堂花崗岩柱陣封鎖退路＋小提琴聲浪十字貫穿',
          poem:'"Preserve my speech forever for its taste of misfortune and smoke!"', poemZh:'「永遠保存我的話語吧，為了它那苦難、大雪與煙火的餘味！」', src:'Preserve My Speech Forever'}
      }
    },
    {
      id:'zagajewski', name:'ZAGAJEWSKI', fullName:'ADAM ZAGAJEWSKI', nameZh:'亞當·扎加耶夫斯基',
      country:'POLAND', flag:'🇵🇱', years:'1945–2021', movement:'european',
      archetype:'LUMINOUS SWIFT · 雨燕微光', style:'PRAISE MUTILATED WORLD',
      topCol:'#1f3254', accentCol:'#f4d35e', pantsCol:'#181f2c', skin:'#ebccb0', hair:'#d9d9d9', eyeCol:'#2b384d',
      outfit:'longcoat', hairStyle:'silver', glasses:false, facial:'none', prop:'crane', companion:'bird',
      homeStage:16, pitch:0.84, stats:[3,4,4,5],
      words:['PRAISE! 讚美','LVOV! 利沃夫','SWIFTS! 雨燕','NETTLE! 蕁麻'],
      bio:'Celebrated Polish poet of exile and radiant epiphany whose elegy "Try to Praise the Mutilated World" swept global consciousness after 9/11.',
      bioZh:'波蘭當代最具威望的詩人兼散文家（與辛波絲卡同為克拉科夫文化精神象徵）。代表作〈嘗試讚美這殘缺的世界〉溫柔堅定地撫慰了廿一世紀集體創傷。',
      knowledge:'Uprooted from Lvov as an infant, he rebuilt a luminous Europe of Schubert quintets, wet alder trees, and swifts circling dusk.',
      knowledgeZh:'襁褓即隨家族被迫離開故鄉利沃夫，一生以舒伯特五重奏、濕潤榿木、與傍晚盤旋雨燕重構心靈原鄉。',
      moves:{
        light:{name:'Lvov Sunlight Cut', nameZh:'利沃夫暮光斜刺', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Think of the long days of June, and wild strawberries, drops of rosé wine."', poemZh:'「想起六月漫長的白晝、野草莓，與琥珀玫瑰酒滴。」', src:'Try to Praise the Mutilated World'},
        heavy:{name:'Evening Swift Dive', nameZh:'暮空雨燕重掠', dmg:15, range:120, startup:0.15, active:0.11, recovery:0.24, kb:220,
          poem:'"Remember the moments when you were together in a white room and the curtain fluttered."', poemZh:'「記住你們同在白房間、窗簾輕輕飄動的那一刻。」', src:'Try to Praise the Mutilated World'},
        special:{name:'Nettle Meadow Balm', nameZh:'蕁麻荒原微光治癒', spType:'tea_steam_heal', dmg:10, color:'#80ed99', glyph:'讚',
          poem:'"The nettles that methodically overgrow the abandoned homesteads of exiles."', poemZh:'「流亡者荒廢家園上靜靜生長的蕁麻，亦沐浴金色微光。」', src:'Try to Praise the Mutilated World'},
        special2:{name:'Return to Lvov Dash', nameZh:'重返利沃夫疾風破', spType:'homing_flock', dmg:12, color:'#f4d35e', glyph:'燕',
          poem:'"There was too much of Lvov, it spilled over the border."', poemZh:'「利沃夫的記憶多得滿溢出來，漫過了所有的國界。」', src:'To Go to Lvov'},
        super:{name:'Swifts Praise Mutilated World', nameZh:'嘗試讚美殘缺世界雨燕群', superType:'mutilated_world_swifts', dmg:21, color:'#f4d35e',
          effectDesc:'6 homing Twilight Swifts pursue foe + restores 12 HP hope', effectDescZh:'六隻自動追敵暮光雨燕群翔＋回復12HP微光希望',
          poem:'"Try to praise the mutilated world—praise it for the blackbirds and light that returns!"', poemZh:'「嘗試讚美這殘缺的世界——讚美歸來的鳥群與永不熄滅的夕光！」', src:'Try to Praise the Mutilated World'}
      }
    },
    {
      id:'vallejo', name:'VALLEJO', fullName:'CÉSAR VALLEJO', nameZh:'塞薩爾·巴列霍',
      country:'PERU / FRANCE', flag:'🇵🇪', years:'1892–1938', movement:'european',
      archetype:'STORM BREAKER · 黑石雨雷', style:'TRILCE & BLACK HERALDS',
      topCol:'#242936', accentCol:'#70d6ff', pantsCol:'#161820', skin:'#c48e66', hair:'#18161a', eyeCol:'#18161a',
      outfit:'longcoat', hairStyle:'wildcurl', glasses:false, facial:'none', prop:'ice', companion:'none',
      homeStage:18, pitch:0.74, stats:[5,3,4,4],
      words:['TRILCE! 特里爾塞','THURSDAY! 星期四','BLACK STONE! 黑石','RAIN! 暴雨'],
      bio:'Peruvian avant-garde giant beside Neruda. Invented broken syntax in "Trilce" (1922) and prophesied dying "in Paris, with a rainstorm" in uncanny self-elegy.',
      bioZh:'秘魯當代拉美詩壇兩大奇峰之一（與聶魯達齊名）。詩集《特里爾塞》比超現實主義更早解構語法，名篇〈白石上的黑石〉流露悲天憫人赤子之心。',
      knowledge:'Though he predicted dying "on a Thursday," Vallejo actually passed away on Good Friday (April 15, 1938) during torrential Parisian rain.',
      knowledgeZh:'他寫下著名預言「我將死在巴黎有雨的星期四」，最終於1938年春一場巴黎滂沱大雨的受難週星期五安詳離世。',
      moves:{
        light:{name:'Trilce Syntax Break', nameZh:'特里爾塞斷句快拳', dmg:6, range:100, startup:0.06, active:0.08, recovery:0.11, kb:70,
          poem:'"There are blows in life, so strong... I do not know!"', poemZh:'「生命中有許多打擊，如此沉重……我不知道！」', src:'The Black Heralds (1918)'},
        heavy:{name:'White Stone Hammer', nameZh:'黑石砸落重擊', dmg:16, range:124, startup:0.17, active:0.12, recovery:0.25, kb:240,
          poem:'"I will die in Paris with a rainstorm, on a day I already remember."', poemZh:'「我將死在巴黎的大雨中，在一個我早已記得的日子裡。」', src:'Black Stone on a White Stone'},
        special:{name:'Black Herald Boulder', nameZh:'黑色使者岩石墜落', spType:'boulder_arc', dmg:13, color:'#70d6ff', glyph:'石',
          poem:'"They are blows like the hatred of God—hard and inescapable."', poemZh:'「那些打擊猶如上帝的雷霆——從黑石之間呼嘯降落。」', src:'The Black Heralds'},
        special2:{name:'Andean Rain Surge', nameZh:'安第斯風雨逆衝', spType:'rain_barrage', dmg:13, color:'#9bf6ff', glyph:'雨',
          poem:'"César Vallejo is dead; everyone hit him though he did nothing to them."', poemZh:'「巴列霍死了；每個人都打擊他，儘管他什麼也沒做錯。」', src:'Black Stone on a White Stone'},
        super:{name:'Paris Thursday Stormfall', nameZh:'巴黎有雨星期四黑石雷暴', superType:'thursday_black_rain', dmg:22, color:'#70d6ff',
          effectDesc:'7 diagonal black stormbolts shower down & slow opponent', effectDescZh:'七道斜向黑石雷雨從天劈落貫穿全場並減速敵人',
          poem:'"Today Thursday—it is already autumn, and rain hammers down on every lonely stone!"', poemZh:'「今日星期四，秋風驟起，黑雨與雷光正同時傾瀉於每一塊孤石！」', src:'Black Stone on a White Stone'}
      }
    },
    {
      id:'adonis', name:'ADONIS', fullName:'ADONIS 阿多尼斯', nameZh:'阿多尼斯',
      country:'SYRIA / LEBANON', flag:'🇱🇧', years:'1930–', movement:'european',
      archetype:'PHOENIX MIRAGE · 煉金鳳凰', style:'MIHYAR & MIRRORS',
      topCol:'#242633', accentCol:'#ffb703', pantsCol:'#1a1b24', skin:'#e2c6ae', hair:'#d9d9e0', eyeCol:'#2a2420',
      outfit:'academic', hairStyle:'silver', glasses:true, facial:'beard', prop:'sunstone', companion:'none',
      homeStage:19, pitch:0.75, stats:[4,4,5,4],
      words:['MIHYAR! 米赫亞爾','MIRRORS! 鏡子','PHOENIX! 火鳳','DAMASCUS! 大馬士革'],
      bio:'Syrian-Lebanese titan of Arab modernism ("Songs of Mihyar the Damascene"). Blended Sufi alchemy, mythological rebirth, and radical poetic renewal.',
      bioZh:'阿拉伯當代最負盛名的現代派先鋒詩人兼理論家（長年獲諾貝爾文學獎熱門呼聲）。著有《大馬士革的米赫亞爾之歌》《我的孤獨是一座花園》。',
      knowledge:'Chose his pen name "Adonis" at age 17 after the Phoenician god of seasonal death and fiery resurrection.',
      knowledgeZh:'17歲即以腓尼基涅槃重生之神「阿多尼斯」為筆名，將阿拉伯古典神秘主義與西方現代派融合為熾烈煉金詩學。',
      moves:{
        light:{name:'Alchemy Ember Cut', nameZh:'米赫亞爾熾焰斬', dmg:6, range:104, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"I am the first to see the sun born out of desert ashes."', poemZh:'「我是第一個看見太陽從沙漠灰燼中誕生的行者。」', src:'Songs of Mihyar (1961)'},
        heavy:{name:'Wind-Scribe Hammer', nameZh:'疾風之書重擊', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"Create your own language or remain forever inside another’s shadow."', poemZh:'「創造屬於你自己的語言，否則永遠棲身於他人的陰影之下。」', src:'Transformations'},
        special:{name:'Dual Mirror Mirage', nameZh:'阿拉伯鏡城雙向分身射', spType:'ground_eruption', dmg:12, color:'#ffb703', glyph:'鏡',
          poem:'"I am Mihyar—a mirror split between sea and desert starlight."', poemZh:'「我是米赫亞爾——懸於大海與沙漠之間的一對燃燒雙鏡。」', src:'Songs of Mihyar'},
        special2:{name:'Damascus Arch Dive', nameZh:'大馬士革拱門鳳凰升', spType:'antiair_pillar', dmg:13, color:'#ff9f43', glyph:'鳳',
          poem:'"Wait for me in the phoenix fire that renews every broken dawn."', poemZh:'「在火鳳凰焚毀舊日、重鑄破曉的那一道火光中等我。」', src:'The Book of Mirrors'},
        super:{name:'Mihyar Phoenix Resurrection', nameZh:'米赫亞爾煉金鳳凰鏡爆', superType:'mihyar_phoenix_mirror', dmg:23, color:'#ffb703',
          effectDesc:'Igniting Phoenix charge (burn DoT) + 4 mirroring ember blasts', effectDescZh:'鳳凰熾炎突襲附帶灼燒＋四方鏡像爆裂火球包圍',
          poem:'"Rise from your own mirror in flame—reign over wind, dust, and dawn!"', poemZh:'「從自己的鏡像烈焰中騰空吧——統御沙塵、狂風與新黎明！」', src:'Songs of Mihyar'}
      }
    },
    {
      id:'pessoa', name:'PESSOA', fullName:'FERNANDO PESSOA', nameZh:'費爾南多·佩索阿',
      country:'PORTUGAL', flag:'🇵🇹', years:'1888–1935', movement:'european',
      archetype:'HETERONYM CLONE · 七十餘異名', style:'TRUNK OF DISQUIET',
      topCol:'#1f222e', accentCol:'#ffd166', pantsCol:'#181a22', skin:'#e8c8ae', hair:'#2b221e', eyeCol:'#222',
      outfit:'blazer', hairStyle:'fedora', glasses:true, facial:'stache', prop:'pen', companion:'none',
      homeStage:20, pitch:0.80, stats:[4,4,4,5],
      words:['CAEIRO! 卡埃羅','CAMPOS! 坎波斯','REIS! 雷伊斯','DISQUIET! 惶然'],
      bio:'Lisbon’s mysterious office clerk who created 72 distinct "heteronyms"—poets with separate biographies, zodiacs, and rival styles—locked in a wooden trunk.',
      bioZh:'葡萄牙二十世紀最神秘的文學天才。《惶然錄》作者，一生獨創多達72位擁有獨立生平、星座與相反詩風的「異名詩人」（卡埃羅、坎波斯、雷伊斯……）藏於木箱。',
      knowledge:'Left over 25,000 unpublished pages inside a wooden trunk discovered after his death—saying "I am a whole literature in myself."',
      knowledgeZh:'生前幾乎未曾出版長篇大作，身後卻在里斯本木箱裡留下一整座世界級圖書館般的兩萬五千頁手稿。',
      moves:{
        light:{name:'Fedora Ledger Jab', nameZh:'鍍金匠街帳簿刺擊', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Literature is the most agreeable way of ignoring life."', poemZh:'「文學，是漠視生命最愉悅的一種方式。」', src:'The Book of Disquiet'},
        heavy:{name:'Maritime Ode Anchor', nameZh:'海上頌歌船錨重砸', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"Ah, all quays are one eternal stone quay waiting across the Atlantic!"', poemZh:'「啊！所有碼頭都是那座橫跨大西洋的永恆石頭碼頭！」', src:'Maritime Ode (Álvaro de Campos)'},
        special:{name:'Heteronym Dual Cast', nameZh:'雙重異名分身召喚', spType:'mirror_snipe', dmg:12, color:'#ffd166', glyph:'異',
          poem:'"Be plural like the universe!"', poemZh:'「要像整個宇宙一樣充滿複數！」', src:'Heteronyms'},
        special2:{name:'Caeiro Pasture Wind', nameZh:'卡埃羅牧羊微風閃', spType:'teleport_strike', dmg:12, color:'#80ed99', glyph:'真',
          poem:'"I am a keeper of sheep—I see the world purely without metaphysics."', poemZh:'「我是牧羊人——世界就在眼前，無需多餘的形上思辨。」', src:'The Keeper of Sheep'},
        super:{name:'Seventy-Two Heteronyms Quartet', nameZh:'七十餘異名詩魂四維齊發', superType:'heteronym_quartet', dmg:23, color:'#ffd166',
          effectDesc:'4 distinct Heteronym clones strike simultaneously from 4 angles', effectDescZh:'四大異名分身從四個維度同時夾擊發射必殺',
          poem:'"To feel everything in every way—Caeiro, Campos, Reis, Soares, rise together!"', poemZh:'「以每一種方式去感受一切——我即是千萬個同時覺醒的自己！」', src:'The Book of Disquiet'}
      }
    },
    {
      id:'rilke', name:'R.M. RILKE', fullName:'RAINER MARIA RILKE', nameZh:'里爾克',
      country:'AUSTRIA / BOHEMIA', flag:'🇦🇹', years:'1875–1926', movement:'european',
      archetype:'ANGELIC AERIAL · 杜伊諾靈翼', style:'DUINO ELEGIES',
      topCol:'#4a4f38', accentCol:'#e8e0b5', pantsCol:'#21241c', skin:'#eed2b8', hair:'#5c4230', eyeCol:'#334454',
      outfit:'longcoat', hairStyle:'parted', glasses:false, facial:'stache', prop:'crane', companion:'none',
      homeStage:16, pitch:0.86, stats:[3,4,5,5],
      words:['ANGEL! 天使','DUINO! 杜伊諾','PANTHER! 豹','CHANGE! 改變'],
      bio:'Greatest German-language lyricist of the early 20th century ("Duino Elegies", "Letters to a Young Poet", "The Panther"), turning solitude into shimmering praise.',
      bioZh:'奧地利現代抒情詩巔峰大師，《給青年詩人的信》與〈杜伊諾哀歌〉作者。名句「哪個天使能聽見我？每個天使都是可怕的」開創純粹存在詩學。',
      knowledge:'Was struck by thunderous inspiration for "Duino Elegies" during a storm above Adriatic cliffs, finishing the final cycle years later in 1922.',
      knowledgeZh:'在亞得里亞海懸崖狂風中靈光乍現開始撰寫《杜伊諾哀歌》，歷經十年沉潛終在1922年二月短短兩週內一氣呵成並同步完成《致奧菲斯的十四行詩》。',
      moves:{
        light:{name:'Orpheus Lute Pluck', nameZh:'奧菲斯琴弦輕彈', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"And almost a maid was it who stepped forth from that single happiness of song and lyre."', poemZh:'「自琴聲與歌詠的唯一歡欣之中，萬物肅靜。」', src:'Sonnets to Orpheus'},
        heavy:{name:'Paris Panther Leap', nameZh:'巴黎植物園黑豹撲擊', dmg:15, range:120, startup:0.15, active:0.11, recovery:0.23, kb:225,
          poem:'"His gaze has grown so weary from the passing of iron bars that it holds nothing more."', poemZh:'「牠的目光因穿過無數鐵欄而極度疲憊，彷彿只剩下千根柵欄。」', src:'The Panther (1902)'},
        special:{name:'Apollo Torso Radiance', nameZh:'阿波羅古像閃光彈', spType:'spiral_orbit', dmg:12, color:'#e8e0b5', glyph:'光',
          poem:'"For here there is no place that does not see you. You must change your life."', poemZh:'「那兒沒有一處不在凝視著你。你必須改變你的生活。」', src:'Archaic Torso of Apollo'},
        special2:{name:'Rose Thorn Ascent', nameZh:'墓銘白玫瑰升空翔', spType:'antiair_pillar', dmg:13, color:'#ffd166', glyph:'翅',
          poem:'"O pure contradiction—rose, whose eyelids are nobody’s sleep."', poemZh:'「玫瑰啊，純粹的矛盾，在那麼多層花瓣下成為無人的沉睡。」', src:'Epitaph'},
        super:{name:'Terrifying Duino Angel Wings', nameZh:'杜伊諾天使六翼神光羽', superType:'duino_angel_chorus', dmg:22, color:'#e8e0b5',
          effectDesc:'Launches 6 radiant angel feathers sweeping upper & lower lanes', effectDescZh:'展開杜伊諾天使光翼，上下層六連羽刃貫穿天際',
          poem:'"Who, if I cried out, would hear me among the angelic orders? Every angel is terrifying!"', poemZh:'「倘若我呼喊，誰會在天使的序列裡聽見我？每一位天使都是令人震懾的！」', src:'Duino Elegies I (1923)'}
      }
    },
    {
      id:'eliot', name:'T.S. ELIOT', fullName:'T.S. ELIOT', nameZh:'T·S·艾略特',
      country:'USA / UK', flag:'🇬🇧', years:'1888–1965', movement:'european',
      archetype:'THUNDER TRIAD · 荒原雷霆', style:'THE WASTE LAND',
      topCol:'#454852', accentCol:'#f3c65f', pantsCol:'#292c33', skin:'#edd0b8', hair:'#423c38', eyeCol:'#2b3342',
      outfit:'blazer', hairStyle:'parted', glasses:false, facial:'none', prop:'aleph', companion:'none',
      homeStage:2, pitch:0.78, stats:[4,3,5,4],
      words:['APRIL! 四月','SHANTIH! 靜寧','DATTA! 施予','THUNDER! 雷聲'],
      bio:'1948 Nobel Laureate and master architect of Anglophone modernism ("The Waste Land", "Prufrock", "Four Quartets") who shored polyglot ruins against despair.',
      bioZh:'1948年諾貝爾文學獎得主，英語現代主義詩壇最高建築師。《荒原》《普魯弗洛克的情歌》《四個四重奏》以典故拼貼與神話結構徹底翻新廿世紀詩藝。',
      knowledge:'Merged Sanskrit Upanishads ("Datta, Dayadhvam, Damyata, Shantih"), Dante, jazz rhythms, and London clerks in 434 epoch-making lines.',
      knowledgeZh:'《荒原》僅434行卻匯聚但丁、莎士比亞、爵士歌詞與古印度梵文奧義書雷聲「施予、同情、克制」，成為二十世紀英語文學座標。',
      moves:{
        light:{name:'Coffee-Spoon Precision', nameZh:'咖啡匙精準尺刺', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"I have measured out my life with coffee spoons."', poemZh:'「我已經用咖啡匙量盡了我的生命。」', src:'J. Alfred Prufrock (1915)'},
        heavy:{name:'April Cruel Root', nameZh:'最殘忍的四月破土擊', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"April is the cruellest month, breeding lilacs out of the dead land."', poemZh:'「四月是最殘忍的季節，從死寂的土地裡培育出丁香。」', src:'The Waste Land (1922)'},
        special:{name:'Unreal City Mirage', nameZh:'虛幻之城雙鏡幻影', spType:'rain_barrage', dmg:12, color:'#f3c65f', glyph:'城',
          poem:'"Unreal City, under the brown fog of a winter dawn."', poemZh:'「虛幻的城市，在冬日拂曉的褐色濃霧之下。」', src:'The Waste Land'},
        special2:{name:'Quartet Still Point', nameZh:'四重奏靜止中心折躍', spType:'teleport_strike', dmg:12, color:'#9bf6ff', glyph:'靜',
          poem:'"At the still point of the turning world—there the dance is."', poemZh:'「在旋轉世界的靜止中心——唯有那裡才有真正的舞步。」', src:'Burnt Norton'},
        super:{name:'What The Thunder Said Triad', nameZh:'荒原三重雷霆神諭柱', superType:'thunder_datta_triad', dmg:22, color:'#f3c65f',
          effectDesc:'3 towering Thunder Pillars (Datta/Dayadhvam/Damyata) + burn', effectDescZh:'天雷三重神諭光柱（施予、同情、克制）連環劈落敵陣',
          poem:'"DA—Datta, Dayadhvam, Damyata! Shantih shantih shantih!"', poemZh:'「天雷轟鳴——施予、同情、克制！和平跨越所有的理解！」', src:'The Waste Land V'}
      }
    },
    {
      id:'akhmatova', name:'AKHMATOVA', fullName:'ANNA AKHMATOVA', nameZh:'安娜·阿赫瑪托娃',
      country:'RUSSIA', flag:'🇷🇺', years:'1889–1966', movement:'european',
      archetype:'ACMEIST LYRIC POET · 阿克梅派抒情詩人', style:'REQUIEM & SILVER AGE',
      topCol:'#5e1732', accentCol:'#c8d6f0', pantsCol:'#1b141f', skin:'#f0d4be', hair:'#18161a', eyeCol:'#24202e',
      outfit:'shawl', hairStyle:'bob', glasses:false, facial:'none', prop:'ice', companion:'none',
      homeStage:15, pitch:1.06, stats:[4,3,4,5],
      words:['REQUIEM! 安魂曲','NEVA! 涅瓦','WITNESS! 見證','CRYSTAL! 冰晶'],
      bio:'Crowned queen of Russia’s Silver Age whose austere early love lyrics deepened into the immortal civic witness of "Requiem," composed standing in prison queues.',
      bioZh:'俄羅斯白銀時代最重要女詩人，享有「俄羅斯詩歌的月亮」美譽。《安魂曲》寫於史達林大清洗監獄長隊寒冬中，以靜默尊嚴為整代人民作證。',
      knowledge:'Burned manuscripts in iron pots so secret police couldn’t seize them, entrusting lines to loyal friends who memorized them line by line.',
      knowledgeZh:'寫出〈安魂曲〉後立即請少數摯友默背並當面將手稿燒成灰燼於煙灰缸中，直至廿餘年後重見天日震撼全世界。',
      moves:{
        light:{name:'Crimson Shawl Lash', nameZh:'白銀紅披肩甩擊', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"I taught women how to speak... yet Lord, how can I silence them now?"', poemZh:'「我曾教會女人們如何訴說……如今卻見證長夜的風雪。」', src:'Epigram'},
        heavy:{name:'Prison Gate Sceptre', nameZh:'列寧格勒冰霜重杖', dmg:15, range:120, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"Seventeen months I’ve been screaming, calling you home."', poemZh:'「十七個月來我都在呼喊，呼喚你跨越寒冬歸來。」', src:'Requiem (written 1935–40)'},
        special:{name:'Five-Crystal Frost Fan', nameZh:'五連白銀冰羽刃', spType:'crystal_fan', dmg:5, color:'#c8d6f0', glyph:'雪',
          poem:'"Can you describe this? And I said: I can."', poemZh:'「妳能把這一切寫下來嗎？那時我回答：我能。」', src:'Requiem Preface'},
        special2:{name:'Bronze Witness Counter', nameZh:'冰雪尊嚴當身反擊', spType:'counter', dmg:17, color:'#ff8fa3', glyph:'證',
          poem:'"No, not under foreign skies—I stayed with my people in their misfortune."', poemZh:'「不，不在異國的天空下——我始終站在我的人民與苦難之中。」', src:'Requiem'},
        super:{name:'Neva Requiem Ice Barrage', nameZh:'涅瓦河安魂曲萬冰封殺', superType:'neva_requiem_ice', dmg:22, color:'#c8d6f0',
          effectDesc:'Freezes opponent flow (slow 0.5x) + 6 Neva crystal ice spears', effectDescZh:'凍結對手行動流速＋六枚涅瓦寒冰晶矛正面齊射',
          poem:'"May the snow melt like tears from my unmoving eyelids—witness the dawn!"', poemZh:'「願冬雪化作我不會動搖的眼瞼之淚——為這座城市永遠見證！」', src:'Requiem Epilogue'}
      }
    },
    {
      id:'lorca', name:'GARCÍA LORCA', fullName:'FEDERICO GARCÍA LORCA', nameZh:'費德里科·加西亞·洛爾迦',
      country:'SPAIN', flag:'🇪🇸', years:'1898–1936', movement:'european',
      archetype:'GREEN DUENDE · 綠月吉他', style:'GYPSY BALLADS',
      topCol:'#19242e', accentCol:'#80ed99', pantsCol:'#12161c', skin:'#e0b892', hair:'#18161a', eyeCol:'#181818',
      outfit:'blazer', hairStyle:'slick', glasses:false, facial:'none', prop:'sax', companion:'none',
      homeStage:21, pitch:0.94, stats:[4,5,4,4],
      words:['VERDE! 綠啊','DUENDE! 杜恩德','GUITAR! 吉他','MOON! 蒼月'],
      bio:'Radiant Spanish poet-dramatist whose "Gypsy Ballads" and essay on "Duende" captured Andalusian olive moonlight, guitar lament, and surging New York surrealism.',
      bioZh:'二十世紀西班牙最具魅力的天才詩人與劇作家（達利與布紐爾摯友）。〈夢遊人謠〉「綠啊，我多愛這片綠」與〈杜恩德論〉徹底征服全球現代詩與戲劇壇。',
      knowledge:'Musician and folklorist as well as poet; defined "duende" as the dark visceral spirit rising from the soles of the feet when art confronts mortality.',
      knowledgeZh:'生前亦是傑出鋼琴與民歌採集者，他提出的藝術靈魂概念「杜恩德」（Duende）指出偉大藝術來自直面死亡的激越共振。',
      moves:{
        light:{name:'Andalusian Chord Snap', nameZh:'格拉納達吉他指彈', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.10, kb:65,
          poem:'"When the guitar begins to weep, the cups of dawn shatter."', poemZh:'「當吉他開始哭泣，黎明的酒杯隨之碎裂。」', src:'Poem of the Deep Song'},
        heavy:{name:'Silver Bullfighter Sweep', nameZh:'鬥牛士五點挽歌斬', dmg:15, range:120, startup:0.15, active:0.11, recovery:0.23, kb:225,
          poem:'"At five in the afternoon! Oh, at five on every clock in Spain."', poemZh:'「在下午五點鐘！在西班牙每一座時鐘指向的下午五點！」', src:'Lament for Ignacio Sánchez Mejías'},
        special:{name:'Green Wind Crescent', nameZh:'綠風夢遊弦月波', spType:'mirror_snipe', dmg:12, color:'#80ed99', glyph:'綠',
          poem:'"Green, how I want you green. Green wind. Green branches."', poemZh:'「綠啊，我多麼愛這片綠。綠色的風。綠色的樹枝。」', src:'Romance Sonámbulo (1928)'},
        special2:{name:'Alhambra Duende Surge', nameZh:'阿爾罕布拉杜恩德突襲', spType:'dash_upper', dmg:13, color:'#ffd166', glyph:'弦',
          poem:'"Only with the dark duende does the verse awaken in blood."', poemZh:'「唯有當黑暗的杜恩德自血脈甦醒，歌聲才真正燃燒！」', src:'Theory of Duende'},
        super:{name:'Verde Green Moon Resonance', nameZh:'綠色月亮吉他五重狂想', superType:'green_moon_duende', dmg:22, color:'#80ed99',
          effectDesc:'5 bouncing emerald crescent soundwaves blanket air & floor', effectDescZh:'五道翠綠弦月琴音浪潮交織彈跳震懾天地',
          poem:'"Green flesh, green hair, with eyes of cold silver—all Granada sings under the emerald moon!"', poemZh:'「綠色的光暈與冷銀雙眸——整座格拉納達在翠綠明月下齊聲高歌！」', src:'Romance Sonámbulo'}
      }
    },
    {
      id:'baudelaire', name:'BAUDELAIRE', fullName:'CHARLES BAUDELAIRE', nameZh:'夏爾·波德萊爾',
      country:'FRANCE', flag:'🇫🇷', years:'1821–1867', movement:'european',
      archetype:'ALBATROSS STORM · 惡之華翼', style:'FLEURS DU MAL',
      topCol:'#14121d', accentCol:'#c77dff', pantsCol:'#100f18', skin:'#e8cbb5', hair:'#241b1e', eyeCol:'#1e1824',
      outfit:'longcoat', hairStyle:'parted', glasses:false, facial:'none', prop:'crow', companion:'crow',
      homeStage:18, pitch:0.75, stats:[4,4,4,4],
      words:['SPLEEN! 憂鬱','ALBATROSS! 信天翁','ABYSS! 深淵','CORRESPOND! 契合'],
      bio:'Father of modern European urban poetry ("Les Fleurs du mal"). Extracted dark crystalline beauty out of Paris gaslight crowds, spleen, and towering storm albatrosses.',
      bioZh:'法國象徵主義與西方現代都市詩鼻祖！《惡之華》從十九世紀巴黎群眾、憂鬱與暴風雨信天翁之中提煉「化腐朽為驚世美學」的近代詩魂。',
      knowledge:'Translated Edgar Allan Poe into French with obsessive devotion and coined the modern artistic idea of "modernité" (the fleeting beside the eternal).',
      knowledgeZh:'除創作震驚法國文壇的《惡之華》外，亦首創「現代性」（Modernité）美學理念，成為蘭波、策蘭乃至艾略特共同追隨的現代詩源頭。',
      moves:{
        light:{name:'Cravat Shadow Cut', nameZh:'巴黎鴉羽紳士斬', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Hypocrite reader—my likeness—my brother!"', poemZh:'「偽善的讀者——我的同類——我的兄弟！」', src:'Les Fleurs du mal (1857)'},
        heavy:{name:'Albatross Giant Wing', nameZh:'暴風信天翁展翼拍', dmg:15, range:126, startup:0.16, active:0.11, recovery:0.24, kb:230,
          poem:'"The poet is like this prince of the clouds who haunts the tempest."', poemZh:'「詩人正像這雲霄裡的王子，傲然凌駕暴風雨之上。」', src:'The Albatross'},
        special:{name:'Correspondences Swarm', nameZh:'萬物通感紫花瓣幕', spType:'split_shot', dmg:12, color:'#c77dff', glyph:'華',
          poem:'"Perfumes, colors, and sounds answer one to another across forest temples."', poemZh:'「芳香、色彩與聲音在自然神殿中彼此呼應唱和。」', src:'Correspondences'},
        special2:{name:'Parisian Spleen Teleport', nameZh:'巴黎憂鬱黑雨折躍', spType:'teleport_strike', dmg:12, color:'#ff4d8d', glyph:'淵',
          poem:'"Always be a poet, even in prose."', poemZh:'「永遠成為一名詩人，哪怕置身塵囂散文之中。」', src:'Paris Spleen'},
        super:{name:'Flowers of Evil Abyssal Storm', nameZh:'惡之華紫毒花雨毒霧陣', superType:'albatross_abyss', dmg:21, color:'#c77dff',
          effectDesc:'6 poison violet Fleurs-du-Mal blooms slow & burn opponent', effectDescZh:'六朵惡之華紫焰毒花天降綻放，同時減速並灼燒對手',
          poem:'"Plunge into the bottom of the Abyss—Heaven or Hell, to find the New!"', poemZh:'「縱身躍入未知深淵之底吧——無論天堂或地獄，只為尋獲嶄新之物！」', src:'Le Voyage'}
      }
    },

    // === MOVEMENT 7: CLASSICS & UNLOCKABLE ARCHONS (7) ===
    {
      id:'dickinson', name:'DICKINSON', fullName:'EMILY DICKINSON', nameZh:'艾蜜莉·狄金森',
      country:'USA', flag:'🇺🇸', years:'1830–1886', movement:'timeless',
      archetype:'SLANT FEATHER · 斜韻白羽', style:'AMHERST LIGHTNING',
      topCol:'#f0ece6', accentCol:'#70d6ff', pantsCol:'#dfe3e8', skin:'#f2d9c6', hair:'#4d3324', eyeCol:'#2b3847',
      outfit:'shawl', hairStyle:'bun', glasses:false, facial:'none', prop:'pen', companion:'bird',
      homeStage:21, pitch:1.25, stats:[3,5,4,5],
      words:['HOPE! 希望','DASH— 破折號','CIRCUMFERENCE! 圓周','LIGHT! 光束'],
      bio:'Hermit genius of Amherst who stitched nearly 1,800 radical poems into secret hand-bound fascicles—crackling with dashes—and compressed infinity into tiny jewels.',
      bioZh:'居住於麻省阿默斯特白屋的現代派先驅女詩人。生前僅極少數作品發表，卻用奇特破折號「—」與跳躍斜韻手縫近一千八百首震古鑠今的宇宙小詩。',
      knowledge:'Defined poetry physically: "If I feel physically as if the top of my head were taken off, I know that is poetry."',
      knowledgeZh:'名言「倘若我讀來感覺頭頂彷彿被掀開一般震撼，我就知道那是真正的詩」，〈希望是披著羽毛的東西〉傳唱世界各地。',
      moves:{
        light:{name:'En-Dash Spark', nameZh:'破折號—電火花刺', dmg:5, range:100, startup:0.05, active:0.07, recovery:0.10, kb:60,
          poem:'"I dwell in Possibility—a fairer House than Prose."', poemZh:'「我棲居於可能性之中——比散文更輝煌的殿堂。」', src:'Fascicles'},
        heavy:{name:'Slant Rhyme Wing', nameZh:'阿默斯特白鳥掠擊', dmg:14, range:118, startup:0.15, active:0.10, recovery:0.22, kb:215,
          poem:'"Tell all the truth but tell it slant—Success in Circuit lies."', poemZh:'「說出全部真理，但請用斜韻微傾訴說。」', src:'Poem 1129, Johnson numbering'},
        special:{name:'Feather Quill Dart', nameZh:'希望之羽疾光翎', spType:'homing_flock', dmg:12, color:'#70d6ff', glyph:'羽',
          poem:'"Hope is the thing with feathers—that perches in the soul."', poemZh:'「希望是那披著羽毛的生靈——棲息在靈魂枝頭歌唱。」', src:'Poem 254, Johnson numbering / Fr 314'},
        special2:{name:'Volcano Chamber Counter', nameZh:'靜室火山當身反擊', spType:'counter', dmg:17, color:'#ffd166', glyph:'靜',
          poem:'"The Soul selects her own Society—Then—shuts the Door!"', poemZh:'「靈魂親自揀選自己的伴侶——隨後——闔上大門！」', src:'Poem 303, Johnson numbering'},
        super:{name:'Circumference Feathered Volley', nameZh:'圓周無限白羽雙向夾擊', superType:'feathered_hope_barrage', dmg:21, color:'#70d6ff',
          effectDesc:'6 luminous Hope feathers fire simultaneously from left & right edges', effectDescZh:'六支希望光羽從左右兩側極限齊射封鎖全場空間',
          poem:'"My Business is Circumference—Hope sings on through the wildest storm!"', poemZh:'「我畢生的志業即是宇宙圓周——在最狂暴的風雪裡依然高唱！」', src:'Letters & Poem 254'}
      }
    },
    {
      id:'whitman', name:'WHITMAN', fullName:'WALT WHITMAN', nameZh:'沃爾特·惠特曼',
      country:'USA', flag:'🇺🇸', years:'1819–1892', movement:'timeless',
      archetype:'COSMIC YAWP · 草葉大合唱', style:'LEAVES OF GRASS',
      topCol:'#e8e0cf', accentCol:'#80ed99', pantsCol:'#423930', skin:'#e8b88e', hair:'#dcdcdc', eyeCol:'#334454',
      outfit:'brawler', hairStyle:'silver', glasses:false, facial:'beard', prop:'wheat', companion:'none',
      homeStage:22, pitch:0.66, stats:[5,3,4,4],
      words:['MULTITUDES! 萬千','YAWP! 吼聲','GRASS! 草葉','COSMOS! 宇宙'],
      bio:'Revolutionary father of free verse whose sprawling "Leaves of Grass" sang democracy, factories, Civil War hospitals, stars, and every blade of green grass.',
      bioZh:'美國自由體詩歌開山祖師。耗盡一生持續增訂《草葉集》，以海潮般奔湧無韻的長句歌頌民主精神、星辰萬物與生命包容力：「我包羅萬象！」',
      knowledge:'Worked as a printer setting the first 1855 edition of "Leaves of Grass" with his own hands, inspiring Neruda, Ginsberg, and Borges.',
      knowledgeZh:'親手排版印製1855年初版《草葉集》，其自由呼吸長句深刻影響後來聶魯達、金斯堡、波赫士乃至中國五四新詩運動。',
      moves:{
        light:{name:'Printer Type Strike', nameZh:'排字工匠直拳', dmg:7, range:102, startup:0.06, active:0.09, recovery:0.12, kb:75,
          poem:'"I celebrate myself, and sing myself."', poemZh:'「我頌讚我自己，我歌唱我自己。」', src:'Song of Myself (1855)'},
        heavy:{name:'Barbaric Yawp Roar', nameZh:'野性吶喊震岳拳', dmg:16, range:126, startup:0.17, active:0.12, recovery:0.25, kb:240,
          poem:'"I sound my barbaric yawp over the roofs of the world!"', poemZh:'「我站在世界的屋脊上發出野性的長嘯！」', src:'Song of Myself'},
        special:{name:'Multitudes Grass Surge', nameZh:'草葉萬千綠浪波', spType:'ground_eruption', dmg:12, color:'#80ed99', glyph:'草',
          poem:'"Do I contradict myself? Very well then I contradict myself, I contain multitudes."', poemZh:'「我自相矛盾嗎？那很好，我遼闊無垠，我包羅萬象。」', src:'Song of Myself'},
        special2:{name:'Open Road Ascension', nameZh:'大路之歌豪邁昇', spType:'rage_dash', dmg:13, color:'#ffd166', glyph:'路',
          poem:'"Afoot and light-hearted I take to the open road!"', poemZh:'「輕裝上陣，滿懷歡欣，我踏上遼闊開放的大路！」', src:'Song of the Open Road'},
        super:{name:'Cosmic Leaves of Grass Chorus', nameZh:'草葉宇宙包羅萬象大合唱', superType:'barbaric_yawp_cosmos', dmg:24, color:'#80ed99',
          effectDesc:'Colossal expanding cosmic chorus shockwave + +35% Buff', effectDescZh:'全場擴張草葉宇宙聲波巨震＋賦予35%強化氣場',
          poem:'"Every atom belonging to me as good belongs to you—sing O Cosmos!"', poemZh:'「屬於我的每一個原子，也同樣屬於你——萬物齊聲高歌吧！」', src:'Leaves of Grass'}
      }
    },
    {
      id:'tagore', name:'TAGORE', fullName:'RABINDRANATH TAGORE', nameZh:'拉賓德拉納特·泰戈爾',
      country:'INDIA', flag:'🇮🇳', years:'1861–1941', movement:'timeless',
      archetype:'LOTUS MONSOON · 飛鳥蓮光', style:'GITANJALI & STRAY BIRDS',
      topCol:'#d9821f', accentCol:'#fcbf49', pantsCol:'#f0ece1', skin:'#b87a4b', hair:'#dcdcdc', eyeCol:'#1e1815',
      outfit:'longcoat', hairStyle:'silver', glasses:false, facial:'beard', prop:'olive', companion:'bird',
      homeStage:22, pitch:0.70, stats:[4,3,5,5],
      words:['GITANJALI! 頌歌','LOTUS! 蓮華','STRAY BIRDS! 飛鳥','FREEDOM! 自由'],
      bio:'1913 Nobel Laureate—the first non-European to win the Nobel Prize in Literature. Indian polymath poet of "Gitanjali" and "Stray Birds" who bridged East and West.',
      bioZh:'1913年諾貝爾文學獎得主，史上首位獲此殊榮的亞洲詩人！印度文藝巨人，〈吉檀迦利〉與〈飛鳥集〉「生如夏花之絢爛，死如秋葉之靜美」享譽全球。',
      knowledge:'Composed both India’s and Bangladesh’s national anthems, founded Santiniketan open-air school, and lectured enthusiastically in 1924 China & Japan.',
      knowledgeZh:'親自譜寫印度與孟加拉兩國國歌，1924年曾親訪北京上海與胡適、徐志摩、林徽因暢談詩歌，架起東方現代文學橋樑。',
      moves:{
        light:{name:'Stray Bird Palm', nameZh:'飛鳥輕羽掌擊', dmg:6, range:104, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Stray birds of summer come to my window to sing and fly away."', poemZh:'「夏天的飛鳥飛到我的窗前歌唱，又翩然飛去。」', src:'Stray Birds (1916)'},
        heavy:{name:'Summer Flower Tempest', nameZh:'夏花絢爛連環掃', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"Let life be beautiful like summer flowers and death like autumn leaves."', poemZh:'「使生如夏花之絢爛，死如秋葉之靜美。」', src:'Stray Birds'},
        special:{name:'Banyan Lotus Blessing', nameZh:'菩提蓮華淨化療', spType:'tea_steam_heal', dmg:10, color:'#fcbf49', glyph:'蓮',
          poem:'"Light, my light, the world-filling light, the eye-kissing light!"', poemZh:'「光啊，我的光，充滿天地的光，親吻雙眸的光！」', src:'Gitanjali (1910)'},
        special2:{name:'Where Mind Is Fearless', nameZh:'無畏天明光輪投', spType:'spiral_orbit', dmg:12, color:'#ffd166', glyph:'明',
          poem:'"Where the mind is without fear and the head is held high—awake!"', poemZh:'「在心智無所畏懼、頭顱高昂之處——願我的家園覺醒！」', src:'Gitanjali 35'},
        super:{name:'Gitanjali Golden Lotus Rain', nameZh:'吉檀迦利萬蓮聖雨護體', superType:'gitanjali_lotus_rain', dmg:21, color:'#fcbf49',
          effectDesc:'6 descending golden Lotus rays + restores +15 HP sanctuary', effectDescZh:'六道金色聖蓮光芒自天而降＋回復15HP神聖庇佑',
          poem:'"Into that heaven of freedom, my Father, let the whole world awake!"', poemZh:'「願天上自由之光照耀人間，讓整個世界向真理覺醒！」', src:'Gitanjali'}
      }
    },
    {
      id:'rimbaud', name:'RIMBAUD', fullName:'ARTHUR RIMBAUD', nameZh:'亞瑟·蘭波',
      country:'FRANCE', flag:'🇫🇷', years:'1854–1891', movement:'timeless',
      archetype:'SYMBOLIST REBEL · 醉舟電光', style:'VOYELLES & DRUNKEN BOAT',
      topCol:'#183a5a', accentCol:'#5ce1e6', pantsCol:'#121c29', skin:'#edd0b8', hair:'#6e4028', eyeCol:'#224466',
      outfit:'trench', hairStyle:'wildcurl', glasses:false, facial:'none', prop:'ice', companion:'none',
      homeStage:18, pitch:1.05, stats:[4,5,5,4],
      words:['DRUNKEN BOAT! 醉舟','VOWELS! 元音','ILLUMINATIONS! 彩畫','SEER! 通靈者'],
      bio:'Teenage comet who rewrote poetry forever before quitting literature at age 21. "The Drunken Boat," "A Season in Hell," and his "Letter of the Seer" ignited global surrealism.',
      bioZh:'法國文壇最璀璨狂飆的少年天才（廿一歲前便寫完傳世傑作隨即封筆浪跡天涯）。〈醉舟〉〈地獄一季〉與「通靈者」詩學徹底點燃後世超現實主義之火。',
      knowledge:'Colored every vowel in his famous sonnet "Voyelles" (A black, E white, I red, U green, O blue) and declared: "I is another" ("Je est un autre").',
      knowledgeZh:'十七歲即驚艷巴黎詩壇，寫出宣言「我即是他者」（Je est un autre），為象徵主義與現代先鋒詩歌開拓無窮疆域。',
      moves:{
        light:{name:'Voyelles Prism Jab', nameZh:'五色元音閃電刺', dmg:6, range:102, startup:0.05, active:0.07, recovery:0.10, kb:65,
          poem:'"A black, E white, I red, U green, O blue: someday I’ll tell your latent births!"', poemZh:'「A黑，E白，I紅，U綠，O藍——有朝一日我將訴說你們隱秘的誕生！」', src:'Voyelles (1871)'},
        heavy:{name:'Hell Season Break', nameZh:'地獄一季星辰破踢', dmg:15, range:120, startup:0.14, active:0.11, recovery:0.22, kb:230,
          poem:'"I is another. The poet makes himself a seer through a long derangement of all senses!"', poemZh:'「我即是他者！詩人透過徹底解放所有感官成為通靈者！」', src:'Letters of the Seer'},
        special:{name:'Drunken Boat Vortex', nameZh:'醉舟狂瀾連波射', spType:'split_shot', dmg:12, color:'#5ce1e6', glyph:'舟',
          poem:'"As I drifted down impassive Rivers, no longer steered by haulers!"', poemZh:'「當我沿著無動於衷的大河漂流而下，不再受縴夫指引！」', src:'Le Bateau ivre (1871)'},
        special2:{name:'Illuminations Sky Dive', nameZh:'彩畫集星際突襲', spType:'ink_rain_slash', dmg:13, color:'#80ed99', glyph:'閃',
          poem:'"I have stretched ropes from steeple to steeple—and I dance!"', poemZh:'「我在鐘樓與鐘樓之間拉起繩索，在星辰花環間起舞！」', src:'Illuminations'},
        super:{name:'The Drunken Boat Maelstrom', nameZh:'醉舟六重碧海漩渦爆', superType:'drunken_boat_maelstrom', dmg:23, color:'#5ce1e6',
          effectDesc:'6 arcing bioluminescent sea waves flood across sky & ground', effectDescZh:'六道翡翠磷光醉舟巨浪席捲整片大海與天際',
          poem:'"Oh, let my keel burst! Oh, let me plunge into the gleaming infinite Sea!"', poemZh:'「啊，讓我的龍骨崩裂吧！讓我躍入那片閃耀無窮的星海！」', src:'Le Bateau ivre'}
      }
    },
    {
      id:'basho', name:'BASHŌ', fullName:'MATSUO BASHŌ 松尾芭蕉', nameZh:'松尾芭蕉',
      country:'JAPAN', flag:'🇯🇵', years:'1644–1694', movement:'timeless',
      archetype:'ZEN HAIKU PARRY · 俳聖靜水', style:'OLD POND & NARROW ROAD',
      topCol:'#1d3a4f', accentCol:'#80ed99', pantsCol:'#162633', skin:'#edd2b4', hair:'#5c5854', eyeCol:'#1e242b',
      outfit:'hanbok', hairStyle:'silver', glasses:false, facial:'none', prop:'olive', companion:'none',
      homeStage:23, pitch:0.80, stats:[4,4,4,5],
      words:['OLD POND! 古池','SPLASH! 水音','NARROW ROAD! 奧之細道','HAIKU! 俳句'],
      bio:'Japan’s supreme "Haiku Saint" who elevated seventeen-syllable haikai and travel prose ("The Narrow Road to the Deep North") to timeless Zen resonance.',
      bioZh:'日本江戶時代「俳聖」。〈奧之細道〉與名句「古池や蛙飛びこむ水の音」（古池冷清清，青蛙躍入水幽鳴）將十七音俳諧淬鍊為靜定萬物的東方美學。',
      knowledge:'Adopted his pen name after a single banana-plant tree (bashō) gifted by a student—whose torn wind-swept leaves symbolized poetic emptiness.',
      knowledgeZh:'因弟子在其草庵前植下芭蕉樹而取號「芭蕉」。〈夏草や兵どもが夢の跡〉（夏草萋萋，多少戰士豪傑皆成殘夢跡）堪稱千年絕唱。',
      moves:{
        light:{name:'Bamboo Staff Tap', nameZh:'細道竹杖點穴', dmg:6, range:108, startup:0.05, active:0.08, recovery:0.10, kb:65,
          poem:'"Every day is a journey, and the journey itself is home."', poemZh:'「日月百代皆過客，行旅本身即吾家。」', src:'奧之細道 Oku no Hosomichi'},
        heavy:{name:'Summer Grass Cleave', nameZh:'夏草殘夢一閃斬', dmg:15, range:132, startup:0.15, active:0.11, recovery:0.23, kb:230,
          poem:'"The summer grasses—all that remains of brave soldiers’ dreams."', poemZh:'「夏草呀，多少兵士們昔日壯志殘夢的遺跡。」', src:'Oku no Hosomichi (1689)'},
        special:{name:'Old Pond Zen Ripple', nameZh:'古池青蛙水波彈', spType:'piano_stasis_wave', dmg:11, color:'#80ed99', glyph:'池',
          poem:'"An ancient pond! A frog leaps in—the sound of water!"', poemZh:'「古池呀——青蛙躍入——幽靜的水音！」', src:'Old Pond (1686)'},
        special2:{name:'Seventeen-Syllable Parry', nameZh:'十七音行氣反制', spType:'counter', dmg:18, color:'#a8dadc', glyph:'俳',
          poem:'"Learn about bamboo from the bamboo, and silence from silence."', poemZh:'「欲知松竹者，向松竹求學；於無聲處聽雷。」', src:'Bashō Sayings'},
        super:{name:'Five-Seven-Five Ripple Satori', nameZh:'古池澄心漣漪頓悟陣', superType:'haiku_frog_ripple', dmg:22, color:'#80ed99',
          effectDesc:'4 tranquil Zen wave ripples sweep stage + heals +10 HP calm', effectDescZh:'四重澄明古池漣漪震撼全場＋回復10HP止水禪定',
          poem:'"Furu ike ya / kawazu tobikomu / mizu no oto—eternal stillness breaks!"', poemZh:'「古池呀／青蛙躍入／水之音——一滴水音震動萬古寂靜！」', src:'Old Pond'}
      }
    },
    {
      id:'sushi', name:'SU SHI', fullName:'SU SHI 蘇軾', nameZh:'蘇軾',
      country:'SONG CHINA', flag:'🇨🇳', years:'1037–1101', movement:'timeless',
      archetype:'MOONLIGHT & BAMBOO · 豪放東坡', style:'RED CLIFF & SHUIDIAOGETOU',
      topCol:'#354a66', accentCol:'#ffd166', pantsCol:'#e6dec8', skin:'#e3c19e', hair:'#1c1a1c', eyeCol:'#1e1815',
      outfit:'longcoat', hairStyle:'beret', glasses:false, facial:'beard', prop:'stele', companion:'none',
      homeStage:23, pitch:0.74, stats:[5,4,4,5],
      words:['RED CLIFF! 赤壁','MOON! 明月','BAMBOO STAFF! 竹杖','CLEAR WIND! 清風'],
      bio:'Renaissance polymath of Song China—supreme poet, calligrapher, painter, and gastronome whose "Water Melody" and "Red Cliff" turned exile into radiant joy.',
      bioZh:'北宋文壇全能天才「蘇東坡」。豪放詞宗與詩書畫大家，在黃州赤壁與貶謫風雨中寫下〈念奴嬌·赤壁懷古〉〈定風波〉〈水調歌頭·明月幾時有〉，豁達照耀千年。',
      knowledge:'Wrote "Whether rain or clear skies, take bamboo staff and straw sandals!" during a sudden downpour on Sand Lake road.',
      knowledgeZh:'沙湖道中遇雨無傘，同行皆狼狽，東坡獨吟「竹杖芒鞋輕勝馬，誰怕？一簑煙雨任平生」，成為華人面對逆境的最強精神圖騰。',
      moves:{
        light:{name:'Bamboo Staff Sweep', nameZh:'芒鞋竹杖快挑', dmg:6, range:108, startup:0.06, active:0.08, recovery:0.11, kb:70,
          poem:'"One bamboo staff and straw sandals lighter than a steed—who is afraid?"', poemZh:'「竹杖芒鞋輕勝馬，誰怕？一簑煙雨任平生！」', src:'定風波 (1082)'},
        heavy:{name:'Red Cliff Wave Crash', nameZh:'大江東去驚濤拍', dmg:16, range:130, startup:0.16, active:0.12, recovery:0.25, kb:240,
          poem:'"The great river surges east, sweeping away the heroes of ten thousand ages!"', poemZh:'「大江東去，浪淘盡，千古風流人物！」', src:'念奴嬌·赤壁懷古'},
        special:{name:'Mid-Autumn Moon Orb', nameZh:'明月幾時有玉輪波', spType:'spiral_orbit', dmg:12, color:'#ffd166', glyph:'月',
          poem:'"May all people live long—sharing this clear moonlight across a thousand miles!"', poemZh:'「但願人長久，千里共嬋娟！」', src:'水調歌頭 (1076)'},
        special2:{name:'Dongpo Ink Rain', nameZh:'一簑煙雨竹墨襲', spType:'ink_rain_slash', dmg:13, color:'#70d6ff', glyph:'雨',
          poem:'"Turning back toward the storm-swept ridge: neither rain nor shine troubles me."', poemZh:'「回首向來蕭瑟處，歸去，也無風雨也無晴。」', src:'定風波'},
        super:{name:'Red Cliff Immortal Ink Scroll', nameZh:'赤壁大江東去清風卷', superType:'red_cliff_ink_scroll', dmg:23, color:'#ffd166',
          effectDesc:'Twin Red Cliff giant calligraphy scroll waves + heals +12 HP', effectDescZh:'赤壁大江書法巨浪連破＋回復12HP「明月清風」祝福',
          poem:'"Only the clear breeze over the river and bright moon among hills belong eternally to us!"', poemZh:'「惟江上之清風，與山間之明月——大江東去，萬古長流！」', src:'前赤壁賦 / 赤壁懷古'}
      }
    },
    {
      id:'libai', name:'LI BAI', fullName:'LI BAI 李白', nameZh:'李白',
      country:'TANG CHINA', flag:'🇨🇳', years:'701–762', movement:'timeless',
      archetype:'TANG LYRIC POET · 盛唐抒情詩人', style:'MILKY WAY & WINE GOURD',
      topCol:'#f5f7fa', accentCol:'#70d6ff', pantsCol:'#1e3254', skin:'#eed2b8', hair:'#181822', eyeCol:'#1e2438',
      outfit:'longcoat', hairStyle:'flowing', glasses:false, facial:'none', prop:'pen', companion:'crane',
      homeStage:23, pitch:0.78, stats:[5,5,5,5],
      words:['MILKY WAY! 銀河','DRINK WINE! 將進酒','TEN PACES! 十步殺一人','GREEN LOTUS! 青蓮'],
      bio:'The "Immortal of Poetry" and master swordsman of Tang China. Unmatched romantic genius of "Bring in the Wine," Yellow River cascades, and moon-chasing rapture.',
      bioZh:'盛唐浪漫詩歌巔峰「詩仙」太白居士（青蓮劍仙）！集曠世劍術與無雙豪氣於一身，〈將進酒〉〈行路難〉〈夢遊天姥吟留別〉千古絕唱。',
      knowledge:'Famously boasted "Ten paces, slay one villain; for a thousand miles, leave not a trace" and celebrated heaven-born talent that scatters gold only to return.',
      knowledgeZh:'〈俠客行〉「十步殺一人，千里不留行」、〈將進酒〉「天生我材必有用，千金散盡還復來」，為華人文化中最具飄逸仙氣之詩神！',
      moves:{
        light:{name:'Qinglian Sword Arc', nameZh:'青蓮劍影快斬', dmg:7, range:112, startup:0.05, active:0.08, recovery:0.10, kb:70,
          poem:'"Ten paces, slay one villain; for a thousand miles, leave not a trace!"', poemZh:'「十步殺一人，千里不留行；事了拂衣去，深藏身與名！」', src:'俠客行'},
        heavy:{name:'Jade Wine Gourd Breaker', nameZh:'將進酒金樽破岳', dmg:16, range:134, startup:0.15, active:0.11, recovery:0.23, kb:245,
          poem:'"Heaven has given me talent that must be put to use—scatter gold, it returns!"', poemZh:'「天生我材必有用，千金散盡還復來！」', src:'將進酒'},
        special:{name:'Three-Shadow Moon Sword', nameZh:'月下獨酌三影劍波', spType:'crystal_fan', dmg:6, color:'#70d6ff', glyph:'劍',
          poem:'"Raising my cup I invite the bright moon; with my shadow we become three!"', poemZh:'「舉杯邀明月，對影成三人——劍影連環齊發！」', src:'月下獨酌'},
        special2:{name:'Heavenly Road Cloud Leap', nameZh:'長風破浪直掛雲帆', spType:'sword_dash_flurry', dmg:14, color:'#ffd166', glyph:'仙',
          poem:'"The day will come to ride the long wind, break huge waves, and hoist sails over seas!"', poemZh:'「長風破浪會有時，直掛雲帆濟滄海！」', src:'行路難'},
        super:{name:'Milky Way Nine-Heaven Cascade', nameZh:'飛流直下三千尺銀河萬劍', superType:'milky_way_sword_immortal', dmg:24, color:'#70d6ff',
          effectDesc:'9 Milky Way Celestial Swords rain across screen + heals 15 HP', effectDescZh:'九天銀河飛劍斜貫天際降臨＋仙酒回復15HP與霸體強化',
          poem:'"Wait for the White Cascade plunging three thousand feet—as if the Milky Way fell from Ninth Heaven!"', poemZh:'「飛流直下三千尺，疑是銀河落九天！詩仙劍氣照破盛唐長安！」', src:'望廬山瀑布'}
      }
    },
    {
      id:'dufu', name:'DU FU', fullName:'DU FU 杜甫', nameZh:'杜甫',
      country:'TANG CHINA', flag:'🇨🇳', years:'712–770', movement:'timeless',
      archetype:'POET SAGE · 沉鬱頓挫', style:'AUTUMN GALE & INK',
      topCol:'#465460', accentCol:'#e6c27a', pantsCol:'#252c32', skin:'#dfc2a4', hair:'#d8dce6', eyeCol:'#1e2028',
      outfit:'longcoat', hairStyle:'parted', glasses:false, facial:'beard', prop:'stele', companion:'none',
      homeStage:24, pitch:0.78, stats:[4,2,4,5],
      words:['AUTUMN! 秋風','SAGE! 詩聖','SPRING! 春望','RIVER! 江山'],
      bio:'The Poet-Sage of Tang China, whose compassionate realism chronicled war, displacement, and ordinary lives.',
      bioZh:'盛唐詩人杜甫，以〈春望〉〈登高〉與〈茅屋為秋風所破歌〉寫下時代動盪、民間疾苦與深厚悲憫。',
      knowledge:'His masterful regulated verse earned him the title Poet-Sage; later readers also call his work a history in poetry.',
      knowledgeZh:'杜甫精於律詩，與李白並稱「李杜」；其作品兼具藝術成就與時代記錄，後世譽為「詩史」。',
      moves:{
        light:{name:'Regulated Brush', nameZh:'律詩點墨擊', dmg:6, range:105, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'Mountains remain beneath the spring sky.', poemZh:'「國破山河在，城春草木深。」', src:'春望'},
        heavy:{name:'Three-River Heavy Slam', nameZh:'三峽登高重破', dmg:16, range:128, startup:0.16, active:0.11, recovery:0.24, kb:235,
          poem:'Falling leaves descend; the river rolls on.', poemZh:'「無邊落木蕭蕭下，不盡長江滾滾來。」', src:'登高'},
        special:{name:'Thatched Roof Gale', nameZh:'秋風破茅氣旋', spType:'ground_eruption', dmg:12, color:'#e6c27a', glyph:'秋',
          poem:'May every weary soul find shelter.', poemZh:'「安得廣廈千萬間，大庇天下寒士俱歡顏！」', src:'茅屋為秋風所破歌'},
        special2:{name:'Night Rain Spring', nameZh:'春夜喜雨潤澤', spType:'counter', dmg:13, color:'#80ed99', glyph:'雨',
          poem:'Good rain arrives in its own season.', poemZh:'「好雨知時節，當春乃發生。」', src:'春夜喜雨'},
        super:{name:'Eight-Autumn Starlight', nameZh:'秋興八首鎮山河', superType:'stele_fortress', dmg:23, color:'#ffd166',
          effectDesc:'Four stone steles and a calligraphy barrage', effectDescZh:'四座詩碑鎮壓全場並連發書法氣波',
          poem:'The mountains darken; the long river endures.', poemZh:'「玉露凋傷楓樹林，巫山巫峽氣蕭森。」', src:'秋興八首'}
      }
    },
    {
      id:'baijuyi', name:'BAI JUYI', fullName:'BAI JUYI 白居易', nameZh:'白居易',
      country:'TANG CHINA', flag:'🇨🇳', years:'772–846', movement:'timeless',
      archetype:'RHYTHM STRIKER · 琵琶弦韻', style:'MOONLIGHT & PIPA',
      topCol:'#72563d', accentCol:'#ffbf69', pantsCol:'#342a24', skin:'#dfb895', hair:'#242128', eyeCol:'#211a18',
      outfit:'longcoat', hairStyle:'topknot', glasses:false, facial:'beard', prop:'pen', companion:'none',
      homeStage:24, pitch:0.88, stats:[3,4,4,4],
      words:['PIPA! 琵琶','MOON! 明月','LONG SONG! 長恨','PEACH! 桃花'],
      bio:'A major Tang poet known for lucid, accessible verse, social observation, and narrative poems such as “Song of Everlasting Sorrow.”',
      bioZh:'中唐詩人白居易，主張文章合為時而著、歌詩合為事而作，擅長明白流暢的敘事與諷喻。',
      knowledge:'His long narrative poems include “Song of Everlasting Sorrow” and “Song of the Pipa Player.”',
      knowledgeZh:'〈長恨歌〉與〈琵琶行〉以敘事和音樂意象傳誦千古，亦留下「同是天涯淪落人」的名句。',
      moves:{
        light:{name:'Pipa String Flick', nameZh:'琵琶弦音快撥', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.12, kb:72,
          poem:'A single string rings across the river.', poemZh:'「轉軸撥弦三兩聲，未成曲調先有情。」', src:'琵琶行'},
        heavy:{name:'Everlasting Song Crescendo', nameZh:'長恨歌弦震', dmg:15, range:126, startup:0.15, active:0.12, recovery:0.24, kb:220,
          poem:'A song carries longing through the years.', poemZh:'「天長地久有時盡，此恨綿綿無絕期。」', src:'長恨歌'},
        special:{name:'Pipa Soundwave', nameZh:'琵琶行音浪', spType:'text_wave', dmg:12, color:'#ffbf69', glyph:'弦',
          poem:'The strings sweep like rain and thunder.', poemZh:'「大弦嘈嘈如急雨，小弦切切如私語。」', src:'琵琶行'},
        special2:{name:'Moonlit Peach Blossom', nameZh:'花非花月影', spType:'fast_proj', dmg:11, color:'#ff8fa3', glyph:'花',
          poem:'A flower, a mist, a dream at dawn.', poemZh:'「花非花，霧非霧，夜半來，天明去。」', src:'花非花'},
        super:{name:'Pipa Night Refrain', nameZh:'琵琶夜曲裂空聲', superType:'sonic_howl', dmg:23, color:'#ffbf69',
          effectDesc:'A three-part sound barrage that steals the rival’s meter', effectDescZh:'三段音波連擊並汲取對手氣條',
          poem:'The moon sinks; the music lingers.', poemZh:'「東船西舫悄無言，唯見江心秋月白。」', src:'琵琶行'}
      }
    },
    {
      id:'wangwei', name:'WANG WEI', fullName:'WANG WEI 王維', nameZh:'王維',
      country:'TANG CHINA', flag:'🇨🇳', years:'c. 699–761', movement:'timeless',
      archetype:'MOUNTAIN COUNTER · 山水入定', style:'PINE SHADE & MIST',
      topCol:'#43634f', accentCol:'#9be0b0', pantsCol:'#293b34', skin:'#e0c2a2', hair:'#202522', eyeCol:'#17221d',
      outfit:'hanbok', hairStyle:'topknot', glasses:false, facial:'beard', prop:'iris', companion:'crane',
      homeStage:25, pitch:0.72, stats:[3,3,5,4],
      words:['EMPTY MOUNTAIN! 空山','PINE! 松間','MIST! 雲霧','MOON! 明月'],
      bio:'Tang poet, painter, and musician whose landscape poetry joins precise observation with Buddhist-inflected quietude.',
      bioZh:'盛唐詩人、畫家與音樂家王維，山水詩以清新幽遠見長，常融入禪意與自然觀照。',
      knowledge:'His “Wang River Collection” poems form a celebrated poetic landscape cycle.',
      knowledgeZh:'〈輞川集〉以短章描摹山居景色，詩中有畫的特質尤為後世稱道。',
      moves:{
        light:{name:'Pine Needle Touch', nameZh:'松間露華點', dmg:6, range:104, startup:0.06, active:0.08, recovery:0.12, kb:70,
          poem:'The moon shines between the pines.', poemZh:'「明月松間照，清泉石上流。」', src:'山居秋暝'},
        heavy:{name:'Deer Enclosure Silence', nameZh:'鹿柴空山震', dmg:15, range:124, startup:0.16, active:0.1, recovery:0.23, kb:220,
          poem:'No one is seen; an echo answers.', poemZh:'「空山不見人，但聞人語響。」', src:'鹿柴'},
        special:{name:'Bamboo Grove Echo', nameZh:'竹里館清音', spType:'grow_arc', dmg:12, color:'#9be0b0', glyph:'竹',
          poem:'Alone, I play beneath the moon.', poemZh:'「獨坐幽篁裡，彈琴復長嘯。」', src:'竹里館'},
        special2:{name:'Mountain Mist Step', nameZh:'山水無痕步', spType:'teleport_strike', dmg:13, color:'#70d6ff', glyph:'山',
          poem:'Clouds return; the mountain is still.', poemZh:'「行到水窮處，坐看雲起時。」', src:'終南別業'},
        super:{name:'Wang River Sanctuary', nameZh:'輞川空翠蓮華境', superType:'iris_bloom', dmg:22, color:'#9be0b0',
          effectDesc:'A quiet field of healing blooms and restraining vines', effectDescZh:'蓮華花域回復生命並以藤蔓限制對手',
          poem:'A spring flows over stone; the pines breathe clear.', poemZh:'「明月松間照，清泉石上流。」', src:'山居秋暝'}
      }
    },
    {
      id:'lishangyin', name:'LI SHANGYIN', fullName:'LI SHANGYIN 李商隱', nameZh:'李商隱',
      country:'TANG CHINA', flag:'🇨🇳', years:'c. 813–858', movement:'timeless',
      archetype:'MIRAGE TRAPPER · 無題幻影', style:'BROCADE & CANDLELIGHT',
      topCol:'#67394e', accentCol:'#d5b8ff', pantsCol:'#30243a', skin:'#e0bea7', hair:'#1f1923', eyeCol:'#201a2a',
      outfit:'longcoat', hairStyle:'flowing', glasses:false, facial:'stache', prop:'origami', companion:'butterfly',
      homeStage:27, pitch:0.76, stats:[3,4,5,3],
      words:['UNTITLED! 無題','BROCADE! 錦瑟','CANDLE! 蠟炬','BLUEBIRD! 青鳥'],
      bio:'Late Tang poet celebrated for richly layered imagery, intricate allusion, and poems whose meanings invite interpretation.',
      bioZh:'晚唐詩人李商隱，以綺麗深婉、用典精妙著稱；〈無題〉與〈錦瑟〉留下悠長而多義的詩境。',
      knowledge:'His “Jinse” is famous for its sequence of vivid images and elusive emotional meaning.',
      knowledgeZh:'〈錦瑟〉以錦瑟、蝴蝶、杜鵑與滄海珠淚等意象交織，歷來引發不同解讀。',
      moves:{
        light:{name:'Jade Dew Needle', nameZh:'玉露微光刺', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.12, kb:68,
          poem:'A small light trembles behind the curtain.', poemZh:'「昨夜星辰昨夜風，畫樓西畔桂堂東。」', src:'無題'},
        heavy:{name:'Jinse String Break', nameZh:'錦瑟弦斷重擊', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:215,
          poem:'Fifty strings remember a vanished spring.', poemZh:'「錦瑟無端五十弦，一弦一柱思華年。」', src:'錦瑟'},
        special:{name:'Untitled Mirror Doubles', nameZh:'無題鏡影夾擊', spType:'heteronym_clone', dmg:12, color:'#d5b8ff', glyph:'影',
          poem:'A hidden image crosses the blue sky.', poemZh:'「蓬山此去無多路，青鳥殷勤為探看。」', src:'無題'},
        special2:{name:'Bluebird Crossfire', nameZh:'青鳥傳書狙擊', spType:'mirror_snipe', dmg:12, color:'#70d6ff', glyph:'青',
          poem:'The bluebird carries a message through the mist.', poemZh:'「蓬山此去無多路，青鳥殷勤為探看。」', src:'無題'},
        super:{name:'Jinse Cosmic Orbit', nameZh:'錦瑟五十弦星軌', superType:'cosmic_orbit', dmg:23, color:'#d5b8ff',
          effectDesc:'A returning constellation of spinning prism blades', effectDescZh:'星軌幻刃往返穿梭，形成交錯狙擊',
          poem:'The sea keeps its pearl; the moon keeps its blue.', poemZh:'「滄海月明珠有淚，藍田日暖玉生煙。」', src:'錦瑟'}
      }
    },
    {
      id:'liqzhao', name:'LI QINGZHAO', fullName:'LI QINGZHAO 李清照', nameZh:'李清照',
      country:'SONG CHINA', flag:'🇨🇳', years:'1084–c. 1155', movement:'timeless',
      archetype:'DRUNKEN DANCER · 婉約醉步', style:'OSMANTHUS & AUTUMN WINE',
      topCol:'#9a5368', accentCol:'#ffb6c1', pantsCol:'#4a3544', skin:'#eed0ba', hair:'#251d26', eyeCol:'#241a24',
      outfit:'shawl', hairStyle:'flowing', glasses:false, facial:'none', prop:'iris', companion:'butterfly',
      homeStage:29, pitch:0.82, stats:[3,5,4,3],
      words:['OSMANTHUS! 桂花','DRUNK! 醉花','AUTUMN! 秋愁','SLOW SONG! 慢詞'],
      bio:'Song-dynasty poet and prose writer renowned for technically refined ci poetry, intimate emotion, and a distinctive female voice.',
      bioZh:'宋代女詞人李清照，前期詞作清麗活潑，南渡後轉為深沉蒼涼，並以精湛詞論立名。',
      knowledge:'Her ci collection is the Shuyu Ci (《漱玉詞》); her separate Essay on Ci Poetry (《詞論》) argues the lyric is a genre apart.',
      knowledgeZh:'李清照提出詞「別是一家」的創作見解，〈聲聲慢〉與〈如夢令〉是其代表作。',
      moves:{
        light:{name:'Drunken Osmanthus Step', nameZh:'醉花陰輕旋', dmg:6, range:100, startup:0.05, active:0.08, recovery:0.11, kb:65,
          poem:'A faint fragrance lingers after dusk.', poemZh:'「東籬把酒黃昏後，有暗香盈袖。」', src:'醉花陰'},
        heavy:{name:'Slow Song Fan Arc', nameZh:'慢詞團扇斜斬', dmg:14, range:118, startup:0.14, active:0.11, recovery:0.22, kb:205,
          poem:'The west wind thins the curtain of jade.', poemZh:'「莫道不銷魂，簾卷西風，人比黃花瘦。」', src:'醉花陰'},
        special:{name:'Pipa Memory Fan', nameZh:'琵琶舊夢扇', spType:'crystal_fan', dmg:10, color:'#ffb6c1', glyph:'花',
          poem:'A cup of wine recalls the old season.', poemZh:'「常記溪亭日暮，沉醉不知歸路。」', src:'如夢令'},
        special2:{name:'Warm Wine and Rain', nameZh:'暖酒清茶回春', spType:'tea_steam_heal', dmg:11, color:'#80ed99', glyph:'酒',
          poem:'The rain falls softly beyond the screen.', poemZh:'「梧桐更兼細雨，到黃昏、點點滴滴。」', src:'聲聲慢'},
        super:{name:'Twin Suns of Two Seasons', nameZh:'兩重天光照故園', superType:'twin_suns', dmg:23, color:'#ffb6c1',
          effectDesc:'A blazing double-sun assault with a damage surge', effectDescZh:'雙重日輪降下光雨並短暫強化攻勢',
          poem:'I remember the stream, the dusk, and the way home.', poemZh:'「常記溪亭日暮，沉醉不知歸路。」', src:'如夢令'}
      }
    },
    {
      id:'xinqiji', name:'XIN QIJI', fullName:'XIN QIJI 辛棄疾', nameZh:'辛棄疾',
      country:'SONG CHINA', flag:'🇨🇳', years:'1140–1207', movement:'timeless',
      archetype:'BATTLEFIELD RUSHER · 鐵馬冰河', style:'SWORD & FRONTIER DUST',
      topCol:'#75452f', accentCol:'#ff9f43', pantsCol:'#302a2a', skin:'#d9b392', hair:'#201a18', eyeCol:'#1d1716',
      outfit:'brawler', hairStyle:'topknot', glasses:false, facial:'beard', prop:'oar', companion:'tiger',
      homeStage:28, pitch:0.94, stats:[5,4,3,4],
      words:['BATTLE! 沙場','IRON HORSE! 鐵馬','NORTH! 北望','DRUNK! 醉裡'],
      bio:'Song-dynasty poet and military leader whose forceful ci poems unite battlefield memory, political longing, and vernacular wit.',
      bioZh:'南宋詞人、將領辛棄疾，詞風豪邁沉雄，融入戰場記憶、復國之志與生動口語。',
      knowledge:'His ci poems range from martial declarations to the playful village scene of “Qing Ping Yue.”',
      knowledgeZh:'〈破陣子〉抒寫沙場壯志，〈清平樂·村居〉則描繪平實閒適的田園生活。',
      moves:{
        light:{name:'Iron Hoof Jab', nameZh:'鐵騎衝陣快刺', dmg:7, range:106, startup:0.05, active:0.08, recovery:0.11, kb:76,
          poem:'A blade remembers the northern frontier.', poemZh:'「醉裡挑燈看劍，夢回吹角連營。」', src:'破陣子'},
        heavy:{name:'Frontier Saber Break', nameZh:'沙場秋點兵重斬', dmg:16, range:128, startup:0.16, active:0.11, recovery:0.24, kb:235,
          poem:'The horse runs fast; the bow rings like thunder.', poemZh:'「馬作的盧飛快，弓如霹靂弦驚。」', src:'破陣子'},
        special:{name:'Iron Horse Charge', nameZh:'鐵馬冰河突進', spType:'dash_bees', dmg:13, color:'#ff9f43', glyph:'馬',
          poem:'A charge breaks through the dust of battle.', poemZh:'「金戈鐵馬，氣吞萬里如虎。」', src:'永遇樂'},
        special2:{name:'Frontier Battle Cry', nameZh:'沙場豪氣爆發', spType:'rage_dash', dmg:12, color:'#ff595e', glyph:'戰',
          poem:'The old soldier’s spirit does not fade.', poemZh:'「廉頗老矣，尚能飯否？」', src:'永遇樂'},
        super:{name:'Beacon at the Northern Frontier', nameZh:'烽火北望破陣曲', superType:'dawn_beacon', dmg:23, color:'#ff9f43',
          effectDesc:'A rushing assault followed by a line of beacon pillars', effectDescZh:'突進破陣後，烽火柱列接連升起',
          poem:'The dream returns to the camp beneath the horns.', poemZh:'「醉裡挑燈看劍，夢回吹角連營。」', src:'破陣子'}
      }
    },
    {
      id:'quyuan', name:'QU YUAN', fullName:'QU YUAN 屈原', nameZh:'屈原',
      country:'ANCIENT CHU', flag:'🇨🇳', years:'c. 340–278 BCE', movement:'timeless',
      archetype:'EXILE SUMMONER · 香草離騷', style:'MILUO & ORCHID',
      topCol:'#496447', accentCol:'#80ed99', pantsCol:'#273832', skin:'#dfc1a2', hair:'#171e1c', eyeCol:'#15201d',
      outfit:'longcoat', hairStyle:'flowing', glasses:false, facial:'beard', prop:'olive', companion:'crane',
      homeStage:26, pitch:0.68, stats:[4,3,5,4],
      words:['ORCHID! 蘭芷','MILUO! 汨羅','LONG ROAD! 修遠','NINE SONGS! 九歌'],
      bio:'Warring States poet and minister traditionally associated with “Li Sao” and the enduring cultural memory of the Dragon Boat Festival.',
      bioZh:'戰國楚國詩人屈原，傳統上被視為〈離騷〉作者；其作品與端午節紀念傳說深植華夏文化。',
      knowledge:'The “Chu Ci” tradition preserves an imaginative world of journey, ritual, plants, and divine encounter.',
      knowledgeZh:'楚辭以瑰麗想像、香草美人與神遊意象開拓中國古典詩歌的重要傳統。',
      moves:{
        light:{name:'Orchid Blade', nameZh:'蘭芷清鋒', dmg:6, range:104, startup:0.06, active:0.08, recovery:0.12, kb:68,
          poem:'I gather orchids on the road ahead.', poemZh:'「扈江離與辟芷兮，紉秋蘭以為佩。」', src:'離騷'},
        heavy:{name:'Nine Songs Crescent', nameZh:'九歌招魂重斬', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.23, kb:218,
          poem:'The long road stretches beyond the dawn.', poemZh:'「路漫漫其修遠兮，吾將上下而求索。」', src:'離騷'},
        special:{name:'River Banner Rain', nameZh:'汨羅旗雨', spType:'rain_barrage', dmg:12, color:'#70d6ff', glyph:'江',
          poem:'The river carries a vow through the storm.', poemZh:'「乘騏驥以馳騁兮，來吾道夫先路。」', src:'離騷'},
        special2:{name:'Orchid Shrine', nameZh:'蘭芷詩碑結界', spType:'wall_trap', dmg:10, color:'#80ed99', glyph:'蘭',
          poem:'Fragrant grasses mark the path of integrity.', poemZh:'「扈江離與辟芷兮，紉秋蘭以為佩。」', src:'離騷'},
        super:{name:'Thunder of the Nine Songs', nameZh:'九歌雷霆三響', superType:'thunder_datta_triad', dmg:23, color:'#70d6ff',
          effectDesc:'Three timed pillars of thunder and a close-range strike', effectDescZh:'三道雷柱依序落下並接續近身重擊',
          poem:'I seek the way, though the road is long.', poemZh:'「路漫漫其修遠兮，吾將上下而求索。」', src:'離騷'}
      }
    },
    {
      id:'taoyuanming', name:'TAO YUANMING', fullName:'TAO YUANMING 陶淵明', nameZh:'陶淵明',
      country:'EASTERN JIN CHINA', flag:'🇨🇳', years:'365–427', movement:'timeless',
      archetype:'GARDEN HERMIT · 歸田療癒', style:'CHRYSANTHEMUM & WINE',
      topCol:'#687247', accentCol:'#c8d68a', pantsCol:'#393b2d', skin:'#dfc1a2', hair:'#28261d', eyeCol:'#1c1c16',
      outfit:'longcoat', hairStyle:'parted', glasses:false, facial:'beard', prop:'teacup', companion:'butterfly',
      homeStage:29, pitch:0.74, stats:[3,3,4,5],
      words:['GARDEN! 田園','CHRYSANTHEMUM! 菊','RETURN! 歸去','PEACH SPRING! 桃源'],
      bio:'Eastern Jin poet whose plainspoken, influential verse celebrates rural life, moral independence, and retreat from office.',
      bioZh:'東晉詩人陶淵明，辭官歸隱後寫下田園生活與精神自守，風格平淡自然而影響深遠。',
      knowledge:'“Returning to the Fields” and “The Peach Blossom Spring” shaped lasting ideals of pastoral independence.',
      knowledgeZh:'〈歸園田居〉與〈桃花源記〉寄託對自然生活、自由人格與理想社會的想像。',
      moves:{
        light:{name:'Chrysanthemum Tap', nameZh:'東籬採菊點', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.12, kb:68,
          poem:'I pick chrysanthemums by the eastern fence.', poemZh:'「採菊東籬下，悠然見南山。」', src:'飲酒·其五'},
        heavy:{name:'Peach Spring Staff', nameZh:'桃源竹杖重擊', dmg:15, range:123, startup:0.16, active:0.1, recovery:0.23, kb:215,
          poem:'A village rests beyond the peach blossoms.', poemZh:'「忽逢桃花林，夾岸數百步。」', src:'桃花源記'},
        special:{name:'Garden Vine Remedy', nameZh:'田園藤蔓療癒', spType:'heal_vine', dmg:11, color:'#c8d68a', glyph:'菊',
          poem:'The garden returns what the world has taken.', poemZh:'「久在樊籠裡，復得返自然。」', src:'歸園田居·其一'},
        special2:{name:'Returning Gourd', nameZh:'歸去來兮酒壺', spType:'boomerang', dmg:12, color:'#d5b86b', glyph:'酒',
          poem:'I come home to the fields and the evening light.', poemZh:'「雲無心以出岫，鳥倦飛而知還。」', src:'歸去來兮辭'},
        super:{name:'Worldtree Snow of Peach Spring', nameZh:'桃源白雪返自然', superType:'worldtree_snow', dmg:22, color:'#c8d68a',
          effectDesc:'Restorative snow and a field of drifting blossoms', effectDescZh:'雪瓣淨化回復，落花形成追擊彈幕',
          poem:'The garden gate opens onto another world.', poemZh:'「土地平曠，屋舍儼然，有良田、美池、桑竹之屬。」', src:'桃花源記'}
      }
    }
  ];

  // Team Synergies for 3v3 KOF Mode
  const SYNERGIES = [
    { ids:['neruda','paz','borges'],        name:'LATIN AMERICAN COSMOS · 拉美魔幻宇宙隊', bonus:'+12% Meter Gain' },
    { ids:['plath','ginsberg','thomas'],    name:'BEAT & CONFESSIONAL FURY · 垮掉與自白狂飆隊', bonus:'+10% Attack Speed' },
    { ids:['beidao','hankang','xixi'],      name:'EAST ASIAN VANGUARD · 東亞當代桂冠先鋒隊', bonus:'+12% Special Power' },
    { ids:['angelou','gorman','harjo'],     name:'DAWN VOICES OF AMERICA · 美國晨曦桂冠之聲', bonus:'+15% Guard & Counter' },
    { ids:['vuong','carson','limon'],       name:'21ST CENTURY LUMINOUS · 廿一世紀新銳星光隊', bonus:'+10% Air & Combo Boost' },
    { ids:['darwish','heaney','walcott'],   name:'EARTH, SEA & HOMELAND · 大地與海島史詩隊', bonus:'+10% Max Vitality' },
    { ids:['szymborska','celan','holub'],   name:'EUROPEAN IRONY & CRYSTAL · 歐陸反諷與結晶隊', bonus:'+15% Trickery Scaling' },
    { ids:['yeshi','xixi','liaowei'],       name:'HONG KONG HARBOUR LETTERS · 香港文學雙城隊', bonus:'+12% Vitality & Meter' },
    { ids:['lofu','yugwongchung','zhengchouyu'], name:'TAIWAN MODERN MASTERS · 台灣現代詩三傑', bonus:'+14% Special Power' },
    { ids:['mandelstam','akhmatova','zagajewski'], name:'SLAVIC SILVER AGE · 斯拉夫白銀詩魂隊', bonus:'+15% Guard & Counter' },
    { ids:['libai','sushi','basho'],        name:'IMMORTAL TANG-SONG-EDO · 東方古典詩神殿堂', bonus:'+15% All Stats & Meter' },
    { ids:['rimbaud','baudelaire','pessoa'],name:'SYMBOLIST SEERS & HETERONYMS · 象徵與異名奇術隊', bonus:'+15% Speed & Mixup' }
  ];

  // Poet Mastery Ranks (Poet Upgrades earned via EXP/Ink)
  const MASTERY_RANKS = [
    { lv: 1, expNeed: 0,   en: 'Initiate',      zh: '初吟學徒', hpBonus: 0,  dmgMult: 1.00, meterStart: 40 },
    { lv: 2, expNeed: 80,  en: 'Lyricist',      zh: '雅頌詩客', hpBonus: 6,  dmgMult: 1.05, meterStart: 48 },
    { lv: 3, expNeed: 200, en: 'Anthologist',   zh: '當代詞宗', hpBonus: 12, dmgMult: 1.10, meterStart: 56 },
    { lv: 4, expNeed: 380, en: 'Laureate',      zh: '桂冠宗師', hpBonus: 18, dmgMult: 1.15, meterStart: 66 },
    { lv: 5, expNeed: 600, en: 'Poet Archon',   zh: '無雙詩皇', hpBonus: 26, dmgMult: 1.22, meterStart: 80 }
  ];

  // Endless Poetry Tower Relics (Pick 1 between Tower floors!)
  const TOWER_RELICS = [
    { id:'jade_gourd', name:'Celestial Wine Gourd', nameZh:'太白青蓮酒壺', desc:'Start next floor with +40% POW Meter & +12% Meter Gain', descZh:'下層開戰額外+40%氣條並提升12%集氣速度', col:'#70d6ff' },
    { id:'green_ink',  name:'Neruda’s Green Ink',   nameZh:'聶魯達綠墨手稿', desc:'+18% Attack Damage for the rest of Tower run',          descZh:'本輪詩塔所有招式傷害永久+18%', col:'#80ed99' },
    { id:'camellia',   name:'Seoul White Camellia', nameZh:'韓江白山茶花瓣', desc:'Heal +28 HP immediately & +10 Max HP',                 descZh:'立刻回復28HP並永久提高10點血量上限', col:'#ff8fa3' },
    { id:'duende_string', name:'Granada Duende String', nameZh:'洛爾迦杜恩德琴弦', desc:'+18% Movement Speed & automatic Start Muse Orb', descZh:'提升18%移動速度且每層開場降臨靈感球', col:'#ffd166' }
  ];

  // Poetic Form Stanza System (Rewarding combos with literary form names!)
  const STANZA_FORMS = [
    { min: 2, en:'COUPLET!',   zh:'對句',     col:'#9bf6ff' },
    { min: 3, en:'TERCET!',    zh:'三韻詩',   col:'#80ed99' },
    { min: 4, en:'QUATRAIN!',  zh:'四行絕句', col:'#ffd166' },
    { min: 6, en:'SONNET!',    zh:'十四行詩', col:'#ff9f43' },
    { min: 8, en:'EPIC VERSE!',zh:'史詩連章', col:'#ff4d6d' }
  ];

  // Muse Word Orbs that spawn mid-match for tactical stage control
  const MUSE_ORBS = [
    { id:'meter',    label:'RHYTHM 節拍',   col:'#5ce1e6', desc:'+35% MUSE METER' },
    { id:'power',    label:'METAPHOR 隱喻', col:'#ff595e', desc:'1.35x VERSE POWER (6s)' },
    { id:'speed',    label:'ENJAMB 跨行',   col:'#ffd166', desc:'1.25x SWIFT FLOW (6s)' },
    { id:'heal',     label:'ELEGY 撫慰',    col:'#80ed99', desc:'+14 HP RESTORED' }
  ];

  STAGES.push(
    {
      "name": "CHRIST CHURCH CLOCK QUADRANGLE",
      "nameZh": "牛津基督堂・鐘聲方庭",
      "sky": [
        "#101A31",
        "#35465C",
        "#B7834A"
      ],
      "accent": "#E8B85A",
      "floorCol": "#5B514B",
      "gimmickId": "clockwork",
      "gimmick": "OXFORD CLOCK PULSE · 牛津鐘聲共振 (Every 11s the clock spawns 2 Muse Orbs and triggers 3.5s low gravity; make aerial combos count! 每11秒鐘聲召喚雙倍靈感球並觸發3.5秒低重力)",
      "lore": "A stylized Christ Church, Oxford quadrangle at blue hour: old stone, glowing windows, a distant clock face, and a quiet academic atmosphere.",
      "loreZh": "藍調時刻的牛津基督堂方庭：古老石牆、暖光窗格與遠處鐘面交織，營造靜謐而帶有辯論張力的學院擂台。",
      "id": "w_h_auden_stage",
      "poet": "W. H. AUDEN"
    }
  );
  CHARS.push(
    {
      "name": "AUDEN",
      "fullName": "W. H. AUDEN",
      "nameZh": "W. H. 奧登",
      "country": "BRITAIN / USA",
      "flag": "🇬🇧🇺🇸",
      "years": "1907–1973",
      "movement": "european",
      "archetype": "METER ZONER · 格律控場",
      "style": "CLOCKWORK & CONSCIENCE",
      "topCol": "#26334A",
      "accentCol": "#E8B85A",
      "pantsCol": "#34343D",
      "skin": "#D6A882",
      "hair": "#292522",
      "eyeCol": "#352C28",
      "outfit": "longcoat",
      "hairStyle": "parted",
      "glasses": true,
      "facial": "none",
      "prop": "typewriter",
      "companion": "none",
      "pitch": 0.88,
      "stats": [
        3,
        3,
        4,
        5
      ],
      "words": [
        "METER! 格律",
        "CONSCIENCE! 良知",
        "ANXIETY! 焦慮",
        "CHORUS! 合唱"
      ],
      "bio": "British-American poet whose technically varied work engaged with politics, morals, love, and religion. Born in York, he studied at Christ Church, Oxford, moved to the United States in 1939, and became an American citizen in 1946 while retaining British citizenship.",
      "bioZh": "英美詩人，作品形式與語調多變，關注政治、道德、愛與宗教。生於英格蘭約克，曾於牛津大學基督堂修讀英文，1939年移居美國，並於1946年入籍美國、保留英國國籍。",
      "knowledge": "Auden's major works include Poems (1930), The Orators (1932), The Age of Anxiety (1947), and The Shield of Achilles (1955). His writing moves across sharply different poetic forms and subjects.",
      "knowledgeZh": "重要作品包括《詩集》（1930）、《演說者》（1932）、《焦慮的年代》（1947）與《阿基里斯之盾》（1955）；詩作形式多變，題材橫跨個人情感與公共議題。",
      "moves": {
        "light": {
          "name": "Scansion Jab",
          "nameZh": "格律點刺",
          "dmg": 6,
          "range": 102,
          "startup": 0.06,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 72,
          "poem": "A measured beat cuts cleanly through the noise.",
          "poemZh": "沉着一拍，劃破紛亂的回聲。",
          "src": "Poems (1930)"
        },
        "heavy": {
          "name": "Clocktower Bell",
          "nameZh": "鐘樓重音",
          "dmg": 15,
          "range": 126,
          "startup": 0.16,
          "active": 0.11,
          "recovery": 0.24,
          "kb": 228,
          "poem": "One bronze stroke sends the hour ringing outward.",
          "poemZh": "一記青銅重音，將整點震向遠方。",
          "src": "The Orators (1932)"
        },
        "special": {
          "name": "Measured Stasis Wave",
          "nameZh": "均衡靜止波",
          "spType": "piano_stasis_wave",
          "dmg": 11,
          "color": "#9BF6FF",
          "glyph": "律",
          "poem": "The clock holds its breath before the next argument.",
          "poemZh": "下一場辯論開始前，時鐘屏息靜候。",
          "src": "The Age of Anxiety (1947)"
        },
        "special2": {
          "name": "Civic Chorus",
          "nameZh": "公民合唱波",
          "spType": "text_wave",
          "dmg": 12,
          "color": "#E8B85A",
          "glyph": "眾",
          "poem": "Many separate voices gather into one bright impact.",
          "poemZh": "萬千不同聲音，匯成一道明亮衝擊。",
          "src": "The Shield of Achilles (1955)"
        },
        "super": {
          "name": "Age of Anxiety: Frozen Hour",
          "nameZh": "焦慮年代・凝時終章",
          "superType": "chronos_freeze",
          "dmg": 22,
          "color": "#E8B85A",
          "effectDesc": "A clockwork pulse arrests the foe as four radiant stanzas converge.",
          "effectDescZh": "鐘齒脈衝凝住對手，四道發光詩節交錯合擊。",
          "poem": "Even the loudest hour must answer to a quiet mind.",
          "poemZh": "最喧鬧的時刻，也須回應沉靜的心。",
          "src": "The Age of Anxiety (1947)"
        }
      },
      "id": "w_h_auden",
      "homeStage": 30
    }
  );

  STAGES.push(
    {
      "name": "MANCHESTER LANTERN THEATRE",
      "nameZh": "曼徹斯特・紙燈劇場",
      "sky": [
        "#21172C",
        "#613C53",
        "#D38D5A"
      ],
      "accent": "#E8B85A",
      "floorCol": "#55404A",
      "gimmickId": "spotlight",
      "gimmick": "POET'S SPOTLIGHT · 詩人追光 (A roaming spotlight restores a little power and health while fighters stand within it.)",
      "lore": "A theatrical Manchester reading room with velvet curtains, warm lanterns, and an open central stage.",
      "loreZh": "以曼徹斯特文學舞台為靈感的夜間朗讀劇場，天鵝絨幕布、暖色紙燈與中央空曠擂台相映。",
      "id": "carol_ann_duffy_stage",
      "poet": "CAROL ANN DUFFY"
    }
  );
  CHARS.push(
    {
      "name": "DUFFY",
      "fullName": "CAROL ANN DUFFY",
      "nameZh": "卡蘿·安·達菲",
      "country": "SCOTLAND / UNITED KINGDOM",
      "flag": "🇬🇧",
      "years": "1955–",
      "movement": "european",
      "archetype": "MASKED TRICKSTER · 面具幻詩",
      "style": "THEATRE & MIRRORS",
      "topCol": "#472D4B",
      "accentCol": "#E8B85A",
      "pantsCol": "#292734",
      "skin": "#D6A882",
      "hair": "#342C2B",
      "eyeCol": "#352C36",
      "outfit": "academic",
      "hairStyle": "bob",
      "glasses": false,
      "facial": "none",
      "prop": "pen",
      "companion": "cat",
      "pitch": 0.86,
      "stats": [
        3,
        4,
        4,
        5
      ],
      "words": [
        "MASK! 面具",
        "VOICE! 聲線",
        "MIRROR! 鏡像",
        "RAPTURE! 熾愛"
      ],
      "bio": "Scottish poet and playwright who served as UK Poet Laureate from 2009 to 2019. Her collections include Standing Female Nude, The World's Wife, and Rapture.",
      "bioZh": "蘇格蘭詩人與劇作家，2009至2019年出任英國桂冠詩人。作品包括《裸女立像》、《妻子的世界》與《熱戀》，常以戲劇聲線轉換觀看日常與身分。",
      "knowledge": "The World's Wife reimagines stories through the voices of women; Rapture won the T. S. Eliot Prize.",
      "knowledgeZh": "《妻子的世界》以女性聲音重新想像經典故事；《熱戀》獲得 T. S. Eliot 詩歌獎。",
      "moves": {
        "light": {
          "name": "Quick Mask Feint",
          "nameZh": "面具快刺",
          "dmg": 6,
          "range": 102,
          "startup": 0.06,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 72,
          "poem": "A borrowed voice turns the angle of attack.",
          "poemZh": "借來的聲線，扭轉出手的方向。",
          "src": "The World's Wife (1999)"
        },
        "heavy": {
          "name": "Backstage Reversal",
          "nameZh": "幕後翻面重擊",
          "dmg": 14,
          "range": 120,
          "startup": 0.15,
          "active": 0.11,
          "recovery": 0.23,
          "kb": 208,
          "poem": "The stage door swings and every role changes.",
          "poemZh": "側幕門一開，所有角色瞬間互換。",
          "src": "Standing Female Nude (1985)"
        },
        "special": {
          "name": "Mirror Mask Shard",
          "nameZh": "鏡面面具碎光",
          "spType": "mirror_snipe",
          "dmg": 11,
          "color": "#E8B85A",
          "glyph": "鏡",
          "poem": "A bright reflection finds the opening.",
          "poemZh": "一道明亮倒影，準確照見破綻。",
          "src": "The World's Wife (1999)"
        },
        "special2": {
          "name": "Rose Curtain Snare",
          "nameZh": "玫瑰幕布纏縛",
          "spType": "heal_vine",
          "dmg": 10,
          "color": "#C96A82",
          "glyph": "玫",
          "poem": "Red threads bind the space between two breaths.",
          "poemZh": "紅色絲線，纏住兩次呼吸之間。",
          "src": "Rapture (2005)"
        },
        "super": {
          "name": "Theatre of Many Voices",
          "nameZh": "百聲劇場終幕",
          "superType": "iris_bloom",
          "dmg": 22,
          "color": "#E8B85A",
          "effectDesc": "A ring of luminous theatrical petals blooms around the opponent.",
          "effectDescZh": "環形劇場花瓣綻放，從四方包圍對手。",
          "poem": "Every silenced role steps into the light.",
          "poemZh": "每個被噤聲的角色，都走進光裡。",
          "src": "The World's Wife (1999)"
        }
      },
      "id": "carol_ann_duffy",
      "homeStage": 31
    }
  );

  STAGES.push(
    {
      "name": "MARSDEN PENNINE MOOR",
      "nameZh": "馬斯登・奔寧高地",
      "sky": [
        "#263846",
        "#667D83",
        "#C6A982"
      ],
      "accent": "#D9A15B",
      "floorCol": "#51483F",
      "gimmickId": "whitesnow",
      "gimmick": "PENNINE SQUALL · 奔寧風雪 (A brief cold squall periodically crosses the floor; jumping avoids its slow.)",
      "lore": "Open Pennine moorland above Marsden, with dry-stone walls, a distant village, and fast-moving cloud.",
      "loreZh": "馬斯登上方的奔寧荒原，乾石牆、遠方村落與疾行雲層構成開闊的對戰場。",
      "id": "simon_armitage_stage",
      "poet": "SIMON ARMITAGE"
    }
  );
  CHARS.push(
    {
      "name": "ARMITAGE",
      "fullName": "SIMON ARMITAGE",
      "nameZh": "西蒙·阿米蒂奇",
      "country": "ENGLAND",
      "flag": "🇬🇧",
      "years": "1963–",
      "movement": "european",
      "archetype": "MOORLAND STRIKER · 荒原行者",
      "style": "PENNINE WIND & BALLAD",
      "topCol": "#3B5360",
      "accentCol": "#D9A15B",
      "pantsCol": "#30363A",
      "skin": "#D6AA8A",
      "hair": "#3A3430",
      "eyeCol": "#302C27",
      "outfit": "longcoat",
      "hairStyle": "parted",
      "glasses": false,
      "facial": "none",
      "prop": "spade",
      "companion": "none",
      "pitch": 0.92,
      "stats": [
        4,
        3,
        4,
        4
      ],
      "words": [
        "MOOR! 荒原",
        "BALLAD! 歌謠",
        "PATH! 山徑",
        "WIND! 長風"
      ],
      "bio": "English poet, playwright, musician, and novelist from West Yorkshire. Appointed UK Poet Laureate in 2019, he has written more than twenty poetry collections.",
      "bioZh": "英格蘭西約克郡詩人、劇作家、音樂人與小說家，2019年出任英國桂冠詩人，出版逾二十部詩集。",
      "knowledge": "Many poems draw on Marsden and West Yorkshire; he has also translated Sir Gawain and the Green Knight.",
      "knowledgeZh": "不少作品取材於家鄉馬斯登與西約克郡，也曾翻譯《高文爵士與綠騎士》等中古英語作品。",
      "moves": {
        "light": {
          "name": "Pennine Step",
          "nameZh": "奔寧踏步刺",
          "dmg": 6,
          "range": 104,
          "startup": 0.06,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 76,
          "poem": "A footpath narrows to a precise line.",
          "poemZh": "山徑收窄，成為一道俐落直線。",
          "src": "Zoom! (1989)"
        },
        "heavy": {
          "name": "Dry-Stone Breaker",
          "nameZh": "石牆破勢",
          "dmg": 15,
          "range": 126,
          "startup": 0.17,
          "active": 0.11,
          "recovery": 0.25,
          "kb": 226,
          "poem": "A wall of weather gives way at the seam.",
          "poemZh": "風化石牆，沿著接縫轟然崩開。",
          "src": "The Dead Sea Poems (1995)"
        },
        "special": {
          "name": "Moorstone Lob",
          "nameZh": "荒原巨石拋擊",
          "spType": "boulder_arc",
          "dmg": 13,
          "color": "#D9A15B",
          "glyph": "石",
          "poem": "A dark stone follows the curve of the hill.",
          "poemZh": "一塊深色巨石，沿山勢劃弧飛來。",
          "src": "The Unaccompanied (2017)"
        },
        "special2": {
          "name": "Rainline Barrage",
          "nameZh": "山雨連射",
          "spType": "rain_barrage",
          "dmg": 11,
          "color": "#79B9C9",
          "glyph": "雨",
          "poem": "Thin weather gathers into a sudden volley.",
          "poemZh": "細密天候，凝成驟然落下的連擊。",
          "src": "The Dead Sea Poems (1995)"
        },
        "super": {
          "name": "Pennine Whiteout",
          "nameZh": "奔寧白霧暴雪",
          "superType": "worldtree_snow",
          "dmg": 23,
          "color": "#DDEEFF",
          "effectDesc": "A sweeping whiteout surges across the arena in a rising snow arc.",
          "effectDescZh": "雪霧橫掃擂台，化作向上翻湧的白色弧浪。",
          "poem": "The high moor turns distance into force.",
          "poemZh": "高地荒原，將遙遠化為力量。",
          "src": "Walking Home (2012)"
        }
      },
      "id": "simon_armitage",
      "homeStage": 32
    }
  );

  STAGES.push(
    {
      "name": "GLASGOW RAIN-GLASS PASSAGE",
      "nameZh": "格拉斯哥・雨玻璃長廊",
      "sky": [
        "#172C46",
        "#536C83",
        "#C5A678"
      ],
      "accent": "#E9C46A",
      "floorCol": "#484C58",
      "gimmickId": "mirrors",
      "gimmick": "RAIN-GLASS REFLECTIONS · 雨玻璃倒影 (Brief mirror flashes create a momentary deceptive opening.)",
      "lore": "A fictional Glasgow passage of rain-streaked glass, open archways, paper birds, and warm windows.",
      "loreZh": "以格拉斯哥雨夜為靈感的玻璃長廊，水痕倒影、敞開拱門、紙鳥與暖色窗光交錯。",
      "id": "imtiaz_dharker_stage",
      "poet": "IMTIAZ DHARKER"
    }
  );
  CHARS.push(
    {
      "name": "DHARKER",
      "fullName": "IMTIAZ DHARKER",
      "nameZh": "伊姆蒂亞茲·達克爾",
      "country": "PAKISTAN / UNITED KINGDOM",
      "flag": "🇵🇰🇬🇧",
      "years": "1954–",
      "movement": "european",
      "archetype": "WINDOW DANCER · 窗影舞者",
      "style": "BORDERS & PAPER LIGHT",
      "topCol": "#344B63",
      "accentCol": "#E9C46A",
      "pantsCol": "#30323A",
      "skin": "#B97D5B",
      "hair": "#252329",
      "eyeCol": "#241F24",
      "outfit": "shawl",
      "hairStyle": "flowing",
      "glasses": false,
      "facial": "none",
      "prop": "crane",
      "companion": "crane",
      "pitch": 0.96,
      "stats": [
        3,
        4,
        4,
        4
      ],
      "words": [
        "WINDOW! 窗",
        "BORDER! 邊界",
        "WATER! 水",
        "HOME! 家園"
      ],
      "bio": "Pakistani-British poet, artist, and filmmaker. Her work crosses poetry and visual art, and she received the Queen's Gold Medal for English Poetry.",
      "bioZh": "巴基斯坦裔英國詩人、藝術家與影像創作者，作品往返於詩與視覺藝術之間，曾獲英國女王英語詩歌金獎。",
      "knowledge": "Her books include Purdah and Other Poems and The Terrorist at My Table; she has also served as Chancellor of Newcastle University.",
      "knowledgeZh": "作品包括《帷幕及其他詩作》與《坐在我餐桌旁的恐怖分子》，亦曾出任紐卡素大學校監。",
      "moves": {
        "light": {
          "name": "Paper Window Flick",
          "nameZh": "紙窗飛點",
          "dmg": 6,
          "range": 101,
          "startup": 0.05,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 70,
          "poem": "A pane of light opens where the wall was.",
          "poemZh": "牆上原本封閉之處，忽然開出一道光。",
          "src": "Purdah and Other Poems (1989)"
        },
        "heavy": {
          "name": "Threshold Break",
          "nameZh": "門檻穿越重擊",
          "dmg": 14,
          "range": 122,
          "startup": 0.16,
          "active": 0.11,
          "recovery": 0.24,
          "kb": 215,
          "poem": "The crossing becomes a bridge underfoot.",
          "poemZh": "腳下的越界之處，轉瞬化成橋梁。",
          "src": "The Terrorist at My Table (2006)"
        },
        "special": {
          "name": "Folded Crane Volley",
          "nameZh": "摺紙鶴散射",
          "spType": "split_shot",
          "dmg": 11,
          "color": "#E9C46A",
          "glyph": "鶴",
          "poem": "One folded thought opens into several paths.",
          "poemZh": "一個摺起的念頭，展開成數條路徑。",
          "src": "Over the Moon (2014)"
        },
        "special2": {
          "name": "Paper Wall",
          "nameZh": "紙牆封界",
          "spType": "wall_trap",
          "dmg": 9,
          "color": "#B7D7E8",
          "glyph": "窗",
          "poem": "A fragile wall can still change the room.",
          "poemZh": "薄薄一面牆，也足以改變整個房間。",
          "src": "Purdah and Other Poems (1989)"
        },
        "super": {
          "name": "Crane-Shadow Passage",
          "nameZh": "紙鶴影界大迴旋",
          "superType": "crane_origami",
          "dmg": 22,
          "color": "#E9C46A",
          "effectDesc": "Paper cranes sweep across the screen in a branching spiral.",
          "effectDescZh": "紙鶴分岔成旋，從多重方向橫掃全場。",
          "poem": "Every border folds into a door.",
          "poemZh": "每一道邊界，都能摺成一扇門。",
          "src": "The Terrorist at My Table (2006)"
        }
      },
      "id": "imtiaz_dharker",
      "homeStage": 33
    }
  );

  STAGES.push(
    {
      "name": "BRIXTON DUB SOUND YARD",
      "nameZh": "布里克斯頓・Dub 音響庭",
      "sky": [
        "#171421",
        "#4B2930",
        "#BB6D32"
      ],
      "accent": "#E5AF45",
      "floorCol": "#43343A",
      "gimmickId": "jazzbeat",
      "gimmick": "SOUND-SYSTEM BEAT · 音響節拍 (Time attacks to the pulse for a brief damage and meter bonus.)",
      "lore": "A fictional Brixton open-air sound yard with towering speaker stacks, warm bulbs, and a clear dance-floor arena.",
      "loreZh": "虛構的布里克斯頓露天音響庭，巨型喇叭、暖色燈泡與空曠舞池構成節奏擂台。",
      "id": "linton_kwesi_johnson_stage",
      "poet": "LINTON KWESI JOHNSON"
    }
  );
  CHARS.push(
    {
      "name": "LKJ",
      "fullName": "LINTON KWESI JOHNSON",
      "nameZh": "林頓·奎西·約翰遜",
      "country": "JAMAICA / UNITED KINGDOM",
      "flag": "🇯🇲🇬🇧",
      "years": "1952–",
      "movement": "giants",
      "archetype": "DUB RHYTHM STRIKER · Dub 節奏拳",
      "style": "BASSLINE & SPOKEN WORD",
      "topCol": "#333943",
      "accentCol": "#E5AF45",
      "pantsCol": "#262A32",
      "skin": "#7D4A32",
      "hair": "#171519",
      "eyeCol": "#211714",
      "outfit": "blazer",
      "hairStyle": "short",
      "glasses": false,
      "facial": "none",
      "prop": "mic",
      "companion": "none",
      "pitch": 0.84,
      "stats": [
        4,
        4,
        3,
        4
      ],
      "words": [
        "BASS! 低音",
        "DUB! 回聲",
        "VOICE! 聲音",
        "RESIST! 抵抗"
      ],
      "bio": "Jamaican-born, British-based dub poet and activist. His performance poetry places his own verse over dub-reggae rhythms and uses Jamaican patois.",
      "bioZh": "牙買加出生、定居英國的 dub 詩人與社會運動者，常以牙買加克里奧語在 dub-reggae 節奏上演出自己的詩作。",
      "knowledge": "Dread Beat an' Blood appeared in 1975; he became the second living poet published in Penguin Modern Classics in 2002.",
      "knowledgeZh": "《Dread Beat an' Blood》於1975年出版；2002年，他成為第二位生前即收入 Penguin Modern Classics 的詩人。",
      "moves": {
        "light": {
          "name": "Offbeat Mic Jab",
          "nameZh": "反拍麥克風刺",
          "dmg": 6,
          "range": 104,
          "startup": 0.05,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 76,
          "poem": "A sharp consonant lands between the beats.",
          "poemZh": "一枚清脆子音，落在節拍縫隙。",
          "src": "Dread Beat an' Blood (1975)"
        },
        "heavy": {
          "name": "Sound-System Drop",
          "nameZh": "音響低頻重落",
          "dmg": 15,
          "range": 126,
          "startup": 0.17,
          "active": 0.12,
          "recovery": 0.25,
          "kb": 230,
          "poem": "The low end shakes the ground into rhythm.",
          "poemZh": "低音震動大地，逼出新的韻律。",
          "src": "Inglan Is a Bitch (1980)"
        },
        "special": {
          "name": "Dub Echo Wave",
          "nameZh": "Dub 回聲波",
          "spType": "text_wave",
          "dmg": 12,
          "color": "#E5AF45",
          "glyph": "Dub",
          "poem": "A voice returns with a stronger pulse.",
          "poemZh": "聲音折返，帶著更強的脈搏。",
          "src": "Tings an' Times (1991)"
        },
        "special2": {
          "name": "Bassline Rush",
          "nameZh": "低音疾衝",
          "spType": "rage_dash",
          "dmg": 13,
          "color": "#C74435",
          "glyph": "音",
          "poem": "The rhythm advances in a red-gold rush.",
          "poemZh": "紅金節奏，向前疾行不止。",
          "src": "Dread Beat an' Blood (1975)"
        },
        "super": {
          "name": "Dub-Rhythm Soundclash",
          "nameZh": "Dub 節奏聲音對決",
          "superType": "sonic_howl",
          "dmg": 23,
          "color": "#E5AF45",
          "effectDesc": "A huge concentric sound blast surges through the arena.",
          "effectDescZh": "巨型同心聲浪層層推進，席捲整座擂台。",
          "poem": "The whole street answers back in rhythm.",
          "poemZh": "整條街道，都以節拍回應。",
          "src": "Tings an' Times (1991)"
        }
      },
      "id": "linton_kwesi_johnson",
      "homeStage": 34
    }
  );

  STAGES.push(
    {
      "name": "CIVIC FORUM OF REFLECTIONS",
      "nameZh": "映照公民論壇",
      "sky": [
        "#182235",
        "#48556A",
        "#B87564"
      ],
      "accent": "#E65C4F",
      "floorCol": "#4E5057",
      "gimmickId": "echo",
      "gimmick": "ECHOING TESTIMONY · 回聲見證 (A periodic echo pulse briefly rewards attentive timing.)",
      "lore": "A fictional civic forum with reflective glass, open seating, and shifting bands of light across the floor.",
      "loreZh": "虛構的公共論壇以反光玻璃、開放座席與移動光帶構成，讓觀者與發言者彼此映照。",
      "id": "claudia_rankine_stage",
      "poet": "CLAUDIA RANKINE"
    }
  );
  CHARS.push(
    {
      "name": "RANKINE",
      "fullName": "CLAUDIA RANKINE",
      "nameZh": "克勞蒂亞·蘭金",
      "country": "JAMAICA / USA",
      "flag": "🇯🇲🇺🇸",
      "years": "1963–",
      "movement": "vanguard",
      "archetype": "CIVIC COUNTER · 公民反制",
      "style": "LYRIC & PUBLIC SPACE",
      "topCol": "#35445B",
      "accentCol": "#E65C4F",
      "pantsCol": "#292D37",
      "skin": "#87573F",
      "hair": "#17161A",
      "eyeCol": "#211A17",
      "outfit": "academic",
      "hairStyle": "short",
      "glasses": false,
      "facial": "none",
      "prop": "typewriter",
      "companion": "none",
      "pitch": 0.94,
      "stats": [
        3,
        4,
        5,
        4
      ],
      "words": [
        "CITIZEN! 公民",
        "NOTICE! 察覺",
        "BREATH! 呼吸",
        "WITNESS! 見證"
      ],
      "bio": "Jamaican-American poet, essayist, and playwright. Her hybrid works examine race, language, and everyday civic experience; Citizen: An American Lyric was widely recognized.",
      "bioZh": "牙買加裔美國詩人、散文家與劇作家，跨文類作品探問種族、語言與日常公民經驗；《公民：一首美國抒情詩》獲廣泛肯定。",
      "knowledge": "Citizen: An American Lyric received multiple major poetry and criticism awards, including the National Book Critics Circle Award in Poetry.",
      "knowledgeZh": "《公民：一首美國抒情詩》獲多項詩歌與評論大獎，包括美國國家書評人協會詩歌獎。",
      "moves": {
        "light": {
          "name": "Margin Tap",
          "nameZh": "頁邊輕點",
          "dmg": 5,
          "range": 101,
          "startup": 0.05,
          "active": 0.08,
          "recovery": 0.11,
          "kb": 62,
          "poem": "A small mark changes the meaning of the page.",
          "poemZh": "一枚細小記號，改變整頁的意義。",
          "src": "Citizen: An American Lyric (2014)"
        },
        "heavy": {
          "name": "Public Record Slam",
          "nameZh": "公共紀錄重擊",
          "dmg": 15,
          "range": 124,
          "startup": 0.16,
          "active": 0.11,
          "recovery": 0.24,
          "kb": 222,
          "poem": "The record opens, and silence loses ground.",
          "poemZh": "紀錄攤開，沉默無處退讓。",
          "src": "Don't Let Me Be Lonely (2004)"
        },
        "special": {
          "name": "Interrupted Line",
          "nameZh": "斷句穿透波",
          "spType": "mirror_snipe",
          "dmg": 11,
          "color": "#E65C4F",
          "glyph": "線",
          "poem": "A broken sentence finds its target.",
          "poemZh": "一句斷裂的話，仍然找到目標。",
          "src": "Citizen: An American Lyric (2014)"
        },
        "special2": {
          "name": "Witness Text Wave",
          "nameZh": "見證文字衝擊",
          "spType": "fast_proj",
          "dmg": 12,
          "color": "#F1D2B0",
          "glyph": "證",
          "poem": "Attention moves faster than denial.",
          "poemZh": "凝視，比否認更快抵達。",
          "src": "Just Us (2020)"
        },
        "super": {
          "name": "Citizen's Open Forum",
          "nameZh": "公民開放論壇",
          "superType": "stele_fortress",
          "dmg": 22,
          "color": "#E65C4F",
          "effectDesc": "Four bright columns of public testimony close in from both sides.",
          "effectDescZh": "四道公共見證之柱由兩側合圍，封鎖退路。",
          "poem": "To be seen is to alter the room.",
          "poemZh": "被看見，本身就改變了整個空間。",
          "src": "Citizen: An American Lyric (2014)"
        }
      },
      "id": "claudia_rankine",
      "homeStage": 35
    }
  );

  STAGES.push(
    {
      "name": "DEEP-SKY OBSERVATORY",
      "nameZh": "深空星象台",
      "sky": [
        "#080F2B",
        "#26395C",
        "#7B7182"
      ],
      "accent": "#D8B66A",
      "floorCol": "#343A4D",
      "gimmickId": "sunstone",
      "gimmick": "ORBITAL ALIGNMENT · 星軌對位 (A repeating celestial phase briefly strengthens special attacks.)",
      "lore": "A fictional mountain observatory beneath a deep star field, with a large telescope and a clean, open platform.",
      "loreZh": "虛構的高山深空觀測站，巨型望遠鏡直指星野，中央平台保持清晰開闊。",
      "id": "tracy_k_smith_stage",
      "poet": "TRACY K. SMITH"
    }
  );
  CHARS.push(
    {
      "name": "TRACY K. SMITH",
      "fullName": "TRACY K. SMITH",
      "nameZh": "崔西·K·史密斯",
      "country": "USA",
      "flag": "🇺🇸",
      "years": "1972–",
      "movement": "vanguard",
      "archetype": "COSMIC ZONER · 星際控場",
      "style": "DEEP SPACE & MEMORY",
      "topCol": "#2C3B63",
      "accentCol": "#D8B66A",
      "pantsCol": "#252D46",
      "skin": "#9A684E",
      "hair": "#17151A",
      "eyeCol": "#201917",
      "outfit": "academic",
      "hairStyle": "bun",
      "glasses": false,
      "facial": "none",
      "prop": "planet",
      "companion": "butterfly",
      "pitch": 0.91,
      "stats": [
        3,
        3,
        5,
        5
      ],
      "words": [
        "ORBIT! 軌道",
        "LIGHT! 星光",
        "MEMORY! 記憶",
        "MARS! 火星"
      ],
      "bio": "American poet and educator who served as the 22nd US Poet Laureate from 2017 to 2019. Her collection Life on Mars won the 2011 Pulitzer Prize for Poetry.",
      "bioZh": "美國詩人與教育者，2017至2019年出任第22任美國桂冠詩人。詩集《火星上的生命》獲2011年普立茲詩歌獎。",
      "knowledge": "Life on Mars combines cosmic imagery with family memory; Ordinary Light is her memoir.",
      "knowledgeZh": "《火星上的生命》把宇宙意象與家庭記憶交疊；《平凡之光》則為其回憶錄。",
      "moves": {
        "light": {
          "name": "Orbiting Quill",
          "nameZh": "軌道羽筆",
          "dmg": 6,
          "range": 103,
          "startup": 0.06,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 72,
          "poem": "A small bright body crosses the page.",
          "poemZh": "一顆微亮星體，越過無垠頁面。",
          "src": "Life on Mars (2011)"
        },
        "heavy": {
          "name": "Red Planet Impact",
          "nameZh": "紅星墜擊",
          "dmg": 15,
          "range": 126,
          "startup": 0.17,
          "active": 0.11,
          "recovery": 0.25,
          "kb": 228,
          "poem": "The distant world arrives with sudden weight.",
          "poemZh": "遙遠世界，帶著驟然重量降臨。",
          "src": "Life on Mars (2011)"
        },
        "special": {
          "name": "Orbit Spiral",
          "nameZh": "星軌螺旋",
          "spType": "spiral_orbit",
          "dmg": 12,
          "color": "#D8B66A",
          "glyph": "星",
          "poem": "Memory circles back in a widening orbit.",
          "poemZh": "記憶折返，繞成逐漸擴大的星軌。",
          "src": "Wade in the Water (2018)"
        },
        "special2": {
          "name": "Meteor Split",
          "nameZh": "隕星分光",
          "spType": "split_shot",
          "dmg": 11,
          "color": "#9BC9E8",
          "glyph": "隕",
          "poem": "One streak divides into a field of sparks.",
          "poemZh": "一道流光，分裂成滿場火花。",
          "src": "Life on Mars (2011)"
        },
        "super": {
          "name": "Europa Meteor Chorus",
          "nameZh": "木衛二流星合唱",
          "superType": "europa_meteor",
          "dmg": 23,
          "color": "#D8B66A",
          "effectDesc": "A constellation of bright meteors falls in a sweeping cosmic arc.",
          "effectDescZh": "一簇流星排成宇宙弧線，橫越整座擂台。",
          "poem": "The night expands to hold what we remember.",
          "poemZh": "夜空擴張，容納我們仍記得的一切。",
          "src": "Life on Mars (2011)"
        }
      },
      "id": "tracy_k_smith",
      "homeStage": 36
    }
  );

  STAGES.push(
    {
      "name": "MISSISSIPPI MEMORY LEVEE",
      "nameZh": "密西西比・記憶堤岸",
      "sky": [
        "#1C2938",
        "#5C6472",
        "#B4775D"
      ],
      "accent": "#D5B27A",
      "floorCol": "#55473F",
      "gimmickId": "tide",
      "gimmick": "RIVER MEMORY SURGE · 河潮記憶 (A periodic river surge sweeps across the ground; jump to evade.)",
      "lore": "A fictional Mississippi levee at dusk, with a wide river, layered clouds, and small lights along the far bank.",
      "loreZh": "黃昏密西西比河堤的想像場景，寬闊河面、層疊雲影與遠岸微燈映照歷史記憶。",
      "id": "natasha_trethewey_stage",
      "poet": "NATASHA TRETHEWEY"
    }
  );
  CHARS.push(
    {
      "name": "TRETHEWEY",
      "fullName": "NATASHA TRETHEWEY",
      "nameZh": "娜塔莎·特雷瑟韋",
      "country": "USA",
      "flag": "🇺🇸",
      "years": "1966–",
      "movement": "giants",
      "archetype": "MEMORY COUNTER · 記憶反擊",
      "style": "RIVER & ARCHIVE",
      "topCol": "#5B3545",
      "accentCol": "#D5B27A",
      "pantsCol": "#34313B",
      "skin": "#A36D51",
      "hair": "#201B1C",
      "eyeCol": "#231A17",
      "outfit": "longcoat",
      "hairStyle": "bun",
      "glasses": false,
      "facial": "none",
      "prop": "stele",
      "companion": "none",
      "pitch": 0.93,
      "stats": [
        4,
        3,
        4,
        5
      ],
      "words": [
        "ARCHIVE! 檔案",
        "RIVER! 河流",
        "NATIVE! 故土",
        "GUARD! 守望"
      ],
      "bio": "American poet who served as US Poet Laureate from 2012 to 2014. Her collection Native Guard won the 2007 Pulitzer Prize in Poetry.",
      "bioZh": "美國詩人，2012至2014年出任美國桂冠詩人。詩集《故土守衛》獲2007年普立茲詩歌獎。",
      "knowledge": "Native Guard explores memory and history, including the story of Black Union soldiers who guarded Confederate prisoners at Ship Island.",
      "knowledgeZh": "《故土守衛》以記憶與歷史為核心，其中書寫曾在希普島看守南方邦聯戰俘的黑人聯邦士兵。",
      "moves": {
        "light": {
          "name": "Archive Note",
          "nameZh": "檔案短箋",
          "dmg": 6,
          "range": 102,
          "startup": 0.06,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 72,
          "poem": "A careful note outlasts the passing current.",
          "poemZh": "一筆謹慎記錄，留過匆匆水流。",
          "src": "Native Guard (2006)"
        },
        "heavy": {
          "name": "Riverbank Guard",
          "nameZh": "河岸守衛重擊",
          "dmg": 15,
          "range": 125,
          "startup": 0.17,
          "active": 0.12,
          "recovery": 0.25,
          "kb": 226,
          "poem": "The bank holds firm against a rising tide.",
          "poemZh": "河岸站穩，迎住不斷上漲的潮水。",
          "src": "Native Guard (2006)"
        },
        "special": {
          "name": "Delta Ground Rise",
          "nameZh": "三角洲地脈升起",
          "spType": "ground_eruption",
          "dmg": 12,
          "color": "#C78C5A",
          "glyph": "土",
          "poem": "Buried names rise through the river clay.",
          "poemZh": "埋藏的名字，穿過河泥重新升起。",
          "src": "Bellocq's Ophelia (2002)"
        },
        "special2": {
          "name": "Layered Map Shot",
          "nameZh": "疊層地圖飛箋",
          "spType": "fast_proj",
          "dmg": 11,
          "color": "#D5B27A",
          "glyph": "圖",
          "poem": "A folded map releases its hidden route.",
          "poemZh": "摺疊地圖，放出藏起來的路線。",
          "src": "Monument (2018)"
        },
        "super": {
          "name": "Native Guard Riverwall",
          "nameZh": "故土守衛・河潮石碑陣",
          "superType": "stele_fortress",
          "dmg": 23,
          "color": "#D5B27A",
          "effectDesc": "A formation of memorial stones closes around a rushing river surge.",
          "effectDescZh": "紀念石碑列陣合圍，河潮隨後奔湧而至。",
          "poem": "The past stands watch beside the living.",
          "poemZh": "往昔守在身旁，與此刻一同前行。",
          "src": "Native Guard (2006)"
        }
      },
      "id": "natasha_trethewey",
      "homeStage": 37
    }
  );

  STAGES.push(
    {
      "name": "IKERE-EKITI OPEN-AIR MARKET",
      "nameZh": "伊凱雷-埃基蒂・露天市集",
      "sky": [
        "#293D2A",
        "#65804A",
        "#D5A74D"
      ],
      "accent": "#E1B75A",
      "floorCol": "#62503A",
      "gimmickId": "roots",
      "gimmick": "MARKET ROOTS · 市集根脈 (Well-timed guards send a small counter-shock through the ground.)",
      "lore": "A respectful fictional open-air market theatre with woven canopies, produce baskets, and a broad central floor.",
      "loreZh": "以尼日利亞露天市集為靈感的想像舞台，編織遮棚、果籃與寬闊中央場地相映。",
      "id": "niyi_osundare_stage",
      "poet": "NIYI OSUNDARE"
    }
  );
  CHARS.push(
    {
      "name": "OSUNDARE",
      "fullName": "NIYI OSUNDARE",
      "nameZh": "尼伊·奧松達雷",
      "country": "NIGERIA",
      "flag": "🇳🇬",
      "years": "1947–",
      "movement": "giants",
      "archetype": "EARTH RHYTHM BRAWLER · 大地節拍",
      "style": "YORUBA ORALITY & ECOLOGY",
      "topCol": "#46603B",
      "accentCol": "#E1B75A",
      "pantsCol": "#3B3A32",
      "skin": "#81543B",
      "hair": "#1D1917",
      "eyeCol": "#251B15",
      "outfit": "longcoat",
      "hairStyle": "short",
      "glasses": false,
      "facial": "none",
      "prop": "wheat",
      "companion": "bees",
      "pitch": 0.88,
      "stats": [
        5,
        3,
        4,
        4
      ],
      "words": [
        "EARTH! 大地",
        "MARKET! 市集",
        "VOICE! 歌聲",
        "SEED! 種子"
      ],
      "bio": "Nigerian poet, dramatist, linguist, and literary critic born in Ikere-Ekiti. His poetry draws on Yoruba oral tradition and engages with world literary traditions.",
      "bioZh": "尼日利亞詩人、劇作家、語言學家與文學評論家，生於伊凱雷-埃基蒂。其詩作吸收約魯巴口述傳統，並與世界多種文學交會。",
      "knowledge": "His books include Songs of the Marketplace and The Eye of the Earth; his work has also addressed environmental concerns.",
      "knowledgeZh": "作品包括《市集之歌》與《大地之眼》，亦長期關注環境與社會議題。",
      "moves": {
        "light": {
          "name": "Market Drum Tap",
          "nameZh": "市集鼓點",
          "dmg": 6,
          "range": 103,
          "startup": 0.06,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 74,
          "poem": "A seed of sound travels from hand to hand.",
          "poemZh": "一粒聲音種子，在人群之間傳遞。",
          "src": "Songs of the Marketplace (1983)"
        },
        "heavy": {
          "name": "Earth-Song Stomp",
          "nameZh": "大地之歌踏擊",
          "dmg": 15,
          "range": 126,
          "startup": 0.17,
          "active": 0.12,
          "recovery": 0.25,
          "kb": 230,
          "poem": "The ground answers with a deep, steady pulse.",
          "poemZh": "大地回以深沉而穩定的脈搏。",
          "src": "The Eye of the Earth (1986)"
        },
        "special": {
          "name": "Rainmarket Chorus",
          "nameZh": "雨市合唱",
          "spType": "rain_barrage",
          "dmg": 12,
          "color": "#7BBE84",
          "glyph": "雨",
          "poem": "Green notes fall in a quick communal rhythm.",
          "poemZh": "翠綠音符落下，加入眾人的急拍。",
          "src": "The Eye of the Earth (1986)"
        },
        "special2": {
          "name": "Rootbreak Column",
          "nameZh": "破土根柱",
          "spType": "ground_eruption",
          "dmg": 12,
          "color": "#A16F45",
          "glyph": "根",
          "poem": "A buried root lifts the weight of the road.",
          "poemZh": "深埋的根，托起整條道路的重量。",
          "src": "City without People (2011)"
        },
        "super": {
          "name": "Feathered Earth Dawn",
          "nameZh": "羽翼大地黎明",
          "superType": "feathered_hope_barrage",
          "dmg": 22,
          "color": "#E1B75A",
          "effectDesc": "A flock of luminous wing-shaped projectiles rises through a golden dawn.",
          "effectDescZh": "羽翼形光彈穿過金色黎明，連續升空追擊。",
          "poem": "The morning belongs to every living voice.",
          "poemZh": "清晨屬於每一個仍在歌唱的生命。",
          "src": "The Eye of the Earth (1986)"
        }
      },
      "id": "niyi_osundare",
      "homeStage": 38
    }
  );

  STAGES.push(
    {
      "name": "KINGSTON HARBOR POETRY YARD",
      "nameZh": "金斯頓港・詩歌庭院",
      "sky": [
        "#14243A",
        "#385C68",
        "#D18B47"
      ],
      "accent": "#E6AE4B",
      "floorCol": "#51453F",
      "gimmickId": "jazzbeat",
      "gimmick": "HARBOR RHYTHM · 港灣節拍 (Timed attacks on the beat briefly gain damage and meter.)",
      "lore": "A fictional Kingston harbor poetry yard at sunset, with moored boats, speaker stacks, and open water beyond.",
      "loreZh": "夕陽下的金斯頓港詩歌庭院，繫泊小船、音響塔與遠方海面構成開放舞台。",
      "id": "kwame_dawes_stage",
      "poet": "KWAME DAWES"
    }
  );
  CHARS.push(
    {
      "name": "DAWES",
      "fullName": "KWAME DAWES",
      "nameZh": "克瓦米·道斯",
      "country": "GHANA / JAMAICA",
      "flag": "🇬🇭🇯🇲",
      "years": "1962–",
      "movement": "giants",
      "archetype": "CARIBBEAN RHYTHM · 加勒比節奏",
      "style": "MUSIC, MEMORY & MIGRATION",
      "topCol": "#293D5A",
      "accentCol": "#E6AE4B",
      "pantsCol": "#26303C",
      "skin": "#81543B",
      "hair": "#191719",
      "eyeCol": "#221A16",
      "outfit": "blazer",
      "hairStyle": "short",
      "glasses": false,
      "facial": "none",
      "prop": "sax",
      "companion": "bird",
      "pitch": 0.89,
      "stats": [
        4,
        4,
        4,
        4
      ],
      "words": [
        "RHYTHM! 節奏",
        "ISLAND! 島嶼",
        "MEMORY! 記憶",
        "HOPE! 希望"
      ],
      "bio": "Ghanaian poet, academic, critic, actor, and musician. He directs the African Poetry Book Fund and was announced as Jamaica's Poet Laureate in 2024.",
      "bioZh": "迦納詩人、學者、評論家、演員與音樂人，主持非洲詩歌基金，並於2024年獲任牙買加桂冠詩人。",
      "knowledge": "Dawes has published more than thirty poetry books and works across poetry, fiction, essays, and criticism.",
      "knowledgeZh": "道斯出版逾三十部詩集，創作亦涵蓋小說、散文與文學評論。",
      "moves": {
        "light": {
          "name": "Island Syncopation",
          "nameZh": "島嶼切分拍",
          "dmg": 6,
          "range": 103,
          "startup": 0.05,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 74,
          "poem": "A quick offbeat turns the current sideways.",
          "poemZh": "一記切分拍，讓潮流突然轉向。",
          "src": "Womb (2005)"
        },
        "heavy": {
          "name": "Harbor Drum Slam",
          "nameZh": "港灣鼓震",
          "dmg": 15,
          "range": 124,
          "startup": 0.16,
          "active": 0.12,
          "recovery": 0.25,
          "kb": 228,
          "poem": "The harbor answers with a low red thunder.",
          "poemZh": "港灣回響，低沉如赤色雷聲。",
          "src": "Hope's Hospice (2005)"
        },
        "special": {
          "name": "Homing Bird Verse",
          "nameZh": "歸航鳥句",
          "spType": "homing_flock",
          "dmg": 12,
          "color": "#E6AE4B",
          "glyph": "鳥",
          "poem": "A bright-winged thought finds its way home.",
          "poemZh": "一念生出明亮羽翼，循路歸返。",
          "src": "African Poetry Book Series"
        },
        "special2": {
          "name": "Dubbed Refrain",
          "nameZh": "回聲副歌",
          "spType": "boomerang",
          "dmg": 11,
          "color": "#67C2BD",
          "glyph": "潮",
          "poem": "The refrain returns carrying another voice.",
          "poemZh": "副歌折返，帶回另一個人的聲音。",
          "src": "Womb (2005)"
        },
        "super": {
          "name": "Caribbean Maelstrom",
          "nameZh": "加勒比記憶渦流",
          "superType": "caribbean_maelstrom",
          "dmg": 23,
          "color": "#67C2BD",
          "effectDesc": "A spiraling island current pulls the opponent into a rising wave.",
          "effectDescZh": "島嶼渦潮旋轉牽引，將對手捲入上升浪頭。",
          "poem": "Across the water, many histories beat as one.",
          "poemZh": "越過海水，無數歷史同時搏動。",
          "src": "Womb (2005)"
        }
      },
      "id": "kwame_dawes",
      "homeStage": 39
    }
  );

  STAGES.push(
    {
      "name": "LONDON WINDOW-LIGHT READING ROOM",
      "nameZh": "倫敦窗燈朗讀室",
      "sky": [
        "#161C32",
        "#3B4762",
        "#B78362"
      ],
      "accent": "#E8B875",
      "floorCol": "#44414D",
      "gimmickId": "echo",
      "gimmick": "WINDOW-LIGHT ECHO · 窗燈回聲 (A soft pulse periodically rewards well-timed movement.)",
      "lore": "A fictional London reading room with glowing windows, quiet bookshelves, lantern light, and a wide central floor.",
      "loreZh": "虛構的倫敦夜間朗讀室，窗格燈火、書架與紙燈營造安靜而開闊的對戰空間。",
      "id": "warsan_shire_stage",
      "poet": "WARSAN SHIRE"
    }
  );
  CHARS.push(
    {
      "name": "SHIRE",
      "fullName": "WARSAN SHIRE",
      "nameZh": "瓦桑·希爾",
      "country": "SOMALI HERITAGE / UNITED KINGDOM",
      "flag": "🇸🇴🇬🇧",
      "years": "1988–",
      "movement": "vanguard",
      "archetype": "LANTERN PHANTOM · 燈影行者",
      "style": "HOME, LANGUAGE & BELONGING",
      "topCol": "#394C64",
      "accentCol": "#E8B875",
      "pantsCol": "#2F3440",
      "skin": "#85583F",
      "hair": "#20191A",
      "eyeCol": "#251C18",
      "outfit": "shawl",
      "hairStyle": "flowing",
      "glasses": false,
      "facial": "none",
      "prop": "lantern",
      "companion": "none",
      "pitch": 0.92,
      "stats": [
        3,
        4,
        4,
        5
      ],
      "words": [
        "HOME! 家",
        "LANTERN! 燈",
        "VOICE! 聲音",
        "BELONG! 歸屬"
      ],
      "bio": "British writer, poet, editor, and teacher born to Somali parents in Kenya. She received the inaugural Brunel University African Poetry Prize in 2013.",
      "bioZh": "英國作家、詩人、編輯與教師，父母為索馬里人，出生於肯亞。2013年獲首屆布魯內爾大學非洲詩歌獎。",
      "knowledge": "Her collections include Teaching My Mother How to Give Birth and Bless the Daughter Raised by a Voice in Her Head.",
      "knowledgeZh": "作品包括《教母親如何生產》與《祝福由腦中聲音養大的女兒》。",
      "moves": {
        "light": {
          "name": "Lantern Glint",
          "nameZh": "燈芯微閃",
          "dmg": 5,
          "range": 101,
          "startup": 0.05,
          "active": 0.08,
          "recovery": 0.11,
          "kb": 64,
          "poem": "A small light crosses the longest distance.",
          "poemZh": "一點微光，越過最漫長的距離。",
          "src": "Teaching My Mother How to Give Birth (2011)"
        },
        "heavy": {
          "name": "Threshold Passage",
          "nameZh": "歸家門檻重擊",
          "dmg": 14,
          "range": 122,
          "startup": 0.15,
          "active": 0.11,
          "recovery": 0.23,
          "kb": 214,
          "poem": "A doorway holds its ground against the storm.",
          "poemZh": "一道門，在風暴面前依然站穩。",
          "src": "Bless the Daughter Raised by a Voice in Her Head (2022)"
        },
        "special": {
          "name": "Lantern Text Wave",
          "nameZh": "燈語回聲波",
          "spType": "text_wave",
          "dmg": 11,
          "color": "#E8B875",
          "glyph": "燈",
          "poem": "A carried voice travels farther than the flame.",
          "poemZh": "被攜帶的聲音，走得比火光更遠。",
          "src": "Teaching My Mother How to Give Birth (2011)"
        },
        "special2": {
          "name": "Memory-Step Feint",
          "nameZh": "記憶瞬步",
          "spType": "teleport_strike",
          "dmg": 12,
          "color": "#92B9D2",
          "glyph": "步",
          "poem": "The remembered path appears beneath the feet.",
          "poemZh": "記憶中的路，忽然出現在腳下。",
          "src": "Bless the Daughter Raised by a Voice in Her Head (2022)"
        },
        "super": {
          "name": "Twin Lantern Suns",
          "nameZh": "雙燈日輪",
          "superType": "twin_suns",
          "dmg": 22,
          "color": "#E8B875",
          "effectDesc": "Two radiant lantern-suns cross the arena and converge in a bright pulse.",
          "effectDescZh": "兩輪燈日交錯越過擂台，於中央匯成強光脈衝。",
          "poem": "A home can be carried in more than one light.",
          "poemZh": "家園，可以由不止一道光攜帶。",
          "src": "Bless the Daughter Raised by a Voice in Her Head (2022)"
        }
      },
      "id": "warsan_shire",
      "homeStage": 40
    }
  );

  STAGES.push(
    {
      "name": "CHENNAI MONSOON SHORE",
      "nameZh": "清奈季風海岸",
      "sky": [
        "#183148",
        "#4F7C8A",
        "#D49B5C"
      ],
      "accent": "#E3B858",
      "floorCol": "#55504A",
      "gimmickId": "lotusmonsoon",
      "gimmick": "MONSOON RHYTHM · 季風節拍 (A rotating rain pulse briefly changes the pace of the arena.)",
      "lore": "A fictional Chennai shoreline in monsoon light, with wet stone, distant palms, and an unobstructed fighting floor.",
      "loreZh": "季風光線下的清奈海岸想像場景，濕潤石岸、遠方棕櫚與清晰擂台相映。",
      "id": "tishani_doshi_stage",
      "poet": "TISHANI DOSHI"
    }
  );
  CHARS.push(
    {
      "name": "DOSHI",
      "fullName": "TISHANI DOSHI",
      "nameZh": "蒂沙尼·多希",
      "country": "INDIA",
      "flag": "🇮🇳",
      "years": "1975–",
      "movement": "vanguard",
      "archetype": "COASTAL DANCER · 海岸舞者",
      "style": "DANCE, BODY & SHORELINE",
      "topCol": "#35506A",
      "accentCol": "#E3B858",
      "pantsCol": "#2D3441",
      "skin": "#B77D5B",
      "hair": "#20191A",
      "eyeCol": "#251C18",
      "outfit": "shawl",
      "hairStyle": "bun",
      "glasses": false,
      "facial": "none",
      "prop": "origami",
      "companion": "crane",
      "pitch": 1.02,
      "stats": [
        3,
        5,
        4,
        4
      ],
      "words": [
        "DANCE! 舞步",
        "BODY! 身體",
        "SHORE! 海岸",
        "TIDE! 潮汐"
      ],
      "bio": "Indian poet, journalist, and dancer based in Chennai. Her first collection, Countries of the Body, won the Forward Prize for Best First Collection in 2006.",
      "bioZh": "定居清奈的印度詩人、記者與舞者。首部詩集《身體的國度》於2006年獲 Forward 最佳首作詩集獎。",
      "knowledge": "A God at the Door was shortlisted for the 2021 Forward Prize for Best Collection; Doshi is also a Fellow of the Royal Society of Literature.",
      "knowledgeZh": "《門口有一位神》入圍2021年 Forward 最佳詩集獎；多希亦為英國皇家文學學會院士。",
      "moves": {
        "light": {
          "name": "Tidal Dance Step",
          "nameZh": "潮汐舞步",
          "dmg": 5,
          "range": 104,
          "startup": 0.05,
          "active": 0.08,
          "recovery": 0.11,
          "kb": 62,
          "poem": "A turning heel leaves a bright line on the sand.",
          "poemZh": "旋身足跟，在沙上留下明亮弧線。",
          "src": "Countries of the Body (2006)"
        },
        "heavy": {
          "name": "Monsoon Arc Kick",
          "nameZh": "季風弧踢",
          "dmg": 14,
          "range": 125,
          "startup": 0.14,
          "active": 0.11,
          "recovery": 0.22,
          "kb": 208,
          "poem": "The shoreline bends beneath a sweeping step.",
          "poemZh": "一記橫掃舞步，令海岸線隨之彎曲。",
          "src": "A God at the Door (2021)"
        },
        "special": {
          "name": "Saffron Dance Step",
          "nameZh": "藏紅花瞬步",
          "spType": "teleport_strike",
          "dmg": 13,
          "color": "#E3B858",
          "glyph": "舞",
          "poem": "Three quick turns gather the force of the tide.",
          "poemZh": "三次迅速旋身，聚起潮汐的力量。",
          "src": "Countries of the Body (2006)"
        },
        "special2": {
          "name": "Paper Crane Drift",
          "nameZh": "紙鶴逐風",
          "spType": "homing_flock",
          "dmg": 11,
          "color": "#8FC5D1",
          "glyph": "鶴",
          "poem": "A flock of folded wings follows the wind.",
          "poemZh": "一群摺起的羽翼，追隨海風而來。",
          "src": "A God at the Door (2021)"
        },
        "super": {
          "name": "Phoenix Coastline Dive",
          "nameZh": "鳳鳥海岸俯衝",
          "superType": "phoenix_dive",
          "dmg": 23,
          "color": "#E3B858",
          "effectDesc": "A radiant aerial dive sweeps down in a broad arc of gold and sea-blue.",
          "effectDescZh": "金與海藍交織成寬闊弧線，自空中俯衝席捲。",
          "poem": "The body becomes a compass for the moving shore.",
          "poemZh": "身體化作羅盤，指向移動的海岸。",
          "src": "A God at the Door (2021)"
        }
      },
      "id": "tishani_doshi",
      "homeStage": 41
    }
  );

  STAGES.push(
    {
      "name": "PHILADELPHIA MAP ROOM",
      "nameZh": "費城・地圖閱覽室",
      "sky": [
        "#18252D",
        "#52655B",
        "#B59360"
      ],
      "accent": "#D4B777",
      "floorCol": "#4B4A42",
      "gimmickId": "mirrors",
      "gimmick": "TRANSLATOR'S REFLECTION · 譯者映照 (A brief mirror flash reveals an opening in the exchange.)",
      "lore": "A fictional map room with layered atlases, olive-green lamps, and a broad central floor for a duel.",
      "loreZh": "虛構的地圖閱覽室裡，層疊圖冊與橄欖綠燈光環繞中央擂台。",
      "id": "fady_joudah_stage",
      "poet": "FADY JOUDAH"
    }
  );
  CHARS.push(
    {
      "name": "JOUDAH",
      "fullName": "FADY JOUDAH",
      "nameZh": "法迪·朱達",
      "country": "PALESTINE / USA",
      "flag": "🇵🇸🇺🇸",
      "years": "1971–",
      "movement": "vanguard",
      "archetype": "TRANSLATOR'S GUARD · 譯者守勢",
      "style": "MIGRATION & MEDICINE",
      "topCol": "#3D5547",
      "accentCol": "#D4B777",
      "pantsCol": "#303833",
      "skin": "#B98261",
      "hair": "#2A2725",
      "eyeCol": "#281F19",
      "outfit": "longcoat",
      "hairStyle": "short",
      "glasses": false,
      "facial": "none",
      "prop": "olive",
      "companion": "none",
      "pitch": 0.87,
      "stats": [
        3,
        3,
        5,
        5
      ],
      "words": [
        "TRANSLATE! 翻譯",
        "OLIVE! 橄欖",
        "CARE! 守護",
        "EARTH! 大地"
      ],
      "bio": "Palestinian-American poet, translator, and physician. His debut collection The Earth in the Attic won the Yale Series of Younger Poets award.",
      "bioZh": "巴勒斯坦裔美國詩人、翻譯家與醫師。首部詩集《閣樓裡的大地》獲耶魯青年詩人系列獎。",
      "knowledge": "Joudah has translated poetry by Mahmoud Darwish and Ghassan Zaqtan; one of his translations won the International Griffin Poetry Prize.",
      "knowledgeZh": "朱達曾翻譯馬哈茂德·達爾維什與加桑·扎克坦的詩作，其譯作曾獲國際格里芬詩歌獎。",
      "moves": {
        "light": {
          "name": "Olive-Leaf Check",
          "nameZh": "橄欖葉格擋刺",
          "dmg": 6,
          "range": 102,
          "startup": 0.06,
          "active": 0.08,
          "recovery": 0.12,
          "kb": 70,
          "poem": "A careful hand keeps the small green leaf intact.",
          "poemZh": "謹慎的手，護住那片細小綠葉。",
          "src": "The Earth in the Attic (2008)"
        },
        "heavy": {
          "name": "Attic Earthfall",
          "nameZh": "閣樓大地落擊",
          "dmg": 15,
          "range": 125,
          "startup": 0.17,
          "active": 0.11,
          "recovery": 0.25,
          "kb": 224,
          "poem": "The stored earth returns with the weight of years.",
          "poemZh": "被收藏的大地，帶著歲月重量歸來。",
          "src": "The Earth in the Attic (2008)"
        },
        "special": {
          "name": "Quiet Stasis Wave",
          "nameZh": "靜默停滯波",
          "spType": "piano_stasis_wave",
          "dmg": 11,
          "color": "#A6C4A0",
          "glyph": "靜",
          "poem": "Silence creates room for another breath.",
          "poemZh": "沉默騰出空間，讓下一次呼吸抵達。",
          "src": "Textu (2013)"
        },
        "special2": {
          "name": "Healing Translation",
          "nameZh": "譯筆回春",
          "spType": "heal_vine",
          "dmg": 10,
          "color": "#8DBA77",
          "glyph": "譯",
          "poem": "A word crosses over carrying a little care.",
          "poemZh": "一個詞越過邊界，帶來些微照料。",
          "src": "Footnotes in the Order of Disappearance (2018)"
        },
        "super": {
          "name": "Phoenix Mirror of Return",
          "nameZh": "歸途鳳鏡",
          "superType": "mihyar_phoenix_mirror",
          "dmg": 22,
          "color": "#D4B777",
          "effectDesc": "A mirrored phoenix arc sweeps forward and rebounds in a second luminous pass.",
          "effectDescZh": "鏡中鳳影向前橫掃，再以第二道光弧折返。",
          "poem": "A translated path can still lead toward home.",
          "poemZh": "經翻譯的道路，仍能通往家園。",
          "src": "The Earth in the Attic (2008)"
        }
      },
      "id": "fady_joudah",
      "homeStage": 42
    }
  );

  STAGES.push(
    {
      "name": "TORONTO ROOFTOP GARDEN",
      "nameZh": "多倫多・天台花園",
      "sky": [
        "#29233B",
        "#74536C",
        "#D9955E"
      ],
      "accent": "#E5B765",
      "floorCol": "#51444A",
      "gimmickId": "spotlight",
      "gimmick": "ROOFTOP GOLDEN HOUR · 天台黃金時刻 (A moving patch of light briefly restores a little health and power.)",
      "lore": "A fictional Toronto rooftop garden at sunset, with marigolds, potted plants, and a clear skyline beyond.",
      "loreZh": "日落時分的多倫多天台花園，金盞花、盆栽與城市天際線形成明亮擂台。",
      "id": "rupi_kaur_stage",
      "poet": "RUPI KAUR"
    }
  );
  CHARS.push(
    {
      "name": "KAUR",
      "fullName": "RUPI KAUR",
      "nameZh": "魯皮·考爾",
      "country": "INDIA / CANADA",
      "flag": "🇮🇳🇨🇦",
      "years": "1992–",
      "movement": "vanguard",
      "archetype": "PETAL RUSHER · 花瓣疾行",
      "style": "IDENTITY & BLOOM",
      "topCol": "#6A3C53",
      "accentCol": "#E5B765",
      "pantsCol": "#34303C",
      "skin": "#B77D5B",
      "hair": "#20191A",
      "eyeCol": "#251C18",
      "outfit": "longcoat",
      "hairStyle": "flowing",
      "glasses": false,
      "facial": "none",
      "prop": "butterfly",
      "companion": "butterfly",
      "pitch": 1.04,
      "stats": [
        3,
        5,
        3,
        4
      ],
      "words": [
        "BLOOM! 綻放",
        "ROOT! 根系",
        "BODY! 身體",
        "HOME! 歸家"
      ],
      "bio": "Indian-Canadian poet, illustrator, photographer, and author born in Punjab, India, and raised in Canada. Her work often addresses identity, migration, and femininity.",
      "bioZh": "印度裔加拿大詩人、插畫家、攝影師與作家，生於印度旁遮普、後移居加拿大；作品常觸及身分、遷移與女性經驗。",
      "knowledge": "Her collections include milk and honey, The Sun and Her Flowers, and Home Body. This game's artwork uses a distinct arcade design rather than her personal illustration style.",
      "knowledgeZh": "作品包括《milk and honey》、《The Sun and Her Flowers》與《Home Body》。本遊戲角色美術採獨立街機設計，不仿效其個人插畫風格。",
      "moves": {
        "light": {
          "name": "Petal Flick",
          "nameZh": "花瓣輕彈",
          "dmg": 5,
          "range": 100,
          "startup": 0.05,
          "active": 0.08,
          "recovery": 0.11,
          "kb": 62,
          "poem": "A single petal changes the air around it.",
          "poemZh": "一片花瓣，改變周遭的氣息。",
          "src": "The Sun and Her Flowers (2017)"
        },
        "heavy": {
          "name": "Rooted Bloom Strike",
          "nameZh": "扎根花擊",
          "dmg": 14,
          "range": 120,
          "startup": 0.15,
          "active": 0.11,
          "recovery": 0.23,
          "kb": 210,
          "poem": "A rooted bloom stands firm against the wind.",
          "poemZh": "扎根的花朵，迎風依然挺立。",
          "src": "Home Body (2020)"
        },
        "special": {
          "name": "Quick Marigold Shot",
          "nameZh": "金盞花飛射",
          "spType": "fast_proj",
          "dmg": 11,
          "color": "#E5B765",
          "glyph": "花",
          "poem": "Warm color crosses the distance in a flash.",
          "poemZh": "暖色一閃，迅速越過遠方。",
          "src": "The Sun and Her Flowers (2017)"
        },
        "special2": {
          "name": "Restorative Vine",
          "nameZh": "復原藤蔓",
          "spType": "heal_vine",
          "dmg": 10,
          "color": "#86B875",
          "glyph": "芽",
          "poem": "A green thread gathers strength from the ground.",
          "poemZh": "一縷綠意，從大地重新聚力。",
          "src": "Home Body (2020)"
        },
        "super": {
          "name": "Garden of Many Suns",
          "nameZh": "百日花園光雨",
          "superType": "gitanjali_lotus_rain",
          "dmg": 22,
          "color": "#E5B765",
          "effectDesc": "A radiant shower of flower-like lights blooms across the arena.",
          "effectDescZh": "花形光雨綻放全場，形成連續追擊。",
          "poem": "A hundred small lights rise from the same soil.",
          "poemZh": "百道微光，從同一片土壤升起。",
          "src": "The Sun and Her Flowers (2017)"
        }
      },
      "id": "rupi_kaur",
      "homeStage": 43
    }
  );

  const expansion26 = Array.isArray(window.POET_EXPANSION_26) ? window.POET_EXPANSION_26 : [];
  expansion26.forEach((entry, index) => {
    if (!entry || !entry.character || !entry.stage) {
      throw new Error(`Invalid poet expansion entry at index ${index}.`);
    }
    if (CHARS.some(char => char.id === entry.character.id) ||
        STAGES.some(stage => stage.id === entry.stage.id)) {
      throw new Error(`Duplicate expansion id at index ${index}: ${entry.character.id}.`);
    }
    entry.character.homeStage = STAGES.length;
    STAGES.push(entry.stage);
    CHARS.push(entry.character);
  });

  const expansion24 = Array.isArray(window.POET_EXPANSION_24) ? window.POET_EXPANSION_24 : [];
  expansion24.forEach((entry, index) => {
    if (!entry || !entry.character || !entry.stage) throw new Error(`Invalid poet expansion 24 entry at index ${index}.`);
    if (CHARS.some(char => char.id === entry.character.id) || STAGES.some(stage => stage.id === entry.stage.id)) {
      throw new Error(`Duplicate expansion 24 id at index ${index}: ${entry.character.id}.`);
    }
    entry.character.homeStage = STAGES.length;
    STAGES.push(entry.stage);
    CHARS.push(entry.character);
  });

  const expansion24b = Array.isArray(window.POET_EXPANSION_24B) ? window.POET_EXPANSION_24B : [];
  expansion24b.forEach((entry, index) => {
    if (!entry || !entry.character || !entry.stage) throw new Error(`Invalid poet expansion 24b entry at index ${index}.`);
    if (CHARS.some(char => char.id === entry.character.id) || STAGES.some(stage => stage.id === entry.stage.id)) {
      throw new Error(`Duplicate expansion 24b id at index ${index}: ${entry.character.id}.`);
    }
    entry.character.homeStage = STAGES.length;
    STAGES.push(entry.stage);
    CHARS.push(entry.character);
  });

  const expansion24c = Array.isArray(window.POET_EXPANSION_24C) ? window.POET_EXPANSION_24C : [];
  expansion24c.forEach((entry, index) => {
    if (!entry || !entry.character || !entry.stage) throw new Error(`Invalid poet expansion 24c entry at index ${index}.`);
    if (CHARS.some(char => char.id === entry.character.id) || STAGES.some(stage => stage.id === entry.stage.id)) {
      throw new Error(`Duplicate expansion 24c id at index ${index}: ${entry.character.id}.`);
    }
    entry.character.homeStage = STAGES.length;
    STAGES.push(entry.stage);
    CHARS.push(entry.character);
  });

  const expansionIpnhk = Array.isArray(window.POET_EXPANSION_IPNHK) ? window.POET_EXPANSION_IPNHK : [];
  expansionIpnhk.forEach((entry, index) => {
    if (!entry || !entry.character || !entry.stage) throw new Error(`Invalid IPNHK expansion entry at index ${index}.`);
    if (CHARS.some(char => char.id === entry.character.id) || STAGES.some(stage => stage.id === entry.stage.id)) {
      throw new Error(`Duplicate IPNHK expansion id at index ${index}: ${entry.character.id}.`);
    }
    entry.character.homeStage = STAGES.length;
    STAGES.push(entry.stage);
    CHARS.push(entry.character);
  });

  const expansionAncient3 = Array.isArray(window.POET_EXPANSION_ANCIENT3) ? window.POET_EXPANSION_ANCIENT3 : [];
  expansionAncient3.forEach((entry, index) => {
    if (!entry || !entry.character || !entry.stage) throw new Error(`Invalid Ancient 3 expansion entry at index ${index}.`);
    if (CHARS.some(char => char.id === entry.character.id) || STAGES.some(stage => stage.id === entry.stage.id)) {
      throw new Error(`Duplicate Ancient 3 expansion id at index ${index}: ${entry.character.id}.`);
    }
    entry.character.homeStage = STAGES.length;
    STAGES.push(entry.stage);
    CHARS.push(entry.character);
  });

  const expansionChina48 = Array.isArray(window.POET_EXPANSION_CHINA48) ? window.POET_EXPANSION_CHINA48 : [];
  expansionChina48.forEach((entry, index) => {
    if (!entry || !entry.character || !entry.stage) throw new Error(`Invalid China 48 expansion entry at index ${index}.`);
    if (CHARS.some(char => char.id === entry.character.id) || STAGES.some(stage => stage.id === entry.stage.id)) {
      throw new Error(`Duplicate China 48 expansion id at index ${index}: ${entry.character.id}.`);
    }
    entry.character.homeStage = STAGES.length;
    STAGES.push(entry.stage);
    CHARS.push(entry.character);
  });


  // Merge POETS_ANCIENT4, POETS_WESTERN48, and POETS_PACK3 (skipping duplicate IDs)
  (function mergeSlugPacks(){
    const packDefs = [
      {
        poets: window.POETS_ANCIENT4,
        stages: window.STAGES_ANCIENT4,
        quotes: window.QUOTES_ANCIENT4,
        detail: window.DETAIL_ANCIENT4,
        geo: null,
        defaultRegion: 'classics',
        defaultMovement: 'timeless'
      },
      {
        poets: window.POETS_WESTERN48,
        stages: window.STAGES_WESTERN48,
        quotes: window.QUOTES_WESTERN48,
        detail: window.DETAIL_WESTERN48,
        geo: window.GEO_WESTERN48,
        defaultRegion: 'europe',
        defaultMovement: 'european'
      },
      {
        poets: window.POETS_PACK3,
        stages: window.STAGES_PACK3,
        quotes: window.QUOTES_PACK3,
        detail: window.DETAIL_PACK3,
        geo: window.GEO_PACK3,
        defaultRegion: 'classics',
        defaultMovement: 'timeless'
      }
    ];

    const extraQuotes = {};
    const extraFactions = {};
    const extraPersonality = {};
    const extraGeo = {};

    function inferRegion(p, fallback){
      const era = String(p.era || '');
      const reg = String(p.region || '').toUpperCase();
      if(/古代|中世紀|文藝復興/.test(era)) return 'classics';
      if(/CHINA|TAIWAN|HONG KONG|JAPAN|KOREA/.test(reg)) return 'eastasia';
      if(/INDIA|PAKISTAN|BANGLADESH|SRI LANKA|NEPAL/.test(reg)) return 'southasia';
      if(/IRAN|PERSIA|TURKEY|SYRIA|LEBANON|IRAQ|ISRAEL|PALESTINE|ARAB|EGYPT/.test(reg)) return 'middleeast';
      if(/AFRICA|NIGERIA|SENEGAL|GHANA|KENYA|SOUTH AFRICA|ETHIOPIA|MALI/.test(reg)) return 'africa';
      if(/USA|UNITED STATES|CANADA|MEXICO|CHILE|ARGENTINA|BRAZIL|PERU|COLOMBIA|CUBA|JAMAICA|URUGUAY|VENEZUELA/.test(reg)) return 'americas';
      if(/ENGLAND|BRITAIN|UK|FRANCE|GERMANY|ITALY|SPAIN|PORTUGAL|RUSSIA|POLAND|GREECE|ROMANIA|HUNGARY|CZECH|SERBIA|CROATIA|BULGARIA|SWEDEN|NORWAY|DENMARK|FINLAND|ICELAND|IRELAND|SCOTLAND|AUSTRIA|SWITZERLAND|BELGIUM|NETHERLANDS|UKRAINE/.test(reg)) return 'europe';
      return fallback || 'classics';
    }

    function inferFlag(regStr){
      const r = String(regStr || '').toUpperCase();
      if(/CHINA/.test(r)) return '🇨🇳';
      if(/TAIWAN/.test(r)) return '🇹🇼';
      if(/HONG KONG/.test(r)) return '🇭🇰';
      if(/JAPAN/.test(r)) return '🇯🇵';
      if(/KOREA/.test(r)) return '🇰🇷';
      if(/GREECE/.test(r)) return '🇬🇷';
      if(/ROME|ITALY/.test(r)) return '🇮🇹';
      if(/FRANCE/.test(r)) return '🇫🇷';
      if(/ENGLAND|BRITAIN|UK|SCOTLAND|WALES/.test(r)) return '🇬🇧';
      if(/GERMANY/.test(r)) return '🇩🇪';
      if(/SPAIN/.test(r)) return '🇪🇸';
      if(/PORTUGAL/.test(r)) return '🇵🇹';
      if(/RUSSIA/.test(r)) return '🇷🇺';
      if(/USA|UNITED STATES/.test(r)) return '🇺🇸';
      if(/BRAZIL/.test(r)) return '🇧🇷';
      if(/MEXICO/.test(r)) return '🇲🇽';
      if(/CHILE/.test(r)) return '🇨🇱';
      if(/ARGENTINA/.test(r)) return '🇦🇷';
      if(/IRAN|PERSIA/.test(r)) return '🇮🇷';
      if(/INDIA/.test(r)) return '🇮🇳';
      if(/EGYPT/.test(r)) return '🇪🇬';
      if(/IRELAND/.test(r)) return '🇮🇪';
      if(/POLAND/.test(r)) return '🇵🇱';
      return '🌐';
    }

    function buildMoves(rawMoves, accentCol, glyphChar){
      const arr = Array.isArray(rawMoves) ? rawMoves : [];
      const byType = {};
      arr.forEach(m => {
        const t = String(m.type || '').toUpperCase();
        if(t.includes('LIGHT')) byType.light = m;
        else if(t.includes('HEAVY')) byType.heavy = m;
        else if(t.includes('SPECIAL 1') || t === 'SPECIAL') byType.special = m;
        else if(t.includes('SPECIAL 2')) byType.special2 = m;
        else if(t.includes('MAX') || t.includes('SUPER')) byType.super = m;
      });
      const mL = byType.light || arr[0] || {};
      const mH = byType.heavy || arr[1] || {};
      const mS1 = byType.special || arr[2] || {};
      const mS2 = byType.special2 || arr[3] || {};
      const mU = byType.super || arr[4] || {};
      return {
        light: {
          name: mL.name_en || 'Verse Jab', nameZh: mL.name_cn || '詩鋒輕擊',
          src: mL.src || '', poem: '', poemZh: '',
          dmg: mL.dmg || 6, range: 108, startup: 0.06, active: 0.08, recovery: 0.12, kb: 78
        },
        heavy: {
          name: mH.name_en || 'Stanza Sweep', nameZh: mH.name_cn || '重章橫掃',
          src: mH.src || '', poem: '', poemZh: '',
          dmg: mH.dmg || 14, range: 130, startup: 0.16, active: 0.11, recovery: 0.24, kb: 230
        },
        special: {
          name: mS1.name_en || 'Poetic Wave', nameZh: mS1.name_cn || '詩浪破',
          src: mS1.src || '', poem: '', poemZh: '',
          spType: 'text_wave', dmg: mS1.dmg || 13, color: accentCol, glyph: glyphChar
        },
        special2: {
          name: mS2.name_en || 'Verse Surge', nameZh: mS2.name_cn || '韻律湧動',
          src: mS2.src || '', poem: '', poemZh: '',
          spType: 'homing_flock', dmg: mS2.dmg || 13, color: accentCol, glyph: glyphChar
        },
        super: {
          name: mU.name_en || 'Grand Finale', nameZh: mU.name_cn || '詩魂超必殺',
          src: mU.src || '', poem: '', poemZh: '',
          superType: 'paper_universe', dmg: mU.dmg || 24, color: accentCol,
          effectDesc: `${mU.name_en || 'Grand Finale'} unleashes signature poetic energy across the arena.`,
          effectDescZh: `施展「${mU.name_cn || '詩魂超必殺'}」席捲全場！`
        }
      };
    }

    const palette = ['#d4af37', '#5ce1e6', '#ff9f43', '#80ed99', '#d5b8ff', '#ff6b6b', '#70d6ff'];

    packDefs.forEach(pack => {
      const list = Array.isArray(pack.poets) ? pack.poets : [];
      const stagesMap = pack.stages || {};
      const quotesMap = pack.quotes || {};
      const detailMap = pack.detail || {};
      const geoMap = pack.geo || {};

      list.forEach((p, idx) => {
        const id = p && p.slug;
        if(!id) return;
        if(CHARS.some(c => c.id === id)) return;

        const d = detailMap[id] || {};
        const q = quotesMap[id] || null;
        const g = geoMap[id] || null;
        const accentCol = palette[(CHARS.length + idx) % palette.length];
        const sid = p.stageId || `${id}_stage`;
        const stRaw = stagesMap[sid] || {};

        let stageIdx = STAGES.findIndex(s => s.id === sid);
        if(stageIdx < 0){
          stageIdx = STAGES.length;
          STAGES.push({
            id: sid,
            name: stRaw.nameEn || `${p.nameEn || id.toUpperCase()} ARENA`,
            nameZh: stRaw.nameCn || `${p.nameCn || id} · 詩壇擂台`,
            poet: `${p.nameEn || id.toUpperCase()} ${p.nameCn || ''}`.trim(),
            sky: ['#162338', '#2f4b6e', '#7898b8'],
            accent: accentCol,
            floorCol: '#696259',
            gimmickId: 'echo',
            gimmick: stRaw.gimmick || 'POETIC RESONANCE · 詩魂共鳴',
            lore: stRaw.music ? `Theme: ${stRaw.music}` : `Home arena of ${p.nameEn || id}.`,
            loreZh: stRaw.gimmick || `${p.nameCn || id} 的專屬詩壇決戰舞台。`
          });
        }

        const factionsArr = Array.isArray(d.factions) && d.factions.length ? d.factions : (Array.isArray(p.factions) ? p.factions : ['古典詩詞', '世界文學']);
        extraFactions[id] = { primary: factionsArr[0] || '世界文學', secondary: factionsArr[1] || factionsArr[0] || '抒情詩' };

        if(d.mbti || d.zodiac){
          const cleanZodiac = String(d.zodiac || '不詳').replace(/\s*\([^)]*\)\s*/g, '').trim() || '不詳';
          const facStr = factionsArr.join('・');
          extraPersonality[id] = {
            mbti: d.mbti || 'INFJ',
            zodiac: cleanZodiac,
            zodiacBasis: p.years || '',
            mbtiNoteZh: `${d.mbti || 'INFJ'} 型詩人，以「${d.archetype || facStr}」為詩學核心（${facStr}）。`,
            relationZh: ''
          };
        }
        if(q) extraQuotes[id] = q;
        if(g && typeof (g.lon !== undefined ? g.lon : g.lng) === 'number' && typeof g.lat === 'number'){
          const yrStr = String(p.years || '');
          const isBCE = /BCE|BC|前/i.test(yrStr);
          const nums = yrStr.match(/\d{1,4}/g) || [];
          let birth = null, death = null;
          if(nums.length >= 1){
            birth = parseInt(nums[0], 10) * (isBCE ? -1 : 1);
            if(nums.length >= 2) death = parseInt(nums[1], 10) * (isBCE ? -1 : 1);
          }
          const normGeo = {
            country: g.country || '',
            city: g.city || '',
            lat: g.lat,
            lon: g.lon !== undefined ? g.lon : g.lng
          };
          if(birth !== null && !Number.isNaN(birth)) normGeo.birth = birth;
          if(death !== null && !Number.isNaN(death)) normGeo.death = death;
          extraGeo[id] = normGeo;
        }

        const firstGlyph = (p.nameCn && p.nameCn[0]) ? p.nameCn[0] : '詩';
        const regionCode = inferRegion(p, pack.defaultRegion);
        const charObj = {
          id,
          name: p.nameEn || id.toUpperCase(),
          fullName: `${p.nameEn || id.toUpperCase()} ${p.nameCn || ''}`.trim(),
          nameZh: p.nameCn || p.nameEn || id,
          country: p.region || 'WORLD',
          flag: inferFlag(p.region),
          years: p.years || '',
          region: regionCode,
          era: p.era || 'modern',
          movement: regionCode === 'classics' ? 'timeless' : (regionCode === 'eastasia' ? 'eastasia' : pack.defaultMovement),
          archetype: d.archetype || 'POETIC DUELIST · 詩壇豪傑',
          style: factionsArr.join(' · '),
          topCol: '#242c3c',
          accentCol,
          pantsCol: '#161a24',
          skin: '#e0bfa0',
          hair: '#22242c',
          eyeCol: '#1a1818',
          outfit: 'longcoat',
          hairStyle: 'parted',
          glasses: false,
          facial: 'none',
          prop: 'scroll',
          companion: 'none',
          pitch: 1.0,
          stats: [4, 4, 4, 4],
          words: [p.nameCn || p.nameEn || 'VERSE!', factionsArr[0] || 'POETRY!'],
          bio: d.bioEn || d.bio || `${p.nameEn || id} (${p.years || ''}).`,
          bioZh: d.bio || `${p.nameCn || id}（${p.years || ''}）。`,
          knowledge: d.knowledgeEn || (q && q.src ? `Representative work: ${q.src}` : ''),
          knowledgeZh: d.knowledgeZh || (q && q.src ? `代表作：${q.src}` : ''),
          moves: buildMoves(d.moves, accentCol, firstGlyph),
          homeStage: stageIdx
        };
        if(extraGeo[id]) charObj.geo = extraGeo[id];
        CHARS.push(charObj);
      });
    });

    window.__EXTRA_PACK_QUOTES = extraQuotes;
    window.__EXTRA_PACK_FACTIONS = extraFactions;
    window.__EXTRA_PACK_PERSONALITY = extraPersonality;
    window.__EXTRA_PACK_GEO = extraGeo;
  })();

  // 26 dedicated stages: every poet now has a home stage of their own
  // (70 shared arenas + 26 new = 96 stages for 96 poets).
  const dedicated26 = Array.isArray(window.POET_STAGES_26) ? window.POET_STAGES_26 : [];
  dedicated26.forEach((entry, index) => {
    if (!entry || !entry.poetId || !entry.stage) {
      throw new Error(`Invalid dedicated stage entry at index ${index}.`);
    }
    const owner = CHARS.find(char => char.id === entry.poetId);
    if (!owner) throw new Error(`Dedicated stage for unknown poet: ${entry.poetId}.`);
    if (STAGES.some(stage => stage.id === entry.stage.id)) {
      throw new Error(`Duplicate dedicated stage id: ${entry.stage.id}.`);
    }
    owner.homeStage = STAGES.length;
    STAGES.push(entry.stage);
  });
  // 2 hidden stages (Hong Kong 1950 / 1980): no resident poet, masked in
  // Stage Select until first played. Total arenas = 96 home + 2 hidden.
  const hiddenStages = Array.isArray(window.POET_STAGES_HIDDEN) ? window.POET_STAGES_HIDDEN : [];
  hiddenStages.forEach(stage => {
    if (STAGES.some(s => s.id === stage.id)) throw new Error(`Duplicate hidden stage id: ${stage.id}.`);
    STAGES.push(stage);
  });

  // Stage cards now name the single resident poet (no more shared billing).
  STAGES.forEach(stage => {
    const resident = CHARS.find(char => STAGES[char.homeStage] === stage);
    if (resident) stage.poet = (resident.nameZh && resident.fullName && resident.fullName.includes(resident.nameZh)) ? resident.fullName : `${resident.fullName} ${resident.nameZh}`.trim();
    stage.poetId = resident ? resident.id : null;
  });

  // One authentic quotation per poet (data/quotes.js), kept separate from the
  // original battle captions attached to moves below.
  function normalizeQuote(raw, character){
    if(!raw || typeof raw !== 'object') return null;
    const qZh = String(raw.quoteZh || raw.cn || raw.orig || raw.quoteEn || '').trim();
    const qEn = String(raw.quoteEn || raw.orig || raw.cn || raw.quoteZh || '').trim();
    const src = String(raw.source || raw.src || (character && character.knowledgeZh ? character.knowledgeZh.replace(/^代表作：/, '') : '') || '代表詩作').trim();
    const sameLang = (qEn === qZh);
    const langNote = String(raw.langNote || (sameLang ? '中文原詩摘錄' : '原文與中文翻譯')).trim();
    return Object.assign({}, raw, {
      quoteZh: qZh || (character ? `「${character.nameZh}」代表詩句` : ''),
      quoteEn: qEn || qZh || '',
      source: src,
      langNote,
      confidence: raw.confidence || 'verified'
    });
  }
  const quoteBook = Object.assign({}, window.POET_QUOTES || {}, window.POET_QUOTES_24C || {}, window.POET_QUOTES_IPNHK || {}, window.POET_QUOTES_ANCIENT3 || {}, window.POET_QUOTES_CHINA48 || {}, window.__EXTRA_PACK_QUOTES || {});
  Object.keys(quoteBook).forEach(k => {
    quoteBook[k] = normalizeQuote(quoteBook[k], null);
  });
  window.POET_QUOTES = quoteBook;
  CHARS.forEach(character => {
    const rawQ = quoteBook[character.id] || null;
    character.quote = rawQ ? normalizeQuote(rawQ, character) : null;
    if (character.quote) quoteBook[character.id] = character.quote;
    if (!character.quote && typeof console !== 'undefined') {
      console.warn(`Missing authentic quotation for poet: ${character.id}`);
    }
  });

  // Detailed bios / geo-era / poet-specific move lines (data/poet-detail.js)
  const detailBook = Object.assign({}, window.POET_DETAIL || {}, window.POET_DETAIL_24C || {}, window.POET_DETAIL_IPNHK || {}, window.POET_DETAIL_ANCIENT3 || {}, window.POET_DETAIL_CHINA48 || {});
  const geoBook24c = Object.assign({}, window.POET_GEO_24C || {}, window.__EXTRA_PACK_GEO || {});
  CHARS.forEach(character => {
    const d = detailBook[character.id];
    if(!d){ if(geoBook24c[character.id]) character.geo = geoBook24c[character.id]; return; }
    if(d.bioLong) character.bio = d.bioLong;
    if(d.bioLongZh) character.bioZh = d.bioLongZh;
    if(d.knowZh) character.knowledgeZh = d.knowZh;
    if(d.geo) character.geo = d.geo;
    else if(geoBook24c[character.id]) character.geo = geoBook24c[character.id];
    if(d.moveFix) Object.entries(d.moveFix).forEach(([key, fix]) => {
      const m = character.moves[key]; if(!m) return;
      if(fix.name) m.name = fix.name;
      if(fix.nameZh) m.nameZh = fix.nameZh;
      if(fix.src) m.src = fix.src;
    });
    if(d.moveLines) Object.entries(d.moveLines).forEach(([key, line]) => {
      const m = character.moves[key]; if(!m) return;
      if(line.poem) m.poem = line.poem;
      if(line.poemZh) m.poemZh = line.poemZh;
      if(line.effectDesc) m.effectDesc = line.effectDesc;
      if(line.effectDescZh) m.effectDescZh = line.effectDescZh;
    });
  });

  // Factions （流派） for all 168 poets: data/factions.js (144) merged with
  // data/factions-24c.js (24, which also carries each new poet's BGM theme
  // and move-effect id). Personality and effect books are merged the same
  // way so engine/validator see one complete book per system.
  const factionBook = Object.assign({}, window.POET_FACTIONS || {});
  window.POET_BGM_EXTRA = {};
  Object.entries({...(window.POET_FACTIONS_24C || {}), ...(window.POET_FACTIONS_IPNHK || {}), ...(window.POET_FACTIONS_ANCIENT3 || {}), ...(window.POET_FACTIONS_CHINA48 || {}), ...(window.__EXTRA_PACK_FACTIONS || {})}).forEach(([id, f]) => {
    if(f.bgm) window.POET_BGM_EXTRA[id] = f.bgm;
    factionBook[id] = { primary: f.primary, secondary: f.secondary };
    if(f.effect && window.POET_EFFECT && !window.POET_EFFECT[id]) window.POET_EFFECT[id] = f.effect;
  });
  window.POET_FACTIONS = factionBook;
  if(window.POET_PERSONALITY){
    Object.assign(window.POET_PERSONALITY, window.POET_PERSONALITY_24C || {}, window.POET_PERSONALITY_IPNHK || {}, window.POET_PERSONALITY_ANCIENT3 || {}, window.POET_PERSONALITY_CHINA48 || {}, window.__EXTRA_PACK_PERSONALITY || {});
  }
  CHARS.forEach(character => {
    character.faction = factionBook[character.id] || null;
    if(!character.faction && typeof console !== 'undefined') {
      console.warn(`Missing faction for poet: ${character.id}`);
    }
  });

  const visualShapes = ['orbit', 'diamond', 'triangle', 'hexagon', 'cross', 'star', 'crescent', 'spiral', 'square', 'petal', 'rune', 'wave'];
  const visualTrails = ['ember', 'mist', 'echo', 'spark', 'ink', 'prism', 'leaf', 'pulse'];
  CHARS.forEach((character, index) => {
    const shape = visualShapes[index % visualShapes.length];
    const trail = visualTrails[Math.floor(index / visualShapes.length) % visualTrails.length];
    character.visualTheme = {
      id: index + 1,
      shape,
      trail,
      label: `${shape}-${trail}`
    };
    character.education = character.knowledge || character.bio;
    character.educationZh = character.knowledgeZh || character.bioZh;
    if(!character.knowledgeZh && character.quote && character.quote.source){
      character.knowledgeZh = `代表作：${character.quote.source}`;
    }
    if(!character.knowledge && character.quote && character.quote.source){
      character.knowledge = `Representative work: ${character.quote.source}`;
    }
    Object.entries(character.moves).forEach(([key, move]) => {
      const keyLabel = key === 'light' ? 'light attack' : key === 'heavy' ? 'heavy attack' : key === 'special' ? 'first special' : key === 'special2' ? 'second special' : 'MAX Super';
      const keyLabelZh = key === 'light' ? '輕擊' : key === 'heavy' ? '重擊' : key === 'special' ? '特技一' : key === 'special2' ? '特技二' : 'MAX 超必殺';
      const srcStr = String(move.src || (character.quote && character.quote.source) || '代表詩作').trim();
      move.src = srcStr;
      if(!move.poem || !String(move.poem).trim()){
        if(key === 'super' && character.quote && character.quote.quoteEn){
          move.poem = character.quote.quoteEn;
        } else {
          move.poem = `"${move.name || keyLabel}" — ${srcStr}`;
        }
      }
      if(!move.poemZh || !String(move.poemZh).trim()){
        if(key === 'super' && character.quote && character.quote.quoteZh){
          move.poemZh = character.quote.quoteZh;
        } else {
          move.poemZh = `「${move.nameZh || keyLabelZh}」——${srcStr}`;
        }
      }
      if(!move.quoteStatus) move.quoteStatus = 'original-battle-caption';
      move.quoteStatusZh = '';
      move.explanation = `${move.poem} (${keyLabel}, ${move.dmg} dmg)`;
      move.explanationZh = `${move.poemZh}（${keyLabelZh} · 傷害 ${move.dmg}）`;
    });
  });

  STAGES.forEach(stage => {
    stage.education = stage.lore;
    stage.educationZh = stage.loreZh;
  });

// === STEP-4 AUTHENTICITY, GEO & STAGE REGION NORMALIZATION ===
  const ANCIENT4_GEO = {
    qu_yuan:             { lat: 30.35, lon: 112.19, placeZh: '楚國郢都・秭歸', birth: -340, death: -278 },
    yin_jifu:            { lat: 34.26, lon: 108.94, placeZh: '西周鎬京', birth: -852, death: -775 },
    xu_mu_furen:         { lat: 34.03, lon: 113.85, placeZh: '春秋許國・衛國', birth: -690, death: -640 },
    jing_ke:             { lat: 39.35, lon: 115.50, placeZh: '戰國燕國易水', birth: -260, death: -227 },
    xiang_yu:            { lat: 33.96, lon: 118.27, placeZh: '楚地宿遷・垓下', birth: -232, death: -202 },
    sima_xiangru:        { lat: 30.67, lon: 104.07, placeZh: '西漢成都・長安', birth: -179, death: -117 },
    yu_xuanji:           { lat: 34.26, lon: 108.94, placeZh: '長安', birth: 844, death: 868 },
    wei_zhuang:          { lat: 30.67, lon: 104.07, placeZh: '長安・成都', birth: 836, death: 910 },
    qiao_ji:             { lat: 30.27, lon: 120.15, placeZh: '太原・杭州', birth: 1280, death: 1345 },
    ono_no_komachi:      { lat: 35.01, lon: 135.77, placeZh: '京都平安京', birth: 825, death: 900 },
    nakahara_chuya:      { lat: 35.68, lon: 139.69, placeZh: '山口・東京', birth: 1907, death: 1937 },
    hwang_jini:          { lat: 37.97, lon: 126.55, placeZh: '開城松都', birth: 1506, death: 1560 },
    ho_xuan_huong:       { lat: 21.03, lon: 105.85, placeZh: '河內昇龍', birth: 1772, death: 1822 },
    virgil:              { lat: 45.16, lon: 10.79,  placeZh: '曼圖亞・羅馬', birth: -70, death: -19 },
    ovid:                { lat: 41.90, lon: 12.50,  placeZh: '古羅馬', birth: -43, death: 17 },
    petrarch:            { lat: 43.46, lon: 11.88,  placeZh: '阿雷佐・阿維尼翁', birth: 1304, death: 1374 },
    christine_de_pizan:  { lat: 48.86, lon: 2.35,   placeZh: '威尼斯・巴黎', birth: 1364, death: 1430 },
    al_mutanabbi:        { lat: 32.03, lon: 44.40,  placeZh: '庫法・阿勒頗', birth: 915, death: 965 },
    al_khansa:           { lat: 24.47, lon: 39.61,  placeZh: '阿拉伯半島內志', birth: 575, death: 645 },
    omar_khayyam:        { lat: 36.21, lon: 58.80,  placeZh: '波斯內沙布爾', birth: 1048, death: 1131 },
    hafez:               { lat: 29.59, lon: 52.58,  placeZh: '波斯設拉子', birth: 1315, death: 1390 },
    kalidasa:            { lat: 23.18, lon: 75.78,  placeZh: '印度烏賈因', birth: 380, death: 450 },
    mirabai:             { lat: 26.65, lon: 74.03,  placeZh: '印度拉賈斯坦', birth: 1498, death: 1546 },
    phillis_wheatley:    { lat: 42.36, lon: -71.06, placeZh: '塞內岡比亞・波士頓', birth: 1753, death: 1784 },
    paul_laurence_dunbar:{ lat: 39.76, lon: -84.19, placeZh: '俄亥俄州代頓', birth: 1872, death: 1906 },
    juan_latino:         { lat: 37.18, lon: -3.60,  placeZh: '西班牙格拉納達', birth: 1518, death: 1596 },
    sor_juana:           { lat: 19.43, lon: -99.13, placeZh: '墨西哥城', birth: 1648, death: 1695 },
    luis_de_gongora:     { lat: 37.88, lon: -4.78,  placeZh: '西班牙科爾多瓦', birth: 1561, death: 1627 },
    gregorio_de_matos:   { lat: -12.97,lon: -38.50, placeZh: '巴西巴伊亞薩爾瓦多', birth: 1636, death: 1696 }
  };

  const CITY_ZH_MAP = {
    'Thebes':'底比斯', 'Syracuse':'敘拉古', 'Ascra, Boeotia':'維奧蒂亞', 'Venosa / Rome':'羅馬',
    'Verona':'維羅納', 'Rome':'羅馬', 'London':'倫敦', 'Stratford-upon-Avon':'史特拉福',
    'Alloway, Ayrshire':'艾爾郡', 'Ceredigion':'威爾斯', 'Dublin':'都柏林', 'Paris':'巴黎',
    'Vendôme':'旺多姆', 'Weimar':'魏瑪', 'Frankfurt':'法蘭克福', 'Tübingen':'圖賓根',
    'Düsseldorf':'杜塞爾多夫', 'Munich':'慕尼黑', 'Zurich':'蘇黎世', 'Florence':'佛羅倫斯',
    'Recanati':'雷卡納蒂', 'Toledo':'托萊多', 'Madrid':'馬德里', 'Seville':'塞維利亞',
    'Lisbon':'里斯本', 'Moscow':'莫斯科', 'St. Petersburg':'聖彼得堡', 'Saint Petersburg':'聖彼得堡',
    'Kraków':'克拉科夫', 'Warsaw':'華沙', 'Prague':'布拉格', 'Budapest':'布達佩斯',
    'Kyiv':'基輔', 'Cherkasy':'烏克蘭切爾卡瑟', 'Novohrad-Volynskyi':'烏克蘭沃倫',
    'Oslo':'奧斯陸', 'Stockholm':'斯德哥爾摩', 'Copenhagen':'哥本哈根', 'Amsterdam':'阿姆斯特丹',
    'Antwerp':'安特衛普', 'Bruges':'布魯日', 'Athens':'雅典', 'New York':'紐約',
    'Boston':'波士頓', 'Amherst':'安默斯特', 'Camden':'肯頓', 'Baltimore':'巴爾的摩',
    'Havana':'哈瓦那', 'León':'尼加拉瓜萊昂', 'Mexico City':'墨西哥城', 'Buenos Aires':'布宜諾斯艾利斯',
    'Meng (Shangqiu)':'商丘蒙邑', 'Luoyang':'洛陽', 'Xiangyang':'襄陽', 'Yongzhou / Liuzhou':'永州・柳州',
    'Chaozhou / Luoyang':'洛陽・潮州', 'Chang\'an':'長安', 'Chengdu':'成都', 'Hangzhou':'杭州',
    'Nanjing':'南京', 'Suzhou':'蘇州', 'Beijing':'北京', 'Shanghai':'上海', 'Kaifeng':'開封',
    'Shaoxing':'紹興', 'Yangzhou':'揚州', 'Jiujiang':'九江', 'Xuancheng':'宣城',
    'Kyoto':'京都', 'Tokyo':'東京', 'Edo':'江戶', 'Seoul':'首爾', 'Hanoi':'河內',
    'Baghdad':'巴格達', 'Shiraz':'設拉子', 'Nishapur':'內沙布爾', 'Tehran':'德黑蘭',
    'Damascus':'大馬士革', 'Cairo':'開羅', 'Istanbul':'伊斯坦堡', 'Alexandria':'亞歷山卓',
    'Jerusalem':'耶路撒冷', 'Kolkata':'加爾各答', 'Delhi':'德里', 'Lahore':'拉合爾'
  };

  const ARCHETYPE_CLEAN = {
    neruda: 'CHILEAN LYRIC MASTER · 智利抒情巨匠',
    paz: 'MEXICAN POET & ESSAYIST · 墨西哥詩人與思想家',
    ginsberg: 'BEAT GENERATION POET · 垮掉派代表詩人',
    holub: 'CZECH POET & IMMUNOLOGIST · 捷克詩人與免疫學家',
    rimbaud: 'FRENCH SYMBOLIST POET · 法國象徵派天才詩人',
    basho: 'HAIKAI MASTER · 日本俳聖',
    baijuyi: 'MID-TANG REALIST POET · 中唐新樂府詩人',
    xinqiji: 'SOUTHERN SONG HEROIC CI POET · 南宋豪放詞宗',
    w_h_auden: 'ANGLO-AMERICAN MODERNIST · 英美現代派詩人',
    simon_armitage: 'UK POET LAUREATE · 英國桂冠詩人',
    linton_kwesi_johnson: 'DUB POETRY PIONEER · 雷鬼吟誦詩人',
    tracy_k_smith: 'US POET LAUREATE · 美國前桂冠詩人',
    rupi_kaur: 'CONTEMPORARY INSTAPOET · 當代圖像短詩作家',
    lorde: 'BLACK FEMINIST POET · 黑人女性主義詩人',
    angelou: 'AMERICAN POET & MEMOIRIST · 美國詩人與民權作家',
    darwish: 'PALESTINIAN NATIONAL POET · 巴勒斯坦民族詩人',
    szymborska: 'POLISH NOBEL LAUREATE · 波蘭諾貝爾詩人',
    heaney: 'IRISH NOBEL LAUREATE · 愛爾蘭諾貝爾詩人',
    plath: 'CONFESSIONAL POET · 美國自白派詩人',
    thomas: 'WELSH LYRIC POET · 威爾斯抒情詩人',
    celan: 'GERMAN-LANGUAGE HOLOCAUST POET · 德語戰後詩人',
    libai: 'HIGH TANG ROMANTIC POET · 盛唐詩仙',
    sushi: 'NORTHERN SONG POLYMATH · 北宋東坡詞宗',
    dufu: 'HIGH TANG POET-SAGE · 盛唐詩聖',
    gluck: 'AMERICAN NOBEL LAUREATE · 美國諾貝爾詩人',
    eliot: 'MODERNIST POET & CRITIC · 現代主義詩學宗師'
  };

  // True physical geographic region for stages whose setting differs from the poet's origin
  const STAGE_REGION_OVERRIDES = {
    londonflat: 'europe',
    eliot_london_bridge: 'europe',
    w_h_auden_stage: 'europe',
    warsan_shire_stage: 'europe',
    rupi_kaur_stage: 'americas',
    xu_zhimo_stage: 'europe',
    li_jinfa_stage: 'europe',
    constantine_cavafy_stage: 'middleeast',
    huidobro_stage: 'europe',
    ezra_pound_stage: 'europe',
    peter_minter_stage: 'oceania',
    mohammed_bennis_stage: 'africa',
    peter_cole_stage: 'middleeast',
    yoko_tawada_stage: 'europe',
    abbas_beydoun_stage: 'middleeast',
    walcott_pitons: 'americas'
  };

  STAGES.forEach(s => {
    if (STAGE_REGION_OVERRIDES[s.id]) {
      s.region = STAGE_REGION_OVERRIDES[s.id];
    }
  });

  const KUNGFU_ZH_RE = /拳|掌|腳|踢|斬|劍氣|連擊|突襲|閃擊|重擊|輕擊|必殺|超必殺|奧義|破空|橫掃|轟炸|爆裂|波動|旋風|連環|衝擊|猛擊|飛踢|反擊|防禦|閃避|格鬥|擂台|氣功|神拳|魔掌|天雷|地裂|終極[：:]|昇龍|連打|疾劃|暗斬|震擊|爆破|突刺|斬擊|重錘|重鎚|狂襲|暴風|大招|絕技|連斬|瞬步|幻影突襲|破曉拳|當身|波浪爆|光刃|刀氣|雙連|三連|五連|六重|七連|重錨擊|轟擊|暴走|衝鋒|隕擊|晶刃|折躍|夾擊|踐踏|火矢|碎裂昇空|海嘯|巨浪|音浪|超新星|洋蔥雨|蜂群|劍陣|光雨|護體|頓悟陣|漩渦|神劍|氣浪|破盾|蓄力|震盪|猛撲|突進|飛刃|烈焰|冰晶|音波/;
  const KUNGFU_EN_RE = /\b(strike|slash|kick|punch|barrage|blast|slam|combo|burst|maelstrom|tempest|surge|breaker|assault|uppercut|hook|cleave|parry|volley|smash|crash|rush|dash|sweep|snip|lob|blink|beam|bolt|shockwave|tornado|whirlwind|fury|wrath|cannon|blade|spear|jab|stomp|shatter|crusher|roar|bomb|vortex|edge|rage|buff|tsunami|geyser|supernova|arrow|phoenix|anchor|sonic|flame|blaze|shard|pulse|nova|fist|claw|meteor|quake|guard|counter|dive|flurry|cyclone|wave|storm)\b|ultimate:/i;

  function cleanSrcTitle(src) {
    if (!src) return '';
    return String(src)
      .replace(/\s*[（(]\s*\d{3,4}[^)）]*[)）]\s*/g, '')
      .replace(/\s*;.*$/, '')
      .replace(/^[《〈「『"'\s]+|[》〉」』"'\s]+$/g, '')
      .trim();
  }

  function shortVerseZh(poemZh) {
    if (!poemZh) return '';
    const cleaned = String(poemZh)
      .replace(/^[「『"《〈\s]+/, '')
      .split(/[／/\n，。！？；：、—…]+/)
      .map(s => s.replace(/[「」『』《》〈〉"']/g, '').trim())
      .filter(s => s.length >= 2);
    if (!cleaned.length) return '';
    let phrase = cleaned[0];
    if (phrase.length < 4 && cleaned[1] && (phrase.length + cleaned[1].length) <= 10) {
      phrase = phrase + '・' + cleaned[1];
    }
    return phrase.length > 12 ? phrase.slice(0, 12) : phrase;
  }

  function shortVerseEn(poem) {
    if (!poem) return '';
    const parts = String(poem)
      .replace(/^["'“‘\s]+/, '')
      .split(/[\/\n,;:.!?—]+/)
      .map(s => s.replace(/["'“”‘’]/g, '').trim())
      .filter(s => s.length >= 3);
    if (!parts.length) return '';
    const p = parts[0];
    return p.length > 34 ? p.slice(0, 34).trim() : p;
  }

  CHARS.forEach(c => {
    // 1. Fill missing geo for ancient4 poets
    if (!c.geo && ANCIENT4_GEO[c.id]) {
      c.geo = Object.assign({}, ANCIENT4_GEO[c.id]);
    }
    // 2. Fill missing placeZh on geo (never undefined)
    if (c.geo && !c.geo.placeZh) {
      const city = c.geo.city || '';
      const mapped = CITY_ZH_MAP[city] || CITY_ZH_MAP[city.split('/')[0].trim()] || city || c.country || '';
      c.geo.placeZh = mapped;
    }
    // 3. Clean fighting-game archetype labels
    if (ARCHETYPE_CLEAN[c.id]) {
      c.archetype = ARCHETYPE_CLEAN[c.id];
    }
    // 4. Clean agnes_lam missing years
    if (c.id === 'agnes_lam' && (!c.years || c.years === '–')) {
      c.years = '1950–';
    }
    // 5. Replace fabricated/kung-fu move names with real poem/collection titles or authentic verse phrases
    if (c.moves) {
      const usedZh = new Set();
      const usedEn = new Set();
      ['light', 'heavy', 'special', 'special2', 'super'].forEach(k => {
        const m = c.moves[k];
        if (!m) return;
        // Strip Ultimate:/終極： prefix from all moves
        if (m.nameZh) m.nameZh = m.nameZh.replace(/^(終極|超必殺|必殺|奧義)[：:]\s*/, '');
        if (m.name) m.name = m.name.replace(/^(Ultimate|Super|Finisher)\s*:\s*/i, '');

        const srcClean = cleanSrcTitle(m.src);
        const srcHasZh = /[\u4e00-\u9fff]/.test(srcClean);
        const badZh = !m.nameZh || KUNGFU_ZH_RE.test(m.nameZh);
        const badEn = !m.name || KUNGFU_EN_RE.test(m.name);

        if (badZh) {
          let candZh = '';
          if (srcHasZh && srcClean.length <= 16 && !usedZh.has(srcClean)) {
            candZh = srcClean;
          } else {
            const vZh = shortVerseZh(m.poemZh);
            if (vZh && !usedZh.has(vZh)) candZh = vZh;
            else if (srcHasZh) candZh = srcClean;
            else candZh = vZh || srcClean || m.nameZh;
          }
          if (candZh) m.nameZh = candZh;
        }
        if (badEn) {
          let candEn = '';
          if (srcClean && !srcHasZh && srcClean.length <= 36 && !usedEn.has(srcClean)) {
            candEn = srcClean;
          } else {
            const vEn = shortVerseEn(m.poem);
            if (vEn && !usedEn.has(vEn)) candEn = vEn;
            else if (srcClean) candEn = srcClean;
            else candEn = vEn || m.name;
          }
          if (candEn) m.name = candEn;
        }
        if (m.nameZh) usedZh.add(m.nameZh);
        if (m.name) usedEn.add(m.name);
      });
    }
  });

// === STEP-5 DEDUPLICATION, HALL OF FAME 24 & BATCH 1 BESPOKE MOVES ===
  // 1. Remove 4 exact duplicate poets & their duplicate stages cleanly while preserving homeStage references
  const DUPLICATE_POET_IDS = new Set(['qu_yuan', 'hafez', 'william_shakespeare', 'alexander_pushkin']);
  const stageIdByIdx = STAGES.map(s => s.id);
  CHARS.forEach(c => {
    c._homeStageId = (typeof c.homeStage === 'number' && stageIdByIdx[c.homeStage]) ? stageIdByIdx[c.homeStage] : null;
  });
  for (let i = CHARS.length - 1; i >= 0; i--) {
    if (DUPLICATE_POET_IDS.has(CHARS[i].id)) CHARS.splice(i, 1);
  }
  for (let i = STAGES.length - 1; i >= 0; i--) {
    if (DUPLICATE_POET_IDS.has(STAGES[i].poetId)) STAGES.splice(i, 1);
  }
  const newStageIdxById = new Map(STAGES.map((s, i) => [s.id, i]));
  CHARS.forEach(c => {
    if (c._homeStageId && newStageIdxById.has(c._homeStageId)) {
      c.homeStage = newStageIdxById.get(c._homeStageId);
    } else {
      c.homeStage = 0;
    }
    delete c._homeStageId;
  });

  // 2. Mark 24 Indisputable Hall-of-Fame Poets (Golden Border ONLY, zero stat/score bonus)
  const HALL_OF_FAME_24 = new Set([
    'quyuan', 'libai', 'dufu', 'sushi',
    'homer', 'sappho', 'virgil', 'dante', 'shakespeare',
    'basho', 'rumi', 'hafiz', 'omar_khayyam', 'tagore',
    'goethe', 'blake', 'pushkin', 'baudelaire', 'whitman', 'dickinson',
    'rilke', 'eliot', 'neruda', 'celan'
  ]);
  CHARS.forEach(c => {
    c.hallOfFame = HALL_OF_FAME_24.has(c.id);
  });

  // 3. Batch 1 Bespoke Moves & Unique Supers for 12 Hall-of-Fame Poets (authentic titles/lines, zero stat bonus)
  const HOF_BATCH1_MOVES = {
    dante: {
      special:  { nameZh: '新生', name: 'Vita Nuova', spType: 'dante_vita_nuova', glyph: '星' },
      special2: { nameZh: '煉獄之階', name: 'Purgatorio', spType: 'dante_purgatorio_ascend', glyph: '階' },
      super:    { nameZh: '神曲・天堂玫瑰', name: 'Divina Commedia · Rosa Candida', superType: 'dante_divina_commedia' }
    },
    homer: {
      special:  { nameZh: '伊利亞德', name: 'Iliad', spType: 'homer_achilles_spear', glyph: '盾' },
      special2: { nameZh: '奧德賽', name: 'Odyssey', spType: 'homer_wine_sea_arc', glyph: '海' },
      super:    { nameZh: '奧德賽・酒色之海', name: 'Odyssey · Wine-Dark Sea', superType: 'homer_wine_dark_sea' }
    },
    shakespeare: {
      special:  { nameZh: '十四行詩', name: 'Sonnets', spType: 'shakespeare_sonnet_folio', glyph: '詩' },
      special2: { nameZh: '仲夏夜之夢', name: 'A Midsummer Night’s Dream', spType: 'shakespeare_midsummer_orb', glyph: '夢' },
      super:    { nameZh: '暴風雨・環球星幕', name: 'The Tempest · Globe Stage', superType: 'shakespeare_tempest_globe' }
    },
    goethe: {
      special:  { nameZh: '色彩論', name: 'Theory of Colours', spType: 'goethe_prism_ray', glyph: '光' },
      special2: { nameZh: '魔王', name: 'Erlkönig', spType: 'goethe_erlkonig_dash', glyph: '霧' },
      super:    { nameZh: '浮士德・永恆之光', name: 'Faust · Eternal Light', superType: 'goethe_faust_spectrum' }
    },
    sappho: {
      special:  { nameZh: '致阿芙蘿黛蒂', name: 'Hymn to Aphrodite', spType: 'sappho_lyre_chord', glyph: '琴' },
      special2: { nameZh: '月落星沉', name: 'The Moon Has Set', spType: 'sappho_moon_petal', glyph: '月' },
      super:    { nameZh: '萊斯博斯七弦琴', name: 'Lyre of Lesbos', superType: 'sappho_lesbos_lyre' }
    },
    virgil: {
      special:  { nameZh: '牧歌', name: 'Eclogues', spType: 'virgil_pastoral_reed', glyph: '枝' },
      special2: { nameZh: '農事詩', name: 'Georgics', spType: 'virgil_georgic_arc', glyph: '穗' },
      super:    { nameZh: '埃涅阿斯紀・金枝', name: 'Aeneid · Golden Bough', superType: 'virgil_aeneid_laurel' }
    },
    quyuan: {
      special:  { nameZh: '九歌・山鬼', name: 'Nine Songs · Mountain Spirit', spType: 'quyuan_orchid_stream', glyph: '蘭' },
      special2: { nameZh: '天問', name: 'Heavenly Questions', spType: 'quyuan_heaven_question', glyph: '問' },
      super:    { nameZh: '離騷・飛龍驂乘', name: 'Li Sao · Celestial Chariot', superType: 'quyuan_lisao_chariot' }
    },
    pushkin: {
      special:  { nameZh: '葉甫蓋尼·奧涅金', name: 'Eugene Onegin', spType: 'pushkin_duel_quill', glyph: '羽' },
      special2: { nameZh: '冬日之夜', name: 'Winter Evening', spType: 'pushkin_winter_swirl', glyph: '雪' },
      super:    { nameZh: '青銅騎士・涅瓦河', name: 'The Bronze Horseman', superType: 'pushkin_bronze_horseman' }
    },
    blake: {
      special:  { nameZh: '天真之歌', name: 'Songs of Innocence', spType: 'blake_lamb_radiance', glyph: '羊' },
      special2: { nameZh: '經驗之歌', name: 'Songs of Experience', spType: 'blake_tyger_ember', glyph: '虎' },
      super:    { nameZh: '猛虎・恐懼的對稱', name: 'The Tyger · Fearful Symmetry', superType: 'blake_tyger_symmetry' }
    },
    omar_khayyam: {
      special:  { nameZh: '魯拜集・酒壺', name: 'Rubaiyat · Wine Vessel', spType: 'khayyam_celestial_cup', glyph: '爵' },
      special2: { nameZh: '魯拜集・星盤', name: 'Rubaiyat · Astrolabe', spType: 'khayyam_star_disc', glyph: '星' },
      super:    { nameZh: '魯拜集・內沙布爾星盤', name: 'Rubaiyat · Nishapur Astrolabe', superType: 'khayyam_rubaiyat_astrolabe' }
    },
    libai: {
      light:    { nameZh: '俠客行', name: 'Ballad of the Gallant' },
      heavy:    { nameZh: '將進酒', name: 'Bring in the Wine' },
      special:  { nameZh: '月下獨酌', name: 'Drinking Alone Beneath the Moon' },
      special2: { nameZh: '行路難', name: 'Hard Is the Way of the World' },
      super:    { nameZh: '望廬山瀑布・銀河九天', name: 'Mount Lu Waterfall · Milky Way' }
    },
    sushi: {
      light:    { nameZh: '定風波', name: 'Calming the Waves' },
      heavy:    { nameZh: '水調歌頭', name: 'Prelude to Water Melody' },
      special:  { nameZh: '念奴嬌・赤壁懷古', name: 'Memories of Red Cliff' },
      special2: { nameZh: '飲湖上初晴後雨', name: 'Drinking at West Lake' },
      super:    { nameZh: '前赤壁賦・大江東去', name: 'Ode on the Red Cliff' }
    }
  };

  CHARS.forEach(c => {
    const patch = HOF_BATCH1_MOVES[c.id];
    if (!patch || !c.moves) return;
    ['light', 'heavy', 'special', 'special2', 'super'].forEach(k => {
      if (patch[k] && c.moves[k]) Object.assign(c.moves[k], patch[k]);
    });
  });

// === STEP-6 HALL OF FAME 24 BATCH 2 BESPOKE MOVES ===
  const HOF_BATCH2_MOVES = {
    dufu: {
      light:    { nameZh: '春望', name: 'Spring View' },
      heavy:    { nameZh: '聞官軍收河南河北', name: 'Recovering the Central Plain' },
      special:  { nameZh: '茅屋為秋風所破歌', name: 'Thatched Cottage in the Autumn Gale', spType: 'dufu_thatched_gale', glyph: '茅' },
      special2: { nameZh: '望岳', name: 'Gazing at Mount Tai', spType: 'dufu_mount_tai', glyph: '岳' },
      super:    { nameZh: '登高・落木長江', name: 'Climbing High · Boundless Yangtze', superType: 'dufu_autumn_gale' }
    },
    basho: {
      light:    { nameZh: '奧之細道', name: 'Oku no Hosomichi' },
      heavy:    { nameZh: '夏草呀', name: 'Summer Grasses' },
      special:  { nameZh: '古池呀・青蛙躍入', name: 'The Old Pond', spType: 'basho_old_pond_ripple', glyph: '池' },
      special2: { nameZh: '猿蓑', name: 'Monkey’s Raincoat (Sarumino)', spType: 'basho_cicada_stillness', glyph: '蟬' },
      super:    { nameZh: '古池・水之音', name: 'Old Pond · Sound of Water', superType: 'basho_old_pond_satori' }
    },
    rumi: {
      light:    { nameZh: '蘆笛之歌', name: 'Song of the Reed' },
      heavy:    { nameZh: '客棧', name: 'The Guest House' },
      special:  { nameZh: '沙姆斯詩集', name: 'Divan-e Shams', spType: 'rumi_sema_whirl', glyph: '旋' },
      special2: { nameZh: '瑪斯納維', name: 'Masnavi', spType: 'rumi_reed_flute_arc', glyph: '笛' },
      super:    { nameZh: '瑪斯納維・太陽迴旋', name: 'Masnavi · Whirling Sun', superType: 'rumi_whirling_sun' }
    },
    hafiz: {
      light:    { nameZh: '設拉子詩集', name: 'Divan of Hafiz' },
      heavy:    { nameZh: '加扎勒', name: 'Ghazal' },
      special:  { nameZh: '夜鶯與玫瑰', name: 'Nightingale and Rose', spType: 'hafiz_rose_petals', glyph: '玫' },
      special2:  { nameZh: '酒杯倒影', name: 'Cup of Jamshid', spType: 'hafiz_wine_mirror', glyph: '盞' },
      super:    { nameZh: '設拉子詩集・夜鶯玫瑰', name: 'Divan of Shiraz · Rose Garden', superType: 'hafiz_shiraz_divan' }
    },
    tagore: {
      light:    { nameZh: '新月集', name: 'The Crescent Moon' },
      heavy:    { nameZh: '園丁集', name: 'The Gardener' },
      special:  { nameZh: '飛鳥集', name: 'Stray Birds', spType: 'tagore_stray_birds', glyph: '鳥' },
      special2: { nameZh: '泰戈爾金蓮', name: 'Gitanjali · Golden Lotus', spType: 'tagore_lotus_beam', glyph: '蓮' },
      super:    { nameZh: '吉檀迦利・天國之光', name: 'Gitanjali · Heaven of Freedom', superType: 'tagore_gitanjali_lotus' }
    },
    baudelaire: {
      light:    { nameZh: '巴黎的憂鬱', name: 'Paris Spleen' },
      heavy:    { nameZh: '應和', name: 'Correspondences' },
      special:  { nameZh: '信天翁', name: 'The Albatross', spType: 'baudelaire_albatross_wing', glyph: '鷗' },
      special2:  { nameZh: '遠行', name: 'The Voyage', spType: 'baudelaire_spleen_mist', glyph: '霧' },
      super:    { nameZh: '惡之華・深淵之花', name: 'Les Fleurs du mal', superType: 'baudelaire_fleurs_du_mal' }
    },
    whitman: {
      light:    { nameZh: '自我之歌', name: 'Song of Myself' },
      heavy:    { nameZh: '大路之歌', name: 'Song of the Open Road' },
      special:  { nameZh: '草葉集', name: 'Leaves of Grass', spType: 'whitman_grass_blades', glyph: '草' },
      special2:  { nameZh: '渡布魯克林渡口', name: 'Crossing Brooklyn Ferry', spType: 'whitman_ferry_tide', glyph: '渡' },
      super:    { nameZh: '草葉集・宇宙浩歌', name: 'Leaves of Grass · Cosmos', superType: 'whitman_leaves_of_grass' }
    },
    dickinson: {
      light:    { nameZh: '我為美而死', name: 'I died for Beauty' },
      heavy:    { nameZh: '靈魂選擇自己的伴侶', name: 'The Soul selects her own Society' },
      special:  { nameZh: '我聽見蒼蠅嗡鳴', name: 'I heard a Fly buzz' },
      special2: { nameZh: '這是我寫給世界的信', name: 'This is my letter to the World', spType: 'dickinson_letter_folio', glyph: '信' },
      super:    { nameZh: '希望是有羽毛的東西', name: 'Hope is the thing with feathers', superType: 'dickinson_hope_feathers' }
    },
    rilke: {
      light:    { nameZh: '時辰之書', name: 'The Book of Hours' },
      heavy:    { nameZh: '豹', name: 'The Panther' },
      special:  { nameZh: '致奧爾甫斯的十四行詩', name: 'Sonnets to Orpheus', spType: 'rilke_orpheus_lyre', glyph: '琴' },
      special2: { nameZh: '阿波羅古軀', name: 'Archaic Torso of Apollo', spType: 'rilke_apollo_light', glyph: '光' },
      super:    { nameZh: '杜伊諾哀歌・天使降臨', name: 'Duino Elegies · Every Angel', superType: 'rilke_duino_angels' }
    },
    eliot: {
      light:    { nameZh: '普魯弗洛克的情歌', name: 'The Love Song of J. Alfred Prufrock' },
      heavy:    { nameZh: '空心人', name: 'The Hollow Men' },
      special:  { nameZh: '四首四重奏', name: 'Four Quartets', spType: 'eliot_quartet_rings', glyph: '時' },
      special2: { nameZh: '荒原・水之死', name: 'The Waste Land · Death by Water', spType: 'eliot_thames_mist', glyph: '霧' },
      super:    { nameZh: '荒原・雷霆所言', name: 'The Waste Land · What the Thunder Said', superType: 'eliot_waste_land_thunder' }
    },
    neruda: {
      light:    { nameZh: '二十首情詩和一首絕望的歌', name: 'Twenty Love Poems' },
      heavy:    { nameZh: '大地上的居所', name: 'Residence on Earth' },
      special:  { nameZh: '元素頌', name: 'Elemental Odes', spType: 'neruda_pacific_swell', glyph: '海' },
      special2: { nameZh: '馬丘比丘之巔', name: 'The Heights of Macchu Picchu', spType: 'neruda_andes_stone', glyph: '峰' },
      super:    { nameZh: '漫歌・美洲潮汐', name: 'Canto General · Pacific Tide', superType: 'neruda_canto_general' }
    },
    celan: {
      light:    { nameZh: '罌粟與記憶', name: 'Poppy and Memory' },
      heavy:    { nameZh: '語言柵欄', name: 'Speech-Grille' },
      special:  { nameZh: '呼吸轉折', name: 'Breathturn', spType: 'celan_breathturn_ice', glyph: '息' },
      special2: { nameZh: '子午線', name: 'The Meridian', spType: 'celan_meridian_arc', glyph: '線' },
      super:    { nameZh: '死亡賦格・子午線', name: 'Todesfuge · The Meridian', superType: 'celan_todesfuge_meridian' }
    }
  };
  // Set dickinson special spType cleanly
  HOF_BATCH2_MOVES.dickinson.special = { nameZh: '我聽見蒼蠅嗡鳴', name: 'I heard a Fly buzz', spType: 'dickinson_dash_quill', glyph: '羽' };

  CHARS.forEach(c => {
    const patch = HOF_BATCH2_MOVES[c.id];
    if (!patch || !c.moves) return;
    ['light', 'heavy', 'special', 'special2', 'super'].forEach(k => {
      if (patch[k] && c.moves[k]) Object.assign(c.moves[k], patch[k]);
    });
  });

  if (window.KOP_PACKS && typeof window.KOP_PACKS.apply === 'function') window.KOP_PACKS.apply(CHARS, STAGES);

  return {
    MOVEMENTS,
    STAGES,
    CHARS,
    SYNERGIES,
    STANZA_FORMS,
    MUSE_ORBS,
    MASTERY_RANKS,
    TOWER_RELICS,
    charById: id => CHARS.find(c => c.id === id) || CHARS[0],
    getSynergy: teamIds => {
      for (const s of SYNERGIES) {
        if (s.ids.every(id => teamIds.includes(id))) return s;
      }
      return { name:'WORLD CONTEMPORARY ALLIANCE · 當代世界詩人聯軍', bonus:'Balanced Muse Flow' };
    }
  };
})();
