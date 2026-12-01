import assert from "node:assert/strict";
import test from "node:test";
import {
  canonicalSiteUrl,
  siteFileUrl,
} from "../data/site.mjs";
import {
  collectCanonicalRoutes,
  createAtomXml,
  createSitemapXml,
} from "./site-metadata.mjs";

test("正式站 canonical 與文件網址使用 HTTPS 且保留頁面斜線規則", () => {
  assert.equal(canonicalSiteUrl("/projects"), "https://annilla.github.io/projects/");
  assert.equal(canonicalSiteUrl("/"), "https://annilla.github.io/");
  assert.equal(siteFileUrl("/atom.xml"), "https://annilla.github.io/atom.xml");
  assert.throws(() => canonicalSiteUrl("//example.com/projects/"), /切換來源/);
});

test("Atom feed 只序列化傳入的公開文章並保留二十篇限制", () => {
  const articles = Array.from({ length: 21 }, (_, index) => ({
    title: index === 0 ? "A & B" : `Article ${index + 1}`,
    url: `/2025/01/${String(21 - index).padStart(2, "0")}/article-${index}/`,
    date: `2025/01/${String(21 - index).padStart(2, "0")}`,
  }));
  const atom = createAtomXml({
    articles,
    buildDate: new Date("2026-11-02T00:00:00.000Z"),
    summaries: new Map([[articles[0].url, "<公開摘要>"]]),
  });

  assert.equal((atom.match(/  <entry>/g) ?? []).length, 20);
  assert.match(atom, /<title>A &amp; B<\/title>/);
  assert.match(atom, /https:\/\/annilla\.github\.io\/2025\/01\/21\/article-0\//);
  assert.match(atom, /&lt;公開摘要&gt;/);
  assert.equal(atom.includes("/3017/12/01/Portfolio/"), false);
  assert.equal(atom.includes("/3017/12/03/Resume/"), false);
});

test("sitemap 路由去重且排除舊品牌日期與重複相容網址", () => {
  const blogNavigation = {
    articles: [{ url: "/2025/01/01/article/" }],
    pageSize: 10,
    categories: [],
    tags: [],
    archives: [],
  };
  const routes = collectCanonicalRoutes({
    articleRoutes: ["/2025/01/01/article/"],
    blogNavigation,
    projectRoutes: ["/projects/", "/projects/landing-page/"],
  });
  const sitemap = createSitemapXml([...routes, "/projects/"]);

  assert.ok(routes.includes("/projects/"));
  assert.ok(routes.includes("/about/"));
  assert.equal(routes.filter((route) => route === "/projects/").length, 1);
  assert.equal((sitemap.match(/<loc>https:\/\/annilla\.github\.io\/projects\/<\/loc>/g) ?? []).length, 1);
  assert.equal(sitemap.includes("/3017/12/01/Portfolio/"), false);
  assert.equal(sitemap.includes("/3017/12/03/Resume/"), false);
  assert.equal(sitemap.includes("http://annilla.github.io"), false);
});
