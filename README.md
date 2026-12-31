# ACE 2027｜企業 AI 工作力學習地圖

以 [Nuxt 4](https://nuxt.com) 建置的單頁介紹網站，包含課程目錄、選課提案與學習路徑規劃。所有資料都在瀏覽器端處理，不會送出。

## 開發

需要 Node.js 22.19 以上的 22.x、24.11 以上的 24.x，或 26 以上。

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # 型別檢查
```

## 部署

推送到 `main` 後，GitHub Actions 會自動部署到 GitHub Pages：<https://tpisoftware-ace.github.io/ACE_AI_Learning_Roadmap_2027/>。首次使用前，需由 repo 管理員在 Settings → Pages 將 Source 設為 GitHub Actions。

部署到其他平台時，可自行建置：

```bash
npm run generate   # 靜態網站，輸出至 .output/public
npm run build      # Node.js 伺服器版本，輸出至 .output
```

若部署在子路徑（例如 GitHub Pages），請設定 `NUXT_APP_BASE_URL=/子路徑/` 再執行 `npm run generate`。

## 結構

```text
app/
  assets/        全站樣式與圖片
  components/    layout（頁首、頁尾）與 home（首頁各區塊）
  composables/   選課提案、學習路徑、環形動畫的狀態與邏輯
  data/          課程、職能、方案等內容，修改文案請從這裡開始
  layouts/       共用版型
  pages/         頁面
  types/         型別定義
  utils/         下載、課程亮點等小工具
public/          直接對外提供的靜態檔案
```

## 版本說明

- Nuxt 固定在 4.5.x：4.6 以上需要 Node.js 24.15 或 22.22.3 以上。
- `package.json` 的 `overrides` 把 Vite 固定在 8.2.x：Nuxt 4.5.2 搭配 Vite 8.4.6 時 build 會失敗。升級 Nuxt 時請一併移除並重新測試。
