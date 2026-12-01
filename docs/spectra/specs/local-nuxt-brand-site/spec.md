# local-nuxt-brand-site Specification

## Purpose

Provide a locally reviewable Nuxt personal brand website alongside the existing Hexo site. Preserve production behavior until the owner separately authorizes deployment.

## Requirements

### Requirement: Isolated local application

The Nuxt application SHALL reside in nuxt-site with independent dependencies, lockfile, commands and output. Local development, import, type checking, generation and preview MUST NOT modify Hexo content, themes, root dependency manifests or deployment settings, or publish anything remotely.

#### Scenario: Generate the new site without affecting Hexo

- **WHEN** the operator installs child-project dependencies and generates the Nuxt site
- **THEN** the existing Hexo sources and dependency manifests remain unchanged and no deployment occurs
- **AND** the generated output resides within the child project


<!-- @trace
source: add-nuxt-brand-site
updated: 2026-12-01
code:
  - README.md
  - nuxt-site/README.md
  - nuxt-site/app.vue
  - nuxt-site/components/blog/FacetIndex.vue
  - nuxt-site/components/blog/ListingPage.vue
  - nuxt-site/content/imported/about/index.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-VS-CANVAS.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vite-Vue-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vue-Cli-Webpack-Base.md
  - nuxt-site/content/imported/articles/Dotnet/NET-8-SPA-with-Vite-Vue-3-dotnet-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-Debug-with-VScode.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-SPA-with-Vue-Cli.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3-make-nuget-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-Upgrade-2-2-with-Webpack4-Vue.md
  - nuxt-site/content/imported/articles/Dotnet/Serverless-Azure-SignalR-with-C-and-Azure-Functions.md
  - nuxt-site/content/imported/articles/Dotnet/Upgrade-NET-5-with-Vue-Webpack-without-HMR.md
  - nuxt-site/content/imported/articles/Frontend/Add-Gradient-Animation-to-Text-with-CSS.md
  - nuxt-site/content/imported/articles/Frontend/Connect-Redis-with-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/Develop-Plugin-Using-Vite-Svelte-TailwindCSS.md
  - nuxt-site/content/imported/articles/Frontend/Google-Calendar-To-Discord-Webhook.md
  - nuxt-site/content/imported/articles/Frontend/Grab-Data-To-CSV-By-Using-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/JS-Retry-Function.md
  - nuxt-site/content/imported/articles/Frontend/Notes-on-Transferring-from-Vuetify-V1-to-V2.md
  - nuxt-site/content/imported/articles/Frontend/React-Redux-Practice.md
  - nuxt-site/content/imported/articles/Frontend/SVG-JS-Animation.md
  - nuxt-site/content/imported/articles/Others/Excel-Power-Query-Import-Data-and-Combine-Remark-Column.md
  - nuxt-site/content/imported/articles/Others/SSMS-Import-Chinese-Data-into-Azure-DB.md
  - nuxt-site/content/imported/articles/Others/Scrum-2020-Guide-Study.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Setup-Environment.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Use-Keras-Sequential-Model-Example.md
  - nuxt-site/content/imported/articles/Python/Excel-to-Json-by-ChatGPT-using-Python.md
  - nuxt-site/content/imported/articles/Testing/Manually-Install-Cypress.md
  - nuxt-site/content/imported/articles/Testing/RPA-for-VSTO-UI-Testing.md
  - nuxt-site/content/imported/articles/Testing/Upgrade-Cypress-to-13.md
  - nuxt-site/content/imported/articles/Testing/Use-Cypress-ui-testing.md
  - nuxt-site/content/imported/articles/UXUI/2018-My-Sketch-Useful-Plugins.md
  - nuxt-site/content/imported/articles/UXUI/AI-Illustrator-VS-Recraft-VS-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Adobe-XD-New-Feature-Auto-Animate.md
  - nuxt-site/content/imported/articles/UXUI/Figma-2023-Conf-The-Future-of-Responsive-Design.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Interative-Components.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Text-Replace-by-Free-Google-Fonts.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Content-Data.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Refactoring.md
  - nuxt-site/content/imported/articles/UXUI/Git-Control-for-Using-Abstract-to-Manage-Sketch-Files.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Introduction.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Sliders.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Rally.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Reply.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Shrine.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Theming-Workflow-Tools.md
  - nuxt-site/content/imported/articles/UXUI/Midjourney-AI-Art.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-National-Assembly-Election-Special-Page.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Naver-App-for-Apple-Watch.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Table-Order-APP.md
  - nuxt-site/content/imported/articles/UXUI/Notes-On-Transferring-From-Sketch-To-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Recraft-ai-SVG-Illustration.md
  - nuxt-site/content/imported/articles/UXUI/Set-Figma-Text-for-Traditional-Chinese.md
  - nuxt-site/content/imported/articles/UXUI/Spline-Easily-Create-and-Publish-3D-Web-Experiences.md
  - nuxt-site/content/imported/articles/UXUI/UX-UI-Workflow-Tool-in-2018.md
  - nuxt-site/content/imported/articles/VScode/Use-git-extention-in-VScode-goodbye-sourcetree.md
  - nuxt-site/content/imported/articles/VScode/VScode-Extension-Azure-Static-Web-Apps.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Fundamentals-of-Reactivity.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Lifecycle-Hooks.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Methods-and-Computed.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Modularizing.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Reactive-and-toRefs.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Setup-Reactive-References.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Sharing-State.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Suspense.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Teleport.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Watch.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Why-the-composition-API.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-HTML-Webpack-Plugin.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Installation-and-Config.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Style-CSS-and-Sass-loaders.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Webpack-Dev-Server.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-Babel-loader-to-write-js-use-ES6.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-PUG-templates-to-write-html.md
  - nuxt-site/content/imported/projects/index.md
  - nuxt-site/data/migration-manifest.json
  - nuxt-site/data/site.d.mts
  - nuxt-site/data/site.mjs
  - nuxt-site/dist
  - nuxt-site/nuxt.config.ts
  - nuxt-site/package.json
  - nuxt-site/pages/[...slug].vue
  - nuxt-site/pages/[brand].vue
  - nuxt-site/pages/archives/[...slug].vue
  - nuxt-site/pages/archives/index.vue
  - nuxt-site/pages/blog/index.vue
  - nuxt-site/pages/blog/page/[page].vue
  - nuxt-site/pages/categories/[...slug].vue
  - nuxt-site/pages/categories/index.vue
  - nuxt-site/pages/index.vue
  - nuxt-site/pages/search.vue
  - nuxt-site/pages/tags/[...slug].vue
  - nuxt-site/pages/tags/index.vue
  - nuxt-site/scripts/article-route.mjs
  - nuxt-site/scripts/blog-navigation-loader.d.mts
  - nuxt-site/scripts/blog-navigation-loader.mjs
  - nuxt-site/scripts/blog-navigation.d.mts
  - nuxt-site/scripts/blog-navigation.mjs
  - nuxt-site/scripts/blog-navigation.test.mjs
  - nuxt-site/scripts/brand-page-date.mjs
  - nuxt-site/scripts/content-migration.mjs
  - nuxt-site/scripts/content-migration.test.mjs
  - nuxt-site/scripts/preview-static.mjs
  - nuxt-site/scripts/search-index.mjs
  - nuxt-site/scripts/search-index.test.mjs
  - nuxt-site/scripts/site-metadata.mjs
  - nuxt-site/scripts/site-metadata.test.mjs
  - nuxt-site/scripts/static-acceptance.mjs
  - nuxt-site/tsconfig.json
  - nuxt-site/types/runtime-config.d.ts
  - nuxt-site/utils/static-search.d.mts
  - nuxt-site/utils/static-search.mjs
