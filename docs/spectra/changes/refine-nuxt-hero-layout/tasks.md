## 1. Figma 素材準備

- [ ] 1.1 完成 **Local approved visual assets** 契約：從 Figma 匯出 `nav-hover-stripes.svg` 與 `search.svg` 到 `nuxt-site/public/images/brand/`，保留 100 × 20 px 與 24 × 24 px 根尺寸及既有 viewBox；verification: agent content review of both SVG files, successful non-empty file checks, and a source search confirming no Figma MCP temporary URL is committed. Owner visual acceptance is tracked in 5.1.

## 2. Hero 結構與視覺圖層

- [ ] 2.1 [after: 1.1] 實作 **使用固定於視窗的 Hero 背景與封閉圖層**：使 backdrop 固定於視窗頂部、overlay 與 decorations 各自覆蓋完整 Hero，並確保背景不攔截文字或 CTA 操作；verification: browser bounding-box review at 1280 × 800 plus reduced-motion check confirming fixed parallax is disabled without hiding content. Owner visual acceptance is tracked in 5.1.

- [ ] 2.2 [after: 2.1] 實作 **將 Hero 文字與媒體拆成獨立定位群組**：`hero-name-group` 呈現 220 px 的 Anny / Chang 雙行、各 −15° 且置於最高圖層；文案順序、CTA、Profile、Quote 與向下 Scroll Arrow 對齊 Figma；verification: agent DOM and visual review at 1280 × 800 of computed font-size, rotation, layer order, Portrait/wave intersection, Quote background region, and arrow direction. Owner visual acceptance is tracked in 5.1.

- [ ] 2.3 [after: 2.2] 實作 **以流動尺寸與內容重排支援 RWD**，完成 **Responsive home hero composition**：平板縮排但保留桌面關係，45 rem 以下改為 Header、姓名、Copy/CTA、Portrait、Quote 的可讀文件流；verification: browser geometry and screenshot review at 1024 px, 768 px, and 390 px confirming no horizontal overflow, hidden controls, or text collision, with `prefers-reduced-motion` reviewed separately. Owner visual acceptance is tracked in 5.1.

- [ ] 2.4 [after: 2.3] 實作大於 1280 px 的寬桌面適應並延續 **以流動尺寸與內容重排支援 RWD**：Backdrop、Overlay、Decorations 以 1920 px viewport 全幅展開，姓名維持 220 px 上限，Copy、Portrait、CTA、Quote 與 Scroll Arrow 沿既有內容軸保持群組關係；verification: browser screenshot and bounding-box review at 1920 × 1080 confirming no horizontal overflow, no uncontrolled text/media scaling, and preserved Portrait/wave and Quote/background relationships. Owner visual acceptance is tracked in 5.1.

## 3. Header 與導覽

- [ ] 3.1 [after: 1.1] 實作 **以本地 Figma SVG 呈現 Menu 與 Search** 並完成 **Accessible brand navigation states**：Logo 保留頂部呼吸空間，文字連結在 active／hover／keyboard focus 顯示雙色塊，Search 顯示 icon 且保留可存取名稱，手機 menu 維持 `aria-expanded`、`aria-controls` 與路由切換後關閉；verification: pointer and keyboard review of all Header links and mobile toggle, plus content review confirming Search navigates to `/search/`. Owner visual acceptance is tracked in 5.1.

- [ ] 3.2 [after: 2.4] 實作 **Home portfolio CTA navigation** 並落實 **分離 Hero 與 Portfolio 的 CTA 導覽層級**：Hero 的 `My Work` 保持首頁路徑並捲到 `#portfolio`，Portfolio 區按鈕顯示 `View All Works` 並導向 `/projects/`；verification: pointer and keyboard activation review confirming the Hero URL keeps `/` plus `#portfolio`, the Portfolio heading enters the viewport, the portfolio-page CTA reaches `/projects/`, and reduced-motion mode does not animate the anchor scroll. Owner visual acceptance is tracked in 5.1.

## 4. 靜態與瀏覽器驗證

- [ ] 4.1 [after: 2.4, 3.1, 3.2] 在 `nuxt-site` 執行本地靜態驗收，確認本次 UI 重構沒有破壞型別、頁面與靜態資產；verification: `npm run typecheck`, `npm run generate`, and `npm run accept:static` all exit successfully without running any root deployment command.

- [ ] 4.2 [after: 4.1] 驗證變更的跨視窗幾何、互動及資產契約，明確覆蓋設計的 **Behavior、Interface / data shape、Failure modes、Acceptance criteria 與 Scope boundaries**：1920 × 1080、1280 × 800、1024 px、768 px、390 px 均覆蓋 Hero 圖層且無水平捲軸，Header、Hero/Portfolio CTA 與 Search 可操作，全部資產由本地 public 路徑載入；verification: agent browser review records the five viewport results and the two CTA destinations, plus a source/output search returns no `figma.com/api/mcp/asset` references.

## 5. 使用者視覺接受

- [ ] 5.1 [after: 4.2] 使用者在 1280 px 桌面、1920 px 寬桌面及手機檢視首頁，確認姓名圖層、固定背景、全畫面裝飾、跨白色 Portrait、Quote、垂直 Scroll、Menu 雙色塊、Search icon，以及 Hero/Portfolio CTA 分流維持已核准互動與視覺關係；verification: owner records acceptance or names the exact remaining non-blocking visual refinements.
