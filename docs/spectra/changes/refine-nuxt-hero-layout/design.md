## Context

目前 Nuxt 首頁的 Hero 結構以單一 `hero-inner` Grid 包含文案、肖像、裝飾、Quote 與 Scroll Arrow。背景圖與覆蓋圖掛在 `top-stage`，但高度由整個 `top-stage` 與內容共同決定，無法精準限制在 Figma 的 800 px Hero；同時 `hero-name` 仍是單行文案，Menu 使用底線，Search 使用文字。現有驗收只檢查 1280 px 與較窄 viewport，因此尚未驗證 1920 × 1080 等寬桌面是否出現內容散開、字級無上限或背景裁切失衡。

本變更屬於隔離的 `nuxt-site` 前端重構，跨 `nuxt-site/app.vue`、`nuxt-site/pages/index.vue` 及品牌圖片資料夾。它不得修改 Hexo 來源、根依賴、路由、搜尋資料、靜態部署設定或正式發布狀態。視覺來源已由使用者確認，並補足既有決策 `add-nuxt-brand-site / 使用者確認品牌視覺與內容` 中尚未量化的尺寸與素材。

## Design Source

- **Source**：Figma `Anny Blog / 01-Home/Web`，frame `2:2`，於 2026-12-01 由使用者提供並讀取；桌面 frame 為 1280 × 3245 px，Hero 基準為 1280 × 800 px。
- **Cache**：`.spectra/design-cache/refine-nuxt-hero-layout/01-home-web.dc.html`；同目錄保留 `01-home-web.png`。`.spectra/` 已由儲存庫 `.gitignore` 排除，僅供本變更實作與審查使用。
- **Key values**：

| 項目 | Node / Icon | 精確視覺值 |
| --- | --- | --- |
| Hero viewport | `2388:57` | `0, 0`、`1280 × 800 px` |
| Logo | `2362:53` | `70, 70`、`80 × 80 px` |
| Menu | `2306:18` | `596, 70`、`496 × 26 px`、Lora Bold Italic `20 px` |
| Menu hover stripes | `2305:6` | `100 × 20 px`；`#ADD6D2`、`#EAA4A4`；下條偏移約 `8.18 px` |
| Search icon | `2306:50` | `24 × 24 px`；`heroicons-solid/magnifying-glass` |
| Hero name group | `2397:59` | `306, 51`、約 `669 × 560 px`；Satisfy `220 px`；Anny / Chang 各 `−15°` |
| Profile mask | `42:6` | `864.197, 393.458`、`283.363 × 283.363 px` |
| Copy group | `2400:93` | `73, 516`、`416 × 189 px` |
| Copy type | `2400:65/63/66` | Role `32 px`；Eyebrow `20 px`；Description `20 px` |
| My Work CTA | `2400:88` | `149.222 × 48 px`；`#00113E`；radius `30 px` |
| Scroll arrow | `302:3` | `x 541`、`y 545`、高 `104 px`；原水平 SVG 旋轉 `90°` |
| White wave | `42:17` | `0, 613`、`1281 × 1095 px` |
| Quote | `21:7` | `580, 746`、`486 × 183 px`；Lora Bold Italic `48 px` |
| Decorative orbs | `2306:73`, `42:16`, `2306:74`, `2306:72`, `42:11` | `387 / 324 / 159 / 139 / 86 px`，使用品牌 Mint 色系 |
| Brand colors | Style source | `#00113E`、`#ADD6D2`、`#90B2AF`、`#EAA4A4`、`#CC8F8F`、`#FFFFFF` |

`1920 × 1080` 是新增的寬桌面驗收 viewport，不是 Figma 提供的第二份像素設計。所有精確視覺值仍只來自 `1280 px` frame；1920 px 的檢查判定縮放上限、內容置中、全幅圖層與裁切是否仍維持同一視覺關係。

## Goals / Non-Goals

**Goals:**

