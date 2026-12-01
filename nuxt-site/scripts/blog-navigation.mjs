const defaultPageSize = 10;

/**
 * @typedef {Object} BlogArticle
 * @property {string} contentPath
 * @property {string} title
 * @property {string} url
 * @property {string} date
 * @property {string[]} categories
 * @property {string[]} tags
 */

/**
 * @typedef {Object} BlogGroup
 * @property {string[]} articleUrls
 * @property {number} count
 * @property {string} name
 * @property {string} slug
 * @property {string} url
 */

/**
 * @typedef {Object} BlogNavigation
 * @property {BlogArticle[]} articles
 * @property {number} pageSize
 * @property {BlogGroup[]} categories
 * @property {BlogGroup[]} tags
 * @property {BlogGroup[]} archives
 */

/**
 * @typedef {Object} BlogListingPage
 * @property {BlogArticle[]} articles
 * @property {string} baseUrl
 * @property {"blog" | "category" | "tag" | "archive"} kind
 * @property {string} label
 * @property {number} page
 * @property {number} pageCount
 * @property {number} total
 */

function parseFrontmatterValue(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith("\"") && trimmed.endsWith("\""))
    || (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function frontmatterLines(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error("文章缺少 frontmatter。");
  return match[1].split(/\r?\n/);
}

function frontmatterField(lines, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const line = lines.find((item) => new RegExp(`^${escapedName}\\s*:`).test(item));
  if (!line) return "";
  return parseFrontmatterValue(line.replace(new RegExp(`^${escapedName}\\s*:\\s*`), ""));
}

function frontmatterList(lines, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const fieldPattern = new RegExp(`^${escapedName}\\s*:\\s*(.*)$`);
  const fieldIndex = lines.findIndex((line) => fieldPattern.test(line));
  if (fieldIndex < 0) return [];

  const inlineValue = lines[fieldIndex].match(fieldPattern)?.[1].trim() ?? "";
  if (inlineValue) {
    const listValue = inlineValue.replace(/^\[|\]$/g, "");
    if (!listValue) return [];
    return listValue.split(",").map(parseFrontmatterValue).filter(Boolean);
  }

  const values = [];
  for (const line of lines.slice(fieldIndex + 1)) {
    const item = line.match(/^\s*-\s+(.+?)\s*$/)?.[1];
    if (item) {
      values.push(parseFrontmatterValue(item));
      continue;
    }
    if (line.trim()) break;
  }
  return [...new Set(values)];
}

function normalizeDate(value) {
  const match = String(value).trim().match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})(?:[ T].*)?$/);
  if (!match) throw new Error(`文章日期格式無效：${value || "(missing)"}`);

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year
    || date.getUTCMonth() !== month - 1
    || date.getUTCDate() !== day
  ) {
    throw new Error(`文章日期不是有效日曆日期：${value}`);
  }

  return `${year}/${String(month).padStart(2, "0")}/${String(day).padStart(2, "0")}`;
}

/**
 * @param {string} markdown
 * @param {{ contentPath: string, url: string }} options
 * @returns {BlogArticle}
 */
export function parseBlogArticle(markdown, { contentPath, url }) {
  const lines = frontmatterLines(markdown);
  const title = frontmatterField(lines, "title");
  if (!title) throw new Error(`文章缺少 title：${contentPath ?? url ?? "(unknown)"}`);
  if (!url) throw new Error(`文章缺少公開網址：${contentPath ?? title}`);
  if (!contentPath) throw new Error(`文章缺少內容路徑：${title}`);

  return {
    contentPath,
    title,
    url,
    date: normalizeDate(frontmatterField(lines, "date")),
    categories: frontmatterList(lines, "categories"),
    tags: frontmatterList(lines, "tags"),
  };
}

/**
 * @param {BlogArticle[]} articles
 * @returns {BlogArticle[]}
 */
export function sortBlogArticles(articles) {
  return [...articles].sort((left, right) =>
    normalizeDate(right.date).localeCompare(normalizeDate(left.date))
    || left.url.localeCompare(right.url));
}

/**
 * @param {string} value
 * @returns {string}
 */
export function taxonomySlug(value) {
  const slug = String(value)
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase("en-US")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

  if (!slug) throw new Error(`無法建立分類或標籤路由：${value}`);
  return slug;
}

/**
 * @param {BlogArticle[]} articles
 * @param {"categories" | "tags"} field
 * @param {string} prefix
 * @returns {BlogGroup[]}
 */
function buildTaxonomy(articles, field, prefix) {
  /** @type {Map<string, BlogGroup>} */
  const groups = new Map();

  for (const article of articles) {
    for (const name of [...new Set(article[field])]) {
      const slug = taxonomySlug(name);
      const existing = groups.get(slug);
      if (existing && existing.name !== name) {
        throw new Error(`${field} 路由衝突：${existing.name} 與 ${name} 都會產生 ${slug}`);
      }

      const group = existing ?? {
        articleUrls: [],
        count: 0,
        name,
        slug,
        url: `${prefix}${slug}/`,
      };
      group.articleUrls.push(article.url);
      group.count += 1;
      groups.set(slug, group);
    }
  }

  return [...groups.values()].sort((left, right) => left.name.localeCompare(right.name, "zh-Hant"));
}

