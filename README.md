# THE KING OF POETS · 當代詩皇爭霸戰

A 2D arcade fighting game celebrating **World & Contemporary Poetry** across **57 iconic poets**, **31 interactive literary battlefields**, **14 cultural BGM tracks**, and full RPG progression.

## Features
- **57 Playable Poets** across 7 literary movements & unlockable Archons:
  - **Modern Laureates:** Pablo Neruda, Maya Angelou, Mahmoud Darwish, Wisława Szymborska, Seamus Heaney, Octavio Paz
  - **Beat, Confessional & Surrealist:** Sylvia Plath, Allen Ginsberg, Dylan Thomas, Paul Celan, Louise Glück, Miroslav Holub
  - **East Asian & Archipelago Vanguard:** Bei Dao 北島, Han Kang 韓江, Kim Hyesoon 金惠順, Shuntarō Tanikawa 谷川俊太郎, Xi Xi 西西, Derek Walcott
  - **21st Century Voices & Mythic Archons:** Anne Carson, Ocean Vuong 王鷗行, Joy Harjo, Ada Limón, Amanda Gorman, Jorge Luis Borges
  - **Sinophone & Chinese Modernists · 華語現代詩派:** 也斯 (Leung Ping-kwan), 海子 (Haizi), 洛夫 (Lo Fu), 廖偉棠 (Liu Wai-tong), 余光中 (Yu Kwang-chung), 鄭愁予 (Cheng Chou-yu)
  - **European, Nordic & World Giants · 歐陸北歐拉美諸家:** Tomas Tranströmer 特朗斯特羅默, Osip Mandelstam 曼德爾施塔姆, Adam Zagajewski 扎加耶夫斯基, César Vallejo 巴略霍, Adonis 阿多尼斯, Fernando Pessoa 佩索亞, Rainer Maria Rilke, T.S. Eliot, Anna Akhmatova, Federico García Lorca, Emily Dickinson, Walt Whitman, Charles Baudelaire, Rabindranath Tagore
  - **Classical Chinese Poets · 華夏古典詩宗:** Du Fu 杜甫, Bai Juyi 白居易, Wang Wei 王維, Li Shangyin 李商隱, Li Qingzhao 李清照, Xin Qiji 辛棄疾, Qu Yuan 屈原, Tao Yuanming 陶淵明
  - **4 Unlockable Timeless Archons · 隱藏詩神:** Arthur Rimbaud, Matsuo Bashō 松尾芭蕉, Su Shi 蘇軾, and Li Bai 李白
- **31 Interactive Stages with Real Gameplay Gimmicks:** Includes the existing 24 arenas plus *Du Fu’s Thatched Cottage*, *Wangchuan Bamboo Retreat*, *Miluo River Dragon Boat*, *Jiangnan Rain Alley*, *Beigu Pavilion Beacon*, and *West Lake Broken Bridge Snow*, *CHRIST CHURCH CLOCK QUADRANGLE* (牛津基督堂・鐘聲方庭).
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
<!-- POET_BUILDER_ADDITIONS_END -->

## Controls (1P)
- **Move / Jump / Crouch & Block:** `A` / `D` · `W` · `S` (or hold Back)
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
