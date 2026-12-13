# King of Poets (詩人之王) — 48 位西方古代至 19 世紀詩人擴充包

本擴充包補足遊戲中 **西方古代至 19 世紀** 最具代表性的 48 位詩人，涵蓋 **27 個國家與民族地區**（古希臘、古羅馬、英格蘭、蘇格蘭、威爾斯、愛爾蘭、法國、德國、義大利、西班牙、加利西亞、葡萄牙、俄羅斯、烏克蘭、波蘭、匈牙利、捷克、冰島、挪威、瑞典、丹麥、荷蘭、羅馬尼亞、現代希臘、美國、加拿大、尼加拉瓜、古巴），並為每位詩人建立精確的 **世界地圖經緯度座標（`data/geo-western48.js`）**。

## 資料夾內容
- `data/poets-western48.js` / `poets-western48.json`：48 位詩人名單與基礎屬性（不與現有陣容及第一波擴充重複）。
- `data/quotes-western48.js`：原文代表詩句、中文翻譯與出處。
- `data/detail-western48.js`：詩人簡介、稱號、MBTI、星座／元素、流派與 5 招式設定。
- `data/stages-western48.js`：48 座專屬舞台與特殊機制。
- `data/geo-western48.js`：精確的城市、國家與經緯度（`lat`, `lng`）座標。
- `assets/` 與 `incoming/`：含 **莎士比亞（`william_shakespeare`）**、**普希金（`alexander_pushkin`）**、**愛倫·坡（`edgar_allan_poe`）** 的 SNK 風格 1:1 頭像、去背對齊 2×2 動作圖（附 `_magenta.png`）與 16:9 舞台背景，以及其餘 45 位詩人的 `incoming/<slug>/` 目錄與 `scripts/process_assets.py` 批量後製腳本。