-->

---
### Requirement: Official package preference and dependency approval

Implementation SHALL prefer Nuxt built-in capabilities and packages maintained by the Nuxt team. It MUST NOT preinstall unnecessary Vuetify or Pinia. Before adding, installing, temporarily executing or integrating a non-Nuxt-official direct dependency, module, CLI or development tool, the implementer MUST explain its purpose, necessity and official or built-in alternatives, obtain explicit owner approval and record the decision. Listing in the Nuxt Modules directory MUST NOT count as proof of official maintenance. Normal transitive dependencies of the selected framework SHALL NOT require separate approval unless explicitly selected as direct dependencies or integrations. Existing Hexo dependencies SHALL remain unchanged.

#### Scenario: Propose a third-party search package

- **WHEN** official capabilities do not satisfy the static search requirements and the implementer proposes Pagefind
- **THEN** the implementer explains the need and alternatives and waits for explicit owner approval before installing, executing or integrating it
- **AND** the earlier mention of Pagefind in planning does not count as approval

#### Scenario: Select an unnecessary UI or state package

- **WHEN** implementation has no demonstrated need for Vuetify or Pinia
- **THEN** neither package is added preemptively

#### Scenario: Review a community Nuxt module

- **WHEN** a proposed module is listed in the Nuxt Modules directory but is not maintained by the Nuxt team
- **THEN** it is treated as non-official and requires explicit owner approval before use


