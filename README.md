# anny-hexo-blog

這個儲存庫同時保留既有 Hexo 網站與隔離的 Nuxt 品牌網站；正式站仍由 Hexo 提供，沒有在此專案建立或執行 Nuxt 部署流程。

## Hexo

在儲存庫根目錄操作既有網站：

```powershell
npm install
npm run dev
npm run generate
```

`npm run generate` 只在本機產生 Hexo 檔案，不部署。

> **不要把 `npm run build` 當成一般驗證指令。**
> 根目錄的 `build` 實際執行 `hexo g -d`，成功後會觸發部署。Nuxt 本機驗收不得使用根目錄 `build`。

## Nuxt 品牌網站

Nuxt 子專案位於 `nuxt-site`，使用獨立的依賴、鎖定檔與 `.output/public`，不改寫 Hexo 來源或根目錄部署設定。

需要 Node.js `^20.19.0` 或 `>=22.12.0`：

```powershell
Set-Location .\nuxt-site
npm ci
npm run dev
npm run content:import
npm run content:check
npm run typecheck
npm run generate
npm run preview:static
```

`npm run generate` 產生靜態頁面、搜尋索引、`atom.xml` 與 `sitemap.xml`，不會發布或修改遠端。`npm run preview:static` 在 `127.0.0.1:4173` 直接提供 `.output/public`，沒有 Nuxt 後端或 SPA fallback。

一次執行完整本機技術門檻：

```powershell
npm run accept:local
```

這會執行型別、內容、靜態產生及所有 sitemap 公開路由、圖片、導覽、搜尋與 404 的 HTTP 驗收。測試可個別執行：

```powershell
npm run test:content-migration
npm run test:blog-navigation
npm run test:search-index
npm run test:site-metadata
```

## 尚未授權的正式切換

本次沒有建立 GitHub Pages 發布工作流程、憑證或遠端變更，也沒有移除 Hexo。未來切換 Nuxt 到正式站前，必須另行取得明確授權並確認：

1. 帳號與儲存庫拼字（目前記錄為 `annilla`／`annilla.github.io`）、所有者及目標儲存庫。
2. GitHub Pages 來源、是否跨儲存庫發布，以及執行者所需的最小權限。
3. 切換前保留可重新部署的 Hexo 版本與正式產物。
4. 可操作的回復步驟、回復責任人及驗證網址。
5. 免費、手動或具明確核准門檻的發布方式；禁止把本機通過視為部署授權。