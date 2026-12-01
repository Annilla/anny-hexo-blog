import assert from "node:assert/strict";
import test from "node:test";
import {
  buildBlogPrerenderRoutes,
  createBlogNavigation,
  getBlogListingPage,
  parseBlogArticle,
  parseBlogListingRoute,
} from "./blog-navigation.mjs";

test("文章中繼資料解析分類、標籤與單位數日期", () => {
  const article = parseBlogArticle([
    "---",
    "title: 'An article'",
    "categories:",
    "  - Frontend",
    "  - Vue",
    "tags: [JS, Vue 3]",
    "date: 2024/1/8",
    "---",
    "內容",
  ].join("\n"), {
    contentPath: "/imported/articles/an-article",
    url: "/2024/01/08/an-article/",
  });

  assert.deepEqual(article, {
    contentPath: "/imported/articles/an-article",
    title: "An article",
    url: "/2024/01/08/an-article/",
    date: "2024/01/08",
    categories: ["Frontend", "Vue"],
    tags: ["JS", "Vue 3"],
  });
});

test("十一篇同日文章依網址升冪分頁且不重複遺漏", () => {
  const articles = Array.from({ length: 11 }, (_, index) => ({
    contentPath: `/imported/articles/article-${index + 1}`,
    title: `Article ${index + 1}`,
    url: `/2025/01/01/article-${String(11 - index).padStart(2, "0")}/`,
    date: "2025/01/01",
    categories: ["Frontend"],
    tags: ["Vue"],
  }));
  const navigation = createBlogNavigation(articles);
  const firstPage = getBlogListingPage(navigation, { kind: "blog", page: 1 });
  const secondPage = getBlogListingPage(navigation, { kind: "blog", page: 2 });
  const categorySecondPage = getBlogListingPage(navigation, {
    kind: "category",
    slug: "frontend",
    page: 2,
  });
  const allUrls = [...firstPage.articles, ...secondPage.articles].map((article) => article.url);

  assert.equal(firstPage.articles.length, 10);
  assert.equal(secondPage.articles.length, 1);
  assert.deepEqual(
    allUrls,
    [...allUrls].sort((left, right) => left.localeCompare(right)),
  );
  assert.equal(new Set(allUrls).size, 11);
  assert.equal(categorySecondPage.articles[0].url, allUrls[10]);
  assert.equal(getBlogListingPage(navigation, { kind: "blog", page: 3 }), null);
});

test("文章日期降冪排序並產生分類、標籤及年度路由", () => {
  const navigation = createBlogNavigation([
    {
      contentPath: "/imported/articles/older",
      title: "Older",
      url: "/2024/01/01/older/",
      date: "2024/01/01",
      categories: ["Frontend"],
      tags: ["Vue"],
    },
    {
      contentPath: "/imported/articles/newer",
      title: "Newer",
      url: "/2025/01/01/newer/",
      date: "2025/01/01",
      categories: ["Frontend"],
      tags: ["Vue"],
    },
  ]);
  const routes = buildBlogPrerenderRoutes(navigation);

  assert.deepEqual(navigation.articles.map((article) => article.title), ["Newer", "Older"]);
  assert.ok(routes.includes("/categories/frontend/"));
  assert.ok(routes.includes("/tags/vue/"));
  assert.ok(routes.includes("/archives/2025/"));
  assert.ok(routes.includes("/archives/2024/"));
});

test("空白文章列表維持明確的第一頁空狀態", () => {
  const navigation = createBlogNavigation([]);
  const page = getBlogListingPage(navigation, { kind: "blog" });

  assert.deepEqual(page.articles, []);
  assert.equal(page.page, 1);
  assert.equal(page.pageCount, 1);
  assert.equal(page.total, 0);
  assert.deepEqual(
    buildBlogPrerenderRoutes(navigation),
    ["/archives/", "/blog/", "/categories/", "/tags/"],
  );
});

test("分類、標籤與年度路徑可解析第一頁及後續頁", () => {
  assert.deepEqual(parseBlogListingRoute("/categories/frontend/", "category"), {
    page: 1,
    slug: "frontend",
  });
  assert.deepEqual(parseBlogListingRoute("/tags/vue/page/3/", "tag"), {
    page: 3,
    slug: "vue",
  });
  assert.deepEqual(parseBlogListingRoute("/archives/2025", "archive"), {
    page: 1,
    slug: "2025",
  });
  assert.equal(parseBlogListingRoute("/tags/vue/invalid/", "tag"), null);
});