<!-- @trace
source: add-nuxt-brand-site
updated: 2026-12-01
code:
  - README.md
  - nuxt-site/README.md
  - nuxt-site/app.vue
  - nuxt-site/components/blog/FacetIndex.vue
  - nuxt-site/components/blog/ListingPage.vue
  - nuxt-site/content/imported/about/index.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-VS-CANVAS.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vite-Vue-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vue-Cli-Webpack-Base.md
  - nuxt-site/content/imported/articles/Dotnet/NET-8-SPA-with-Vite-Vue-3-dotnet-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-Debug-with-VScode.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-SPA-with-Vue-Cli.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3-make-nuget-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-Upgrade-2-2-with-Webpack4-Vue.md
  - nuxt-site/content/imported/articles/Dotnet/Serverless-Azure-SignalR-with-C-and-Azure-Functions.md
  - nuxt-site/content/imported/articles/Dotnet/Upgrade-NET-5-with-Vue-Webpack-without-HMR.md
  - nuxt-site/content/imported/articles/Frontend/Add-Gradient-Animation-to-Text-with-CSS.md
  - nuxt-site/content/imported/articles/Frontend/Connect-Redis-with-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/Develop-Plugin-Using-Vite-Svelte-TailwindCSS.md
  - nuxt-site/content/imported/articles/Frontend/Google-Calendar-To-Discord-Webhook.md
  - nuxt-site/content/imported/articles/Frontend/Grab-Data-To-CSV-By-Using-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/JS-Retry-Function.md
  - nuxt-site/content/imported/articles/Frontend/Notes-on-Transferring-from-Vuetify-V1-to-V2.md
  - nuxt-site/content/imported/articles/Frontend/React-Redux-Practice.md
  - nuxt-site/content/imported/articles/Frontend/SVG-JS-Animation.md
  - nuxt-site/content/imported/articles/Others/Excel-Power-Query-Import-Data-and-Combine-Remark-Column.md
  - nuxt-site/content/imported/articles/Others/SSMS-Import-Chinese-Data-into-Azure-DB.md
  - nuxt-site/content/imported/articles/Others/Scrum-2020-Guide-Study.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Setup-Environment.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Use-Keras-Sequential-Model-Example.md
  - nuxt-site/content/imported/articles/Python/Excel-to-Json-by-ChatGPT-using-Python.md
  - nuxt-site/content/imported/articles/Testing/Manually-Install-Cypress.md
  - nuxt-site/content/imported/articles/Testing/RPA-for-VSTO-UI-Testing.md
  - nuxt-site/content/imported/articles/Testing/Upgrade-Cypress-to-13.md
  - nuxt-site/content/imported/articles/Testing/Use-Cypress-ui-testing.md
  - nuxt-site/content/imported/articles/UXUI/2018-My-Sketch-Useful-Plugins.md
  - nuxt-site/content/imported/articles/UXUI/AI-Illustrator-VS-Recraft-VS-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Adobe-XD-New-Feature-Auto-Animate.md
  - nuxt-site/content/imported/articles/UXUI/Figma-2023-Conf-The-Future-of-Responsive-Design.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Interative-Components.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Text-Replace-by-Free-Google-Fonts.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Content-Data.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Refactoring.md
  - nuxt-site/content/imported/articles/UXUI/Git-Control-for-Using-Abstract-to-Manage-Sketch-Files.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Introduction.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Sliders.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Rally.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Reply.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Shrine.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Theming-Workflow-Tools.md
  - nuxt-site/content/imported/articles/UXUI/Midjourney-AI-Art.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-National-Assembly-Election-Special-Page.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Naver-App-for-Apple-Watch.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Table-Order-APP.md
  - nuxt-site/content/imported/articles/UXUI/Notes-On-Transferring-From-Sketch-To-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Recraft-ai-SVG-Illustration.md
  - nuxt-site/content/imported/articles/UXUI/Set-Figma-Text-for-Traditional-Chinese.md
  - nuxt-site/content/imported/articles/UXUI/Spline-Easily-Create-and-Publish-3D-Web-Experiences.md
  - nuxt-site/content/imported/articles/UXUI/UX-UI-Workflow-Tool-in-2018.md
  - nuxt-site/content/imported/articles/VScode/Use-git-extention-in-VScode-goodbye-sourcetree.md
  - nuxt-site/content/imported/articles/VScode/VScode-Extension-Azure-Static-Web-Apps.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Fundamentals-of-Reactivity.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Lifecycle-Hooks.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Methods-and-Computed.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Modularizing.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Reactive-and-toRefs.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Setup-Reactive-References.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Sharing-State.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Suspense.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Teleport.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Watch.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Why-the-composition-API.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-HTML-Webpack-Plugin.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Installation-and-Config.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Style-CSS-and-Sass-loaders.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Webpack-Dev-Server.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-Babel-loader-to-write-js-use-ES6.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-PUG-templates-to-write-html.md
  - nuxt-site/content/imported/projects/index.md
  - nuxt-site/data/migration-manifest.json
  - nuxt-site/data/site.d.mts
  - nuxt-site/data/site.mjs
  - nuxt-site/dist
  - nuxt-site/nuxt.config.ts
  - nuxt-site/package.json
  - nuxt-site/pages/[...slug].vue
  - nuxt-site/pages/[brand].vue
  - nuxt-site/pages/archives/[...slug].vue
  - nuxt-site/pages/archives/index.vue
  - nuxt-site/pages/blog/index.vue
  - nuxt-site/pages/blog/page/[page].vue
  - nuxt-site/pages/categories/[...slug].vue
  - nuxt-site/pages/categories/index.vue
  - nuxt-site/pages/index.vue
  - nuxt-site/pages/search.vue
  - nuxt-site/pages/tags/[...slug].vue
  - nuxt-site/pages/tags/index.vue
  - nuxt-site/scripts/article-route.mjs
  - nuxt-site/scripts/blog-navigation-loader.d.mts
  - nuxt-site/scripts/blog-navigation-loader.mjs
  - nuxt-site/scripts/blog-navigation.d.mts
  - nuxt-site/scripts/blog-navigation.mjs
  - nuxt-site/scripts/blog-navigation.test.mjs
  - nuxt-site/scripts/brand-page-date.mjs
  - nuxt-site/scripts/content-migration.mjs
  - nuxt-site/scripts/content-migration.test.mjs
  - nuxt-site/scripts/preview-static.mjs
  - nuxt-site/scripts/search-index.mjs
  - nuxt-site/scripts/search-index.test.mjs
  - nuxt-site/scripts/site-metadata.mjs
  - nuxt-site/scripts/site-metadata.test.mjs
  - nuxt-site/scripts/static-acceptance.mjs
  - nuxt-site/tsconfig.json
  - nuxt-site/types/runtime-config.d.ts
  - nuxt-site/utils/static-search.d.mts
  - nuxt-site/utils/static-search.mjs
-->

---
### Requirement: Confirmed brand pages

The site SHALL provide a home page, project listing, project case pages, an about page and blog navigation. The English handwritten name in the home-page hero MUST use the Satisfy font family. The owner MUST confirm visual direction, public project material and final copy before these are accepted as complete. Unconfirmed material MUST NOT be presented as genuine completed work.

#### Scenario: Render the English handwritten name
- **WHEN** the home page is displayed in desktop or mobile preview
- **THEN** the English handwritten name uses the Satisfy font family
- **AND** other typography follows the approved design source values
#### Scenario: Review the personal brand site

- **WHEN** the owner reviews the completed local pages
- **THEN** navigation reaches the home, projects, about and blog sections using confirmed content
- **AND** a project listing with no approved projects displays an explicit empty state rather than invented projects


