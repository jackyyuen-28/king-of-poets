# King of Poets (詩人之王) — 48 位古代至近代詩人擴充包

本擴充包針對遊戲現有陣容的歷史與地域斷層，新增 **48 位古代至近代詩人**（涵蓋先秦古代、漢魏六朝、邊塞／中晚唐、五代元曲、日韓越古典與大正昭和詩人、古希臘羅馬與中世紀歐洲、波斯／阿拉伯／印度古典、以及早期非裔與拉美巴洛克詩人）。

## 資料夾結構

```text
king-of-poets-ancient-pack/
├── README_INTEGRATION.md
├── index_patch_snippet.html
├── data/
│   ├── poets-ancient4.json    # 48 位詩人完整結構化 JSON（方便程式批次讀取）
│   ├── poets-ancient4.js      # 遊戲角色名單模組（對應 data/poets-ancient3.js 架構）
│   ├── quotes-ancient4.js     # 48 位詩人代表原詩句、白話翻譯與出處
│   ├── detail-ancient4.js     # 48 位詩人簡介、稱號、MBTI、星座／元素、流派與 5 招式
│   └── stages-ancient4.js     # 48 座專屬舞台名稱、配樂與特殊機制
├── scripts/
│   └── process_assets.py      # 批量裁切、SNK 校色、#FF00FF 去背與 2×2 格線對齊腳本
├── incoming/
│   └── <slug>/                # 48 位詩人的待處理素材目錄（含 manifest.json）
│       ├── qu_yuan/           # 已附屈原原始生成圖（portrait_raw / sprite_raw / stage_raw）
│       ├── sappho/            # 已附薩福原始生成圖
│       └── sor_juana/         # 已附胡安娜修女原始生成圖
└── assets/
    ├── portraits/             # 已後製 512×512 1:1 頭像（qu_yuan.jpg, sappho.jpg, sor_juana.jpg）
    ├── sprites/               # 已去背對齊 1024×1024 2×2 動作圖（.png 透明底 + _magenta.png）
    └── stages/                # 已後製 1280×720 16:9 舞台背景（.jpg）
```

## 整合步驟

1. 將 `data/` 與 `assets/` 內檔案複製到您專案根目錄的對應資料夾。
2. 參考 `index_patch_snippet.html`，在 `index.html` 中加入 4 個新 JS 模組的 `<script>` 標籤。
3. 若需為其餘 45 位詩人批量處理圖片：將生圖放進 `incoming/<slug>/`（命名為 `portrait_raw.jpg`、`sprite_raw.jpg`、`stage_raw.jpg`），執行：
   ```bash
   python3 scripts/process_assets.py
   ```
   腳本會自動裁切掃描白邊、套用 90 年代 SNK 街機校色、去除 `#FF00FF` 洋紅底色並將 2×2 動作格線置底對齊，輸出至 `assets/`。
