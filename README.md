# THE KING OF POETS · 當代詩皇爭霸戰

A 2D arcade fighting game celebrating **World & Contemporary Poetry** across **367 iconic poets**, **369 interactive literary battlefields (367 home stages, one per poet, + 2 hidden)**, **28 cultural BGM tracks**, and full RPG progression.

## Features
- **367 Playable Poets** across 8 regional collections, 7 literary movements & unlockable Archons:
  - **Modern Laureates:** Pablo Neruda, Maya Angelou, Mahmoud Darwish, Wisława Szymborska, Seamus Heaney, Octavio Paz
  - **Beat, Confessional & Surrealist:** Sylvia Plath, Allen Ginsberg, Dylan Thomas, Paul Celan, Louise Glück, Miroslav Holub
  - **East Asian & Archipelago Vanguard:** Bei Dao 北島, Han Kang 韓江, Kim Hyesoon 金惠順, Shuntarō Tanikawa 谷川俊太郎, Xi Xi 西西, Derek Walcott
  - **21st Century Voices & Mythic Archons:** Anne Carson, Ocean Vuong 王鷗行, Joy Harjo, Ada Limón, Amanda Gorman, Jorge Luis Borges
  - **Sinophone & Chinese Modernists · 華語現代詩派:** 也斯 (Leung Ping-kwan), 海子 (Haizi), 洛夫 (Lo Fu), 廖偉棠 (Liu Wai-tong), 余光中 (Yu Kwang-chung), 鄭愁予 (Cheng Chou-yu)
  - **European, Nordic & World Giants · 歐陸北歐拉美諸家:** Tomas Tranströmer 特朗斯特羅默, Osip Mandelstam 曼德爾施塔姆, Adam Zagajewski 扎加耶夫斯基, César Vallejo 巴略霍, Adonis 阿多尼斯, Fernando Pessoa 佩索亞, Rainer Maria Rilke, T.S. Eliot, Anna Akhmatova, Federico García Lorca, Emily Dickinson, Walt Whitman, Charles Baudelaire, Rabindranath Tagore
  - **Classical Chinese Poets · 華夏古典詩宗:** Du Fu 杜甫, Bai Juyi 白居易, Wang Wei 王維, Li Shangyin 李商隱, Li Qingzhao 李清照, Xin Qiji 辛棄疾, Qu Yuan 屈原, Tao Yuanming 陶淵明
  - **4 Unlockable Timeless Archons · 隱藏詩神:** Arthur Rimbaud, Matsuo Bashō 松尾芭蕉, Su Shi 蘇軾, and Li Bai 李白
- **369 Interactive Stages with Real Gameplay Gimmicks:** Every one of the 367 poets has a dedicated home stage, plus 2 hidden Hong Kong arenas (1950 / 1980). The final 26 arenas (Walcott’s Pitons, Xi Xi’s Floating City, Celan’s Seine, Bashō’s Narrow Road, Su Shi’s Red Cliff and more) are defined in `data/stages-26.js`; image-generation prompts are in `docs/STAGE-IMAGE-PROMPTS-26.md`, and a procedural preview is shown until each painted JPG lands in `assets/stages/`. Stage tour and stage select both show scene thumbnails.
- **Poetry Codex Education:** Every poet has a bilingual profile, move-by-move combat explanation, stage guide with thumbnail, an assigned soundtrack theme, and one authentic quotation (original line or published English translation, with Traditional Chinese counterpart and source, in `data/quotes.js`) shown in the Codex, Command List and victory screen. Battle captions remain explicitly labeled as original game text inspired by a work, not as quotations from that work.
- **MBTI × Zodiac Affinity （相生相剋）:** Every poet carries an MBTI type (reasoned, interpretive attribution with a stated rationale) and a zodiac sign derived from their documented birth date in `data/personality.js` — 12 poets whose birth dates are genuinely unknown/disputed are marked 不詳 rather than fabricated, and traditional attributed dates are flagged. Small matchup bonuses only (total damage swing capped ~8%): zodiac-element cycle 火剋風・風剋土・土剋水・水剋火 grants +4% damage, same element （相生） +2% meter gain; MBTI interactions — N vs S special/super +3%, T vs F +2% damage (defender hit-meter +3%), E vs I +2% meter, P vs J special +1%. Shown in character select, the Codex profile, and a fight-start popup.
- **Replayability, Meta-Progression & Modes:**
  - **5 Game Modes:** `3v3 KOF Team Battle`, `1P Arcade Tournament`, `Endless Poetry Tower · 無盡詩塔` (persistent HP + Tower Relic builds + Milestone Bosses Su Shi 3F / Li Bai 5F / Borges 8F+), `Quick 1v1 Versus`, and `2P Local Keyboard Versus`
  - **Poetry Vault & Upgrades · 詩集典藏室:** Earn **Ink (墨韻)** and **Poet EXP** in battle to collect bilingual battle verses, upgrade every poet's Mastery Rank (`Lv.1` to `Lv.5`), and unlock all 4 Hidden Archons!
  - **Chain Cancels:** `Light [J] → Heavy [K] / Sweep [S+K] → Special [L] / Special 2 [;] → MAX Super [SPACE]`
  - **Enjambment Line-Break Cancel:** Press `I` mid-combo (25% Meter) to dash-cancel recovery and extend combos
  - **Stanza Form Combo System:** Build Couplets, Tercets, Quatrains, Sonnets, and Epic Verses
  - **Muse Word Orbs:** Contest floating *Rhythm*, *Metaphor*, *Enjamb*, and *Elegy* orbs mid-match
  - **Full Mouse, Keyboard & Optional Touch Pad Support**

