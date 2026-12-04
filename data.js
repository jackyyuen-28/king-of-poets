/* ============================================================================
   THE KING OF POETS — DATA ARCHIVE (24 CONTEMPORARY POETS & 12 STAGES)
   ============================================================================ */
'use strict';

window.POET_DATA = (function(){

  const MOVEMENTS = [
    { id: 'all',      label: 'ALL 24 POETS',         labelZh: '全部 24 位詩人', color: '#ffd166' },
    { id: 'giants',   label: 'MODERN LAUREATES',     labelZh: '世界桂冠巨匠',   color: '#5ce1e6' },
    { id: 'beat',     label: 'BEAT & CONFESSIONAL',  labelZh: '垮掉與自白派',   color: '#ff6b6b' },
    { id: 'eastasia', label: 'EAST ASIAN VANGUARD',  labelZh: '東亞當代先鋒',   color: '#80ed99' },
    { id: 'vanguard', label: '21ST C. & MYTHIC',     labelZh: '廿一世紀新銳',   color: '#d5b8ff' }
  ];

  // 12 Unique Stages with real, visible interactive battlefield gimmicks
  const STAGES = [
    {
      id: 'islanegra', name: 'ISLA NEGRA PACIFIC CLIFFS', nameZh: '智利黑島 · 太平洋懸崖',
      poet: 'Pablo Neruda · Derek Walcott',
      sky: ['#163b6e', '#5693c4', '#f2c17d'], accent: '#f3c65f', floorCol: '#9b866d',
      gimmickId: 'tide',
      gimmick: 'PACIFIC TIDE · 太平洋湧浪 (每12秒巨浪橫掃地面推開站立者，可跳躍閃避)',
      lore: 'Neruda’s driftwood house perched above crashing Chilean breakers, lighthouse beams, and figurehead statues.',
      loreZh: '聶魯達面向太平洋的智利黑島故居：木造船首像陽台、燈塔光束、與不斷拍岸的巨型海浪。'
    },
    {
      id: 'sixgallery', name: 'SIX GALLERY JAZZ LOFT 1955', nameZh: '舊金山六畫廊 · 1955爵士夜',
      poet: 'Allen Ginsberg · Joy Harjo',
      sky: ['#1a0e29', '#4a1d3d', '#8c3b4a'], accent: '#ff9f1c', floorCol: '#594136',
      gimmickId: 'jazzbeat',
      gimmick: 'JAZZ BEAT PULSE · 爵士節拍共振 (節拍燈閃爍時命中雙倍集氣與傷害加成)',
      lore: 'The crowded San Francisco auto-shop gallery where Ginsberg premiered "Howl" amid saxophones and wine.',
      loreZh: '1955年10月金斯堡首次朗誦《嚎叫》的舊金山磚牆車庫畫廊，薩克斯風、爵士鼓點與熱血觀眾共振。'
    },
    {
      id: 'londonflat', name: '4 A.M. PRIMROSE STREET', nameZh: '倫敦凌晨四點 · 鐘罩書房街',
      poet: 'Sylvia Plath · T.S. Eliot',
      sky: ['#091326', '#1b3052', '#3c5678'], accent: '#ff5d73', floorCol: '#4b4e5e',
      gimmickId: 'fever4am',
      gimmick: '4 A.M. FEVER · 凌晨四點狂熱 (血量低於40%時觸發火鳳凰餘燼，攻速與威力+25%)',
      lore: 'Frosty London gaslamps and glowing 4 a.m. typewriter windows where Plath wrote her fiercest Ariel verses.',
      loreZh: '寒冬凌晨四點的倫敦煤氣燈街道與暖黃窗燈，普拉斯於破曉前以疾書點燃《愛麗兒》的奇蹟時刻。'
    },
    {
      id: 'apollo', name: 'HARLEM APOLLO PROMENADE', nameZh: '紐約哈林 · 阿波羅霓虹大道',
      poet: 'Maya Angelou · Amanda Gorman',
      sky: ['#260d24', '#631d3d', '#b84b4b'], accent: '#ffd166', floorCol: '#574852',
      gimmickId: 'spotlight',
      gimmick: 'SOUL SPOTLIGHT · 靈魂聚光燈 (舞台聚光燈左右巡迴，站在光柱內持續回復氣條)',
      lore: 'Art-deco theater marquee pulsing with chasing bulbs along Harlem’s historic cultural avenue.',
      loreZh: '閃爍著復古霓虹燈牌的紐約哈林區阿波羅劇院大街，安傑洛與新生代桂冠詩人在此發聲。'
    },
    {
      id: 'galilee', name: 'GALILEE OLIVE TERRACE', nameZh: '加利利山丘 · 千年橄欖石階',
      poet: 'Mahmoud Darwish · Anne Carson',
      sky: ['#274640', '#6d8c6e', '#e6c88a'], accent: '#ede4cc', floorCol: '#b39c7d',
      gimmickId: 'roots',
      gimmick: 'OLIVE ROOTS · 大地根系 (防禦完全免疫削血傷害，並強化反擊窗口)',
      lore: 'Sunlit limestone arches, gnarled olive trees, and calligraphy carried across Mediterranean hills.',
      loreZh: '地中海金色陽光下的石灰岩古拱門、蒼勁橄欖樹與隨風飄揚的手寫詩行，銘刻故土記憶。'
    },
    {
      id: 'krakow', name: 'KRAKÓW CLOCKWORK SALON', nameZh: '克拉科夫 · 超現實拼貼時鐘廣場',
      poet: 'Wisława Szymborska · Miroslav Holub',
      sky: ['#1d354d', '#4c7380', '#b5c9b6'], accent: '#9bf6ff', floorCol: '#7f787d',
      gimmickId: 'clockwork',
      gimmick: 'NOTHING TWICE · 時空拼貼 (每14秒背景巨鐘敲響，場上生成雙倍靈感詩眼球)',
      lore: 'European cobblestone plaza beneath surrealist paper-collage skies, brass gears, and roaming black cats.',
      loreZh: '辛波絲卡鍾愛的超現實拼貼天空、巨大黃銅時鐘齒輪、哥德尖塔與屋頂漫步的黑貓。'
    },
    {
      id: 'mossbawn', name: 'MOSSBAWN PEAT & STONES', nameZh: '愛爾蘭莫斯邦 · 泥炭古石陣',
      poet: 'Seamus Heaney · Dylan Thomas',
      sky: ['#162925', '#345443', '#8ca87d'], accent: '#e0b370', floorCol: '#5c4b3b',
      gimmickId: 'bogtremor',
      gimmick: 'BOG TREMORS · 地脈泥炭噴發 (重擊與摔技會引發局部地脈噴湧，擊飛近距離對手)',
      lore: 'Emerald Irish mist, megalithic standing stones, peat stacks, and glowing ancestral embers.',
      loreZh: '愛爾蘭翠綠霧靄中的遠古巨石陣與泥炭地脈，希尼以如槍之筆挖掘歷史與大地的記憶。'
    },
    {
      id: 'coyoacan', name: 'COYOACÁN SUNSTONE TEMPLE', nameZh: '墨西哥太陽石 · 金星曆法神殿',
      poet: 'Octavio Paz · Ada Limón',
      sky: ['#4a150b', '#9e3819', '#f29f3d'], accent: '#ff9f43', floorCol: '#a67b5b',
      gimmickId: 'sunstone',
      gimmick: 'VENUS CYCLE 584 · 金星曆法輪轉 (太陽石旋轉至黃金相位時，所有必殺與超必殺+25%威力)',
      lore: 'Terracotta steps beneath the colossal rotating Piedra del Sol and golden marigold petals.',
      loreZh: '赭紅陶瓦階梯與懸浮天際的阿茲特克太陽曆石，每當金星相位對齊即綻放灼熱詩光。'
    },
    {
      id: 'victoria', name: 'VICTORIA HARBOUR HKIPN', nameZh: '香港維多利亞港 · 國際詩歌之夜',
      poet: 'Bei Dao 北島 · Xi Xi 西西',
      sky: ['#091c3a', '#1b4978', '#5282ad'], accent: '#70d6ff', floorCol: '#697282',
      gimmickId: 'typhoon',
      gimmick: 'HARBOUR WIND · 維港詩風 (空中跳躍滯空更遠、紙鶴與飛行道具速度提升)',
      lore: 'Neon Hong Kong waterfront, red-sail junk boat, mist-wrapped Lion Rock, and glowing poetic banners.',
      loreZh: '璀璨維港霓虹夜景、張保仔紅帆船與獅子山薄霧，「香港國際詩歌之夜」的傳奇水岸擂台。'
    },
    {
      id: 'seoul', name: 'SEOUL GLASS DRAWER SNOW', nameZh: '首爾韓屋雪庭 · 玻璃抽屜',
      poet: 'Han Kang 韓江 · Kim Hyesoon 金惠順',
      sky: ['#1c2738', '#4b5f7a', '#b8c8d8'], accent: '#e6ffe9', floorCol: '#8a8e99',
      gimmickId: 'whitesnow',
      gimmick: 'WHITE SNOW BLOOM · 白雪綻放 (殘血階段飄落白山茶花瓣，緩慢回復體力與緩解僵直)',
      lore: 'Quiet Korean hanok eaves under drifting white snow, luminous glass drawers, and crimson camellias.',
      loreZh: '靜謐飄雪的傳統韓屋飛簷與發光玻璃抽屜，寒冬之中白山茶與生命植物悄然破雪而出。'
    },
    {
      id: 'babel', name: 'THE LIBRARY OF BABEL', nameZh: '波赫士 · 巴別無限圖書館',
      poet: 'Jorge Luis Borges · Paul Celan',
      sky: ['#161021', '#2c1e3d', '#543b66'], accent: '#ffd166', floorCol: '#473a35',
      gimmickId: 'mirrors',
      gimmick: 'HEX MIRROR PORTALS · 六角鏡像門 (場邊鏡門可將飛來的飛行道具折射反彈！)',
      lore: 'Infinite hexagonal bookshelves receding into eternity, floating brass astrolabes, and golden mirrors.',
      loreZh: '無限延伸的六角形書架迴廊、懸浮黃銅星盤與映照宇宙奇點「阿萊夫」的神秘雙鏡。'
    },
    {
      id: 'wasteland', name: 'TWILIGHT BRIDGE & STARLIGHT', nameZh: '暮光詩橋 · 廿一世紀星河總決賽',
      poet: 'Ocean Vuong · Louise Glück · Tanikawa',
      sky: ['#0c0d24', '#2b1d47', '#73446e'], accent: '#c8d6f0', floorCol: '#59556e',
      gimmickId: 'echo',
      gimmick: 'VERSE ECHO · 詩韻迴響 (每次發動超必殺技後，地面將留下發光詩陣持續加乘速度)',
      lore: 'A luminous twilight bridge across glassy water where butterflies, iris petals, and starlight converge.',
      loreZh: '橫跨鏡面長河的暮光橋樑，帝王蝶、鳶尾花瓣與兩億光年的星塵於當代詩歌終極戰場交會。'
    }
  ];

  // 24 Contemporary & Modern World Poets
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
      bio:'1971 Nobel Laureate. Transformed everyday objects—onions, socks, salt—and the vast Pacific into revolutionary cosmic verse.',
      bioZh:'1971年諾貝爾文學獎得主。擅長將洋蔥、鹽、船隻與太平洋巨浪化為充滿感官張力的元素詩篇。',
      knowledge:'Wrote exclusively in green ink (the color of hope) and filled his Isla Negra home with ship figureheads.',
      knowledgeZh:'終生偏愛以象徵希望的綠墨水寫作，並在智利黑島故居收藏滿屋巨大航海船首像。',
      moves:{
        light:{name:'Green Ink Slash', nameZh:'綠墨疾劃', dmg:6, range:104, startup:0.06, active:0.09, recovery:0.12, kb:80,
          poem:'"Tonight I can write the saddest lines."', poemZh:'「今夜我可以寫出最悲傷的詩句。」', src:'Twenty Love Poems (1924)'},
        heavy:{name:'Cherry Anchor', nameZh:'春櫻重錨擊', dmg:15, range:128, startup:0.16, active:0.11, recovery:0.24, kb:230,
          poem:'"I want to do with you what spring does with the cherry trees."', poemZh:'「我想在你身上做春天在櫻桃樹上做的事。」', src:'Twenty Love Poems (1924)'},
        special:{name:'Crystal Onion Bomb', nameZh:'水晶洋蔥海嘯', spType:'bounce_wave', dmg:12, color:'#f3c65f', glyph:'蔥',
          poem:'"Onion, luminous flask, petal by petal your crystal was formed."', poemZh:'「洋蔥啊，發光的燒瓶，你的水晶由花瓣層層凝結。」', src:'Elemental Odes (1954)'},
        special2:{name:'Pacific Geyser', nameZh:'太平洋怒潮昇龍', spType:'antiair_pillar', dmg:13, color:'#2ec4b6', glyph:'浪',
          poem:'"I need the sea because it teaches me."', poemZh:'「我需要大海，因為它教導我一切。」', src:'The Sea (1964)'},
        super:{name:'Macchu Picchu Storm', nameZh:'馬丘比丘天雷史詩', dmg:28, color:'#f3c65f',
          poem:'"Rise up to be born with me, my brother!"', poemZh:'「與我一同崛起誕生吧，我的兄弟！」', src:'Canto General (1950)'}
      }
    },
    {
      id:'angelou', name:'ANGELOU', fullName:'MAYA ANGELOU', nameZh:'瑪雅·安傑洛',
      country:'USA', flag:'🇺🇸', years:'1928–2014', movement:'giants',
      archetype:'COUNTER BRAWLER · 鋼鐵反擊', style:'PHENOMENAL CROWN',
      topCol:'#d47a14', accentCol:'#ffd166', pantsCol:'#4a1e08', skin:'#7d4620', hair:'#181210', eyeCol:'#18100d',
      outfit:'shawl', hairStyle:'turban', glasses:false, facial:'none', prop:'mic', companion:'bird',
      homeStage:3, pitch:1.08, stats:[4,3,3,5],
      words:['DIGNITY! 尊嚴','RHYTHM! 韻律','UNBOWED! 不屈','I RISE! 奮起'],
      bio:'Poet, dancer, and civil rights icon whose rhythmic cadence turned historical pain into unstoppable golden resilience.',
      bioZh:'美國詩人、舞者與民權運動領袖，以如鼓點般雄渾的節奏將歷史傷痛淬鍊為不屈的金色力量。',
      knowledge:'After five years of childhood muteness, she regained her voice by memorizing and reciting world poetry aloud.',
      knowledgeZh:'童年曾失語五年，透過反覆背誦與朗讀世界經典詩作重新尋回聲音，最終震撼總統就職典禮。',
      moves:{
        light:{name:'Calypso Whip', nameZh:'卡利普索旋擊', dmg:6, range:100, startup:0.06, active:0.09, recovery:0.12, kb:70,
          poem:'"A free bird leaps on the back of the wind."', poemZh:'「自由的鳥兒躍上風的脊背。」', src:'Caged Bird (1983)'},
        heavy:{name:'Unbowed Crown', nameZh:'昂首后冠重擊', dmg:15, range:120, startup:0.15, active:0.11, recovery:0.24, kb:225,
          poem:'"Leaving behind nights of terror and fear / I rise."', poemZh:'「將恐懼與驚駭的黑夜拋諸腦後／我奮起。」', src:'Still I Rise (1978)'},
        special:{name:'Still I Rise Parry', nameZh:'金沙當身反擊', spType:'counter', dmg:18, color:'#ffd166', glyph:'起',
          poem:'"You may trod me in the very dirt / But still, like dust, I’ll rise."', poemZh:'「你或許將我踐踏於泥土深處／但如塵土般，我仍將奮起。」', src:'Still I Rise (1978)'},
        special2:{name:'Golden Wing Upper', nameZh:'金翼昇空破', spType:'dash_upper', dmg:13, color:'#ffb703', glyph:'翼',
          poem:'"The caged bird sings with a fearful trill of things unknown."', poemZh:'「籠中鳥以顫抖的歌喉歌唱未知的自由。」', src:'Caged Bird (1983)'},
        super:{name:'Phenomenal Dawn', nameZh:'非凡女性破籠聖光', dmg:27, color:'#ffd166',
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
      bio:'Palestinian laureate whose lyrical precision turned exile, coffee at dawn, and olive trees into monumental architecture.',
      bioZh:'阿拉伯當代最偉大的抒情詩人之一，以黎明麵包香、咖啡與橄欖樹構築跨越流離的精神家園。',
      knowledge:'His public poetry readings packed soccer stadiums with tens of thousands of cheering listeners.',
      knowledgeZh:'他的公開詩歌朗誦會經常座無虛席，數萬聽眾湧入體育館齊聲合唱其詩句。',
      moves:{
        light:{name:'Olive Rapier', nameZh:'橄欖枝快劍', dmg:6, range:105, startup:0.07, active:0.08, recovery:0.12, kb:70,
          poem:'"On this earth what makes life worth living: the aroma of bread at dawn."', poemZh:'「這片大地上值得活下去的事物：黎明時分麵包的香氣。」', src:'On This Earth (1985)'},
        heavy:{name:'Mural Stele Cleave', nameZh:'壁畫石碑重斬', dmg:15, range:124, startup:0.17, active:0.11, recovery:0.25, kb:220,
          poem:'"One day I will become what I want: a thought that no sword can bear."', poemZh:'「總有一天我會成為我所願：連刀劍也無法承載的思想。」', src:'Mural (2000)'},
        special:{name:'Calligraphy Shield', nameZh:'書法詩牆佈陣', spType:'wall_trap', dmg:9, color:'#ede4cc', glyph:'碑',
          poem:'"We have on this earth what makes life worth living."', poemZh:'「我們在這片大地上擁有讓生命值得活下去的一切。」', src:'On This Earth (1985)'},
        special2:{name:'Paper Swallow Dart', nameZh:'紙燕書法穿刺', spType:'fast_proj', dmg:11, color:'#80ed99', glyph:'燕',
          poem:'"We travel like other people, but we return to nowhere."', poemZh:'「我們如他人般遠行，卻無處可歸。」', src:'We Travel Like Other People'},
        super:{name:'50,000 Identity Cards', nameZh:'五萬張身分證星雨', dmg:27, color:'#ede4cc',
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
      bio:'1996 Nobel Laureate ("Mozart of Poetry"). Dissects cosmic absurdity using black cats, onions, grains of sand, and paper collages.',
      bioZh:'1996年諾貝爾文學獎得主，被譽為「詩界莫札特」。以幽默反諷、空屋黑貓與拼貼卡片解構宇宙奧秘。',
      knowledge:'Loved crafting witty surrealist postcard collages (wyklejanki) and praised the phrase "I don’t know."',
      knowledgeZh:'生前極愛親手剪貼超現實主義拼貼明信片贈友，並認為「我不知道」是詩人最誠實的宣言。',
      moves:{
        light:{name:'Collage Snip', nameZh:'拼貼銀剪連擊', dmg:5, range:100, startup:0.05, active:0.08, recovery:0.11, kb:60,
          poem:'"I prefer the absurdity of writing poems to the absurdity of not writing poems."', poemZh:'「我偏愛寫詩的荒謬，勝過不寫詩的荒謬。」', src:'Possibilities (1993)'},
        heavy:{name:'Empty Room Cat', nameZh:'空屋黑貓奇襲', dmg:14, range:118, startup:0.15, active:0.11, recovery:0.23, kb:205,
          poem:'"Die—you can’t do that to a cat."', poemZh:'「死——你不能這樣對待一隻貓。」', src:'Cat in an Empty Apartment (1993)'},
        special:{name:'Grain of Sand Prism', nameZh:'膨脹沙粒稜鏡', spType:'grow_arc', dmg:11, color:'#bfe8ef', glyph:'沙',
          poem:'"We call it a grain of sand, but it calls itself neither grain nor sand."', poemZh:'「我們稱它為一粒沙，但它既不自稱粒，也不自稱沙。」', src:'View with a Grain of Sand'},
        special2:{name:'Collage Teleport', nameZh:'剪紙空間換位', spType:'teleport_strike', dmg:11, color:'#ffd166', glyph:'剪',
          poem:'"Nothing twice, nothing quite so."', poemZh:'「沒有什麼事會發生兩次，沒有什麼完全相同。」', src:'Nothing Twice (1957)'},
        super:{name:'Nothing Twice Chronos', nameZh:'絕對時空凍結大審判', dmg:26, color:'#9bf6ff',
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
      bio:'1995 Nobel Laureate. Excavated rural Irish farmyards, peat bogs, and Iron Age history with a pen held "snug as a gun."',
      bioZh:'1995年諾貝爾文學獎得主。以「安臥如槍」的鋼筆如父親鐵鍬般挖掘愛爾蘭泥炭沼澤與歷史深層記憶。',
      knowledge:'His final text message to his wife before passing read in Latin: "Noli timere" (Do not be afraid).',
      knowledgeZh:'離世前傳給妻子的最後簡訊以拉丁文寫下：「Noli timere」（不要害怕），成為當代文學動人傳奇。',
      moves:{
        light:{name:'Pen Bayonet', nameZh:'短筆如槍突刺', dmg:6, range:102, startup:0.07, active:0.08, recovery:0.13, kb:70,
          poem:'"Between my finger and my thumb / The squat pen rests; snug as a gun."', poemZh:'「在我的食指與拇指之間／短粗的鋼筆安臥；貼合如槍。」', src:'Digging (1966)'},
        heavy:{name:'Turf Spade Heave', nameZh:'祖傳鐵鍬掀地', dmg:16, range:132, startup:0.18, active:0.12, recovery:0.27, kb:245,
          poem:'"Nicking and slicing neatly, heaving sods over his shoulder."', poemZh:'「俐落地切入與剖開，將泥草塊甩過肩頭。」', src:'Digging (1966)'},
        special:{name:'Peat Quagmire', nameZh:'泥炭沼澤地陷', spType:'bog_trap', dmg:9, color:'#8a663d', glyph:'泥',
          poem:'"Between my finger and my thumb the squat pen rests. I’ll dig with it."', poemZh:'「短粗的鋼筆安臥指間。我將用這支筆挖掘。」', src:'Digging (1966)'},
        special2:{name:'Bog Boulder Lob', nameZh:'巨岩拋射重擊', spType:'boulder_arc', dmg:13, color:'#e0b370', glyph:'石',
          poem:'"We have no prairies to slice a big sun at evening—everywhere the eye concedes to encroaching horizon."', poemZh:'「我們沒有大草原可切落夕陽——地平線在泥沼盡頭逼近。」', src:'Bogland (1969)'},
        super:{name:'Tollund Bog King', nameZh:'圖倫泥沼古王巨掌', dmg:29, color:'#e0b370',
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
      bio:'1990 Nobel Laureate. Wove Aztec circular cosmology, surrealism, and Eastern mysticism into dazzling solar geometry.',
      bioZh:'1990年諾貝爾文學獎得主。融合阿茲特克循環宇宙觀與現代主義，寫出首尾相連的《太陽石》。',
      knowledge:'His masterpiece "Piedra de Sol" contains exactly 584 lines—matching the 584-day synodic cycle of Venus.',
      knowledgeZh:'長詩《太陽石》全篇精確共584行，對應阿茲特克曆法中金星會合週期的584天，末行接回首行無限循環。',
      moves:{
        light:{name:'Crystal Willow Whip', nameZh:'水晶垂柳鞭擊', dmg:6, range:106, startup:0.06, active:0.08, recovery:0.12, kb:70,
          poem:'"A willow of crystal, a poplar of water."', poemZh:'「一株水晶的垂柳，一棵水做的白楊。」', src:'Piedra de Sol (1957)'},
        heavy:{name:'Obsidian Burst', nameZh:'黑曜石迷宮爆裂', dmg:15, range:120, startup:0.17, active:0.11, recovery:0.25, kb:220,
          poem:'"Solitude is the profoundest fact of the human condition."', poemZh:'「孤獨是人類處境最深層的真相。」', src:'Labyrinth of Solitude'},
        special:{name:'Sunstone Chakram', nameZh:'迴旋太陽石飛輪', spType:'boomerang', dmg:12, color:'#ff9f43', glyph:'陽',
          poem:'"I go among galleries of sound, I flow among resonant presences."', poemZh:'「我穿行於聲音的長廊，流動於共鳴的存在之間。」', src:'Sunstone (1957)'},
        special2:{name:'Obsidian Reflector', nameZh:'黑曜石光環昇龍', spType:'antiair_pillar', dmg:12, color:'#ffd166', glyph:'耀',
          poem:'"To see the world as a poem, and the poem as a world."', poemZh:'「將世界視作一首詩，將詩歌視作整個世界。」', src:'The Bow and the Lyre'},
        super:{name:'584 Venus Corona', nameZh:'金星584日天頂日冕砲', dmg:28, color:'#ff9f43',
          poem:'"A tall fountain of wind that the wind arches, a tree that dances well-rooted."', poemZh:'「一柱被風彎曲的高聳水泉，一棵深扎根系而起舞的樹。」', src:'Sunstone (1957)'}
      }
    },

    // === MOVEMENT 2: BEAT, CONFESSIONAL & SURREALIST (6) ===
    {
      id:'plath', name:'PLATH', fullName:'SYLVIA PLATH', nameZh:'希薇亞·普拉斯',
      country:'USA / UK', flag:'🇺🇸', years:'1932–1963', movement:'beat',
      archetype:'GLASS CANNON · 紅蓮疾風', style:'4 A.M. ARIEL',
      topCol:'#b81d33', accentCol:'#ff8fa3', pantsCol:'#1f1924', skin:'#f5d4b8', hair:'#e09f3e', eyeCol:'#2b4c5e',
      outfit:'trench', hairStyle:'flowing', glasses:false, facial:'none', prop:'typewriter', companion:'bees',
      homeStage:2, pitch:1.30, stats:[4,5,3,4],
      words:['4 A.M.! 破曉','ARIEL! 愛麗兒','STING! 蜂刺','PHOENIX! 浴火'],
      bio:'Confessional trailblazer. Wrote with incandescent speed before dawn, turning personal rage and myth into razor-sharp music.',
      bioZh:'自白派詩歌先鋒。於倫敦凌晨四點的寒霧中疾書，將私人痛楚、蜂群意象與神話鍛造為熾熱如劍的詩律。',
      knowledge:'Drafted nearly all of "Ariel" at 4 a.m. in the icy weeks before dawn, fueled by black coffee and fierce discipline.',
      knowledgeZh:'《愛麗兒》中的絕大多數傑作皆誕生於凌晨四至六點的極速手寫稿，節奏如奔馬馳騁。',
      moves:{
        light:{name:'Typewriter Jab', nameZh:'打字機連打刺', dmg:5, range:96, startup:0.04, active:0.07, recovery:0.09, kb:55,
          poem:'"I am, I am, I am."', poemZh:'「我存在，我存在，我存在。」', src:'The Bell Jar (1963)'},
        heavy:{name:'Black Boot Stomp', nameZh:'黑靴烈焰踐踏', dmg:14, range:114, startup:0.14, active:0.10, recovery:0.22, kb:215,
          poem:'"You do not do, you do not do / Any more, black shoe."', poemZh:'「你再也不能，再也不能如此了，黑皮鞋。」', src:'Daddy (1962)'},
        special:{name:'Ariel Bee-Arrow', nameZh:'愛麗兒火矢與蜂群', spType:'dash_bees', dmg:12, color:'#ff8fa3', glyph:'蜂',
          poem:'"And I / Am the arrow, / The dew that flies, suicidal, at one with the drive."', poemZh:'「而我／就是那支箭，／飛濺的朝露，與衝動合而為一。」', src:'Ariel (1962)'},
        special2:{name:'Bell Jar Shatter', nameZh:'鐘罩碎裂昇空', spType:'antiair_pillar', dmg:12, color:'#ff4d6d', glyph:'碎',
          poem:'"To the person in the bell jar, blank and stopped as a dead baby, the world itself is the bad dream."', poemZh:'「對困在玻璃鐘罩裡的人而言，世界本身就是一場惡夢。」', src:'The Bell Jar (1963)'},
        super:{name:'Lady Lazarus Phoenix', nameZh:'拉撒路紅髮不死鳥', dmg:28, color:'#ff4d6d',
          poem:'"Out of the ash I rise with my red hair / And I eat men like air."', poemZh:'「我披著紅髮自灰燼中升起／我吞噬男人如呼吸空氣。」', src:'Lady Lazarus (1962)'}
      }
    },
    {
      id:'ginsberg', name:'GINSBERG', fullName:'ALLEN GINSBERG', nameZh:'艾倫·金斯堡',
      country:'USA', flag:'🇺🇸', years:'1926–1997', movement:'beat',
      archetype:'SONIC ZONER · 垮掉音波', style:'BREATH & JAZZ HOWL',
      topCol:'#f0ece1', accentCol:'#d5b8ff', pantsCol:'#2b4570', skin:'#e8c39e', hair:'#241b2b', eyeCol:'#241b16',
      outfit:'academic', hairStyle:'wildcurl', glasses:true, facial:'beard', prop:'harmonium', companion:'none',
      homeStage:1, pitch:0.65, stats:[4,3,5,4],
      words:['BREATH! 呼吸','JAZZ! 爵士','MOLOCH! 摩洛','HOLY! 神聖'],
      bio:'Prophet of the Beat Generation. Measured lines by physical breath and electrified postwar poetry with visionary jazz-cadence.',
      bioZh:'「垮掉的一代」靈魂導師。以肺活量長呼吸為詩行尺度，憑《嚎叫》引爆戰後全球詩歌與反文化革命。',
      knowledge:'Chanted mantras on an Indian pump harmonium and finger cymbals during stadium readings alongside rock legends.',
      knowledgeZh:'公開朗誦時常親手彈奏印度手風琴與指鈸，甚至與龐克搖滾樂團同台吟唱。',
      moves:{
        light:{name:'Cymbal Mantra Palm', nameZh:'指鈸真言掌', dmg:6, range:98, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"I’m with you in Rockland where you must feel very strange."', poemZh:'「我在洛克蘭與你同在，你在那裡一定感到無比陌生。」', src:'Howl (1956)'},
        heavy:{name:'Harmonium Roar', nameZh:'手風琴重音轟擊', dmg:15, range:124, startup:0.17, active:0.12, recovery:0.26, kb:235,
          poem:'"Angelheaded hipsters burning for the ancient heavenly connection!"', poemZh:'「天使頭顱的嬉皮士渴望那古老神聖的星夜連結！」', src:'Howl (1956)'},
        special:{name:'Six Gallery Howl', nameZh:'六畫廊文字巨浪', spType:'text_wave', dmg:12, color:'#d5b8ff', glyph:'嚎',
          poem:'"I saw the best minds of my generation destroyed by madness..."', poemZh:'「我看見我這一代最傑出的心靈毀於瘋狂……」', src:'Howl (1956)'},
        special2:{name:'Sunflower Sutra Burst', nameZh:'向日葵經螺旋衝擊', spType:'dash_upper', dmg:13, color:'#ffd166', glyph:'葵',
          poem:'"We’re not our skin of grime, we’re not our dread bleak dusty imageless locomotive!"', poemZh:'「我們不是滿身煤灰的外殼，我們內在閃耀著黃金向日葵！」', src:'Sunflower Sutra (1955)'},
        super:{name:'Moloch Iron Awakening', nameZh:'摩洛神鋼鐵大覺醒', dmg:27, color:'#d5b8ff',
          poem:'"Moloch whose mind is pure machinery! Holy! Holy! Holy!"', poemZh:'「摩洛！其心智是純粹的機器！神聖！神聖！神聖！」', src:'Howl & Footnote (1956)'}
      }
    },
    {
      id:'thomas', name:'DYLAN THOMAS', fullName:'DYLAN THOMAS', nameZh:'狄蘭·湯瑪斯',
      country:'WALES', flag:'🏴󠁧󠁢󠁷󠁬󠁳󠁿', years:'1914–1953', movement:'beat',
      archetype:'RAGE BRAWLER · 良夜狂拳', style:'VILLANELLE FURY',
      topCol:'#9e2a2b', accentCol:'#f5c256', pantsCol:'#e8dfd1', skin:'#e8b88a', hair:'#422819', eyeCol:'#2b3847',
      outfit:'brawler', hairStyle:'wildcurl', glasses:false, facial:'none', prop:'lantern', companion:'none',
      homeStage:6, pitch:0.68, stats:[5,3,3,3],
      words:['GREEN FUSE! 引信','BURN! 燃燒','RAGE! 怒吼','SUNLIGHT! 雙日'],
      bio:'Thundering Welsh bard whose villanelles hammer against darkness like twin beating hearts and blazing lanterns.',
      bioZh:'威爾斯抒情詩巨擘，將嚴格十九行維拉內拉格律化作對抗黑夜與死亡的鐵拳轟鳴。',
      knowledge:'His "Do not go gentle into that good night" alternates two hammering refrains that refuse silence.',
      knowledgeZh:'名篇〈不要溫順地走入那良夜〉以兩句反覆疊句交錯推進，如心跳抗拒熄滅的光明。',
      moves:{
        light:{name:'Green Fuse Hook', nameZh:'綠色引信左鉤拳', dmg:7, range:96, startup:0.07, active:0.09, recovery:0.12, kb:75,
          poem:'"The force that through the green fuse drives the flower drives my green age."', poemZh:'「穿過綠色引信催開鮮花的力量，也驅動我青翠的年華。」', src:'18 Poems (1934)'},
        heavy:{name:'Lantern Crusher', nameZh:'暮光提燈重鎚', dmg:16, range:118, startup:0.17, active:0.12, recovery:0.27, kb:245,
          poem:'"Rage, rage against the dying of the light."', poemZh:'「怒吼，怒吼，抗拒那將盡的光明。」', src:'Do Not Go Gentle (1951)'},
        special:{name:'Villanelle Rage Buff', nameZh:'良夜烈焰暴走衝鋒', spType:'rage_dash', dmg:13, color:'#f5c256', glyph:'怒',
          poem:'"Old age should burn and rave at close of day."', poemZh:'「暮年應在日落時分燃燒咆哮。」', src:'Do Not Go Gentle (1951)'},
        special2:{name:'Fern Hill Uppercut', nameZh:'蕨山昇龍破曉拳', spType:'dash_upper', dmg:14, color:'#80ed99', glyph:'昇',
          poem:'"Time held me green and dying / Though I sang in my chains like the sea."', poemZh:'「時間將我留於青翠與凋零之間／我仍如大海在鎖鏈中歌唱。」', src:'Fern Hill (1945)'},
        super:{name:'Twin Sun Supernova', nameZh:'雙日超新星大轟炸', dmg:29, color:'#f5c256',
          poem:'"Wild men who caught and sang the sun in flight!"', poemZh:'「狂人曾捕捉並歌唱飛馳的太陽！」', src:'Do Not Go Gentle (1951)'}
      }
    },
    {
      id:'celan', name:'PAUL CELAN', fullName:'PAUL CELAN', nameZh:'保羅·策蘭',
      country:'ROMANIA / FRANCE', flag:'🇫🇷', years:'1920–1970', movement:'beat',
      archetype:'PHANTOM MIXUP · 結晶幻影', style:'BREATHTURN SILENCE',
      topCol:'#2c354d', accentCol:'#c8d6f0', pantsCol:'#181a24', skin:'#e3c7b1', hair:'#1f1e24', eyeCol:'#222836',
      outfit:'longcoat', hairStyle:'parted', glasses:false, facial:'none', prop:'crystal', companion:'none',
      homeStage:10, pitch:0.72, stats:[3,4,4,5],
      words:['BREATHTURN! 轉折','POPPY! 罌粟','CRYSTAL! 結晶','ASH! 灰燼'],
      bio:'Master of postwar European hermetic poetry. Forged fractured silences, memory, and crystalline syntax into haunting music.',
      bioZh:'戰後歐陸密語詩巔峰大師。將歷史灰燼、留白與「呼吸轉折」（Atemwende）凝結為寒冽銳利的水晶句法。',
      knowledge:'Called a poem a "Flaschenpost" (message in a bottle) tossed into the sea toward an unknown human heart.',
      knowledgeZh:'稱詩歌為投向時間大海的「瓶中信」（Flaschenpost），等待遙遠彼岸的心靈拾起。',
      moves:{
        light:{name:'Breathturn Edge', nameZh:'呼吸轉折晶刃', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Breathturn—who knows whose crystal we dress?"', poemZh:'「呼吸轉折——誰知我們正為誰的水晶披衣？」', src:'Atemwende (1967)'},
        heavy:{name:'Poppy Memory Cleave', nameZh:'罌粟與記憶暗斬', dmg:15, range:118, startup:0.16, active:0.11, recovery:0.24, kb:215,
          poem:'"We love each other like poppy and memory."', poemZh:'「我們相愛，如罌粟與記憶。」', src:'Corona (1952)'},
        special:{name:'Five-Shard Vortex', nameZh:'五連冰晶折躍', spType:'crystal_fan', dmg:5, color:'#c8d6f0', glyph:'晶',
          poem:'"In the rivers north of the future / I cast out the net."', poemZh:'「在未來以北的河流裡／我撒下網。」', src:'Breathturn (1967)'},
        special2:{name:'Meridian Blink', nameZh:'子午線幻影突襲', spType:'teleport_strike', dmg:12, color:'#9fd8ff', glyph:'默',
          poem:'"A poem tends toward silence, yet calls out."', poemZh:'「詩傾向於沉默，卻依然在邊緣呼喚。」', src:'The Meridian (1960)'},
        super:{name:'Todesfuge Eclipse', nameZh:'死亡賦格日蝕終章', dmg:27, color:'#c8d6f0',
          poem:'"Black milk of daybreak we drink it at sundown / we shovel a grave in the air."', poemZh:'「破曉的黑牛奶我們在黃昏暢飲／我們在空中掘一座墳墓。」', src:'Todesfuge (1948)'}
      }
    },
    {
      id:'gluck', name:'LOUISE GLÜCK', fullName:'LOUISE GLÜCK', nameZh:'露易絲·格麗克',
      country:'USA', flag:'🇺🇸', years:'1943–2023', movement:'beat',
      archetype:'GARDEN TRAP · 鳶尾冬霜', style:'WILD IRIS & AVERNO',
      topCol:'#4a3b69', accentCol:'#b8b8ff', pantsCol:'#211c2b', skin:'#eed2be', hair:'#5c4d45', eyeCol:'#3a3442',
      outfit:'shawl', hairStyle:'bun', glasses:false, facial:'none', prop:'iris', companion:'none',
      homeStage:11, pitch:1.18, stats:[3,3,5,5],
      words:['IRIS! 鳶尾','WINTER! 寒冬','AVERNO! 冥湖','BLOOM! 甦醒'],
      bio:'2020 Nobel Laureate. Gave austere, piercing voice to wildflowers, Persephone, and winter orchards with mythic clarity.',
      bioZh:'2020年諾貝爾文學獎得主。賦予野鳶尾花、泊瑟芬神話與冬日果園冷峻而透明的哲學聲音。',
      knowledge:'Her Pulitzer-winning "The Wild Iris" is structured like a dialogue between garden flowers, a gardener, and a silent god.',
      knowledgeZh:'普立茲獎詩集《野鳶尾》以花園植物、園丁與沉默神祇的三重對話結構聞名當代詩壇。',
      moves:{
        light:{name:'Frost Petal Flick', nameZh:'霜瓣冷刺', dmg:5, range:104, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"At the end of my suffering there was a door."', poemZh:'「在我苦難的盡頭，曾有一扇門。」', src:'The Wild Iris (1992)'},
        heavy:{name:'Persephone Grasp', nameZh:'冥后陰影重摑', dmg:14, range:120, startup:0.16, active:0.11, recovery:0.24, kb:210,
          poem:'"Look at me, says the world, in my winter dress."', poemZh:'「看我吧，世界說，披著我冬日的長裙。」', src:'Averno (2006)'},
        special:{name:'Wild Iris Mine', nameZh:'野鳶尾地雷綻放', spType:'bog_trap', dmg:10, color:'#b8b8ff', glyph:'鳶',
          poem:'"Whatever returns from oblivion returns to find a voice."', poemZh:'「凡自遺忘中歸來者，必將尋回自己的聲音。」', src:'The Wild Iris (1992)'},
        special2:{name:'Winter Orchard Spear', nameZh:'寒冬果園冰矛', spType:'fast_proj', dmg:11, color:'#e0fbfc', glyph:'冬',
          poem:'"We look at the world once, in childhood. The rest is memory."', poemZh:'「我們只在童年看過世界一次。其餘皆是記憶。」', src:'Nostos (1996)'},
        super:{name:'Averno Blossom Storm', nameZh:'阿維爾諾百花破土', dmg:27, color:'#b8b8ff',
          poem:'"From the center of my life came a great fountain, deep blue shadows on azure seawater."', poemZh:'「從我生命的中心湧出一道巨大泉水，蔚藍海面上投下深藍陰影。」', src:'The Wild Iris (1992)'}
      }
    },
    {
      id:'holub', name:'M. HOLUB', fullName:'MIROSLAV HOLUB', nameZh:'米羅斯拉夫·霍盧布',
      country:'CZECHIA', flag:'🇨🇿', years:'1923–1998', movement:'beat',
      archetype:'SCIENCE ZONER · 顯微詩刃', style:'IMMUNOLOGIST VERSE',
      topCol:'#e8eef5', accentCol:'#48cae4', pantsCol:'#293241', skin:'#e8c8ae', hair:'#8d99ae', eyeCol:'#2b4162',
      outfit:'academic', hairStyle:'parted', glasses:true, facial:'none', prop:'microscope', companion:'none',
      homeStage:5, pitch:0.86, stats:[3,4,5,5],
      words:['DOOR! 開門','CELL! 細胞','FLY! 蒼蠅','DISCOVERY! 發現'],
      bio:'Czech immunologist and poet. Merged laboratory precision, dark Central European wit, and wonder into crystal-clear parables.',
      bioZh:'捷克免疫學家與當代詩人。將顯微鏡下的科學實證與中歐黑色幽默結合，寫出〈門〉與〈蒼蠅〉等名篇。',
      knowledge:'Wrote "The Door" as an invitation to step outside habit—even if only fog, ticking, or a miracle waits beyond.',
      knowledgeZh:'代表作〈門〉告訴人們：「去開那扇門，哪怕門外只有霧、滴答聲，或是一顆星。」',
      moves:{
        light:{name:'Scalpel Beam', nameZh:'解剖雷射快刺', dmg:5, range:102, startup:0.06, active:0.08, recovery:0.11, kb:60,
          poem:'"Go and open the door. Maybe outside there’s a tree, or a wood, a garden..."', poemZh:'「去開那扇門吧。也許門外有棵樹、一座森林或花園……」', src:'The Door (1962)'},
        heavy:{name:'Centrifuge Slam', nameZh:'離心機震擊', dmg:14, range:118, startup:0.16, active:0.11, recovery:0.24, kb:215,
          poem:'"A fly sat on a willow-trunk watching the Battle of Crécy."', poemZh:'「一隻蒼蠅停在柳樹幹上，冷眼旁觀克雷西會戰。」', src:'The Fly (1967)'},
        special:{name:'The Door Portal', nameZh:'開門折躍奇襲', spType:'teleport_strike', dmg:12, color:'#48cae4', glyph:'門',
          poem:'"If only there’s a fog, go and open the door. At least there’ll be a draught."', poemZh:'「哪怕外面只有濃霧，去開門吧。至少會有陣微風。」', src:'The Door (1962)'},
        special2:{name:'History Fly Swarm', nameZh:'歷史蒼蠅彈幕', spType:'dash_bees', dmg:11, color:'#90e0ef', glyph:'蠅',
          poem:'"She rubbed her legs together as she sat on a disembowelled horse."', poemZh:'「她在戰場的灰燼中搓著腳，見證帝國的興衰。」', src:'The Fly (1967)'},
        super:{name:'Microscope Gamma Ray', nameZh:'細胞宇宙伽馬光束', dmg:27, color:'#48cae4',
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
      bio:'Pioneer of Misty Poetry and founder of Hong Kong International Poetry Nights. Defied dogma with stark, unforgettable imagery.',
      bioZh:'朦朧詩代表詩人、「香港國際詩歌之夜」創辦人。以「我不相信」與「鐵色玫瑰」喚醒一代人的獨立意識。',
      knowledge:'Co-founded the underground literary journal "Today" (今天) in 1978 and mentored generations of world poets in HK.',
      knowledgeZh:'1978年創辦文學雜誌《今天》，並於香港發起雙年一次的「香港國際詩歌之夜」，連結全球當代詩壇。',
      moves:{
        light:{name:'Glacier Fang', nameZh:'冰川紀冰凌刺', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Is the Ice Age over now? Why is there ice everywhere?"', poemZh:'「冰川紀過去了，為什麼到處都是冰凌？」', src:'回答 The Answer (1976)'},
        heavy:{name:'Iron Rose Breaker', nameZh:'鐵色玫瑰破防擊', dmg:15, range:122, startup:0.16, active:0.11, recovery:0.24, kb:220,
          poem:'"In a world without heroes, I just want to be a human being."', poemZh:'「在沒有英雄的年代裡，我只想做一個人。」', src:'宣告 Declaration (1980)'},
        special:{name:'Cup Moves The Table', nameZh:'杯子推動念力桌', spType:'table_rush', dmg:12, color:'#70d6ff', glyph:'桌',
          poem:'"That is the dream of a cup / moving the table."', poemZh:'「那是杯子的夢想／推動桌子。」', src:'Midnight’s Gate (2005)'},
        special2:{name:'Bell-Time Pillar', nameZh:'敲鐘破曉昇龍柱', spType:'antiair_pillar', dmg:13, color:'#ffd166', glyph:'鐘',
          poem:'"The scoundrel’s epitaph is his passport; the noble’s nobility is his epitaph."', poemZh:'「卑鄙是卑鄙者的通行證，高尚是高尚者的墓誌銘。」', src:'回答 The Answer (1976)'},
        super:{name:'5,000 Hieroglyphs', nameZh:'五千年象形文字天印', dmg:28, color:'#70d6ff',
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
      bio:'2024 Nobel Laureate. Debuted as a poet before weaving fragile white snow, botanical metamorphosis, and moral witness into luminous prose-poetry.',
      bioZh:'2024年諾貝爾文學獎得主。1993年以詩人身分出道，將白雪、玻璃抽屜與植物的光合蛻變融入詩意敘事。',
      knowledge:'Won the 2024 Nobel Prize "for her intense poetic prose that confronts historical traumas and exposes the fragility of human life."',
      knowledgeZh:'以詩集《把傍晚放進抽屜裡》傳世，並成為首位獲得諾貝爾文學獎的亞洲女性作家。',
      moves:{
        light:{name:'Drawer Frost Slash', nameZh:'傍晚抽屜霜刃', dmg:5, range:100, startup:0.06, active:0.08, recovery:0.11, kb:60,
          poem:'"I took the evening and put it in the drawer."', poemZh:'「我把傍晚取下，放進了抽屜裡。」', src:'Evening in the Drawer (2013)'},
        heavy:{name:'Unmelting Snow Lash', nameZh:'不融白雪荊棘鞭', dmg:14, range:120, startup:0.15, active:0.11, recovery:0.24, kb:210,
          poem:'"Some memories never scar over; time does not touch them."', poemZh:'「有些記憶永遠不會結痂，時間也無法觸碰它們。」', src:'The White Book (2016)'},
        special:{name:'Photosynthesis Heal', nameZh:'植物光合藤蔓療癒', spType:'heal_vine', dmg:10, color:'#80ed99', glyph:'蔓',
          poem:'"All the trees of the world are like brothers and sisters."', poemZh:'「世上所有的樹木，都像是兄弟姊妹。」', src:'The Vegetarian / Poems'},
        special2:{name:'White Camellia Rise', nameZh:'白山茶破雪昇華', spType:'antiair_pillar', dmg:12, color:'#e6ffe9', glyph:'雪',
          poem:'"Do not die. Please do not die."', poemZh:'「請不要死。在所有白雪尚未融化之前。」', src:'The White Book (2016)'},
        super:{name:'World-Tree Blizzard', nameZh:'世界樹白花暴風雪', dmg:27, color:'#e6ffe9',
          poem:'"Why is the world so violent and yet so overwhelmingly beautiful?"', poemZh:'「為何這個世界如此殘酷暴力，卻又美得令人屏息？」', src:'Human Acts / Poems'}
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
      bio:'Griffin Poetry Prize & NBCC winner. Turns surreal corporeal imagery, shamanic birds, and grief into ferocious linguistic flight.',
      bioZh:'韓國當代最重要的女性先鋒詩人，曾獲格里芬詩歌獎。以薩滿神靈、群鳥翅膀與身體變形書寫極具爆發力的超現實詩篇。',
      knowledge:'Her "Autobiography of Death" comprises 49 poems corresponding to the 49 days a soul wanders after death.',
      knowledgeZh:'代表作《死之自傳》共49首詩，對應傳統文化中靈魂在死後漂泊蛻變的49天。',
      moves:{
        light:{name:'Feather Scythe', nameZh:'鴉羽鐮刀連劃', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.10, kb:65,
          poem:'"You are not inside your body; your body is inside a bird."', poemZh:'「你不在你的身體裡；你的身體在一隻鳥的體內。」', src:'Autobiography of Death'},
        heavy:{name:'Phantom Wing Slam', nameZh:'薩滿雙翼重擊', dmg:14, range:120, startup:0.15, active:0.11, recovery:0.23, kb:220,
          poem:'"A bird flies through the mirror inside your ribs."', poemZh:'「一隻鳥飛穿過你肋骨之內的鏡面。」', src:'Phantom Pain Wings'},
        special:{name:'49-Day Crow Flock', nameZh:'四十九日黑鴉群襲', spType:'dash_bees', dmg:12, color:'#ff5d8f', glyph:'鴉',
          poem:'"Death’s forty-nine days are forty-nine feathers falling upward."', poemZh:'「死亡的四十九日，是四十九片逆風飛升的羽毛。」', src:'Autobiography of Death'},
        special2:{name:'Shamanic Crow Dive', nameZh:'神靈黑鴉空襲', spType:'dash_upper', dmg:13, color:'#c77dff', glyph:'翔',
          poem:'"I become a bird and I don’t even know which sky I’m flying in."', poemZh:'「我化身為鳥，甚至不知自己正飛越哪一片蒼穹。」', src:'All the Garbage of the World'},
        super:{name:'Wing-Mirror Dimension', nameZh:'羽鏡異次元百鳥審判', dmg:28, color:'#ff5d8f',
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
      bio:'Beloved Japanese contemporary master who spoke directly to cosmos and childhood alike—from 2 billion light-years away to a sudden sneeze.',
      bioZh:'日本國民級當代詩人，《二十億光年的孤獨》作者。以清澈透明的語言連接宇宙星塵、擬聲詞與日常奇蹟。',
      knowledge:'Debuted at age 21 with "Two Billion Light-Years of Solitude" and wrote lyrics for Astro Boy and Howl’s Moving Castle.',
      knowledgeZh:'21歲處女作即震驚日本詩壇，亦曾為《原子小金剛》主題曲與宮崎駿《霍爾的移動城堡》填詞。',
      moves:{
        light:{name:'Onomatopoeia Pop', nameZh:'擬聲詞彈跳快擊', dmg:5, range:96, startup:0.05, active:0.08, recovery:0.10, kb:60,
          poem:'"A little river laughs—koro koro—into the morning light."', poemZh:'「小河在晨光裡喀啦喀啦地笑著流過。」', src:'River (1952)'},
        heavy:{name:'Astro Orbit Smash', nameZh:'惑星軌道重鎚', dmg:14, range:118, startup:0.15, active:0.11, recovery:0.23, kb:215,
          poem:'"Humans on a small ball keep spinning together."', poemZh:'「小星球上的人們一同持續旋轉。」', src:'2 Billion Light-Years'},
        special:{name:'Cosmic Sneeze Star', nameZh:'二十億光年星塵彈', spType:'boomerang', dmg:11, color:'#a8dadc', glyph:'星',
          poem:'"Universal gravitation is the pull of loneliness toward one another."', poemZh:'「萬有引力，就是孤獨與孤獨彼此牽引的力量。」', src:'2 Billion Light-Years of Solitude'},
        special2:{name:'Paper Rocket Vault', nameZh:'紙火箭星際跳躍', spType:'dash_upper', dmg:12, color:'#ffd166', glyph:'宙',
          poem:'"Today I am living on the Earth—a tiny miracle in the dark."', poemZh:'「今天我活在地球上——漆黑宇宙中的微小奇蹟。」', src:'Minimal Poems'},
        super:{name:'2 Billion Light-Years', nameZh:'二十億光年的孤獨星爆', dmg:27, color:'#a8dadc',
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
      bio:'Iconic Hong Kong poet and novelist who invented "Floating City" magic realism—turning urban wonder, teddy bears, and origami into timeless art.',
      bioZh:'香港文壇傳奇作家與詩人。以童心、手工縫製布偶與「浮城」魔幻寫實，為香港寫下無數溫柔而堅韌的詩行。',
      knowledge:'Taught herself to sew miniature bears and architectural miniatures with her left hand after illness.',
      knowledgeZh:'病後以左手學習縫製手工毛熊與建築模型，並以《浮城誌異》《我城》享譽華語與世界文壇。',
      moves:{
        light:{name:'Paper Crane Flick', nameZh:'紙鶴旋翼輕擊', dmg:5, range:100, startup:0.05, active:0.08, recovery:0.10, kb:60,
          poem:'"This is our city, hovering gently between cloud and harbour."', poemZh:'「這就是我們的城，輕輕懸浮於雲與海港之間。」', src:'我城 My City (1975)'},
        heavy:{name:'Sewn-Bear Guard Slam', nameZh:'手工縫熊反震槌', dmg:14, range:118, startup:0.15, active:0.11, recovery:0.24, kb:215,
          poem:'"With a left hand, stitch a whole new universe together."', poemZh:'「用左手一針一線，縫起整座嶄新的宇宙。」', src:'縫熊志'},
        special:{name:'Origami Paper Fleet', nameZh:'千紙鶴飛行陣列', spType:'crystal_fan', dmg:5, color:'#ffe066', glyph:'鶴',
          poem:'"Every balcony is an airport for paper airplanes."', poemZh:'「每一個陽台，都是紙飛機起飛的機場。」', src:'浮城誌異 Marvels of a Floating City'},
        special2:{name:'Floating City Hover', nameZh:'浮城升空反重力突襲', spType:'teleport_strike', dmg:12, color:'#ff8fa3', glyph:'浮',
          poem:'"Only the floating city remains anchored in the heart."', poemZh:'「唯有這座浮城，永遠錨定在我們心上。」', src:'浮城誌異'},
        super:{name:'Marvels of Floating City', nameZh:'浮城誌異奇蹟天降', dmg:27, color:'#ffe066',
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
      bio:'1992 Nobel Laureate from Saint Lucia. Reimagined Homer’s Odyssey in the Caribbean Sea with painting-like color and thunderous meter.',
      bioZh:'加勒比海聖露西亞諾貝爾文學獎得主。在史詩《奧梅羅斯》中將荷馬史詩移至加勒比碧海與漁村，筆觸如油畫般瑰麗。',
      knowledge:'Also an accomplished watercolor painter who believed "every island is a brush dipped in sunlight."',
      knowledgeZh:'同時是一位傑出的水彩畫家，認為「每一座島嶼都是蘸滿陽光的畫筆」。',
      moves:{
        light:{name:'Fisherman Oar Sweep', nameZh:'漁夫木槳橫掃', dmg:6, range:110, startup:0.07, active:0.09, recovery:0.13, kb:75,
          poem:'"The sea is history."', poemZh:'「大海即是歷史。」', src:'The Sea Is History (1979)'},
        heavy:{name:'Omeros Halberd Cleave', nameZh:'奧梅羅斯長槳重斬', dmg:16, range:136, startup:0.18, active:0.12, recovery:0.26, kb:240,
          poem:'"I am either nobody, or I am a nation."', poemZh:'「我要麼無足輕重，要麼就是一個國度。」', src:'The Schooner Flight'},
        special:{name:'Caribbean Salt Wave', nameZh:'加勒比海鹽浪波', spType:'bounce_wave', dmg:11, color:'#5ce1e6', glyph:'海',
          poem:'"Love after love—sit. Feast on your life."', poemZh:'「愛過之後再愛——坐下。享受你生命的盛宴。」', src:'Love After Love (1976)'},
        special2:{name:'Sea-Swift Rising', nameZh:'海燕破浪昇龍擊', spType:'antiair_pillar', dmg:13, color:'#f4d35e', glyph:'鷗',
          poem:'"Give back your heart to itself, to the stranger who has loved you."', poemZh:'「把你的心歸還給你自己，歸還給一直愛著你的陌生人。」', src:'Love After Love (1976)'},
        super:{name:'Omeros Odyssey Tempest', nameZh:'群島史詩海風暴', dmg:28, color:'#f4d35e',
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
      bio:'Classicist and MacArthur Genius who fused Sapphic fragments, square-bracketed gaps, and a winged red monster named Geryon.',
      bioZh:'當代最具創見的加拿大詩人與古典學家。以《紅的自傳》創造長著紅翅膀的少年攝影師格里昂，並以「[括號]留白」重塑殘篇美學。',
      knowledge:'In "If Not, Winter," Carson translates Sappho keeping literal square brackets `[ ]` where papyrus tore away.',
      knowledgeZh:'在翻譯莎孚殘篇《若非冬天》時，她刻意保留莎草紙破損處的空白方括號 [ ]，讓缺席本身發出聲音。',
      moves:{
        light:{name:'Papyrus Bracket Jab', nameZh:'莎草[括號]快刺', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"[ ] of Sappho—where the paper tore, the silence breathes."', poemZh:'「莎孚的 [ ] ——在紙頁撕裂之處，沉默開始呼吸。」', src:'If Not, Winter (2002)'},
        heavy:{name:'Geryon Wing Slam', nameZh:'格里昂紅翼重拍', dmg:15, range:124, startup:0.16, active:0.11, recovery:0.24, kb:225,
          poem:'"Words bounce. Words, if you let them, will do what they want to do."', poemZh:'「文字會彈跳。只要你放手，文字會去做它想做的事。」', src:'Autobiography of Red (1998)'},
        special:{name:'[Erasure Bracket] Trap', nameZh:'[括號擦除]時空定身', spType:'grow_arc', dmg:11, color:'#ff7b54', glyph:'括',
          poem:'"Geryon was a monster everything about him was red."', poemZh:'「格里昂是個怪物，關於他的一切都是紅色的。」', src:'Autobiography of Red (1998)'},
        special2:{name:'Volcano Wing Dive', nameZh:'火山紅翼飛翔突擊', spType:'dash_upper', dmg:13, color:'#ff4d4d', glyph:'翼',
          poem:'"He stood on the lip of the volcano and opened his wings."', poemZh:'「他站在火山口邊緣，展開雙翼。」', src:'Autobiography of Red (1998)'},
        super:{name:'Eruption of Red', nameZh:'紅的自傳火山大爆發', dmg:28, color:'#ff595e',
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
      bio:'T.S. Eliot Prize-winning poet whose tender, electrifying verse turns migration, monarch butterflies, and survival into luminous prayer.',
      bioZh:'艾略特詩歌獎得主、當代最具影響力的亞裔詩人。以帝王蝶遷徙、夜空與出口傷口書寫跨越戰爭與親情的輝煌詩篇。',
      knowledge:'"Night Sky with Exit Wounds" compares a life’s scars to constellations shining through the dark sky.',
      knowledgeZh:'成名詩集《夜空與出口傷口》將生命創傷比擬為黑夜穹蒼中透出星光的彈孔。',
      moves:{
        light:{name:'Ink Brush Flick', nameZh:'墨筆輕揮', dmg:5, range:100, startup:0.05, active:0.08, recovery:0.10, kb:60,
          poem:'"Look how the light changes everything it touches."', poemZh:'「你看光芒如何改變了它所觸碰的一切。」', src:'Time Is a Mother (2022)'},
        heavy:{name:'Fire Escape Sweep', nameZh:'逃生梯旋踢', dmg:14, range:118, startup:0.14, active:0.10, recovery:0.22, kb:210,
          poem:'"I’m not telling you to make it. I’m telling you we’re already here."', poemZh:'「我不是告訴你去成功，而是告訴你我們早已抵達。」', src:'On Earth We’re Briefly Gorgeous'},
        special:{name:'Monarch Decoy Swarm', nameZh:'帝王蝶遷徙幻影', spType:'dash_bees', dmg:11, color:'#ff9f1c', glyph:'蝶',
          poem:'"Monarchs are only here for a blink—yet they cross an entire continent."', poemZh:'「帝王蝶只停留一瞬——卻能飛越整座大陸。」', src:'On Earth We’re Briefly Gorgeous'},
        special2:{name:'Exit Wound Counter', nameZh:'夜空星光當身反擊', spType:'counter', dmg:16, color:'#70d6ff', glyph:'星',
          poem:'"To stay alive is to keep turning wounds into windows."', poemZh:'「活下去，就是不斷將傷口化為透光的窗。」', src:'Night Sky with Exit Wounds'},
        super:{name:'Night Sky Constellations', nameZh:'夜空彈孔星海大爆發', dmg:27, color:'#ff9f1c',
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
      bio:'First Native American U.S. Poet Laureate (Mvskoke Nation). Fuses saxophone jazz, indigenous memory, and red-tailed hawks into song.',
      bioZh:'首位美國原住民桂冠詩人（馬斯科吉族）。將薩克斯風爵士樂、紅尾鷹靈性與原住民族歷史記憶譜寫成生命之歌。',
      knowledge:'Performed her poetry nationwide while playing alto saxophone with her band, calling the instrument "a voice that breathes."',
      knowledgeZh:'巡迴演出時總親手吹奏中音薩克斯風伴奏，將〈或許世界終結於此〉寫在廚房餐桌旁的日常儀式裡。',
      moves:{
        light:{name:'Sax Riff Jab', nameZh:'薩克斯音符刺擊', dmg:6, range:100, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"The world begins at a kitchen table. No matter what, we must eat to live."', poemZh:'「世界始於一張廚房餐桌。無論如何，我們都得活下去。」', src:'Perhaps the World Ends Here'},
        heavy:{name:'Red-Tailed Hawk Slam', nameZh:'紅尾鷹俯衝重擊', dmg:15, range:120, startup:0.16, active:0.11, recovery:0.24, kb:220,
          poem:'"Remember the sky that you were born under, know each of the star’s stories."', poemZh:'「記住你誕生時仰望的那片天空，認識每一顆星辰的故事。」', src:'Remember (1983)'},
        special:{name:'Jazz Sound-Ring', nameZh:'爵士靈音共振波', spType:'text_wave', dmg:12, color:'#fcbf49', glyph:'樂',
          poem:'"I am singing you now, into the morning."', poemZh:'「我此刻正為你歌唱，迎接嶄新的晨曦。」', src:'She Had Some Horses'},
        special2:{name:'Sun-Hawk Ascension', nameZh:'太陽鷹衝天昇龍', spType:'dash_upper', dmg:13, color:'#f77f00', glyph:'鷹',
          poem:'"We are all connected to the earth and sky."', poemZh:'「我們與大地和蒼穹萬物相連。」', src:'Conflict Resolution for Holy Beings'},
        super:{name:'Kitchen Table Ceremony', nameZh:'餐桌萬物和解聖光', dmg:27, color:'#fcbf49',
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
      bio:'24th U.S. Poet Laureate. Her poem "In Praise of Mystery" was engraved on NASA’s Europa Clipper spacecraft bound for Jupiter’s moon.',
      bioZh:'第24任美國桂冠詩人。其〈讚美奧秘〉更被美國太空總署 NASA 刻上前往木衛二的「歐羅巴快船」探測器送入深空！',
      knowledge:'Invited by NASA to write an original poem dedicated to Europa—connecting earthbound wildness with interstellar space.',
      knowledgeZh:'NASA 特別邀請她為木星衛星木衛二寫詩，成為當代詩歌飛越太陽系星際空間的里程碑。',
      moves:{
        light:{name:'Wildflower Whip', nameZh:'野花套索輕擊', dmg:6, range:102, startup:0.05, active:0.08, recovery:0.10, kb:65,
          poem:'"We are not made of light alone, we are made of dust and bone."', poemZh:'「我們不僅由光構成，也由星塵與骨骼鍛造。」', src:'The Carrying (2018)'},
        heavy:{name:'Kentucky Mustang Kick', nameZh:'草原野馬飛踢', dmg:14, range:120, startup:0.15, active:0.10, recovery:0.22, kb:215,
          poem:'"Oh, the bright dead things still galloping through our blood!"', poemZh:'「喔，那些燦爛的逝者仍在我們血脈中奔馳！」', src:'Bright Dead Things (2015)'},
        special:{name:'Dead Stars Boomerang', nameZh:'逝星塵埃迴旋鏢', spType:'boomerang', dmg:11, color:'#f4a261', glyph:'塵',
          poem:'"Look up, we are all made of dead stars!"', poemZh:'「抬頭仰望吧，我們全由逝去星辰的餘燼所造！」', src:'Dead Stars (2018)'},
        special2:{name:'Europa Clipper Surge', nameZh:'歐羅巴快船星際衝刺', spType:'rage_dash', dmg:13, color:'#70d6ff', glyph:'宇',
          poem:'"O second moon, we too are made of water, of vast and beckoning seas."', poemZh:'「啊第二輪明月，我們同樣由水與遼闊呼喚的大海構成。」', src:'In Praise of Mystery (NASA 2024)'},
        super:{name:'In Praise of Mystery', nameZh:'木衛二星際詩篇超新星', dmg:27, color:'#f4a261',
          poem:'"We are creatures of constant awe, curious at beauty, at leaf and blossom, at grief and pleasure."', poemZh:'「我們是充滿恆久敬畏的生靈，好奇於美、花葉、悲傷與歡愉。」', src:'In Praise of Mystery (2024)'}
      }
    },
    {
      id:'gorman', name:'A. GORMAN', fullName:'AMANDA GORMAN', nameZh:'阿曼達·戈爾曼',
      country:'USA', flag:'🇺🇸', years:'1998–', movement:'vanguard',
      archetype:'BEACON AURA · 桂冠曙光', style:'THE HILL WE CLIMB',
      topCol:'#e09f1f', accentCol:'#ff4d6d', pantsCol:'#1d1e2c', skin:'#78421d', hair:'#181414', eyeCol:'#1a120e',
      outfit:'blazer', hairStyle:'headband', glasses:false, facial:'none', prop:'laurel', companion:'none',
      homeStage:3, pitch:1.20, stats:[4,5,3,4],
      words:['BEACON! 燈塔','CLIMB! 攀登','BRAVE! 無畏','DAWN! 晨曦'],
      bio:'Youngest inaugural poet in U.S. history. Turned spoken-word rhythm and urgent civic hope into a global broadcast anthem.',
      bioZh:'史上最年輕美國總統就職典禮詩人。以充滿節奏感與修辭張力的現場朗誦〈我們攀登的山丘〉激勵全球青年。',
      knowledge:'Wrote "The Hill We Climb" at age 22, overcoming a childhood speech impediment through rhythm and musicality.',
      knowledgeZh:'22歲即登台朗誦《我們攀登的山丘》，自幼克服語言障礙，將音樂節拍轉化為極具感染力的舞台詩藝。',
      moves:{
        light:{name:'Spoken-Word Snap', nameZh:'節拍手勢快打', dmg:6, range:98, startup:0.05, active:0.07, recovery:0.10, kb:60,
          poem:'"When day comes we ask ourselves, where can we find light in this never-ending shade?"', poemZh:'「當白晝來臨我們自問：在這無盡陰影中何處能尋得光明？」', src:'The Hill We Climb (2021)'},
        heavy:{name:'Crimson Laurel Slam', nameZh:'紅冠與黃袍重擊', dmg:14, range:118, startup:0.15, active:0.10, recovery:0.23, kb:215,
          poem:'"Being American is more than a pride we inherit—it’s the past we step into and how we repair it."', poemZh:'「我們踏入過去，並親手修復它。」', src:'The Hill We Climb (2021)'},
        special:{name:'Beacon Light Beam', nameZh:'晨曦燈塔閃光彈', spType:'fast_proj', dmg:11, color:'#ffd166', glyph:'光',
          poem:'"There is always light, if only we’re brave enough to see it."', poemZh:'「光明永遠存在，只要我們足夠勇敢去看見它。」', src:'The Hill We Climb (2021)'},
        special2:{name:'Hill Climb Ascension', nameZh:'山丘攀登昇龍破', spType:'dash_upper', dmg:13, color:'#ff4d6d', glyph:'登',
          poem:'"We will not march back to what was, but move to what shall be."', poemZh:'「我們絕不退回往昔，而要邁向未來。」', src:'The Hill We Climb (2021)'},
        super:{name:'Brave Enough To Be It', nameZh:'無畏晨曦普照天下', dmg:28, color:'#ffd166',
          poem:'"For there is always light, if only we’re brave enough to be it!"', poemZh:'「因為光明永遠存在，只要我們足夠勇敢地成為那道光！」', src:'The Hill We Climb (2021)'}
      }
    },
    {
      id:'borges', name:'★ BORGES', fullName:'JORGE LUIS BORGES', nameZh:'豪爾赫·路易斯·波赫士',
      country:'ARGENTINA · BOSS', flag:'🇦🇷', years:'1899–1986', movement:'vanguard',
      archetype:'FINAL ARCHON · 巴別阿萊夫', style:'MIRRORS & THE ALEPH',
      topCol:'#3d352e', accentCol:'#ffd166', pantsCol:'#211d1a', skin:'#dfc1a7', hair:'#c7c1b8', eyeCol:'#6b7a8c',
      outfit:'longcoat', hairStyle:'silver', glasses:false, facial:'none', prop:'aleph', companion:'tiger',
      homeStage:10, pitch:0.72, stats:[5,4,5,5],
      words:['MIRROR! 鏡像','TIGER! 猛虎','LABYRINTH! 迷宮','ALEPH! 阿萊夫'],
      bio:'Architect of infinite libraries, forking paths, golden tigers, and the Aleph—a single point containing the entire cosmos simultaneously.',
      bioZh:'阿根廷當代文學巨擘與圖書館長。以無限迷宮、夢中黃金猛虎、時間分岔與包含全宇宙的奇點「阿萊夫」統御形上詩壇。',
      knowledge:'Declared: "I have always imagined that Paradise will be a kind of library"—even after losing his physical sight.',
      knowledgeZh:'即便晚年雙目失明仍口述創作不輟，曾留下傳世名言：「我一直想像天堂是一座圖書館。」',
      moves:{
        light:{name:'Forking Cane Thrust', nameZh:'小徑分岔手杖刺', dmg:6, range:108, startup:0.06, active:0.08, recovery:0.12, kb:70,
          poem:'"Time is the substance I am made of. Time is a river, and I am the river."', poemZh:'「時間是構成我的物質。時間是奔流的河，但我就是那條河。」', src:'A New Refutation of Time'},
        heavy:{name:'Dreamtiger Pounce', nameZh:'夢中黃金虎撲', dmg:16, range:128, startup:0.17, active:0.11, recovery:0.25, kb:235,
          poem:'"It is a tiger which destroys me, the tiger of stripe and shadow, but I am the tiger."', poemZh:'「那是一頭吞噬我的條紋猛虎，但我就是那頭猛虎。」', src:'Dreamtigers (1960)'},
        special:{name:'Hexagonal Mirror Split', nameZh:'巴別六角鏡像折射', spType:'crystal_fan', dmg:6, color:'#ffd166', glyph:'鏡',
          poem:'"The universe (which others call the Library) is composed of hexagonal galleries."', poemZh:'「宇宙（他人稱之為圖書館）由無數六角形迴廊所組成。」', src:'The Library of Babel'},
        special2:{name:'Labyrinth Blink', nameZh:'無限迷宮空間瞬移', spType:'teleport_strike', dmg:13, color:'#d5b8ff', glyph:'迷',
          poem:'"A labyrinth of symbols, an invisible labyrinth of time."', poemZh:'「一座符號的迷宮，一座看不見的時間迷宮。」', src:'The Garden of Forking Paths'},
        super:{name:'THE ALEPH SINGULARITY', nameZh:'阿萊夫宇宙奇點引爆', dmg:30, color:'#ffd166',
          poem:'"I saw the Aleph from every point and angle, and in the Aleph I saw the earth and all the cosmos!"', poemZh:'「我從每一個角度凝視阿萊夫，在阿萊夫之中我看見了大地與無窮宇宙！」', src:'The Aleph (1949)'}
      }
    }
  ];

  // Team Synergies for 3v3 KOF Mode
  const SYNERGIES = [
    { ids:['neruda','paz','borges'],      name:'LATIN AMERICAN COSMOS · 拉美魔幻宇宙隊', bonus:'+12% Meter Gain' },
    { ids:['plath','ginsberg','thomas'],  name:'BEAT & CONFESSIONAL FURY · 垮掉與自白狂飆隊', bonus:'+10% Attack Speed' },
    { ids:['beidao','hankang','xixi'],    name:'EAST ASIAN VANGUARD · 東亞當代桂冠先鋒隊', bonus:'+12% Special Power' },
    { ids:['angelou','gorman','harjo'],   name:'DAWN VOICES OF AMERICA · 美國晨曦桂冠之聲', bonus:'+15% Guard & Counter' },
    { ids:['vuong','carson','limon'],     name:'21ST CENTURY LUMINOUS · 廿一世紀新銳星光隊', bonus:'+10% Air & Combo Boost' },
    { ids:['darwish','heaney','walcott'], name:'EARTH, SEA & HOMELAND · 大地與海島史詩隊', bonus:'+10% Max Vitality' },
    { ids:['szymborska','celan','holub'], name:'EUROPEAN IRONY & CRYSTAL · 歐陸反諷與結晶隊', bonus:'+15% Trickery Scaling' }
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

  return {
    MOVEMENTS,
    STAGES,
    CHARS,
    SYNERGIES,
    STANZA_FORMS,
    MUSE_ORBS,
    charById: id => CHARS.find(c => c.id === id) || CHARS[0],
    getSynergy: teamIds => {
      for (const s of SYNERGIES) {
        if (s.ids.every(id => teamIds.includes(id))) return s;
      }
      return { name:'WORLD CONTEMPORARY ALLIANCE · 當代世界詩人聯軍', bonus:'Balanced Muse Flow' };
    }
  };
})();