- 對齊 1280 × 800 桌面 Hero 的圖層、位置、尺寸與視覺階層。
- 建立可獨立動畫與縮放的 `hero-name-group`，而不耦合文案容器。
- 讓 Backdrop、Overlay 與 Decorations 覆蓋 Hero 全視窗，且不壓縮內容流。
- 以 RWD 保留桌面設計關係，手機改為可讀性重排並維持跨白區的 Portrait 意象。
- 在大於 1280 px 的寬桌面補做視覺驗收，至少覆蓋 1920 × 1080，避免全幅圖層與有限內容群組因無限制放大而失去比例。
- Menu active、hover、focus 與 Search icon 保持鍵盤、螢幕閱讀器及路由相容。
- 以本地 SVG／圖片交付，不在執行期依賴 Figma URL。

**Non-Goals:**

- 不重新設計 Latest Posts、Portfolio、Skills 或 Footer 內容。
- 不新增動畫、UI 或狀態管理套件。
- 不修改 Nuxt 公開路由定義、靜態搜尋、內容匯入、Metadata、Hexo 來源或部署界線。
- 不引入沒有互動規格的桌面 hamburger；手機 hamburger 行為沿用。
- 不把 1920 × 1080 驗收結果描述成另一套 Figma 像素稿；它只確認 1280 px 基準在寬桌面的適應品質。
- 不把本機驗收或視覺通過視為正式部署授權。

## Decisions

### 使用固定於視窗的 Hero 背景與封閉圖層

`top-stage-backdrop` 仍使用語意化的 `<img>` 以保留 preload scanner 可發現的載入行為，但改為 `position: fixed`、`inset-block-start: 0`、`100dvw × 100dvh` 及 `object-position: center top`。Overlay 與 Decorations 不共用 Backdrop 的 fixed containing block；它們分別以 Hero 的 `position: relative` 範圍覆蓋 `inset: 0`，並由明確 z-index 維持順序。`prefers-reduced-motion: reduce` 時 Backdrop 改為不產生視差的 Hero 內定位。

替代方案是把大圖改為 CSS `background-image`；這會降低 LCP 圖片被 preload scanner 發現的可靠性，也會把目前的 `fetchpriority="high"` 與 `<img>` 語意丟失，因此不採用。

### 將 Hero 文字與媒體拆成獨立定位群組

`hero-name` 從 `hero-copy` 移出，使用單一 `h1` 包含 `Anny`、`Chang` 兩個 span。群組本身只負責中心定位；旋轉與相對位移放在兩個 span，讓之後可獨立動畫而不必重建文字或破壞閱讀順序。桌面字級以 `clamp(7rem, 17.1875vw, 13.75rem)` 從 112 px 到 220 px，於 1280 px 取得 220 px；手機另設較低上限並轉為內容重排。

Portrait、Copy、Quote、Scroll Arrow 成為各自可量測的層：Portrait 約置於 49% 高度與 67% 寬度、Copy 約置於 `73 / 1280` 左緣與 `516 / 800` 頂緣，Quote 位於白色波浪安全區，Arrow 在約 42% 寬、68% 高並旋轉 90°。替代方案是保留單一 Grid 並只調 rem；該方案仍會受 `hero-inner` 最大寬度限制，無法填滿 Decorations 及精準跨白波浪，因此不採用。

### 以流動尺寸與內容重排支援 RWD

桌面以 1280 px 比例作為參考；大於 1280 px 時，Backdrop、Overlay、Decorations 仍以完整 viewport 擴張，但姓名字級維持 220 px 上限，Portrait、Copy、CTA 與 Quote 也保留各自尺寸上限，並沿既有 `72rem` 內容軸置中，避免 1920 × 1080 時內容群組無限制拉遠。平板逐步降低人物名、Portrait 與裝飾尺寸，仍保留左右視覺關係；45 rem 以下改為文件流，排列為 Header、人物名、Hero Copy/CTA、Portrait、Quote，再進入 Latest Posts。字級只使用 `clamp()` 的組合，不單獨使用裸 `vw`。Hero 視窗使用 `dvh/dvw`，短畫面保留最低安全高度，避免位於桌面基準外的內容碰撞。

此方案刻意不把 1280 px frame 當成固定畫布縮放，因為該方法會使手機文字與 CTA 過小，也會造成螢幕閱讀與鍵盤使用的可讀性退化。

### 以本地 Figma SVG 呈現 Menu 與 Search

