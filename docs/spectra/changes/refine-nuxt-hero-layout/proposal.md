## Summary

依目前核准的 Figma `01-Home/Web` 重構 Nuxt 首頁 Hero 與全站導覽，將桌面版對齊 1280 px 設計基準，同時以相對尺寸與動態視窗單位支援大於 1280 px 的寬桌面、平板及手機。

## Motivation

目前首頁仍以受限的 `hero-inner` 網格、單行漸層姓名與固定 rem 尺寸組成，導致背景覆蓋高度、裝飾範圍、肖像跨白色區塊、姓名圖層及導覽 Search/Menu 視覺與已確認 Figma 不一致。先前決策 `add-nuxt-brand-site / 使用者確認品牌視覺與內容` 已核准桌面以提供的品牌畫面為準、手機調整為可讀版面，並要求正式尺寸與素材以使用者確認的設計來源為依據；現在已有 Figma frame 的完整座標與向量素材，可以將當時未量化的部分具體化。

現行絕對值與受限容器也讓 Hero 在不同視窗高度下容易發生文字碰撞、背景裁切不一致或 Portrait 無法穩定跨越白色波浪。原本的驗收矩陣只涵蓋 1280 px 與較窄視窗，無法提早發現大於 1280 px 時圖層過度拉伸、內容群組散開或背景裁切失衡；此次調整在不新增依賴、不改變 Nuxt 靜態輸出邊界的前提下，補上包含 1920 × 1080 的寬桌面視覺驗收。

另外，目前首頁 Hero 與 Portfolio 區底部的 CTA 都以 `My Work` 直接進入 `/projects/`，無法反映兩個按鈕不同的導覽層級。Hero CTA 應先引導使用者到同頁作品預覽，只有 Portfolio 區的 `View All Works` 才前往完整作品分頁。

## Proposed Solution

- 以 Figma 的 1280 × 800 Hero 區域建立桌面座標比例，使用 `clamp()`、百分比、Grid/Flex、`dvh/dvw` 及圖片比例完成 RWD。
- 在大於 1280 px 的寬桌面，Backdrop、Overlay 與 Decorations 持續填滿視窗，但姓名、文案、Portrait 與 CTA 保留上限尺寸並維持置中的內容關係；以 1920 × 1080 截圖驗證適應結果，不把該尺寸冒充另有 Figma 像素稿。
- 將背景、覆蓋層及裝飾層改為 Hero 全畫面範圍；`top-stage-backdrop` 固定於視窗頂部，後續白色與綠色區塊自然覆蓋，並提供減少動態效果的回退。
- 將 `hero-name` 拆成獨立群組，兩行姓名各旋轉 −15°，桌面基準字級 220 px，群組置中且位於最上視覺層。
- 依 Figma 校準文案順序、字級、My Work CTA、肖像、Quote 及向下 Scroll Arrow，讓 Portrait 穩定跨越白色波浪、Quote 完整位於白色區域。
- Hero 的 `My Work` 使用同頁 `#portfolio` anchor 捲動，不離開首頁；Portfolio 區底部按鈕顯示 `View All Works` 並連結 `/projects/`。
- 將 Header Logo 下移以保留頂部呼吸空間，Search 改為 24 × 24 icon；Menu 文字在 active、hover 與 keyboard focus 狀態顯示綠／粉雙色塊 SVG。
- 手機版採可讀性重排，不把 1280 px 桌面構圖直接等比例壓縮；維持既有導覽內容、靜態路由與可存取名稱。

## Non-Goals

- 不重設 Latest Posts、Portfolio、Skills、Footer 的內容或整體版型。
- 不新增 UI framework、動畫套件、狀態管理套件或其他非官方 Nuxt 直接依賴。
- 不修改文章資料、搜尋資料、公開路由定義、Sitemap、Atom、Hexo 來源或部署設定。
- 不加入 Figma 原型未定義互動的桌面 hamburger；現有 hamburger 仍限手機導覽控制。
- 不以 1920 px 視窗製作另一套未經提供或核准的 Figma 精確像素設計；1280 px 仍是唯一像素對稿基準，1920 px 是視覺驗收與適應檢查。
- 本變更不授權部署或正式網站切換。

## Alternatives Considered

- **沿用目前 Grid 並微調固定像素**：調整成本較低，但仍受限於 `hero-inner` 寬度，無法讓裝飾層與背景真正覆蓋視窗，也會留下大量 breakpoint 特例，因此不採用。
- **整個 Hero 使用固定畫布等比例縮放**：最接近桌面截圖，但手機文字會過小、內容會碰撞，且不利鍵盤與文字縮放，因此不採用。
- **移除原始 SVG，改用 CSS 直接畫雙色塊與 icon**：可減少檔案，但會偏離 Figma 素材交付與後續動畫切換需求，因此改用 Figma 匯出 SVG。

## Impact

- Affected specs: `local-nuxt-brand-site`
- Affected code:
  - Modified: `nuxt-site/app.vue`
  - Modified: `nuxt-site/pages/index.vue`
  - New: `nuxt-site/public/images/brand/nav-hover-stripes.svg`
  - New: `nuxt-site/public/images/brand/search.svg`
  - Removed: none
