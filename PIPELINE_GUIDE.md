# 《當代詩皇爭霸戰》零破壞擴充流程指南（Pipeline Guide）

本專案已加入外掛式資料載入器（`data/pack-loader.js`）、獨立特效註冊表（`vfx-registry.js`）與自動化驗證腳本（`scripts/validate.mjs`）。日後新增詩人、舞台或專屬大絕時，**不需要再修改 `data.js`、`engine.js` 或任何舊資料檔**。

## 日後新增內容只要 4 步

1. **複製範本**：複製 `data/packs/example-template.js`，改名為例如 `data/packs/pack-2027-hk.js`，並將 `enabled: false` 改為 `enabled: true`。
2. **填寫資料與放入圖片**：
   - 在新檔內填寫詩人簡介、真實詩題招式、精準座標（`geo: { lat, lon, placeZh }`）與內嵌舞台（`stage`，程式會自動以 ID 綁定 `homeStage`）。
   - 如需專屬招式或大絕特效，直接在同一檔案呼叫 `KOP_VFX.registerSpecial(...)` 與 `KOP_VFX.registerSuper(...)`。
   - 將圖片放進 `assets/portraits/<id>.jpg`、`assets/sprites/<id>.png` 與 `assets/stages/<stageId>.jpg`。
3. **掛載檔案（只加一行）**：在 `index.html` 的 `data/pack-loader.js` 下方新增一行：
   ```html
   <script src="data/packs/pack-2027-hk.js?v=20261229"></script>
   ```
4. **上線前自動驗證並更新快取**：在專案根目錄執行：
   ```bash
   node scripts/validate.mjs --bump
   ```
   腳本會自動檢查語法、防重複 ID、必填座標與地名、特效對接與圖片是否存在；全部通過後自動更新 `index.html` 的 `?v=` 快取版本。推送至 GitHub 時，`.github/workflows/validate.yml` 亦會自動把關。