新增 `nav-hover-stripes.svg` 與 `search.svg`，尺寸與 Figma node 對齊。文字導覽連結以 `img` 顯示裝飾，保持 `alt=""` 與 `aria-hidden="true"`；active、hover、focus-visible 以 `opacity`、`translate`、`scale` 控制可見與切換。Search 連結保留 `/search/` href 並以 `aria-label` 命名。直接以 CSS 畫條可節省檔案，但無法精準承接 Figma SVG 與後續動畫素材，因此不採用。

現有 `menuOpen`、`aria-expanded`、`aria-controls` 與 route-change close 行為維持不變；無第三方依賴。

### 分離 Hero 與 Portfolio 的 CTA 導覽層級

Hero 的 `My Work` 是首頁導覽 CTA，使用語意化 anchor 的 `href="#portfolio"`；啟用後只更新 fragment 並依既有 `html { scroll-behavior: smooth; }` 捲到同頁 Portfolio 區，不載入 `/projects/` 路由。`prefers-reduced-motion: reduce` 時同頁 fragment 捲動 MUST 使用非動畫行為。Portfolio 區底部 CTA 顯示 `View All Works`，使用 `NuxtLink` 前往完整作品分頁 `/projects/`。

替代方案是兩個 CTA 都連到 `/projects/`；這會讓 Hero 無法承接首頁作品預覽，也使 Portfolio 區按鈕無法與首頁 CTA 做出明確層級，因此不採用。另一替代是用 JavaScript 計算捲動位置；原生 fragment 已提供深層 anchor、鍵盤操作與瀏覽器歷史行為，無須額外狀態或直接 DOM 操作。

## Implementation Contract

### Behavior

- 首頁 Hero 在 1280 × 800 桌面視窗呈現核准的圖層順序、雙行旋轉姓名、全畫面背景覆蓋及跨白色區塊 Portrait；Quote 完全位於白色區域，Scroll Arrow 向下。
- 首頁在 1920 × 1080 寬桌面維持視窗全幅背景、覆蓋層與裝飾；姓名不超過 220 px，文案、Portrait、CTA、Quote 及 Scroll Arrow 維持可辨識的同一內容群組，不因額外空間散向畫面兩端。
- 在平板與手機視窗，所有 Hero 內容 SHALL 在不產生水平捲軸的前提下可讀；手機不依賴負 margin 或固定重疊來顯示內容。
- Header Menu 保留既有路由。Search 使用 icon，但具有可存取名稱；active、hover、keyboard focus 呈現綠粉色塊並維持可見焦點。
- 啟用 Hero 的 `My Work` 後，網址保留目前首頁路徑並加入 `#portfolio`，視窗捲到 Portfolio 區；啟用 Portfolio 的 `View All Works` 後，導覽至 `/projects/`。
- `prefers-reduced-motion: reduce` 時停用固定背景視差與 Hero／Menu 移動動畫，不影響內容、連結或手機選單狀態。

### Interface / data shape

- `nuxt-site/app.vue` 維持現有 Vue Composition API 狀態與語意化 `<header>/<nav>/<a>/<button>` 結構。
- `nuxt-site/pages/index.vue` 使用 `hero-name-group`、`hero-overlay`、`hero-decorations`、`hero-copy`、`hero-portrait`、`hero-quote` 與 `scroll-link` 作為可辨識的獨立視覺層，不以行號作為定位契約。
- Hero `My Work` 的連結契約是 `href="#portfolio"`；Portfolio `View All Works` 的連結契約是 `to="/projects/"`。`id="portfolio"` 保留在 Portfolio section，兩個 CTA 不共用錯誤的路由或文字。
- 靜態素材名稱為 `nav-hover-stripes.svg` 與 `search.svg`，位於 `nuxt-site/public/images/brand/`；現有品牌資產保留原本路徑與根 viewBox。
- 不新增 props、Pinia state、API、資料模型或路由。

### Failure modes