<!-- @trace
source: add-nuxt-brand-site
updated: 2026-12-01
code:
  - README.md
  - nuxt-site/README.md
  - nuxt-site/app.vue
  - nuxt-site/components/blog/FacetIndex.vue
  - nuxt-site/components/blog/ListingPage.vue
  - nuxt-site/content/imported/about/index.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-VS-CANVAS.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vite-Vue-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vue-Cli-Webpack-Base.md
  - nuxt-site/content/imported/articles/Dotnet/NET-8-SPA-with-Vite-Vue-3-dotnet-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-Debug-with-VScode.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-SPA-with-Vue-Cli.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3-make-nuget-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-Upgrade-2-2-with-Webpack4-Vue.md
  - nuxt-site/content/imported/articles/Dotnet/Serverless-Azure-SignalR-with-C-and-Azure-Functions.md
  - nuxt-site/content/imported/articles/Dotnet/Upgrade-NET-5-with-Vue-Webpack-without-HMR.md
  - nuxt-site/content/imported/articles/Frontend/Add-Gradient-Animation-to-Text-with-CSS.md
  - nuxt-site/content/imported/articles/Frontend/Connect-Redis-with-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/Develop-Plugin-Using-Vite-Svelte-TailwindCSS.md
  - nuxt-site/content/imported/articles/Frontend/Google-Calendar-To-Discord-Webhook.md
  - nuxt-site/content/imported/articles/Frontend/Grab-Data-To-CSV-By-Using-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/JS-Retry-Function.md
  - nuxt-site/content/imported/articles/Frontend/Notes-on-Transferring-from-Vuetify-V1-to-V2.md
  - nuxt-site/content/imported/articles/Frontend/React-Redux-Practice.md
  - nuxt-site/content/imported/articles/Frontend/SVG-JS-Animation.md
  - nuxt-site/content/imported/articles/Others/Excel-Power-Query-Import-Data-and-Combine-Remark-Column.md
  - nuxt-site/content/imported/articles/Others/SSMS-Import-Chinese-Data-into-Azure-DB.md
  - nuxt-site/content/imported/articles/Others/Scrum-2020-Guide-Study.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Setup-Environment.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Use-Keras-Sequential-Model-Example.md
  - nuxt-site/content/imported/articles/Python/Excel-to-Json-by-ChatGPT-using-Python.md
  - nuxt-site/content/imported/articles/Testing/Manually-Install-Cypress.md
  - nuxt-site/content/imported/articles/Testing/RPA-for-VSTO-UI-Testing.md
  - nuxt-site/content/imported/articles/Testing/Upgrade-Cypress-to-13.md
  - nuxt-site/content/imported/articles/Testing/Use-Cypress-ui-testing.md
  - nuxt-site/content/imported/articles/UXUI/2018-My-Sketch-Useful-Plugins.md
  - nuxt-site/content/imported/articles/UXUI/AI-Illustrator-VS-Recraft-VS-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Adobe-XD-New-Feature-Auto-Animate.md
  - nuxt-site/content/imported/articles/UXUI/Figma-2023-Conf-The-Future-of-Responsive-Design.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Interative-Components.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Text-Replace-by-Free-Google-Fonts.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Content-Data.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Refactoring.md
  - nuxt-site/content/imported/articles/UXUI/Git-Control-for-Using-Abstract-to-Manage-Sketch-Files.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Introduction.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Sliders.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Rally.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Reply.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Shrine.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Theming-Workflow-Tools.md
  - nuxt-site/content/imported/articles/UXUI/Midjourney-AI-Art.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-National-Assembly-Election-Special-Page.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Naver-App-for-Apple-Watch.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Table-Order-APP.md
  - nuxt-site/content/imported/articles/UXUI/Notes-On-Transferring-From-Sketch-To-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Recraft-ai-SVG-Illustration.md
  - nuxt-site/content/imported/articles/UXUI/Set-Figma-Text-for-Traditional-Chinese.md
  - nuxt-site/content/imported/articles/UXUI/Spline-Easily-Create-and-Publish-3D-Web-Experiences.md
  - nuxt-site/content/imported/articles/UXUI/UX-UI-Workflow-Tool-in-2018.md
  - nuxt-site/content/imported/articles/VScode/Use-git-extention-in-VScode-goodbye-sourcetree.md
  - nuxt-site/content/imported/articles/VScode/VScode-Extension-Azure-Static-Web-Apps.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Fundamentals-of-Reactivity.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Lifecycle-Hooks.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Methods-and-Computed.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Modularizing.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Reactive-and-toRefs.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Setup-Reactive-References.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Sharing-State.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Suspense.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Teleport.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Watch.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Why-the-composition-API.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-HTML-Webpack-Plugin.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Installation-and-Config.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Style-CSS-and-Sass-loaders.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Webpack-Dev-Server.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-Babel-loader-to-write-js-use-ES6.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-PUG-templates-to-write-html.md
  - nuxt-site/content/imported/projects/index.md
  - nuxt-site/data/migration-manifest.json
  - nuxt-site/data/site.d.mts
  - nuxt-site/data/site.mjs
  - nuxt-site/dist
  - nuxt-site/nuxt.config.ts
  - nuxt-site/package.json
  - nuxt-site/pages/[...slug].vue
  - nuxt-site/pages/[brand].vue
  - nuxt-site/pages/archives/[...slug].vue
  - nuxt-site/pages/archives/index.vue
  - nuxt-site/pages/blog/index.vue
  - nuxt-site/pages/blog/page/[page].vue
  - nuxt-site/pages/categories/[...slug].vue
  - nuxt-site/pages/categories/index.vue
  - nuxt-site/pages/index.vue
  - nuxt-site/pages/search.vue
  - nuxt-site/pages/tags/[...slug].vue
  - nuxt-site/pages/tags/index.vue
  - nuxt-site/scripts/article-route.mjs
  - nuxt-site/scripts/blog-navigation-loader.d.mts
  - nuxt-site/scripts/blog-navigation-loader.mjs
  - nuxt-site/scripts/blog-navigation.d.mts
  - nuxt-site/scripts/blog-navigation.mjs
  - nuxt-site/scripts/blog-navigation.test.mjs
  - nuxt-site/scripts/brand-page-date.mjs
  - nuxt-site/scripts/content-migration.mjs
  - nuxt-site/scripts/content-migration.test.mjs
  - nuxt-site/scripts/preview-static.mjs
  - nuxt-site/scripts/search-index.mjs
  - nuxt-site/scripts/search-index.test.mjs
  - nuxt-site/scripts/site-metadata.mjs
  - nuxt-site/scripts/site-metadata.test.mjs
  - nuxt-site/scripts/static-acceptance.mjs
  - nuxt-site/tsconfig.json
  - nuxt-site/types/runtime-config.d.ts
  - nuxt-site/utils/static-search.d.mts
  - nuxt-site/utils/static-search.mjs
