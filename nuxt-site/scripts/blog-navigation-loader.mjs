import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { toNuxtContentPath } from "./article-route.mjs";
import { createBlogNavigation, parseBlogArticle } from "./blog-navigation.mjs";

/**
 * @param {Array<{
 *   kind: string,
 *   published: boolean,
 *   targetUrl: string | null,
 *   contentPath: string | null
 * }>} entries
 * @param {URL} siteUrl
 * @returns {{
 *   articleRoutes: Array<{ url: string, contentPath: string }>,
 *   blogNavigation: import("./blog-navigation.mjs").BlogNavigation
 * }}
 */
export function loadBlogNavigation(entries, siteUrl) {
  const siteDirectory = fileURLToPath(siteUrl);
  const publishedEntries = entries.filter((entry) =>
    entry.kind === "article"
    && entry.published === true
    && typeof entry.targetUrl === "string"
    && typeof entry.contentPath === "string");
  const articleRoutes = publishedEntries.map((entry) => ({
    url: entry.targetUrl,
    contentPath: toNuxtContentPath(entry.contentPath),
  }));
  const blogNavigation = createBlogNavigation(
    publishedEntries.map((entry, index) =>
      parseBlogArticle(
        readFileSync(path.join(siteDirectory, entry.contentPath), "utf8"),
        {
          contentPath: articleRoutes[index].contentPath,
          url: entry.targetUrl,
        },
      )),
  );

  return { articleRoutes, blogNavigation };
}
