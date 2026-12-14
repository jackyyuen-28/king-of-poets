/* ============================================================================
   THE KING OF POETS — HIDDEN & HONG KONG 80s–90s NOSTALGIA STAGES
   2 secret hidden arenas (1950 & 1980) + 8 playable 1980s–90s Hong Kong stages
   ============================================================================ */
'use strict';

window.POET_STAGES_HIDDEN = [
  {
    id: 'hongkong_1950', name: 'HONG KONG 1950 · TRAM & JUNKS', nameZh: '香港懷舊・一九五零香港',
    poet: 'HONG KONG 1950s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#3a2c1c', '#a87c4f', '#f2d5a0'], accent: '#e8c37a', floorCol: '#8a6f4d',
    gimmickId: 'typhoon',
    gimmick: 'HARBOUR BREEZE 1950 · 五零年代海風 (Alternating harbour gales push fighters and speed shots 陣風推移格鬥者並加速飛行道具)',
    lore: 'Tong lau balconies, a cream-and-green tram, rickshaws and red-sail junks: Hong Kong in 1950, before the towers, when the harbour still set the pace of the city.',
    loreZh: '唐樓騎樓、奶黃綠電車、人力車與紅帆船——一九五零年的香港，高樓未起，海港仍主宰城市的節奏。'
  },
  {
    id: 'hongkong_1980', name: 'HONG KONG 1980 · NEON & KAI TAK', nameZh: '香港懷舊・一九八零香港',
    poet: 'HONG KONG 1980s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#12082e', '#3b1d5e', '#ff5e8a'], accent: '#ff5e8a', floorCol: '#2c2a4a',
    gimmickId: 'jazzbeat',
    gimmick: 'NEON BEAT 1980 · 八零年代霓虹節拍 (Strikes on the golden beat pulse gain +20% DMG 閃燈節拍內命中增傷)',
    lore: 'Neon canyons, red taxis, a tram under the signs and a jet descending over the rooftops to Kai Tak: Hong Kong in 1980, electric and sleepless.',
    loreZh: '霓虹峽谷、紅的士、招牌下的霓虹夜色，與低飛掠過天台降落啟德的客機——一九八零年的香港，電光不夜。'
  },
  {
    id: 'hk_shatin_center', name: 'SHA TIN TOWN CENTRE · 80s–90s', nameZh: '香港懷舊・沙田市中心與城門河',
    poet: 'HONG KONG 80s–90s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#4a2e28', '#c87d52', '#f7cf86'], accent: '#f0b860', floorCol: '#9b5944',
    gimmickId: 'tide',
    gimmick: 'MUSICAL FOUNTAIN · 新城市音樂噴泉 (Periodic water-pulse surges boost meter gain 音樂噴泉節拍加快詩氣回復)',
    lore: 'New Town Plaza musical fountain, Sha Tin Town Hall red brick, Lek Yuen Bridge over Shing Mun River and Lion Rock glowing at sunset.',
    loreZh: '八九十年代的沙田市中心：新城市廣場噴泉、沙田大會堂紅磚廣場、城門河與瀝源橋，遠望獅子山下的黃金黃昏。'
  },
  {
    id: 'hk_mtr_80s', name: 'MTR CHOI HUNG PLATFORM · 80s–90s', nameZh: '香港懷舊・地鐵彩虹紙皮石月台',
    poet: 'HONG KONG 80s–90s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#1d2b38', '#2f4b5e', '#6ea4bf'], accent: '#f5c542', floorCol: '#596b68',
    gimmickId: 'clockwork',
    gimmick: 'M-TRAIN ARRIVAL · 白頭地鐵進站 (Rhythmic train rumble accelerates dash and meter 列車進站節拍加速衝刺與回氣)',
    lore: 'Rainbow mosaic tiles, open terrazzo platform before screen doors, orange payphones and the silver red-striped Metro-Cammell train pulling in.',
    loreZh: '未有幕門的八九十年代香港地鐵：彩虹站彩色紙皮石、橘紅公眾電話、水磨石月台黃線與經典銀紅「白頭」列車。'
  },
  {
    id: 'hk_kcr_yellowhead', name: 'KCR YELLOW HEAD · UNIVERSITY STN', nameZh: '香港懷舊・九廣鐵路黃頭火車',
    poet: 'HONG KONG 80s–90s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#344e6c', '#c9935b', '#f9dfa2'], accent: '#f2c230', floorCol: '#707478',
    gimmickId: 'typhoon',
    gimmick: 'TOLO HARBOUR WIND · 吐露港鐵路微風 (Open-air gusts propel projectiles across the platform 露天月台海風助推飛行道具)',
    lore: 'The iconic KCR Yellow Head electrified train pulling into open-air University Station beside shimmering Tolo Harbour and New Territories hills.',
    loreZh: '八九十年代九廣鐵路露天大學站月台：經典「黃頭」電氣化火車、往羅湖與往九龍吊牌、吐露港波光與山風。'
  },
  {
    id: 'hk_cuhk_80s', name: 'CUHK UNIVERSITY MALL · 80s–90s', nameZh: '香港懷舊・香港中文大學百萬大道',
    poet: 'HONG KONG 80s–90s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#2b4c73', '#8fb1c9', '#f5d293'], accent: '#d9a441', floorCol: '#9e8e78',
    gimmickId: 'echo',
    gimmick: 'BEACON FORUM ECHO · 烽火台迴響 (Verse echoes amplify special strikes across the Mall 百萬大道迴聲強化招式威力)',
    lore: 'Autumn sunlight across CUHK University Mall, Ju Ming’s Gate of Wisdom at the Forum, the University Library, a vintage shuttle bus and Tolo Harbour beyond.',
    loreZh: '八九十年代中大校園秋日：百萬大道石磚、烽火台與朱銘《仲門》、大學圖書館、舊款白色校巴與馬鞍山吐露港遠景。'
  },
  {
    id: 'hk_hku_80s', name: 'HKU MAIN BUILDING · 80s–90s', nameZh: '香港懷舊・香港大學本部大樓',
    poet: 'HONG KONG 80s–90s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#3d4a5d', '#b88c6a', '#f4d9a6'], accent: '#d46a4c', floorCol: '#8f8474',
    gimmickId: 'lotusmonsoon',
    gimmick: 'LOTUS POND BREEZE · 荷花池清風 (Gentle courtyard gusts drift petals and restore poise 荷花池微風飄落花瓣並穩固架勢)',
    lore: 'Edwardian red-brick colonnades of HKU Main Building, the white clock tower, palm trees and the tranquil Lotus Pond beneath Pok Fu Lam hills.',
    loreZh: '八九十年代港大本部大樓：紅磚愛德華拱廊、鐘樓尖頂、棕櫚樹與荷花池石橋，在薄扶林午後陽光下靜看百年風華。'
  },
  {
    id: 'hk_hkust_90s', name: 'HKUST RED BIRD SUNDIAL · 90s', nameZh: '香港懷舊・香港科技大學紅鳥日晷',
    poet: 'HONG KONG 80s–90s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#1e66a8', '#5fa8de', '#d8eefc'], accent: '#e0352b', floorCol: '#b5ab98',
    gimmickId: 'spotlight',
    gimmick: 'CLEAR WATER BAY SUN · 清水灣日晷光束 (Sunlit sundial focus boosts precision damage 日晷聚焦光束提升命中爆發)',
    lore: 'Early 1990s HKUST Entrance Piazza: the crimson steel Sundial sculpture framing turquoise Port Shelter, Clear Water Bay hills and white sails.',
    loreZh: '九十年代初剛落成的清水灣科技大學：標誌性鮮紅「火雞」日晷雕塑、白色幾何廣場，與牛尾海湛藍海景及白帆。'
  },
  {
    id: 'hk_starferry_80s', name: 'TST STAR FERRY & CLOCK TOWER · 80s', nameZh: '香港懷舊・尖沙咀天星碼頭與鐘樓',
    poet: 'HONG KONG 80s–90s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#261d42', '#9c4c63', '#f5aa6c'], accent: '#f2b857', floorCol: '#736d68',
    gimmickId: 'tide',
    gimmick: 'VICTORIA HARBOUR TIDE · 維港渡輪潮汐 (Harbour swells lift jump arcs and speed recovery 維港晚潮助推跳躍與回氣)',
    lore: 'The red-brick Clock Tower, green-roofed Star Ferry Pier, a vintage KMB bus and green-and-white ferry gliding before the 1980s Hong Kong Island skyline.',
    loreZh: '八九十年代尖沙咀海傍黃昏：紅磚鐘樓、綠色屋頂天星碼頭、熱狗巴與天星小輪，對岸是八十年代的港島天際線。'
  },
  {
    id: 'hk_estate_80s', name: 'PUBLIC ESTATE & DONG GU TING · 80s', nameZh: '香港懷舊・公共屋邨冬菇亭與球場',
    poet: 'HONG KONG 80s–90s · 香港懷舊舞台', hidden: false, region: 'eastasia',
    sky: ['#28244a', '#a85a64', '#f4b183'], accent: '#ff9b54', floorCol: '#3f6e5c',
    gimmickId: 'teasteam',
    gimmick: 'DAI PAI DONG WOK HEI · 冬菇亭鑊氣 (Warm evening steam grants bursts of vigour 冬菇亭熱氣騰騰激發連擊氣勢)',
    lore: 'A weathered green-and-red estate basketball court, glowing mushroom-shaped dai pai dong pavilions, pastel housing blocks and Lion Rock at dusk.',
    loreZh: '八九十年代香港屋邨集體回憶：綠紅地漆屋邨籃球場、燈火通明的冬菇亭茶餐廳與雲吞麵檔、七彩公屋走廊與暮色中的獅子山。'
  }
];