-->

---
### Requirement: Standalone static output

The generated site SHALL operate from a plain static file server without a Nuxt backend, paid service or SPA fallback. Every published route SHALL support direct navigation and refresh. Unknown routes SHALL produce a not-found response.

#### Scenario: Open a deep link directly

- **WHEN** a reader directly requests or refreshes a generated article or project URL
- **THEN** its complete page and assets load from static files without first visiting the home page

#### Scenario: Request an unknown route

- **WHEN** a reader requests a route absent from the generated route manifest
- **THEN** the static server returns a not-found response rather than a successful home page


<!-- @trace
source: add-nuxt-brand-site
updated: 2026-12-01
code:
  - README.md
  - nuxt-site/README.md
  - nuxt-site/app.vue
  - nuxt-site/components/blog/FacetIndex.vue
  - nuxt-site/components/blog/ListingPage.vue
  - nuxt-site/content/imported/about/index.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-VS-CANVAS.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vite-Vue-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vue-Cli-Webpack-Base.md
  - nuxt-site/content/imported/articles/Dotnet/NET-8-SPA-with-Vite-Vue-3-dotnet-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-Debug-with-VScode.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-SPA-with-Vue-Cli.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3-make-nuget-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-Upgrade-2-2-with-Webpack4-Vue.md
  - nuxt-site/content/imported/articles/Dotnet/Serverless-Azure-SignalR-with-C-and-Azure-Functions.md
  - nuxt-site/content/imported/articles/Dotnet/Upgrade-NET-5-with-Vue-Webpack-without-HMR.md
  - nuxt-site/content/imported/articles/Frontend/Add-Gradient-Animation-to-Text-with-CSS.md
  - nuxt-site/content/imported/articles/Frontend/Connect-Redis-with-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/Develop-Plugin-Using-Vite-Svelte-TailwindCSS.md
  - nuxt-site/content/imported/articles/Frontend/Google-Calendar-To-Discord-Webhook.md
  - nuxt-site/content/imported/articles/Frontend/Grab-Data-To-CSV-By-Using-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/JS-Retry-Function.md
  - nuxt-site/content/imported/articles/Frontend/Notes-on-Transferring-from-Vuetify-V1-to-V2.md
  - nuxt-site/content/imported/articles/Frontend/React-Redux-Practice.md
  - nuxt-site/content/imported/articles/Frontend/SVG-JS-Animation.md
  - nuxt-site/content/imported/articles/Others/Excel-Power-Query-Import-Data-and-Combine-Remark-Column.md
  - nuxt-site/content/imported/articles/Others/SSMS-Import-Chinese-Data-into-Azure-DB.md
  - nuxt-site/content/imported/articles/Others/Scrum-2020-Guide-Study.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Setup-Environment.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Use-Keras-Sequential-Model-Example.md
  - nuxt-site/content/imported/articles/Python/Excel-to-Json-by-ChatGPT-using-Python.md
  - nuxt-site/content/imported/articles/Testing/Manually-Install-Cypress.md
  - nuxt-site/content/imported/articles/Testing/RPA-for-VSTO-UI-Testing.md
  - nuxt-site/content/imported/articles/Testing/Upgrade-Cypress-to-13.md
  - nuxt-site/content/imported/articles/Testing/Use-Cypress-ui-testing.md
  - nuxt-site/content/imported/articles/UXUI/2018-My-Sketch-Useful-Plugins.md
  - nuxt-site/content/imported/articles/UXUI/AI-Illustrator-VS-Recraft-VS-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Adobe-XD-New-Feature-Auto-Animate.md
  - nuxt-site/content/imported/articles/UXUI/Figma-2023-Conf-The-Future-of-Responsive-Design.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Interative-Components.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Text-Replace-by-Free-Google-Fonts.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Content-Data.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Refactoring.md
  - nuxt-site/content/imported/articles/UXUI/Git-Control-for-Using-Abstract-to-Manage-Sketch-Files.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Introduction.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Sliders.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Rally.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Reply.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Shrine.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Theming-Workflow-Tools.md
  - nuxt-site/content/imported/articles/UXUI/Midjourney-AI-Art.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-National-Assembly-Election-Special-Page.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Naver-App-for-Apple-Watch.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Table-Order-APP.md
  - nuxt-site/content/imported/articles/UXUI/Notes-On-Transferring-From-Sketch-To-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Recraft-ai-SVG-Illustration.md
  - nuxt-site/content/imported/articles/UXUI/Set-Figma-Text-for-Traditional-Chinese.md
  - nuxt-site/content/imported/articles/UXUI/Spline-Easily-Create-and-Publish-3D-Web-Experiences.md
  - nuxt-site/content/imported/articles/UXUI/UX-UI-Workflow-Tool-in-2018.md
  - nuxt-site/content/imported/articles/VScode/Use-git-extention-in-VScode-goodbye-sourcetree.md
  - nuxt-site/content/imported/articles/VScode/VScode-Extension-Azure-Static-Web-Apps.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Fundamentals-of-Reactivity.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Lifecycle-Hooks.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Methods-and-Computed.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Modularizing.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Reactive-and-toRefs.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Setup-Reactive-References.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Sharing-State.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Suspense.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Teleport.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Watch.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Why-the-composition-API.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-HTML-Webpack-Plugin.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Installation-and-Config.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Style-CSS-and-Sass-loaders.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Webpack-Dev-Server.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-Babel-loader-to-write-js-use-ES6.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-PUG-templates-to-write-html.md
  - nuxt-site/content/imported/projects/index.md
  - nuxt-site/data/migration-manifest.json
  - nuxt-site/data/site.d.mts
  - nuxt-site/data/site.mjs
  - nuxt-site/dist
  - nuxt-site/nuxt.config.ts
  - nuxt-site/package.json
  - nuxt-site/pages/[...slug].vue
  - nuxt-site/pages/[brand].vue
  - nuxt-site/pages/archives/[...slug].vue
  - nuxt-site/pages/archives/index.vue
  - nuxt-site/pages/blog/index.vue
  - nuxt-site/pages/blog/page/[page].vue
  - nuxt-site/pages/categories/[...slug].vue
  - nuxt-site/pages/categories/index.vue
  - nuxt-site/pages/index.vue
  - nuxt-site/pages/search.vue
  - nuxt-site/pages/tags/[...slug].vue
  - nuxt-site/pages/tags/index.vue
  - nuxt-site/scripts/article-route.mjs
  - nuxt-site/scripts/blog-navigation-loader.d.mts
  - nuxt-site/scripts/blog-navigation-loader.mjs
  - nuxt-site/scripts/blog-navigation.d.mts
  - nuxt-site/scripts/blog-navigation.mjs
  - nuxt-site/scripts/blog-navigation.test.mjs
  - nuxt-site/scripts/brand-page-date.mjs
  - nuxt-site/scripts/content-migration.mjs
  - nuxt-site/scripts/content-migration.test.mjs
  - nuxt-site/scripts/preview-static.mjs
  - nuxt-site/scripts/search-index.mjs
  - nuxt-site/scripts/search-index.test.mjs
  - nuxt-site/scripts/site-metadata.mjs
  - nuxt-site/scripts/site-metadata.test.mjs
  - nuxt-site/scripts/static-acceptance.mjs
  - nuxt-site/tsconfig.json
  - nuxt-site/types/runtime-config.d.ts
  - nuxt-site/utils/static-search.d.mts
  - nuxt-site/utils/static-search.mjs
