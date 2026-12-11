# THE KING OF POETS · 擴充開發交接包 (Expansion Blueprint)

> 本文件記錄從 48 位詩人、24 座舞台擴至 **56 位詩人、30 座舞台** 的第一批資料擴充；後續大批次與引擎新玩法應另行驗證。

---

## 1. 現有檔案結構總覽
- `index.html` — 遊戲外殼、虛擬觸控手把、指令表彈窗
- `styles.css` — 電腦／手機響應式樣式與虛擬手把排版
- `data.js` — `MOVEMENTS`（派別）、`STAGES`（30 座舞台）、`CHARS`（56 位詩人）、`SYNERGIES`（3v3 羈絆）、`MASTERY_RANKS`、`TOWER_RELICS`
- `stages.js` — 舞台背景圖預載、`OVERLAYS` 動態特效，以及無背景圖時的程式繪景備援
- `sprites.js` — 詩人頭像與 4 格動作圖預載；沒有專屬素材的詩人使用程式繪製
- `engine.js` — 核心格鬥引擎、配樂、28 種明確 `spType` 分支加 `fast_proj` 預設行為、大絕招演出，以及 24 種內建舞台機關
- `tools/add-poet.mjs` — 兩階段擴充工具：研究詩人並產生資料／生圖提示；收到手動生圖後轉檔、驗證、更新資料並推送部署
- `tools/add-poet.test.mjs` — 驗證招式與機關支援、資料登記及 sprite 透明圖轉換

---

## 2. 複製貼給 AI 的標準資料格式（直接取自 `data.js`）

### A. 單一舞台物件格式 (`STAGES` 陣列)
```js
{
  id: 'dufu_cottage', // 英文小寫唯一 ID，對應 assets/stages/<id>.jpg
  name: 'CHENGDU DU FU THATCHED COTTAGE',
  nameZh: '成都杜甫草堂 · 秋風茅屋',
  poet: '杜甫 Du Fu · 王維 Wang Wei',
  sky: ['#1d2a3a', '#4a5d6e', '#d9a76a'],
  accent: '#ffd166',
  floorCol: '#7a6855',
  gimmickId: 'roots', // 本批次沿用現有支援的機關 ID
  gimmick: 'THATCHED ROOTS · 草堂根系守護 (Blocking removes chip damage; every second guard answers with a counter shockwave)',
  lore: 'Poet-sage Du Fu’s humble bamboo-and-thatch cottage beside Huanhua Brook.',
  loreZh: '浣花溪畔的詩聖草堂，秋風捲起三重茅草，映照安史之亂後的沉鬱悲憫。'
}
```

### B. 單一詩人物件格式 (`CHARS` 陣列)
```js
{
  id: 'dufu', // 英文小寫唯一 ID，對應 assets/portraits/<id>.jpg 與 assets/sprites/<id>.png
  name: 'DU FU', fullName: 'DU FU 杜甫 · 詩聖', nameZh: '杜甫·詩聖',
  country: 'TANG CHINA', flag: '🇨🇳', years: '712–770',
  movement: 'timeless', // 可選: giants | beat | eastasia | vanguard | sinophone | european | timeless
  archetype: 'POET SAGE · 沉鬱頓挫', style: 'AUTUMN GALE & INK',
  topCol: '#3a4a58', accentCol: '#ffd166', pantsCol: '#242933',
  skin: '#dfc2a4', hair: '#d8dce6', eyeCol: '#1e2028',
  outfit: 'longcoat', hairStyle: 'parted', glasses: false, facial: 'beard', prop: 'stele', companion: 'none',
  homeStage: 24, // 杜甫草堂在 STAGES 中的索引 (0-based)
  pitch: 0.78, stats: [4, 3, 5, 5], // [Power, Speed, Trickery, Vitality] (1~5)
  // 若為隱藏角色才加 unlockReq，一般角色省略即可：
  // unlockReq: { type:'arcade_or_tower', target:6, inkCost:500, label:'Tower 6F or 500 Ink' },
  words: ['AUTUMN! 秋風', 'SAGE! 詩聖', 'SPRING! 春望', 'RIVER! 江山'],
  bio: 'The Poet-Sage of Tang China whose compassionate realism immortalized war, sorrow, and enduring humanity.',
  bioZh: '盛唐「詩聖」杜甫，以〈春望〉〈茅屋為秋風所破歌〉〈登高〉寫盡時代滄桑與民間疾苦。',
  knowledge: 'Honored alongside Li Bai as "Li-Du", master of regulated verse (律詩).',
  knowledgeZh: '與李白並稱「李杜」，律詩對仗工整、沉鬱頓挫，被後世尊為「詩史」。',
  moves: {
    light:   { name:'Regulated Brush', nameZh:'律詩點墨擊', dmg:6, range:105, startup:0.06, active:0.08, recovery:0.11, kb:65,
      poem:'"The nation is shattered, yet mountains and rivers remain."', poemZh:'「國破山河在，城春草木深。」', src:'春望' },
    heavy:   { name:'Three-River Heavy Slam', nameZh:'三峽登高重破', dmg:16, range:128, startup:0.16, active:0.11, recovery:0.24, kb:235,
      poem:'"Boundless falling leaves rustle down; the endless Yangtze rolls on."', poemZh:'「無邊落木蕭蕭下，不盡長江滾滾來。」', src:'登高' },
    special: { name:'Thatched Roof Gale', nameZh:'秋風破茅氣旋', spType:'ground_eruption', dmg:12, color:'#ffd166', glyph:'秋',
      poem:'"Could I get ten thousand spacious mansions to shelter all poor scholars!"', poemZh:'「安得廣廈千萬間，大庇天下寒士俱歡顏！」', src:'茅屋為秋風所破歌' },
    special2:{ name:'Night Rain Spring', nameZh:'春夜喜雨潤澤', spType:'tea_steam_heal', dmg:11, color:'#80ed99', glyph:'雨',
      poem:'"Good rain knows its season, arriving gently with the night wind."', poemZh:'「好雨知時節，當春乃發生。」', src:'春夜喜雨' },
    super:   { name:'Eight-Autumn Starlight', nameZh:'秋興八首鎮山河', superType:'stele_fortress', dmg:23, color:'#ffd166',
      effectDesc:'Summons 4 stone steles + calligraphy wave barrage', effectDescZh:'召喚四座詩碑鎮壓全場並連發書法氣波',
      poem:'"Jade dew withers the maple forest; Wu Mountains grow dark and grand."', poemZh:'「玉露凋傷楓樹林，巫山巫峽氣蕭森！」', src:'秋興八首' }
  }
}
```