/**
 * @param {BlogArticle[]} articles
 * @returns {BlogGroup[]}
 */
function buildArchives(articles) {
  /** @type {Map<string, BlogGroup>} */
  const years = new Map();
  for (const article of articles) {
    const year = article.date.slice(0, 4);
    const group = years.get(year) ?? {
      articleUrls: [],
      count: 0,
      name: year,
      slug: year,
      url: `/archives/${year}/`,
    };
    group.articleUrls.push(article.url);
    group.count += 1;
    years.set(year, group);
  }
  return [...years.values()].sort((left, right) => right.name.localeCompare(left.name));
}

/**
 * @param {BlogArticle[]} articles
 * @param {{ pageSize?: number }} [options]
 * @returns {BlogNavigation}
 */
export function createBlogNavigation(articles, { pageSize = defaultPageSize } = {}) {
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new Error(`每頁文章數必須是正整數：${pageSize}`);
  }

  const sortedArticles = sortBlogArticles(articles);
  const articleUrls = new Set();
  for (const article of sortedArticles) {
    if (articleUrls.has(article.url)) {
      throw new Error(`文章導覽路由重複：${article.url}`);
    }
    articleUrls.add(article.url);
  }

  return {
    articles: sortedArticles,
    pageSize,
    categories: buildTaxonomy(sortedArticles, "categories", "/categories/"),
    tags: buildTaxonomy(sortedArticles, "tags", "/tags/"),
    archives: buildArchives(sortedArticles),
  };
}

function navigationGroups(navigation, kind) {
  if (kind === "category") return navigation.categories;
  if (kind === "tag") return navigation.tags;
  if (kind === "archive") return navigation.archives;
  return [];
}

/**
 * @param {string} baseUrl
 * @param {number} page
 * @returns {string}
 */
export function listingPageUrl(baseUrl, page) {
  return page === 1 ? baseUrl : `${baseUrl}page/${page}/`;
}

/**
 * @param {string} pathname
 * @param {"blog" | "category" | "tag" | "archive"} kind
 * @returns {{ page: number, slug?: string } | null}
 */
export function parseBlogListingRoute(pathname, kind) {
  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (kind === "blog") {
    const match = normalizedPath.match(/^\/blog\/(?:page\/(\d+)\/)?$/);
    if (!match) return null;
    return { page: Number(match[1] ?? 1) };
  }

  const prefixes = {
    category: "categories",
    tag: "tags",
    archive: "archives",
  };
  const match = normalizedPath.match(
    new RegExp(`^/${prefixes[kind]}/([^/]+)(?:/page/(\\d+))?/$`),
  );
  if (!match) return null;
  return {
    page: Number(match[2] ?? 1),
    slug: decodeURIComponent(match[1]),
  };
}

/**
 * @param {BlogNavigation} navigation
 * @param {{
 *   kind: "blog" | "category" | "tag" | "archive",
 *   page?: number | string,
 *   slug?: string
 * }} options
 * @returns {BlogListingPage | null}
 */
export function getBlogListingPage(navigation, { kind, page = 1, slug } = {}) {
  const pageNumber = Number(page);
  if (!Number.isInteger(pageNumber) || pageNumber < 1) return null;

  let articles;
  let baseUrl;
  let label;
  if (kind === "blog") {
    articles = navigation.articles;
    baseUrl = "/blog/";
    label = "Blog";
  } else {
    const group = navigationGroups(navigation, kind).find((item) => item.slug === slug);
    if (!group) return null;
    const articlesByUrl = new Map(navigation.articles.map((article) => [article.url, article]));
    articles = group.articleUrls.map((url) => articlesByUrl.get(url)).filter(Boolean);
    baseUrl = group.url;
    label = group.name;
  }

  const pageCount = Math.max(1, Math.ceil(articles.length / navigation.pageSize));
  if (pageNumber > pageCount) return null;
  const start = (pageNumber - 1) * navigation.pageSize;

  return {
    articles: articles.slice(start, start + navigation.pageSize),
    baseUrl,
    kind,
    label,
    page: pageNumber,
    pageCount,
    total: articles.length,
  };
}

/**
 * @param {BlogNavigation} navigation
 * @returns {string[]}
 */
export function buildBlogPrerenderRoutes(navigation) {
  const routes = new Set(["/blog/", "/categories/", "/tags/", "/archives/"]);
  const listings = [
    { baseUrl: "/blog/", count: navigation.articles.length },
    ...["categories", "tags", "archives"].flatMap((field) =>
      navigation[field].map((group) => ({ baseUrl: group.url, count: group.count }))),
  ];

  for (const listing of listings) {
    const pageCount = Math.max(1, Math.ceil(listing.count / navigation.pageSize));
    for (let page = 1; page <= pageCount; page += 1) {
      routes.add(listingPageUrl(listing.baseUrl, page));
    }
  }

  return [...routes].sort((left, right) => left.localeCompare(right));
}