### Poet Builder Additions
<!-- POET_BUILDER_ADDITIONS_START -->
- **W\. H\. AUDEN (W\. H\. 奧登)** — CHRIST CHURCH CLOCK QUADRANGLE / 牛津基督堂・鐘聲方庭
- **CAROL ANN DUFFY (卡蘿·安·達菲)** — MANCHESTER LANTERN THEATRE / 曼徹斯特・紙燈劇場
- **SIMON ARMITAGE (西蒙·阿米蒂奇)** — MARSDEN PENNINE MOOR / 馬斯登・奔寧高地
- **IMTIAZ DHARKER (伊姆蒂亞茲·達克爾)** — GLASGOW RAIN-GLASS PASSAGE / 格拉斯哥・雨玻璃長廊
- **LINTON KWESI JOHNSON (林頓·奎西·約翰遜)** — BRIXTON DUB SOUND YARD / 布里克斯頓・Dub 音響庭
- **CLAUDIA RANKINE (克勞蒂亞·蘭金)** — CIVIC FORUM OF REFLECTIONS / 映照公民論壇
- **TRACY K\. SMITH (崔西·K·史密斯)** — DEEP-SKY OBSERVATORY / 深空星象台
- **NATASHA TRETHEWEY (娜塔莎·特雷瑟韋)** — MISSISSIPPI MEMORY LEVEE / 密西西比・記憶堤岸
- **NIYI OSUNDARE (尼伊·奧松達雷)** — IKERE-EKITI OPEN-AIR MARKET / 伊凱雷-埃基蒂・露天市集
- **KWAME DAWES (克瓦米·道斯)** — KINGSTON HARBOR POETRY YARD / 金斯頓港・詩歌庭院
- **WARSAN SHIRE (瓦桑·希爾)** — LONDON WINDOW-LIGHT READING ROOM / 倫敦窗燈朗讀室
- **TISHANI DOSHI (蒂沙尼·多希)** — CHENNAI MONSOON SHORE / 清奈季風海岸
- **FADY JOUDAH (法迪·朱達)** — PHILADELPHIA MAP ROOM / 費城・地圖閱覽室
- **RUPI KAUR (魯皮·考爾)** — TORONTO ROOFTOP GARDEN / 多倫多・天台花園
- **YIN JIANG (飲江)** — HONG KONG DOUBLE-DECKER NIGHT / 香港叮叮車・午夜字街
- **CHOI YAN-PUI (蔡炎培)** — CENTRAL BI-LINGUAL ARCHIVE / 中環・雙語文字庫
- **YANG MU (楊牧)** — TAIPEI SEA & CLASSIC GALLERY / 台北・海與古典畫廊
- **NALAN XINGDE (納蘭性德)** — BEIJING AUTUMN WATER COURTYARD / 北京・秋水雪庭
- **XU ZHIMO (徐志摩)** — CAMBRIDGE RIVER & WEEPING WILLOW / 康橋・河岸柳與雲影
- **LI JINFA (李金髮)** — PARIS BLACK-GARDEN SYMBOLIST NIGHT / 巴黎・黑園象徵之夜
- **GUILLAUME APOLLINAIRE (阿波利奈爾)** — PARIS CALLIGRAMME AIRSHIP NIGHT / 巴黎・圖形詩飛船夜
- **RENÉ CHAR (勒內・夏爾)** — PROVENCE HIDDEN HAMMER VALLEY / 普羅旺斯・隱匠谷
- **CZESŁAW MIŁOSZ (米沃什)** — VILNIUS MEMORY & LIGHT ARCHIVE / 維爾紐斯・記憶與光書庫
- **EDITH SÖDERGRAN (索德格朗)** — FINLAND WHITE-NIGHT STARFIELD / 芬蘭・白夜星野
- **GARY SNYDER (加利・史奈德)** — SIERRA HIGH-SUMMIT STREAM / 內華達山・高峰溪流
- **NICANOR PARRA (尼卡諾爾・帕拉)** — SANTIAGO ANTIPOETRY BLACKBOARD / 聖地亞哥・反詩黑板
- **GABRIELA MISTRAL (加夫列拉・米斯特拉爾)** — ELQUI VALLEY EARTH & FLOWER / 埃爾基谷・大地與花
- **NÂZIM HIKMET (納齊姆・希克梅特)** — ISTANBUL BOSPORUS RHYTHM / 伊斯坦堡・博斯普魯斯節拍
- **NIZAR QABBANI (尼扎爾・卡巴尼)** — DAMASCUS LOVE-LETTER COURTYARD / 大馬士革・情書庭院
- **FAIZ AHMED FAIZ (費茲・艾哈邁德・費茲)** — LAHORE DAWN & PRISON COURTYARD / 拉合爾・黎明與監牢庭
- **KAMALA DAS (卡馬拉・達斯)** — KERALA MONSOON HOUSE / 喀拉拉・季風家屋
- **FORUGH FARROKHZAD (福魯格・法羅赫扎德)** — TEHRAN WINDOW & BIRDS / 德黑蘭・窗與飛鳥
- **CONSTANTINE P. CAVAFY (康斯坦丁・卡瓦菲斯)** — ALEXANDRIA HISTORICAL WINDOW / 亞歷山卓・歷史之窗
- **GEORGE SEFERIS (喬治・塞菲里斯)** — AEGEAN STONE-SHIP HARBOR / 愛琴・石船港灣
- **PHILIP LARKIN (菲利普・拉金)** — HULL RAIN-STATION ARCHIVE / 赫爾・雨月台書庫
- **TED HUGHES (泰德・休斯)** — YORKSHIRE CROW & MOOR / 約克郊野・烏鴉荒原
- **ADRIENNE RICH (亞德里安・里奇)** — NEW YORK WRECK-DIVING ARCHIVE / 紐約・沉船潛水檔案
- **MARINA TSVETAEVA (瑪麗娜・茨維塔耶娃)** — MOSCOW FIRE-LETTER ATTIC / 莫斯科・烈焰書信閣樓
- **LÉOPOLD SÉDAR SENGHOR (利奧波德・塞達爾・桑戈爾)** — DAKAR ATLANTIC DRUM COURTYARD / 達喀爾・大西洋鼓庭
- **AIMÉ CÉSAIRE (艾梅・塞澤爾)** — MARTINIQUE VOLCANIC RETURN / 馬丁尼克・火山返鄉
<!-- POET_BUILDER_ADDITIONS_END -->