---

## 3. 已實裝可直接複用的 `spType` 招式積木（28 種分支 + 預設）
新增詩人時，直接從以下 `spType` 挑選組合即可，**免改 `engine.js`**：
- `fast_proj`（高速直線彈）
- `bounce_wave`（彈跳球＋貼地波）
- `antiair_pillar`（對空光柱＋自身浮空）
- `dash_bees`（高速突進＋三連蜂群彈）
- `dash_upper`（昇龍突進斬）
- `text_wave`（膨脹文字衝擊波）
- `counter`（當身反擊防禦架勢）
- `wall_trap`（召喚阻擋詩碑＋射擊）
- `grow_arc`（拋物線膨脹稜鏡）
- `teleport_strike`（瞬移至對手身後奇襲）
- `bog_trap`（地面持續陷阱）
- `boulder_arc`（雙重拋物線巨岩）
- `boomerang`（去而復返迴旋鏢）
- `rage_dash`（突進＋攻擊速度增益）
- `crystal_fan`（五方向扇形彈幕）
- `table_rush`（念力推桌＋對手腳底光柱）
- `heal_vine`（回血＋緩速彈）
- `camera_flash`（近距離閃光定身）
- `heteronym_clone`（前後雙向鏡像夾擊）
- `tea_steam_heal`（回血解灼燒＋昇龍柱）
- `ink_rain_slash`（空中斜下三連墨刃）
- `spiral_orbit`（雙彈螺旋推進）
- `rain_barrage`（高空三連斜降彈幕）
- `split_shot`（飛行中途三方向分裂爆裂）
- `ground_eruption`（地面波＋敵方腳底爆柱）
- `homing_flock`（三道自動追蹤飛鳥／羽群）
- `piano_stasis_wave`（大型緩速波＋回復 12% 防禦）
- `mirror_snipe`（正面射擊＋背後交叉狙擊）
- `sword_dash_flurry`（高速突進＋雙殘光劍氣）

---

## 4. 已整合的擴充素材

- **新增 8 位詩人：** `dufu`、`baijuyi`、`wangwei`、`lishangyin`、`liqzhao`、`xinqiji`、`quyuan`、`taoyuanming`。每位都已有 512×512 JPG 頭像與 1360×340 透明 PNG 格鬥圖，並登記在 `sprites.js`。
- **新增 6 座舞台：** `dufu_cottage`、`wangchuan_bamboo`、`miluo_dragon_boat`、`jiangnan_rain_alley`、`beigu_pavilion`、`westlake_snow_bridge`。每座都有 1280×720 JPG 背景，並登記在 `stages.js`；背景上仍會繪製動態特效，圖片載入失敗時也保留程式繪景備援。
- 新角色招式使用引擎已支援的 `spType`／`superType`；新增舞台機關沿用 `roots`、`bogtremor`、`tide`、`typhoon`、`mihyarfire`、`whitesnow`。已逐一核對角色招式、舞台機關及素材檔案登記。

## 5. 統一畫風生圖 Prompt 模板

### 頭像 (`assets/portraits/<id>.jpg`, 1:1)
> `1:1 square portrait for an original 1990s arcade fighting game, bold dark ink outlines, cel-shaded painterly lighting, vivid colors, expressive face, ZERO text, ZERO borders, ZERO UI. Subject: [詩人外貌與服飾描述] against [代表背景].`

### 遊戲內 4 格動作圖 (`assets/sprites/<id>.png`, 1360×340 透明)
> `Square 2D fighting game sprite sheet in an original 1990s arcade cel-shaded style on a PURE FLAT SOLID MAGENTA (#FF00FF) background, no shadows, text, borders, or UI. Subject: [詩人全身造型]. Layout: EXACTLY 4 separate full-body poses in a 2-by-2 grid, one pose centered in each equal square cell, all facing right: idle, forward attack, mid-kick, special cast. Keep each pose fully inside its cell.`

將 1:1 原圖切成四個等大的動作格，橫向排列並去除純洋紅底，最後輸出為 **1360×340 透明 PNG**；每格為 340×340，順序對應 `sprites.js` 的 `POSE_MAP_STD`。不可直接把四格圖當遊戲素材，亦不可更改格數或輸出尺寸。

### 戰場背景 (`assets/stages/<id>.jpg`, 16:9，1280×720)
> `16:9 widescreen battle stage background for an original arcade fighting game, hand-painted cel shading, crisp dark ink linework, flat horizontal foreground fighting floor (bottom 22%), ZERO people, ZERO fighters, ZERO text, ZERO UI. Subject: [戰場描述].`
