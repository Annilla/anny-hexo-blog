import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(scriptDirectory, "..");
const defaultOutputDirectory = path.join(siteRoot, ".output", "public");
const defaultManifestPath = path.join(siteRoot, "data", "migration-manifest.json");

function decodeHtmlEntities(value) {
  const named = {
    amp: "&",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: "\"",
    "#39": "'",
  };
  return value.replace(/&(#x[\da-f]+|#\d+|amp|gt|lt|nbsp|quot|#39);/gi, (entity, key) => {
    const normalizedKey = key.toLowerCase();
    if (normalizedKey.startsWith("#x")) {
      return String.fromCodePoint(Number.parseInt(normalizedKey.slice(2), 16));
    }
    if (normalizedKey.startsWith("#")) {
      return String.fromCodePoint(Number.parseInt(normalizedKey.slice(1), 10));
    }
    return named[normalizedKey] ?? entity;
  });
}

export function stripHtml(value) {
  return decodeHtmlEntities(
    value
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<\/?(?:blockquote|div|footer|header|h[1-6]|li|main|nav|ol|p|pre|section|table|tbody|td|th|thead|tr|ul)\b[^>]*>/gi, " ")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]+>/g, ""),
  ).replace(/\s+/g, " ").trim();
}

export function parseGeneratedPage(html, { type, url }) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  if (!main) throw new Error(`搜尋索引找不到主要內容：${url}`);

  const heading = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]
    ?? html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  const title = stripHtml(heading ?? "");
  const body = stripHtml(main);
  if (!title || !body) throw new Error(`搜尋索引找不到標題或正文：${url}`);

  return { body, title, type, url };
}

function routeFilePath(outputDirectory, url) {
  const relativePath = url.replace(/^\/+|\/+$/g, "");
  const segments = relativePath ? relativePath.split("/") : [];
  if (segments.some((segment) => !segment || segment === "." || segment === "..")) {
    throw new Error(`搜尋索引路由格式無效：${url}`);
  }
  const filePath = path.resolve(outputDirectory, ...segments, "index.html");
  const relative = path.relative(outputDirectory, filePath);
  if (relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error(`搜尋索引路由超出靜態輸出：${url}`);
  }
  return filePath;
}

export async function listProjectRoutes(outputDirectory) {
  const projectDirectory = path.join(outputDirectory, "projects");
  const routes = [];

  async function visit(directory) {
    let entries;
    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch (error) {
      if (error.code === "ENOENT") {
        throw new Error(`搜尋索引找不到作品靜態目錄：${directory}`);
      }
      throw error;
    }

    if (entries.some((entry) => entry.isFile() && entry.name === "index.html")) {
      const relative = path.relative(outputDirectory, directory).split(path.sep).join("/");
      routes.push(`/${relative}/`);
    }
    for (const entry of entries) {
      if (entry.isDirectory()) await visit(path.join(directory, entry.name));
    }
  }

  await visit(projectDirectory);
  return routes.sort((left, right) => left.localeCompare(right));
}

export async function createSearchIndexEntries({
  manifestEntries,
  outputDirectory = defaultOutputDirectory,
}) {
  if (!Array.isArray(manifestEntries)) {
    throw new Error("搜尋索引缺少 migration manifest entries。");
  }

  const articleRoutes = manifestEntries
    .filter((entry) =>
      entry.kind === "article"
      && entry.published === true
      && typeof entry.targetUrl === "string")
    .map((entry) => entry.targetUrl)
    .sort((left, right) => left.localeCompare(right));
  const routes = [
    ...articleRoutes.map((url) => ({ type: "article", url })),
    ...(await listProjectRoutes(outputDirectory)).map((url) => ({ type: "project", url })),
  ];

  const entries = [];
  for (const route of routes) {
    const filePath = routeFilePath(outputDirectory, route.url);
    let html;
    try {
      html = await readFile(filePath, "utf8");
    } catch (error) {
      if (error.code === "ENOENT") {
        throw new Error(`搜尋索引找不到靜態頁面：${route.url}`);
      }
      throw error;
    }
    entries.push(parseGeneratedPage(html, route));
  }
  return entries;
}

export async function writeSearchIndex({
  manifestPath = defaultManifestPath,
  outputDirectory = defaultOutputDirectory,
} = {}) {
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const entries = await createSearchIndexEntries({
    manifestEntries: manifest.entries,
    outputDirectory,
  });
  const contents = Buffer.from(`${JSON.stringify({ version: 1, entries })}\n`);
  const indexPath = path.join(outputDirectory, "search-index.json");
  await mkdir(path.dirname(indexPath), { recursive: true });
  const tempPath = `${indexPath}.${process.pid}.tmp`;
  await writeFile(tempPath, contents);
  await rename(tempPath, indexPath);
  return entries;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const entries = await writeSearchIndex();
  console.log(`搜尋索引已建立：${entries.length} 篇公開文章與作品頁。`);
}
