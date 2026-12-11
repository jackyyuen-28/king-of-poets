/* ============================================================================
   THE KING OF POETS — 26 DEDICATED STAGES (96 POETS, ONE HOME STAGE EACH)
   These 26 arenas give every poet who previously shared a home stage a stage
   of their own. Until the painted JPG is generated (see
   docs/STAGE-IMAGE-PROMPTS-26.md), stages.js draws a procedural fallback from
   sky/accent/floorCol, so the game is fully playable before the art arrives.
   Drop the finished image at assets/stages/<id>.jpg (1280x720) and it is used
   automatically — the id is already registered in stages.js PAINTED_IDS.
   ============================================================================ */
'use strict';

window.POET_STAGES_26 = [
  {
    poetId: 'walcott',
    stage: {
      id: 'walcott_pitons', name: 'SAINT LUCIA PITONS & CANOE BAY', nameZh: '聖露西亞・皮通雙峰與獨木舟灣',
      poet: 'Derek Walcott 德瑞克·沃爾科特',
      sky: ['#123a5e', '#2e7fa8', '#f2c17d'], accent: '#ffd166', floorCol: '#8a7355',
      gimmickId: 'tide',
      gimmick: 'CARIBBEAN TIDE · 加勒比潮汐 (Periodic breaker wave sweeps the floor — jump to evade! 定時巨浪橫掃地面，跳躍閃避)',
      lore: 'Twin volcanic Pitons rise over a fishing bay of painted canoes, where Walcott turned Caribbean sea, history and Homeric echo into Omeros.',
      loreZh: '雙生火山皮通峰俯瞰彩繪獨木舟的漁灣，沃爾科特在此把加勒比海、殖民歷史與荷馬史詩的回聲寫成《奧梅羅斯》。',
      imagePrompt: 'the twin green volcanic Pitons of Saint Lucia rising from a turquoise Caribbean bay at golden hour, colourful wooden fishing canoes and nets on a sandy shore, palm trees, a small colonial harbour town with pastel houses on the left, distant sailboats, warm sea spray in the air'
    }
  },
  {
    poetId: 'harjo',
    stage: {
      id: 'harjo_red_earth', name: 'OKLAHOMA RED-EARTH & EAGLE SKY', nameZh: '奧克拉荷馬・紅土與鷹翔長天',
      poet: 'Joy Harjo 喬伊·哈喬',
      sky: ['#3a1c2e', '#9e4a3a', '#f2b879'], accent: '#ffb703', floorCol: '#7a4a38',
      gimmickId: 'jazzbeat',
      gimmick: 'SAXOPHONE BEAT · 薩克斯節拍 (Strikes on the golden beat pulse gain +20% DMG 閃燈節拍內命中增傷)',
      lore: 'Red Oklahoma earth under a vast eagle-crossed sky; Harjo, Mvskoke poet and saxophonist, sings memory, land and survival back into the wind.',
      loreZh: '廣袤紅土與雄鷹劃過的長天，穆斯科吉族詩人兼薩克斯風手哈喬把記憶、土地與生存唱回風中。',
      imagePrompt: 'vast Oklahoma red-earth prairie at sunset, a lone cottonwood tree and weathered wooden fence, a golden eagle circling in a huge orange and violet sky, distant mesas, tall prairie grass glowing in the wind, a saxophone resting on a flat rock at the side (no people)'
    }
  },
  {
    poetId: 'eliot',
    stage: {
      id: 'eliot_london_bridge', name: 'LONDON BRIDGE UNREAL CITY', nameZh: '倫敦橋・虛幻之城霧流',
      poet: 'T.S. Eliot T·S·艾略特',
      sky: ['#141a26', '#3c4a5e', '#8a94a2'], accent: '#c8d6f0', floorCol: '#4b4e5e',
      gimmickId: 'fever4am',
      gimmick: 'WASTE LAND FEVER · 荒原狂熱 (Below 45 HP awakens ember aura: +25% DMG 殘血觸發餘燼增傷)',
      lore: 'Fog over London Bridge and the brown Thames, crowds flowing past St Mary Woolnoth — Eliot’s Unreal City of The Waste Land.',
      loreZh: '倫敦橋上霧流與褐色泰晤士河，人群湧過聖瑪麗教堂鐘聲——艾略特《荒原》中的虛幻之城。',
      imagePrompt: 'foggy London Bridge over the River Thames at dawn, Victorian street lamps glowing through brown fog, silhouettes of city crowds as soft shadows only in the far distance, St Pauls dome and church spires behind, wet stone balustrade foreground, muted grey and amber palette'
    }
  },
  {
    poetId: 'gorman',
    stage: {
      id: 'gorman_capitol_dawn', name: 'CAPITOL HILL INAUGURAL DAWN', nameZh: '華盛頓國會山・就職晨光',
      poet: 'Amanda Gorman 阿曼達·戈爾曼',
      sky: ['#1c2a52', '#7a5a8c', '#f2b879'], accent: '#ffd166', floorCol: '#6e6a72',
      gimmickId: 'spotlight',
      gimmick: 'HILL SPOTLIGHT · 山丘聚光 (Roaming spotlight restores POW and gently heals 巡迴光柱內回氣補血)',
      lore: 'Dawn light breaks over the Capitol dome and marble steps where Gorman, at twenty-two, recited The Hill We Climb to a watching nation.',
      loreZh: '晨光越過國會穹頂與大理石階梯，二十二歲的戈爾曼在此朗誦〈我們攀登的山丘〉，舉國屏息。',
      imagePrompt: 'the United States Capitol dome at sunrise seen from wide marble inaugural steps, pink and gold dawn sky, rows of empty chairs and flags far below, a single microphone stand silhouetted on the steps, hopeful morning light rays, no people close to camera'
    }
  },
  {
    poetId: 'carson',
    stage: {
      id: 'carson_glass_volcano', name: 'GLASS MOOR & RED VOLCANO', nameZh: '玻璃荒原與紅色火山',
      poet: 'Anne Carson 安妮·卡森',
      sky: ['#1a2438', '#5e4a6e', '#c46a5a'], accent: '#ff8fa3', floorCol: '#4e4456',
      gimmickId: 'mirrors',
      gimmick: 'GLASS MIRROR PORTALS · 玻璃鏡像門 (Edge mirrors reflect shots and warp fighters 場邊雙鏡反彈飛彈兼瞬移)',
      lore: 'A glassy northern moor before a red volcano — Carson’s Autobiography of Red and Glass, Irony and God, where myth is rewired with ice and electricity.',
      loreZh: '玻璃般的北方荒原與紅色火山——卡森《紅的自傳》與《玻璃、反諷與上帝》，神話在此被冰與電重新接線。',
      imagePrompt: 'a surreal glassy northern moor of cracked ice and dark water pools, a red volcanic cone smoking in the distance, shards of transparent glass standing like monoliths, pale arctic twilight with pink and violet sky, a thin red thread of lava light on the horizon'
    }
  },
  {
    poetId: 'holub',
    stage: {
      id: 'holub_prague_lab', name: 'PRAGUE MICROSCOPE LABORATORY', nameZh: '布拉格・顯微鏡實驗室',
      poet: 'Miroslav Holub 米羅斯拉夫·霍盧布',
      sky: ['#16262e', '#37606e', '#a8c8b8'], accent: '#80ed99', floorCol: '#4a5a58',
      gimmickId: 'clockwork',
      gimmick: 'LAB CLOCKWORK · 實驗室齒輪 (Every 11s: bonus orbs + low gravity 每11秒雙倍靈感兼低重力)',
      lore: 'A Prague immunology laboratory of microscopes, onion cells and Romanesque arches — Holub wrote poems with a scientist’s exact, unsentimental eye.',
      loreZh: '布拉格免疫學實驗室：顯微鏡、洋蔥細胞與羅馬式拱頂——霍盧布以科學家精確而不煽情的目光寫詩。',
      imagePrompt: 'a vintage Prague science laboratory interior with tall arched windows, brass microscopes and glass flasks on long wooden benches, a giant glowing onion cell diagram projected as light on the back wall (abstract shapes only, no letters), greenish evening light through the windows, cobblestone street and spires visible outside'
    }
  },
  {
    poetId: 'thomas',
    stage: {
      id: 'thomas_laugharne', name: 'LAUGHARNE ESTUARY & BOATHOUSE', nameZh: '拉恩河口・船屋與蕨丘',
      poet: 'Dylan Thomas 狄蘭·湯瑪斯',
      sky: ['#1c3444', '#4a7a8c', '#e8c88a'], accent: '#ffe8a3', floorCol: '#5e6a52',
      gimmickId: 'bogtremor',
      gimmick: 'ESTUARY TREMORS · 河口地脈 (Periodic earth surges erupt across the ground 定時地脈噴發土柱)',
      lore: 'The tidal estuary at Laugharne, the boathouse writing shed and Fern Hill green — Thomas raged and sang against the dying of the light.',
      loreZh: '拉恩的潮汐河口、船屋寫作小棚與蕨丘的綠——湯瑪斯在此怒斥光明的消逝，放聲歌唱。',
      imagePrompt: 'a Welsh tidal estuary at golden dusk, a small white boathouse and writing shed on a green cliff, mudflats reflecting orange sky, a ruined castle on the far shore, green fern-covered hill sloping down, gulls in the air, lyrical painterly light'
    }
  },
  {
    poetId: 'limon',
    stage: {
      id: 'limon_orange_pasture', name: 'ORANGE GROVE & HORSE PASTURE', nameZh: '加州橙園與肯塔基馬場',
      poet: 'Ada Limón 艾達·利蒙',
      sky: ['#2e3a1c', '#7a9e4a', '#f2d879'], accent: '#ffb703', floorCol: '#6a7a4a',
      gimmickId: 'wheatdawn',
      gimmick: 'BRIGHT DEAD THINGS DAWN · 晨光撫慰 (Sunlight motes heal low-HP fighters 春暖光風撫慰殘血兼回氣)',
      lore: 'California orange trees meet a Kentucky horse pasture — Limón, US Poet Laureate, writes wonder, grief and the living world in one breath.',
      loreZh: '加州橙樹與肯塔基馬場相遇——美國桂冠詩人利蒙在一息之間寫驚奇、哀傷與生生不息的世界。',
      imagePrompt: 'a sunlit orange grove in California merging into a green Kentucky horse pasture, white wooden fences, two horses grazing in the middle distance, ripe oranges glowing on dark green trees, golden late afternoon light, soft blue hills behind'
    }
  },
  {
    poetId: 'xixi',
    stage: {
      id: 'xixi_floating_city', name: 'HONG KONG FLOATING CITY', nameZh: '西西・浮城誌異天台',
      poet: 'Xi Xi 西西',
      sky: ['#2a3a5e', '#7a9ec4', '#f2d8a8'], accent: '#70d6ff', floorCol: '#7a7e8a',
      gimmickId: 'typhoon',
      gimmick: 'FLOATING CITY WIND · 浮城氣流 (Alternating harbour gales push fighters and speed shots 陣風推移格鬥者並加速飛行道具)',
      lore: 'A city floating above the harbour on clouds and rooftops — Xi Xi’s Floating City, where Hong Kong is observed with fairy-tale clarity and gentle irony.',
      loreZh: '一座浮在海港雲端與天台之上的城市——西西的《浮城誌異》，以童話般的清澈與溫柔反諷凝視香港。',
      imagePrompt: 'a whimsical Hong Kong city floating on clouds above Victoria Harbour, dense pastel apartment blocks and rooftop water tanks, laundry lines and antennas, a red-sail junk boat far below on the water, Lion Rock mountain behind, soft morning light, storybook painterly style'
    }
  },
  {
    poetId: 'kimhyesoon',
    stage: {
      id: 'kimhyesoon_shaman_mirror', name: 'SEOUL SHAMAN MIRROR ALLEY', nameZh: '首爾・薩滿鏡巷與鼓聲',
      poet: 'Kim Hyesoon 金惠順',
      sky: ['#241428', '#6e2a4e', '#d86a7a'], accent: '#ff8fa3', floorCol: '#4e3a4a',
      gimmickId: 'echo',
      gimmick: 'SHAMAN ECHO RUNES · 薩滿迴聲符陣 (Touch glowing runes for POW and speed 觸碰詩陣集氣加速)',
      lore: 'A neon Seoul alley of mirrors, shaman drums and restless spirits — Kim Hyesoon’s grotesque, feminist shaman-poetry of death and the female body.',
      loreZh: '首爾霓虹巷弄裡的鏡子、薩滿鼓與不安的亡靈——金惠順怪誕而女性主義的薩滿詩，寫死亡與女性身體。',
      imagePrompt: 'a narrow Seoul alley at night lined with tall mirrors and glowing shop signs as abstract coloured light shapes (no readable letters), a traditional Korean shaman drum and ribbons hanging from a hanok eave, wet pavement reflections, pink and violet neon, a full moon between rooftops'
    }
  },
  {
    poetId: 'celan',
    stage: {
      id: 'celan_seine_snow', name: 'PARIS SEINE BLACK SNOW', nameZh: '巴黎塞納河・黑雪與黑牛奶',
      poet: 'Paul Celan 保羅·策蘭',
      sky: ['#10141e', '#343e52', '#7a8496'], accent: '#c8d6f0', floorCol: '#3e4450',
      gimmickId: 'whitesnow',
      gimmick: 'BLACK SNOW PETALS · 黑雪療癒 (Catch drifting snow-bright petals to recover health 接住飄落雪瓣回復生命)',
      lore: 'Black snow over the Seine and the Pont Mirabeau — Celan, survivor and translator, forged German into the fractured music of Todesfuge.',
      loreZh: '塞納河與米拉波橋上的黑雪——倖存者兼譯者策蘭，把德語鍛造成《死亡賦格》破碎的音樂。',
      imagePrompt: 'the River Seine in Paris under falling dark snow at night, an arched stone bridge with ornate lamps, Notre Dame silhouette in mist, black water reflecting cold blue and silver light, bare winter trees on the quay, somber cinematic atmosphere'
    }
  },
  {
    poetId: 'tanikawa',
    stage: {
      id: 'tanikawa_cosmos_classroom', name: 'TOKYO COSMOS CLASSROOM', nameZh: '東京・二億光年宇宙教室',
      poet: 'Shuntarō Tanikawa 谷川俊太郎',
      sky: ['#0c1430', '#2a3a7a', '#7a9ed8'], accent: '#9bf6ff', floorCol: '#3a4462',
      gimmickId: 'echo',
      gimmick: 'STARLIGHT ECHO · 星光迴聲 (Touch glowing runes for POW and speed 觸碰星陣集氣加速)',
      lore: 'A Tokyo classroom window opening onto two billion light-years of solitude — Tanikawa made cosmic scale speak in a child-clear voice.',
      loreZh: '東京教室的窗外是二億光年的孤獨——谷川俊太郎以孩童般清澈的聲音，說出宇宙的尺度。',
      imagePrompt: 'a quiet Tokyo school classroom at night with wooden desks, one huge window opening onto a star-filled cosmos and the Milky Way, a globe and paper cranes on the teacher desk, deep blue starlight flooding the room, a distant city skyline below the stars'
    }
  },
  {
    poetId: 'vuong',
    stage: {
      id: 'vuong_tobacco_farm', name: 'HARTFORD TOBACCO & MONARCHS', nameZh: '哈特福德・煙草田與帝王蝶',
      poet: 'Ocean Vuong 王鷗行',
      sky: ['#2e2418', '#8c6a3a', '#f2c879'], accent: '#ffb703', floorCol: '#6a5638',
      gimmickId: 'wheatdawn',
      gimmick: 'MONARCH DAWN · 帝王蝶晨光 (Sunlight motes heal low-HP fighters 晨光撫慰殘血兼回氣)',
      lore: 'Connecticut tobacco fields at dawn, monarch butterflies rising — Vuong writes migration, mother and language as a brief, gorgeous earth.',
      loreZh: '康涅狄格黎明的煙草田與升起的帝王蝶——王鷗行寫遷徙、母親與語言，如大地短暫而絢爛。',
      imagePrompt: 'a Connecticut tobacco farm at dawn, long green rows under white shade cloth, a weathered red barn, hundreds of orange monarch butterflies rising into golden light, mist over a river in the distance, warm nostalgic painterly glow'
    }
  },
  {
    poetId: 'liaowei',
    stage: {
      id: 'liaowei_rooftop_darkroom', name: 'HONG KONG ROOFTOP DARKROOM', nameZh: '廖偉棠・天台暗房與大帽山',
      poet: 'Liao Weitang 廖偉棠',
      sky: ['#141c2e', '#3a4e6e', '#c48a5a'], accent: '#ff9f43', floorCol: '#4a4e58',
      gimmickId: 'teasteam',
      gimmick: 'DARKROOM STEAM · 暗房蒸氣 (Rising steam boosts jumps and heals periodically 蒸氣定期回復並助跳)',
      lore: 'A Hong Kong rooftop darkroom of hanging prints facing Tai Mo Shan — poet-photographer Liao Weitang develops the city’s night, frame by frame.',
      loreZh: '面對大帽山的香港天台暗房，照片晾在繩上——詩人攝影師廖偉棠逐格沖曬這座城市的夜。',
      imagePrompt: 'a Hong Kong rooftop at dusk with photographic prints hanging on clotheslines, an old film camera and enlarger on a table, dense apartment blocks and neon glow below, Tai Mo Shan mountain silhouette behind, deep blue and amber evening light, no readable text on the prints'
    }
  },
  {
    poetId: 'zhengchouyu',
    stage: {
      id: 'zhengchouyu_lotus_lane', name: 'LOTUS LANE & HORSE HOOVES', nameZh: '鄭愁予・蓮花巷口馬蹄聲',
      poet: 'Zheng Chouyu 鄭愁予',
      sky: ['#2e2a3e', '#7a5a6e', '#e8b88a'], accent: '#ff8fa3', floorCol: '#5e524e',
      gimmickId: 'typhoon',
      gimmick: 'PASSING GUST · 過客疾風 (Alternating winds shift fighters and speed shots 風向交替推移並加速飛行道具)',
      lore: 'A small Jiangnan town at dusk, lotus flowers and the sound of hooves — Zheng Chouyu’s Error made the passer-by, not the homecomer, unforgettable.',
      loreZh: '黃昏江南小鎮，蓮花與馬蹄聲——鄭愁予〈錯誤〉讓人記住的不是歸人，而是過客。',
      imagePrompt: 'a small Jiangnan water town lane at dusk, whitewashed walls and dark tiled roofs, pink lotus flowers in a canal, a stone arch bridge, hoofprint ripples and drifting petals on the water, warm lantern light in windows, melancholic romantic atmosphere'
    }
  },
  {
    poetId: 'akhmatova',
    stage: {
      id: 'akhmatova_fontanka', name: 'FONTANKA FOUNTAIN HOUSE', nameZh: '聖彼得堡・噴泉屋與安魂曲',
      poet: 'Anna Akhmatova 安娜·阿赫瑪托娃',
      sky: ['#16202e', '#42566e', '#a8b8c8'], accent: '#c8d6f0', floorCol: '#525a66',
      gimmickId: 'nevabells',
      gimmick: 'REQUIEM BELLS · 安魂鐘聲 (Bell shockwaves free trapped fighters and grant POW 鐘鳴爆出共鳴氣流)',
      lore: 'The Fountain House on the Fontanka, snow and a prison wall across the river — Akhmatova kept Requiem in memory when paper was too dangerous.',
      loreZh: '豐坦卡河畔的噴泉屋，雪與對岸監獄高牆——當紙張太危險，阿赫瑪托娃把《安魂曲》藏在記憶裡。',
      imagePrompt: 'a snowy Saint Petersburg courtyard of the Fountain House palace, a frozen fountain and bare linden trees, the Fontanka river and a grim prison wall in the distance, pale winter dawn, a single warm lit window, quiet monumental atmosphere'
    }
  },
  {
    poetId: 'rilke',
    stage: {
      id: 'rilke_duino_castle', name: 'DUINO CASTLE ADRIATIC CLIFF', nameZh: '杜伊諾城堡・亞得里亞海崖',
      poet: 'Rainer Maria Rilke 里爾克',
      sky: ['#1c2a44', '#5e7a9e', '#e8c8a0'], accent: '#ffe8a3', floorCol: '#6a6a62',
      gimmickId: 'duendemoon',
      gimmick: 'ANGEL MOON · 天使之月 (Moon phases launch foes higher and boost Specials 月相延長浮空並強化必殺)',
      lore: 'Duino Castle above the Adriatic, where Rilke heard the first Elegy in the wind: who, if I cried out, would hear me among the angels?',
      loreZh: '亞得里亞海崖上的杜伊諾城堡，里爾克在此聽見風中第一首哀歌：我若呼喊，天使之中誰會聽見？',
      imagePrompt: 'Duino Castle on a limestone cliff above the Adriatic Sea at twilight, cypress trees and a coastal path, waves breaking far below, a vast sky with a rising moon and streaks of gold cloud, romantic sublime atmosphere'
    }
  },
  {
    poetId: 'yugwongchung',
    stage: {
      id: 'yugwongchung_postage_sea', name: 'NOSTALGIA POSTAGE STRAIT', nameZh: '余光中・鄉愁郵票海峽',
      poet: 'Yu Kwang-chung 余光中',
      sky: ['#16324e', '#3e7a9e', '#f2d8a0'], accent: '#70d6ff', floorCol: '#5e6a72',
      gimmickId: 'tide',
      gimmick: 'STRAIT TIDE · 海峽潮汐 (Periodic breaker wave sweeps the floor — jump to evade! 定時巨浪橫掃地面，跳躍閃避)',
      lore: 'A narrow strait between two harbours, a giant postage stamp for a sail — Yu Kwang-chung’s Nostalgia measures exile in a small, square sea.',
      loreZh: '兩座海港之間的窄窄海峽，一枚巨型郵票作帆——余光中〈鄉愁〉以一方小小的海，量度離散。',
      imagePrompt: 'a narrow sea strait between two harbour cities at dawn, a small boat with a sail shaped like a giant postage stamp (blank, no letters or numbers), lighthouses on both shores, gulls and golden mist, nostalgic lyrical seascape'
    }
  },
  {
    poetId: 'baudelaire',
    stage: {
      id: 'baudelaire_paris_arcades', name: 'PARIS ARCADES & ALBATROSS', nameZh: '巴黎拱廊・惡之花與信天翁',
      poet: 'Charles Baudelaire 夏爾·波德萊爾',
      sky: ['#1a1426', '#4a2e4e', '#9e5a6e'], accent: '#d5b8ff', floorCol: '#443e4e',
      gimmickId: 'driftwood',
      gimmick: 'SPLEEN RUNES · 憂鬱墨符 (Flying ink runes summon bursting orbs 飛舞墨符召喚爆裂水墨球)',
      lore: 'Gaslit Paris arcades, black flowers and a fallen albatross — Baudelaire found modern beauty in spleen, crowds and decay.',
      loreZh: '煤氣燈下的巴黎拱廊、黑色花朵與墜落的信天翁——波德萊爾在憂鬱、人群與腐朽中發現現代之美。',
      imagePrompt: 'a 19th century Paris covered arcade with glass vaulted ceiling and gas lamps, elegant shop windows glowing amber, black irises in planters, a large white albatross with outstretched wings gliding above the arcade floor, moody violet and gold light, no people close to camera, no readable signs'
    }
  },
  {
    poetId: 'rimbaud',
    stage: {
      id: 'rimbaud_drunken_boat', name: 'DRUNKEN BOAT & HARAR DAWN', nameZh: '蘭波・醉舟與哈拉爾黎明',
      poet: 'Arthur Rimbaud 亞瑟·蘭波',
      sky: ['#0e2a3a', '#2e7a8c', '#f2b879'], accent: '#80ed99', floorCol: '#4e6a62',
      gimmickId: 'tide',
      gimmick: 'DRUNKEN TIDE · 醉舟潮汐 (Periodic breaker wave sweeps the floor — jump to evade! 定時巨浪橫掃地面，跳躍閃避)',
      lore: 'A rudderless boat on a violet sea sailing toward an Abyssinian dawn — Rimbaud wrote the future of poetry, then walked away from it.',
      loreZh: '無舵之舟航行在紫色海上，駛向阿比西尼亞的黎明——蘭波寫下詩的未來，然後轉身離去。',
      imagePrompt: 'a small wooden boat without crew drifting on a violet and turquoise sea at dawn, giant glowing jellyfish and star reflections in the water, distant Ethiopian highland mesas and a caravan silhouette on the horizon, hallucinatory vivid colours'
    }
  },
  {
    poetId: 'dickinson',
    stage: {
      id: 'dickinson_amherst_garden', name: 'AMHERST WHITE GARDEN', nameZh: '阿默斯特・白裙花園與蜜蜂',
      poet: 'Emily Dickinson 艾蜜莉·狄金森',
      sky: ['#2a3448', '#7a8cae', '#f2e2c0'], accent: '#ffe8a3', floorCol: '#6a725e',
      gimmickId: 'lotusmonsoon',
      gimmick: 'GARDEN BLOOM · 花園祝福 (Drifting blossoms restore Guard and POW 花瓣祝福回復防禦並充能)',
      lore: 'A white house, a garden of bees and circumference — Dickinson wrote nearly eighteen hundred poems from one Amherst room, and addressed the universe.',
      loreZh: '白屋、蜜蜂花園與圓周——狄金森在阿默斯特一間房裡寫下近一千八百首詩，向宇宙發言。',
      imagePrompt: 'a white New England house with a small upstairs window glowing at dusk, a lush garden of white and purple flowers, bees and a hummingbird in golden light, a stone path and picket fence, apple trees, quiet luminous atmosphere'
    }
  },
  {
    poetId: 'whitman',
    stage: {
      id: 'whitman_brooklyn_ferry', name: 'BROOKLYN FERRY & LEAVES', nameZh: '布魯克林渡輪・草葉集',
      poet: 'Walt Whitman 沃爾特·惠特曼',
      sky: ['#2a3a52', '#7a8c6e', '#f2d879'], accent: '#80ed99', floorCol: '#5e6a5e',
      gimmickId: 'spotlight',
      gimmick: 'DEMOCRATIC SPOTLIGHT · 民主聚光 (Roaming spotlight restores POW and gently heals 巡迴光柱內回氣補血)',
      lore: 'The Brooklyn ferry at sunset, crowds, masts and grass — Whitman sang the democratic body and contained multitudes.',
      loreZh: '日落的布魯克林渡輪、人群、桅杆與青草——惠特曼歌唱民主的身體，包容萬千。',
      imagePrompt: 'a 19th century Brooklyn ferry crossing the East River at sunset, Manhattan skyline and tall ship masts behind, seagulls and golden water, green grass blades in the immediate foreground, expansive democratic American panorama, warm painterly light'
    }
  },
  {
    poetId: 'basho',
    stage: {
      id: 'basho_narrow_road', name: 'NARROW ROAD & OLD POND', nameZh: '松尾芭蕉・奧之細道與古池',
      poet: 'Matsuo Bashō 松尾芭蕉',
      sky: ['#1c3028', '#4e7a62', '#d8e2b8'], accent: '#9be0b0', floorCol: '#4e5e4a',
      gimmickId: 'roots',
      gimmick: 'PINE ROOTS · 松根守護 (Blocking removes chip damage; guards answer with a shockwave 防禦免削血並反震)',
      lore: 'The narrow road to the deep north: an old pond, a frog, pine wind — Bashō turned seventeen syllables into a whole journey.',
      loreZh: '奧之細道：古池、青蛙、松風——芭蕉以十七個音節，寫盡一場旅程。',
      imagePrompt: 'a quiet Japanese mountain path beside an old still pond with lily pads and a single frog on a stone, ancient pine trees and a small thatched hut, misty green mountains behind, soft morning light, serene ink-painting inspired colours'
    }
  },
  {
    poetId: 'sushi',
    stage: {
      id: 'sushi_red_cliff', name: 'HUANZHOU RED CLIFF MOON', nameZh: '蘇軾・黃州赤壁明月江',
      poet: 'Su Shi 蘇軾·東坡',
      sky: ['#141e36', '#3a4e7a', '#c8d8e8'], accent: '#70d6ff', floorCol: '#4e5462',
      gimmickId: 'celestialwine',
      gimmick: 'RED CLIFF WINE & MOON · 赤壁酒月 (Falling gourds grant POW and brief Super Armor 仙酒急遽回氣護體)',
      lore: 'Red Cliff above the Yangtze under a full moon, a small boat and a flute — exiled Su Shi answered history with wine, wind and equanimity.',
      loreZh: '長江赤壁、明月、小舟與洞簫——被貶的蘇軾以酒、清風與曠達，回應歷史。',
      imagePrompt: 'the Red Cliff above the Yangtze River at night under a huge full moon, a small wooden boat with a lantern on silver water, pine trees on ochre cliffs, drifting mist and stars, classical Chinese landscape painting atmosphere with arcade vividness'
    }
  },
  {
    poetId: 'baijuyi',
    stage: {
      id: 'baijuyi_xunyang_pipa', name: 'XUNYANG RIVER PIPA BOAT', nameZh: '白居易・潯陽江頭琵琶行',
      poet: 'Bai Juyi 白居易',
      sky: ['#1c2636', '#4e627a', '#d8c8a0'], accent: '#e6c27a', floorCol: '#5e5a4e',
      gimmickId: 'teasteam',
      gimmick: 'RIVER MIST & TEA · 江霧茶煙 (Rising mist boosts jumps and heals periodically 江霧定期回復並助跳)',
      lore: 'Autumn reeds on the Xunyang River, a pipa heard across the water at night — Bai Juyi wept for the musician, and for his own exile.',
      loreZh: '潯陽江頭秋夜荻花，琵琶聲隔水傳來——白居易為歌女落淚，也為自己的貶謫落淚。',
      imagePrompt: 'an autumn night on the Xunyang River in Tang dynasty China, a small covered boat with a glowing lantern among white reed flowers, a pipa instrument resting on the boat deck, moonlight on rippling water, distant misty hills and a riverside pavilion'
    }
  },
  {
    poetId: 'taoyuanming',
    stage: {
      id: 'taoyuanming_five_willows', name: 'FIVE WILLOWS & CHRYSANTHEMUM HEDGE', nameZh: '陶淵明・五柳先生與東籬菊',
      poet: 'Tao Yuanming 陶淵明',
      sky: ['#2a3a2e', '#7a9e6e', '#f2e2a8'], accent: '#fcbf49', floorCol: '#6a7250',
      gimmickId: 'lotusmonsoon',
      gimmick: 'CHRYSANTHEMUM BLOOM · 東籬菊祝福 (Drifting blossoms restore Guard and POW 菊瓣祝福回復防禦並充能)',
      lore: 'Five willows, a chrysanthemum hedge and South Mountain in the distance — Tao Yuanming resigned his post and invented the poetry of return.',
      loreZh: '五柳、東籬菊與遠處南山——陶淵明辭官歸田，開創了「歸去來」的詩學。',
      imagePrompt: 'a humble Chinese farmhouse with five tall willow trees, a bamboo hedge covered in yellow chrysanthemums, vegetable plots and a dirt path, South Mountain in soft blue distance at golden dusk, chickens and a wine jar by the door, peaceful pastoral light'
    }
  }
];