-->

---
### Requirement: Local acceptance gate

Acceptance SHALL require successful type checking, static generation, content and route comparison, functional blog navigation and search, and owner review on desktop and mobile. All essential checks MUST pass. Only non-blocking visual refinements explicitly accepted by the owner SHALL remain deferred. Hexo local generation capability MUST be preserved without invoking its deploying build command.

#### Scenario: Development server works but generated output is incomplete

- **WHEN** the development server works but static output omits a published route or search index
- **THEN** local acceptance fails and the missing artifact is reported

#### Scenario: Owner reviews the generated site

- **WHEN** essential checks pass and the owner reviews keyboard navigation, mobile readability and final content
- **THEN** acceptance records the owner's decision and any accepted non-blocking refinements


<!-- @trace
source: add-nuxt-brand-site
updated: 2026-12-01
code:
  - README.md
  - nuxt-site/README.md
  - nuxt-site/app.vue
  - nuxt-site/components/blog/FacetIndex.vue
  - nuxt-site/components/blog/ListingPage.vue
  - nuxt-site/content/imported/about/index.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-VS-CANVAS.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vite-Vue-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vue-Cli-Webpack-Base.md
  - nuxt-site/content/imported/articles/Dotnet/NET-8-SPA-with-Vite-Vue-3-dotnet-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-Debug-with-VScode.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-SPA-with-Vue-Cli.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3-make-nuget-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-Upgrade-2-2-with-Webpack4-Vue.md
  - nuxt-site/content/imported/articles/Dotnet/Serverless-Azure-SignalR-with-C-and-Azure-Functions.md
  - nuxt-site/content/imported/articles/Dotnet/Upgrade-NET-5-with-Vue-Webpack-without-HMR.md
  - nuxt-site/content/imported/articles/Frontend/Add-Gradient-Animation-to-Text-with-CSS.md
  - nuxt-site/content/imported/articles/Frontend/Connect-Redis-with-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/Develop-Plugin-Using-Vite-Svelte-TailwindCSS.md
  - nuxt-site/content/imported/articles/Frontend/Google-Calendar-To-Discord-Webhook.md
  - nuxt-site/content/imported/articles/Frontend/Grab-Data-To-CSV-By-Using-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/JS-Retry-Function.md
  - nuxt-site/content/imported/articles/Frontend/Notes-on-Transferring-from-Vuetify-V1-to-V2.md
  - nuxt-site/content/imported/articles/Frontend/React-Redux-Practice.md
  - nuxt-site/content/imported/articles/Frontend/SVG-JS-Animation.md
  - nuxt-site/content/imported/articles/Others/Excel-Power-Query-Import-Data-and-Combine-Remark-Column.md
  - nuxt-site/content/imported/articles/Others/SSMS-Import-Chinese-Data-into-Azure-DB.md
  - nuxt-site/content/imported/articles/Others/Scrum-2020-Guide-Study.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Setup-Environment.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Use-Keras-Sequential-Model-Example.md
  - nuxt-site/content/imported/articles/Python/Excel-to-Json-by-ChatGPT-using-Python.md
  - nuxt-site/content/imported/articles/Testing/Manually-Install-Cypress.md
  - nuxt-site/content/imported/articles/Testing/RPA-for-VSTO-UI-Testing.md
  - nuxt-site/content/imported/articles/Testing/Upgrade-Cypress-to-13.md
  - nuxt-site/content/imported/articles/Testing/Use-Cypress-ui-testing.md
  - nuxt-site/content/imported/articles/UXUI/2018-My-Sketch-Useful-Plugins.md
  - nuxt-site/content/imported/articles/UXUI/AI-Illustrator-VS-Recraft-VS-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Adobe-XD-New-Feature-Auto-Animate.md
  - nuxt-site/content/imported/articles/UXUI/Figma-2023-Conf-The-Future-of-Responsive-Design.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Interative-Components.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Text-Replace-by-Free-Google-Fonts.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Content-Data.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Refactoring.md
  - nuxt-site/content/imported/articles/UXUI/Git-Control-for-Using-Abstract-to-Manage-Sketch-Files.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Introduction.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Sliders.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Rally.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Reply.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Shrine.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Theming-Workflow-Tools.md
  - nuxt-site/content/imported/articles/UXUI/Midjourney-AI-Art.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-National-Assembly-Election-Special-Page.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Naver-App-for-Apple-Watch.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Table-Order-APP.md
  - nuxt-site/content/imported/articles/UXUI/Notes-On-Transferring-From-Sketch-To-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Recraft-ai-SVG-Illustration.md
  - nuxt-site/content/imported/articles/UXUI/Set-Figma-Text-for-Traditional-Chinese.md
  - nuxt-site/content/imported/articles/UXUI/Spline-Easily-Create-and-Publish-3D-Web-Experiences.md
  - nuxt-site/content/imported/articles/UXUI/UX-UI-Workflow-Tool-in-2018.md
  - nuxt-site/content/imported/articles/VScode/Use-git-extention-in-VScode-goodbye-sourcetree.md
  - nuxt-site/content/imported/articles/VScode/VScode-Extension-Azure-Static-Web-Apps.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Fundamentals-of-Reactivity.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Lifecycle-Hooks.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Methods-and-Computed.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Modularizing.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Reactive-and-toRefs.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Setup-Reactive-References.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Sharing-State.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Suspense.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Teleport.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Watch.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Why-the-composition-API.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-HTML-Webpack-Plugin.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Installation-and-Config.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Style-CSS-and-Sass-loaders.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Webpack-Dev-Server.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-Babel-loader-to-write-js-use-ES6.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-PUG-templates-to-write-html.md
  - nuxt-site/content/imported/projects/index.md
  - nuxt-site/data/migration-manifest.json
  - nuxt-site/data/site.d.mts
  - nuxt-site/data/site.mjs
  - nuxt-site/dist
  - nuxt-site/nuxt.config.ts
  - nuxt-site/package.json
  - nuxt-site/pages/[...slug].vue
  - nuxt-site/pages/[brand].vue
  - nuxt-site/pages/archives/[...slug].vue
  - nuxt-site/pages/archives/index.vue
  - nuxt-site/pages/blog/index.vue
  - nuxt-site/pages/blog/page/[page].vue
  - nuxt-site/pages/categories/[...slug].vue
  - nuxt-site/pages/categories/index.vue
  - nuxt-site/pages/index.vue
  - nuxt-site/pages/search.vue
  - nuxt-site/pages/tags/[...slug].vue
  - nuxt-site/pages/tags/index.vue
  - nuxt-site/scripts/article-route.mjs
  - nuxt-site/scripts/blog-navigation-loader.d.mts
  - nuxt-site/scripts/blog-navigation-loader.mjs
  - nuxt-site/scripts/blog-navigation.d.mts
  - nuxt-site/scripts/blog-navigation.mjs
  - nuxt-site/scripts/blog-navigation.test.mjs
  - nuxt-site/scripts/brand-page-date.mjs
  - nuxt-site/scripts/content-migration.mjs
  - nuxt-site/scripts/content-migration.test.mjs
  - nuxt-site/scripts/preview-static.mjs
  - nuxt-site/scripts/search-index.mjs
  - nuxt-site/scripts/search-index.test.mjs
  - nuxt-site/scripts/site-metadata.mjs
  - nuxt-site/scripts/site-metadata.test.mjs
  - nuxt-site/scripts/static-acceptance.mjs
  - nuxt-site/tsconfig.json
  - nuxt-site/types/runtime-config.d.ts
  - nuxt-site/utils/static-search.d.mts
  - nuxt-site/utils/static-search.mjs