## Controls (1P)
- **Move / Jump / Crouch & Block:** `A` / `D` · `W` · `S` (or hold Back)
- **World Map Timeline （世界詩人地圖）:** Title-screen button or `G` opens a painted era world map (`assets/maps/era_*.jpg`, style shifts parchment→modern) with a timeline stepper — 古代/中世紀/文藝復興/浪漫主義/1800s, then decade by decade 1900s–2020s; poets appear at their geographic location only in periods they lived through. Regional zoom buttons （全球/中原中國/歐洲/東亞/美洲/中東中亞/非洲大洋洲） switch to painted region maps (`assets/maps/region_*.jpg`) with lat/lon projection per region bounds. Names and dots are both clickable (hover only highlights; click selects, second click confirms). Stage Select also offers map picking — choosing a poet starts the fight directly on their home stage — plus filters by region / 同年代 (overlapping lifetimes or birth years within 60) / both fighters' home stages.
- **Factions （流派）:** Every poet has a primary and secondary faction (`data/factions.js` + `data/factions-24c.js`), shown in character select and the Codex, with a faction filter in select (`F` cycles). Same-faction striker/assist grants +5% attack and ×1.25 score for 6s (primary/secondary cross-match +2.5% / ×1.10); same-faction opponents both gain +8% POW meter at fight start (cross-match +4%).
- **Zodiac / MBTI / Element / Faction Filters:** Character select cycles 星座 (12 + 不詳）, MBTI (16 types), 元素 （火土風水） and 流派 filters, combinable with region filters; 全部 resets every filter.
- **Detailed Bios & Move Lines:** `data/poet-detail.js` + `data/detail-24c.js` carry a fuller bilingual biography, geo/era data and poet-specific move captions for all 367 poets; move names/sources reference real poems/collections.
- **Expansion 24C (168 roster):** 零雨 Ling Yu, John Ashbery, Margaret Atwood, Ben Okri, 曹馭博， 陳滅， 洛楓， 黃裕邦， 鄧小樺， 袁兆昌， 關夢南， 吳美筠， Mary Oliver, Anne Sexton, Robert Lowell, William Wordsworth, Lord Byron, Kahlil Gibran, Boris Pasternak, Samuel Taylor Coleridge, W. B. Yeats, Robert Frost, Ezra Pound and Wallace Stevens (replacing a duplicate Ted Hughes entry), each with home stage, authentic quotation, MBTI/zodiac, faction, BGM theme and move effect.

- **Light / Heavy / Low Sweep:** `J` · `K` · `S + K`
- **Signature Special 1 & Special 2:** `L` · `;` (or `S + L`)
- **Throw / Roll & Enjambment Cancel / Striker or EX Burst:** `U` · `I` · `O`
- **MAX Desperation Poetry Super:** `SPACE`
- **Command List / Pause / Audio:** `H` · `ESC` · `B` (BGM) · `M` (Mute) · `♫ Jukebox`

## Music & Sound Credits
- **Cultural BGM Soundtrack (CC-BY 4.0, 14 Tracks):** *8bit Dungeon Boss*, *No Frills Salsa*, *Hot Swing*, *Shenyang*, *Celtic Impulse*, *Ibn Al-Noor*, *Eastminster*, *Pippin the Hunchback*, *Undaunted*, *Tango de Manzana*, *Sardana*, *Senbazuru*, *Sinfonia Number 5*, and *Volatile Reaction* by Kevin MacLeod ([incompetech.com](https://incompetech.com)) — Licensed under [Creative Commons: By Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Combat SFX & Arcade Voiceovers (CC0 Public Domain):** Punch & impact samples (Independent.nu), Swishes Sound Pack (artisticdude), and Fighter Voiceover Announcer Pack (Kenney) via [OpenGameArt.org](https://opengameart.org).

## Adding a Poet

The local builder automates research, bilingual game data, move/stage design, image processing, validation, GitHub publishing, and Pages verification. To avoid paid image-generation API calls, artwork is the one manual step:

1. Install Node.js 20.9+ and run `npm.cmd install` in PowerShell. Copy `.env.example` to `.env` and set `GEMINI_API_KEY`; authenticate `gh` once with access to this repository.
2. Run `npm.cmd run add:poet -- "Poet name"`. The first run researches the name and writes three ready-to-use prompts under `work/poet-builder/<slug>/prompts.md`. It may also download a Public Domain/CC0 reference image; other images are never reused.
3. Generate a portrait, a 2×2 four-pose sprite sheet, and a 16:9 stage image in Gemini's web app. Save them as `portrait.png`, `sprite-sheet.png`, and `stage.png` in that draft's `incoming` folder.
4. Run the same command again. It converts the images to the game's exact formats, checks the generated data against engine-supported move/stage types, commits through the authenticated GitHub CLI, and waits for Pages to deploy.

The text model uses Gemini API's free tier subject to Google's quotas and terms. Image generation stays in Gemini's web app; it is not automated or billed through the image API. See `tools/add-poet.mjs --help` for command details.