- 任一新 SVG 遺失、空白、尺寸不符或沒有被 Nuxt 靜態輸出時，驗收 MUST 失敗；不得以文字替代、空圖或 Figma 暫存 URL 偽裝成功。
- Hero 內容在支援 viewport 產生水平 overflow、Quote 碰到非白色區域、Portrait 完全未跨白色交界，或 Search icon 沒有可存取名稱時，視為驗收失敗。
- Hero `My Work` 導向 `/projects/`、Portfolio `View All Works` 只捲動同頁、或任一 CTA 文字與目的地互換時，視為 CTA 導覽契約失敗。
- 1920 × 1080 若只讓視覺層鋪滿而內容群組明顯偏向單邊、姓名超過 220 px、Portrait 超過其 1280 px 基準尺寸上限、白色波浪關係破壞或出現大面積不自然空白，視為寬桌面驗收失敗。
- 固定背景的 stacking context 若遮住文字或攔截 click，實作 MUST 以明確 z-index 與 `pointer-events` 修正，不以移除可用內容作為回退。
- `prefers-reduced-motion` 回退 MUST 保持內容與導覽可操作，不產生固定視差。

### Acceptance criteria

- 從 `nuxt-site` 執行 `npm run typecheck`、`npm run generate` 與 `npm run accept:static` 成功。
- 以 1920 × 1080、1280 × 800、1024 px、768 px、390 px 檢視首頁；Backdrop、Overlay、Decorations 覆蓋 Hero，所有 viewport 不產生水平捲軸。
- 1280 px 時 `hero-name` 計算字級為 220 px，兩行旋轉值為 −15°；Portrait 跨越白色波浪；Quote bbox 完全位於白色區域；Scroll icon 視覺方向向下。
- 鍵盤與 pointer 驗證 Home/About/Portfolio/Blog/Search 的 active、hover、focus、目的地及手機 `aria-expanded`；Search icon 的可存取名稱可被定位。
- 點擊 Hero `My Work` 後，首頁路徑保持不變且 fragment 為 `#portfolio`，Portfolio section 出現在視窗；點擊 Portfolio `View All Works` 後，路徑為 `/projects/`。
- 於 `prefers-reduced-motion: reduce` 啟用 Hero `My Work` 時，Portfolio section 立即進入視窗，不播放 smooth scroll 動畫。
- 搜尋程式碼與建置輸出不得含 `figma.com/api/mcp/asset` 或其他 Figma 暫存 URL。

### Scope boundaries

**In scope:** `nuxt-site/app.vue` Header/Menu、`nuxt-site/pages/index.vue` Hero 與其直接相鄰白色波浪、Hero/Portfolio CTA 導覽層級、兩個新增 SVG 資產、RWD、減少動態效果及本機靜態驗收。

**Out of scope:** 文章內容、Portfolio/Skills 本體、既有公開路由頁面與搜尋行為、Hexo、部署、第三方依賴及其他頁面視覺。

## Risks / Trade-offs

- [Risk] Fixed 元素在部分瀏覽器會與父 stacking context 或 overflow 產生不可見圖層 → Mitigation: 建立明確 Hero stacking context、固定圖層使用專屬 z-index，並在桌面、行動與 reduced-motion 模式逐一截圖驗收。
- [Risk] 220 px 姓名在中等視窗可能遮住可操作內容 → Mitigation: 以 `clamp()` 與 breakpoint 將圖層分離；使用 pointer-events 管理裝飾層，並在平板優先縮排後再進入手機文件流。
- [Risk] Portrait 的跨段落重疊對波浪起點敏感 → Mitigation: Wave 與 Portrait 使用相對同一 Hero 基準計算，驗收直接比較兩者 bounding box，而非只比較截圖像素。
- [Risk] 寬桌面只把視覺層放大，可能使人物名與 Portrait 偏離內容軸、背景主體被裁切不自然或形成無目的空白 → Mitigation: 內容群組保留尺寸上限與 `72rem` 置中軸，並以 1920 × 1080 截圖逐層檢查全幅圖層及主內容。
- [Risk] 固定視差可能造成部分使用者不適 → Mitigation: `prefers-reduced-motion: reduce` 時停止 fixed 視差與移動動畫。
- [Risk] SVG hover 圖層可能干擾文字點擊或焦點 → Mitigation: 圖層設為 `aria-hidden`、`pointer-events: none`；真實互動仍落在連結本身。
