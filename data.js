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
      archetype:'COUNTER BRAWLER · 鋼鐵反擊', style:'PHENOMENAL CROWN',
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
      country:'USA / UK', flag:'🇺🇸', years:'1932–1963', movement:'beat',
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
      country:'USA', flag:'🇺🇸', years:'1926–1997', movement:'beat',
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
      country:'WALES', flag:'🏴󠁧󠁢󠁷󠁬󠁳󠁿', years:'1914–1953', movement:'beat',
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
      country:'ROMANIA / FRANCE', flag:'🇫🇷', years:'1920–1970', movement:'beat',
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
      country:'USA', flag:'🇺🇸', years:'1943–2023', movement:'beat',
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
      id:'holub', name:'M. HOLUB', fullName:'MIROSLAV HOLUB', nameZh:'米羅斯拉夫·霍盧布',
      country:'CZECHIA', flag:'🇨🇿', years:'1923–1998', movement:'beat',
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
      knowledge:'Co-founded the landmark literary journal "Today" (今天) in 1978, twice winning the PEN/Barbara Goldsmith Freedom to Write Award and lecturing across continents.',
      knowledgeZh:'1978年與芒克創辦傳奇文學刊物《今天》，定居香港中文大學後創立「香港國際詩歌之夜」，連結全球頂尖詩人來港對談朗誦。',
      moves:{
        light:{name:'Glacier Fang', nameZh:'冰川紀冰凌刺', dmg:6, range:102, startup:0.06, active:0.08, recovery:0.11, kb:65,
          poem:'"Is the Ice Age over now? Why is there ice everywhere?"', poemZh:'「冰川紀過去了，為什麼到處都是冰凌？」', src:'回答 The Answer (1976)'},
        heavy:{name:'Iron Rose Breaker', nameZh:'鐵色玫瑰破防擊', dmg:15, range:122, startup:0.16, active:0.11, recovery:0.24, kb:220,
          poem:'"In a world without heroes, I just want to be a human being."', poemZh:'「在沒有英雄的年代裡，我只想做一個人。」', src:'宣告 Declaration (1980)'},
        special:{name:'Cup Moves The Table', nameZh:'杯子推動念力桌', spType:'table_rush', dmg:12, color:'#70d6ff', glyph:'桌',
          poem:'"That is the dream of a cup / moving the table."', poemZh:'「那是杯子的夢想／推動桌子。」', src:'Midnight’s Gate (2005)'},
        special2:{name:'Bell-Time Pillar', nameZh:'敲鐘破曉昇龍柱', spType:'antiair_pillar', dmg:13, color:'#ffd166', glyph:'鐘',
          poem:'"The scoundrel’s epitaph is his passport; the noble’s nobility is his epitaph."', poemZh:'「卑鄙是卑鄙者的通行證，高尚是高尚者的墓誌銘。」', src:'回答 The Answer (1976)'},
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
      bio:'1992 Nobel Laureate from Saint Lucia. Reimagined Homer’s "Odyssey" among Caribbean fishermen in hexameter epic "Omeros", fusing Creole rhythm with Renaissance oil-paint clarity.',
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
      archetype:'BEACON AURA · 桂冠曙光', style:'THE HILL WE CLIMB',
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
      id:'borges', name:'★ BORGES', fullName:'JORGE LUIS BORGES', nameZh:'豪爾赫·路易斯·波赫士',
      country:'ARGENTINA · BOSS', flag:'🇦🇷', years:'1899–1986', movement:'vanguard',
      archetype:'FINAL ARCHON · 巴別阿萊夫', style:'MIRRORS & THE ALEPH',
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
