# Nuxt 品牌網站

這是與根目錄 Hexo 分開的本機 Nuxt 子專案；此專案不包含部署或發布流程。

需要 Node.js `^20.19.0` 或 `>=22.12.0`。目前 Nuxt 3.21.11 與本機 Node.js 22.17.1 相容。

```powershell
npm ci
npm run dev
npm run content:import
npm run content:check
npm run typecheck
npm run generate
npm run preview:static
```

`content:import` 以暫存輸出的安全 Hexo 產生讀取來源，不執行部署；`content:check` 會檢查來源同步、路由、人工修改、日期與資源。`generate` 依序建立 Nuxt 靜態頁、文章與作品搜尋索引、`atom.xml` 及 `sitemap.xml`，不會發布或修改遠端。

`preview:static` 僅提供 `.output/public` 中已產生的檔案，不使用 Nuxt 後端或 SPA fallback；執行前請先完成 `npm run generate`。

完整本機驗收可執行：

```powershell
npm run accept:local
```

它依序執行型別、內容、靜態產生及深層路由、圖片、導覽、搜尋、Atom、sitemap 與 404 的 HTTP 檢查。個別測試與驗收指令：

```powershell
npm run test:content-migration
npm run test:blog-navigation
npm run test:search-index
npm run test:site-metadata
npm run accept:static
```

Nuxt 與 Nuxt Content 由 Nuxt 團隊維護；TypeScript 是規格要求的直接依賴。使用者另已核准 `vue-tsc`（檢查 Vue 元件型別）與 `better-sqlite3`（Nuxt Content 本機資料庫）；未加入社群 Nuxt 模組、Vuetify、Pinia 或獨立預覽工具。

> 根目錄 `npm run build` 實際執行 `hexo g -d`，會部署；它不是本機驗證指令。本子專案的建立或驗收不代表已授權 GitHub Pages 切換，正式帳號、儲存庫、權限、舊站備份與回復方式仍須另行確認。
