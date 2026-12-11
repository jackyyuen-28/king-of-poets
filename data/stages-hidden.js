/* ============================================================================
   THE KING OF POETS — 2 HIDDEN STAGES: HONG KONG 1950 & HONG KONG 1980
   Secret arenas with no resident poet. In Stage Select they sit on the last
   page masked as ??? until first played, then stay revealed (localStorage).
   Painted art: assets/stages/hongkong_1950.jpg / hongkong_1980.jpg
   ============================================================================ */
'use strict';

window.POET_STAGES_HIDDEN = [
  {
    id: 'hongkong_1950', name: 'HONG KONG 1950 · TRAM & JUNKS', nameZh: '隱藏地圖・一九五零香港',
    poet: 'HIDDEN STAGE · 隱藏地圖', hidden: true,
    sky: ['#3a2c1c', '#a87c4f', '#f2d5a0'], accent: '#e8c37a', floorCol: '#8a6f4d',
    gimmickId: 'typhoon',
    gimmick: 'HARBOUR BREEZE 1950 · 五零年代海風 (Alternating harbour gales push fighters and speed shots 陣風推移格鬥者並加速飛行道具)',
    lore: 'Tong lau balconies, a cream-and-green tram, rickshaws and red-sail junks: Hong Kong in 1950, before the towers, when the harbour still set the pace of the city.',
    loreZh: '唐樓騎樓、奶黃綠電車、人力車與紅帆船——一九五零年的香港，高樓未起，海港仍主宰城市的節奏。'
  },
  {
    id: 'hongkong_1980', name: 'HONG KONG 1980 · NEON & KAI TAK', nameZh: '隱藏地圖・一九八零香港',
    poet: 'HIDDEN STAGE · 隱藏地圖', hidden: true,
    sky: ['#12082e', '#3b1d5e', '#ff5e8a'], accent: '#ff5e8a', floorCol: '#2c2a4a',
    gimmickId: 'jazzbeat',
    gimmick: 'NEON BEAT 1980 · 八零年代霓虹節拍 (Strikes on the golden beat pulse gain +20% DMG 閃燈節拍內命中增傷)',
    lore: 'Neon canyons, red taxis, a tram under the signs and a jet descending over the rooftops to Kai Tak: Hong Kong in 1980, electric and sleepless.',
    loreZh: '霓虹峽谷、紅的士、招牌下的電車，與低飛掠過天台降落啟德的客機——一九八零年的香港，電光不夜。'
  }
];
