# 《THE KING OF POETS》古代三傑擴充包（曹操・李賀・荷馬）安裝說明

本壓縮檔已按 `king-of-poets` 專案的原始目錄結構打包完成，內含全套 3 位古代詩人的頭像、透明 4 格動作精靈圖、專屬 16:9 舞台背景、完整中英雙語資料檔與接線程式碼。

## 新增詩人一覽（均歸入「古典」篩選分頁與 `timeless` 詩神傳世境被動）
1. **曹操 (`cao_cao`)** — 漢末建安・魏武帝｜專屬舞台：`碣石山・觀滄海` (`cao_cao_stage`)
2. **李賀 (`li_he`)** — 中唐・詩鬼｜專屬舞台：`昌谷・秋夜鬼燈` (`li_he_stage`)
3. **荷馬 (`homer`)** — 古希臘・史詩之父｜專屬舞台：`愛琴海・特洛伊古岸` (`homer_stage`)

## 兩步上線方式
1. 將本壓縮檔解壓縮，把內含的檔案與資料夾直接覆蓋至你本機的 `king-of-poets` 專案根目錄。
2. 打開 GitHub Desktop（或終端機）提交並推送：
   ```bash
   git add .
   git commit -m "Add Ancient 3 poets pack: Cao Cao, Li He, Homer"
   git push
   ```

## 壓縮檔內容清單（共 19 檔）
- **美術素材（9 檔）**：
  - `assets/portraits/{cao_cao,li_he,homer}.jpg`（512×512 RGB JPEG）
  - `assets/sprites/{cao_cao,li_he,homer}.png`（1360×340 透明去背 4 格 RGBA PNG）
  - `assets/stages/{cao_cao_stage,li_he_stage,homer_stage}.jpg`（1280×720 RGB JPEG）
- **新增模組資料檔（5 檔）**：
  - `data/poets-ancient3.js`
  - `data/quotes-ancient3.js`
  - `data/detail-ancient3.js`
  - `data/factions-ancient3.js`
  - `data/personality-ancient3.js`
- **已接線更新之核心檔（4 檔）**：
  - `index.html`、`data.js`、`sprites.js`、`stages.js`
- **說明檔（1 檔）**：`INSTALL-ANCIENT3.md`
