import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  canonicalSiteUrl,
  siteFileUrl,
} from "../data/site.mjs";
import { parseSearchIndex } from "../utils/static-search.mjs";
import {
  buildBlogPrerenderRoutes,
} from "./blog-navigation.mjs";
import { loadBlogNavigation } from "./blog-navigation-loader.mjs";
import { listProjectRoutes } from "./search-index.mjs";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(scriptDirectory, "..");
const defaultOutputDirectory = path.join(siteRoot, ".output", "public");
const defaultManifestPath = path.join(siteRoot, "data", "migration-manifest.json");

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&apos;");
}

export function atomDate(date) {
  const match = String(date).match(/^(\d{4})\/(\d{2})\/(\d{2})$/);
  if (!match) throw new Error(`Atom 文章日期格式無效：${date}`);

  const timestamp = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00+08:00`);
  if (!Number.isFinite(timestamp.getTime())) {
    throw new Error(`Atom 文章日期無效：${date}`);
  }
  return `${match[1]}-${match[2]}-${match[3]}T00:00:00+08:00`;
}

export function createAtomXml({
  articles,
  buildDate = new Date(),
  summaries = new Map(),
}) {
  const sortedArticles = [...articles]
    .sort((left, right) => right.date.localeCompare(left.date) || left.url.localeCompare(right.url))
    .slice(0, 20);
  const updated = sortedArticles[0]
    ? atomDate(sortedArticles[0].date)
    : buildDate.toISOString();
  const entries = sortedArticles.map((article) => {
    const url = canonicalSiteUrl(article.url);
    const summary = String(summaries.get(article.url) ?? "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 280);
    return [
      "  <entry>",
      `    <title>${escapeXml(article.title)}</title>`,
      `    <link rel="alternate" href="${escapeXml(url)}"/>`,
      `    <id>${escapeXml(url)}</id>`,
      `    <published>${atomDate(article.date)}</published>`,
      `    <updated>${atomDate(article.date)}</updated>`,
      summary ? `    <summary>${escapeXml(summary)}</summary>` : "",
      "  </entry>",
    ].filter(Boolean).join("\n");
  }).join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    "  <title>Anny Chang - F2E &amp; UI Designer</title>",
    `  <link rel="alternate" href="${canonicalSiteUrl("/")}"/>`,
    `  <link rel="self" type="application/atom+xml" href="${siteFileUrl("/atom.xml")}"/>`,
    `  <id>${canonicalSiteUrl("/")}</id>`,
    `  <updated>${updated}</updated>`,
    "  <author><name>Anny Chang</name></author>",
    entries,
    "</feed>",
    "",
  ].join("\n");
}

export function collectCanonicalRoutes({
  articleRoutes,
  blogNavigation,
  projectRoutes,
}) {
  const routes = new Set([
    "/",
    "/projects/",
    "/about/",
    "/search/",
    ...buildBlogPrerenderRoutes(blogNavigation),
    ...articleRoutes,
    ...projectRoutes,
  ]);
  return [...routes].sort((left, right) =>
    left === "/" ? -1 : right === "/" ? 1 : left.localeCompare(right));
}

export function createSitemapXml(routes) {
  const urls = [...new Set(routes.map(canonicalSiteUrl))]
    .sort((left, right) => left.localeCompare(right));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
}

async function writeIfChanged(filePath, contents) {
  let current;
  try {
    current = await readFile(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const next = Buffer.from(contents);
  if (current?.equals(next)) return;

  await mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${process.pid}.tmp`;
  await writeFile(tempPath, next);
  await rename(tempPath, filePath);
}

export async function writeSiteMetadata({
  buildDate = new Date(),
  manifestPath = defaultManifestPath,
  outputDirectory = defaultOutputDirectory,
  siteDirectory = siteRoot,
} = {}) {
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const searchIndex = JSON.parse(
    await readFile(path.join(outputDirectory, "search-index.json"), "utf8"),
  );
  const searchEntries = parseSearchIndex(searchIndex);
  const { blogNavigation } = loadBlogNavigation(
    manifest.entries,
    pathToFileURL(`${siteDirectory}${path.sep}`),
  );
  const projects = await listProjectRoutes(outputDirectory);
  const articleRoutes = blogNavigation.articles.map((article) => article.url);
  const summaries = new Map(
    searchEntries
      .filter((entry) => entry.type === "article")
      .map((entry) => [entry.url, entry.body]),
  );
  for (const article of blogNavigation.articles) {
    if (!summaries.has(article.url)) {
      throw new Error(`Atom 搜尋索引找不到公開文章：${article.url}`);
    }
  }

  const routes = collectCanonicalRoutes({
    articleRoutes,
    blogNavigation,
    projectRoutes: projects,
  });
  const atom = createAtomXml({
    articles: blogNavigation.articles,
    buildDate,
    summaries,
  });
  const sitemap = createSitemapXml(routes);
  await writeIfChanged(path.join(outputDirectory, "atom.xml"), atom);
  await writeIfChanged(path.join(outputDirectory, "sitemap.xml"), sitemap);
  return { articleCount: Math.min(20, articleRoutes.length), routes };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await writeSiteMetadata();
  console.log(`網站 metadata 已建立：${result.articleCount} 篇 Atom 文章、${result.routes.length} 條 sitemap 路由。`);
}