-->

---
### Requirement: Explicit production boundary

This change MUST NOT add a publishing workflow, change GitHub Pages settings, configure deployment credentials, remove Hexo, or publish the new site. A later production switch MUST require separate explicit owner authorization, confirmed account and repository, a free static hosting configuration, and a documented rollback method.

#### Scenario: Local acceptance is complete

- **WHEN** all local checks pass and the owner accepts the local site
- **THEN** the existing production site remains unchanged and no deployment is triggered
- **AND** a later deployment remains subject to separate authorization

<!-- @trace
source: add-nuxt-brand-site
updated: 2026-12-01
code:
  - README.md
  - nuxt-site/README.md
  - nuxt-site/app.vue
  - nuxt-site/components/blog/FacetIndex.vue
  - nuxt-site/components/blog/ListingPage.vue
  - nuxt-site/content/imported/about/index.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-CANVAS-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Donut-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Horizontal-Bar-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Line-Chart.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-VS-CANVAS.md
  - nuxt-site/content/imported/articles/D3/D3-v4-with-Vue-SVG-Vertical-Bar-Chart.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vite-Vue-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-6-SPA-with-Vue-Cli-Webpack-Base.md
  - nuxt-site/content/imported/articles/Dotnet/NET-8-SPA-with-Vite-Vue-3-dotnet-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-Debug-with-VScode.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-2-0-SPA-with-Vue-Cli.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3-make-nuget-template.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-3-SPA-with-Vue-Cli-3.md
  - nuxt-site/content/imported/articles/Dotnet/NET-Core-Upgrade-2-2-with-Webpack4-Vue.md
  - nuxt-site/content/imported/articles/Dotnet/Serverless-Azure-SignalR-with-C-and-Azure-Functions.md
  - nuxt-site/content/imported/articles/Dotnet/Upgrade-NET-5-with-Vue-Webpack-without-HMR.md
  - nuxt-site/content/imported/articles/Frontend/Add-Gradient-Animation-to-Text-with-CSS.md
  - nuxt-site/content/imported/articles/Frontend/Connect-Redis-with-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/Develop-Plugin-Using-Vite-Svelte-TailwindCSS.md
  - nuxt-site/content/imported/articles/Frontend/Google-Calendar-To-Discord-Webhook.md
  - nuxt-site/content/imported/articles/Frontend/Grab-Data-To-CSV-By-Using-NodeJS.md
  - nuxt-site/content/imported/articles/Frontend/JS-Retry-Function.md
  - nuxt-site/content/imported/articles/Frontend/Notes-on-Transferring-from-Vuetify-V1-to-V2.md
  - nuxt-site/content/imported/articles/Frontend/React-Redux-Practice.md
  - nuxt-site/content/imported/articles/Frontend/SVG-JS-Animation.md
  - nuxt-site/content/imported/articles/Others/Excel-Power-Query-Import-Data-and-Combine-Remark-Column.md
  - nuxt-site/content/imported/articles/Others/SSMS-Import-Chinese-Data-into-Azure-DB.md
  - nuxt-site/content/imported/articles/Others/Scrum-2020-Guide-Study.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Setup-Environment.md
  - nuxt-site/content/imported/articles/Python/Deep-Learning-by-Python-Use-Keras-Sequential-Model-Example.md
  - nuxt-site/content/imported/articles/Python/Excel-to-Json-by-ChatGPT-using-Python.md
  - nuxt-site/content/imported/articles/Testing/Manually-Install-Cypress.md
  - nuxt-site/content/imported/articles/Testing/RPA-for-VSTO-UI-Testing.md
  - nuxt-site/content/imported/articles/Testing/Upgrade-Cypress-to-13.md
  - nuxt-site/content/imported/articles/Testing/Use-Cypress-ui-testing.md
  - nuxt-site/content/imported/articles/UXUI/2018-My-Sketch-Useful-Plugins.md
  - nuxt-site/content/imported/articles/UXUI/AI-Illustrator-VS-Recraft-VS-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Adobe-XD-New-Feature-Auto-Animate.md
  - nuxt-site/content/imported/articles/UXUI/Figma-2023-Conf-The-Future-of-Responsive-Design.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Interative-Components.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Text-Replace-by-Free-Google-Fonts.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Content-Data.md
  - nuxt-site/content/imported/articles/UXUI/Figma-Useful-Plugins-for-Refactoring.md
  - nuxt-site/content/imported/articles/UXUI/Git-Control-for-Using-Abstract-to-Manage-Sketch-Files.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Introduction.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Design-Sliders.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Rally.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Reply.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Studies-Shrine.md
  - nuxt-site/content/imported/articles/UXUI/Google-Material-Theming-Workflow-Tools.md
  - nuxt-site/content/imported/articles/UXUI/Midjourney-AI-Art.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-National-Assembly-Election-Special-Page.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Naver-App-for-Apple-Watch.md
  - nuxt-site/content/imported/articles/UXUI/Naver-Study-Case-Table-Order-APP.md
  - nuxt-site/content/imported/articles/UXUI/Notes-On-Transferring-From-Sketch-To-Figma.md
  - nuxt-site/content/imported/articles/UXUI/Recraft-ai-SVG-Illustration.md
  - nuxt-site/content/imported/articles/UXUI/Set-Figma-Text-for-Traditional-Chinese.md
  - nuxt-site/content/imported/articles/UXUI/Spline-Easily-Create-and-Publish-3D-Web-Experiences.md
  - nuxt-site/content/imported/articles/UXUI/UX-UI-Workflow-Tool-in-2018.md
  - nuxt-site/content/imported/articles/VScode/Use-git-extention-in-VScode-goodbye-sourcetree.md
  - nuxt-site/content/imported/articles/VScode/VScode-Extension-Azure-Static-Web-Apps.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Fundamentals-of-Reactivity.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Lifecycle-Hooks.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Methods-and-Computed.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Modularizing.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Reactive-and-toRefs.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Setup-Reactive-References.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Sharing-State.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Suspense.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Teleport.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Watch.md
  - nuxt-site/content/imported/articles/Vue/Vue-3-Studies-Why-the-composition-API.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-HTML-Webpack-Plugin.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Installation-and-Config.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Style-CSS-and-Sass-loaders.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-Webpack-Dev-Server.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-Babel-loader-to-write-js-use-ES6.md
  - nuxt-site/content/imported/articles/Webpack/Webpack-3-Tutorial-add-PUG-templates-to-write-html.md
  - nuxt-site/content/imported/projects/index.md
  - nuxt-site/data/migration-manifest.json
  - nuxt-site/data/site.d.mts
  - nuxt-site/data/site.mjs
  - nuxt-site/dist
  - nuxt-site/nuxt.config.ts
  - nuxt-site/package.json
  - nuxt-site/pages/[...slug].vue
  - nuxt-site/pages/[brand].vue
  - nuxt-site/pages/archives/[...slug].vue
  - nuxt-site/pages/archives/index.vue
  - nuxt-site/pages/blog/index.vue
  - nuxt-site/pages/blog/page/[page].vue
  - nuxt-site/pages/categories/[...slug].vue
  - nuxt-site/pages/categories/index.vue
  - nuxt-site/pages/index.vue
  - nuxt-site/pages/search.vue
  - nuxt-site/pages/tags/[...slug].vue
  - nuxt-site/pages/tags/index.vue
  - nuxt-site/scripts/article-route.mjs
  - nuxt-site/scripts/blog-navigation-loader.d.mts
  - nuxt-site/scripts/blog-navigation-loader.mjs
  - nuxt-site/scripts/blog-navigation.d.mts
  - nuxt-site/scripts/blog-navigation.mjs
  - nuxt-site/scripts/blog-navigation.test.mjs
  - nuxt-site/scripts/brand-page-date.mjs
  - nuxt-site/scripts/content-migration.mjs
  - nuxt-site/scripts/content-migration.test.mjs
  - nuxt-site/scripts/preview-static.mjs
  - nuxt-site/scripts/search-index.mjs
  - nuxt-site/scripts/search-index.test.mjs
  - nuxt-site/scripts/site-metadata.mjs
  - nuxt-site/scripts/site-metadata.test.mjs
  - nuxt-site/scripts/static-acceptance.mjs
  - nuxt-site/tsconfig.json
  - nuxt-site/types/runtime-config.d.ts
  - nuxt-site/utils/static-search.d.mts
  - nuxt-site/utils/static-search.mjs
-->