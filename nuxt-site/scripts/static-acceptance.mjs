import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(scriptDirectory, "..");
const outputDirectory = path.join(siteRoot, ".output", "public");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function startPreview() {
  const child = spawn(
    process.execPath,
    [path.join(siteRoot, "scripts", "preview-static.mjs")],
    {
      cwd: siteRoot,
      env: {
        ...process.env,
        HOST: "127.0.0.1",
        PORT: "0",
      },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  return await Promise.race([
    new Promise((resolve, reject) => {
      let output = "";
      let settled = false;
      const finish = (callback, value) => {
        if (settled) return;
        settled = true;
        callback(value);
      };

      child.stdout.on("data", (chunk) => {
        output += chunk.toString();
        const url = output.match(/靜態預覽網址：(http:\/\/[^\s]+)/)?.[1];
        if (url) finish(resolve, { baseUrl: url, child });
      });
      child.stderr.on("data", (chunk) => {
        output += chunk.toString();
      });
      child.once("error", (error) => finish(reject, error));
      child.once("exit", (code) => {
        if (!settled) {
          finish(reject, new Error(`靜態預覽提前結束（exit ${code}）：${output}`));
        }
      });
    }),
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error("等待靜態預覽伺服器逾時。")), 10_000).unref();
    }),
  ]);
}

async function stopPreview(child) {
  if (child.exitCode !== null) return;
  child.kill();
  await Promise.race([
    new Promise((resolve) => child.once("exit", resolve)),
    new Promise((resolve) => setTimeout(resolve, 3_000).unref()),
  ]);
}

async function request(baseUrl, pathname) {
  return fetch(new URL(pathname, baseUrl), {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });
}

async function mapWithConcurrency(items, concurrency, callback) {
  const results = [];
  for (let start = 0; start < items.length; start += concurrency) {
    results.push(...await Promise.all(
      items.slice(start, start + concurrency).map(callback),
    ));
  }
  return results;
}

function decodeXml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", "\"")
    .replaceAll("&apos;", "'");
}

function localImagePaths(html) {
  return [...html.matchAll(/\bsrc=["'](\/[^"'?#]+\.(?:avif|gif|jpe?g|png|svg|webp))(?:[?#][^"']*)?["']/gi)]
    .map((match) => match[1]);
}

async function verify() {
  await readFile(path.join(outputDirectory, "index.html"));
  const sitemapXml = await readFile(path.join(outputDirectory, "sitemap.xml"), "utf8");
  const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => decodeXml(match[1]));
  assert(sitemapUrls.length > 0, "sitemap 沒有公開路由。");

  const manifest = JSON.parse(
    await readFile(path.join(siteRoot, "data", "migration-manifest.json"), "utf8"),
  );
  const { baseUrl, child } = await startPreview();
  const imagePaths = new Set();

  try {
    const pageResults = await mapWithConcurrency(
      sitemapUrls,
      12,
      async (siteUrl) => {
        const route = new URL(siteUrl);
        assert(route.origin === "https://annilla.github.io", `sitemap 來源不符：${siteUrl}`);
        const response = await request(baseUrl, route.pathname);
        const body = await response.text();
        assert(response.status === 200, `${route.pathname} 直接請求回應 ${response.status}`);
        assert(
          response.headers.get("content-type")?.startsWith("text/html"),
          `${route.pathname} 不是 HTML 回應。`,
        );
        assert(body.includes("<main"), `${route.pathname} 缺少主要內容。`);
        for (const imagePath of localImagePaths(body)) imagePaths.add(imagePath);
        return { body, pathname: route.pathname };
      },
    );

    const home = pageResults.find((page) => page.pathname === "/")?.body ?? "";
    for (const navigationPath of ["/about/", "/blog/", "/projects/", "/search/"]) {
      assert(home.includes(`href="${navigationPath}"`), `首頁缺少導覽連結：${navigationPath}`);
    }

    await Promise.all([
      "/blog/",
      "/blog/page/2/",
      "/projects/",
      "/about/",
      "/2025/08/04/Others/Excel-Power-Query-Import-Data-and-Combine-Remark-Column/",
    ].map(async (pathname) => {
      const response = await request(baseUrl, pathname);
      assert(response.status === 200, `${pathname} 深層重新整理失敗。`);
    }));

    for (const pathname of [
      "/3017/12/01/Portfolio/",
      "/3017/12/03/Resume/",
      "/not-a-real-route/",
    ]) {
      const response = await request(baseUrl, pathname);
      assert(response.status === 404, `${pathname} 應回應 404，實際為 ${response.status}`);
    }

    await mapWithConcurrency([...imagePaths], 12, async (imagePath) => {
      const response = await request(baseUrl, imagePath);
      assert(response.status === 200, `本機圖片無法直接載入：${imagePath}`);
      assert(
        response.headers.get("content-type")?.startsWith("image/"),
        `本機圖片內容型別不符：${imagePath}`,
      );
    });

    const [indexResponse, atomResponse, sitemapResponse] = await Promise.all([
      request(baseUrl, "/search-index.json"),
      request(baseUrl, "/atom.xml"),
      request(baseUrl, "/sitemap.xml"),
    ]);
    assert(indexResponse.status === 200, "搜尋索引無法直接載入。");
    assert(atomResponse.status === 200, "Atom feed 無法直接載入。");
    assert(sitemapResponse.status === 200, "sitemap 無法直接載入。");
    assert(
      atomResponse.headers.get("content-type")?.startsWith("application/xml"),
      "Atom content-type 不是 application/xml。",
    );
    assert(
      sitemapResponse.headers.get("content-type")?.startsWith("application/xml"),
      "sitemap content-type 不是 application/xml。",
    );

    const searchIndex = await indexResponse.json();
    const publishedArticles = manifest.entries.filter((entry) =>
      entry.kind === "article" && entry.published === true);
    const indexedArticles = searchIndex.entries.filter((entry) => entry.type === "article");
    assert(
      indexedArticles.length === publishedArticles.length,
      `搜尋索引文章數不符：${indexedArticles.length}/${publishedArticles.length}`,
    );
    assert(
      indexedArticles.some((entry) => entry.body.includes("Webpack 雖然在前端很強大")),
      "搜尋索引缺少已知中文內容。",
    );

    console.log(
      `靜態驗收通過：${sitemapUrls.length} 條公開路由、${imagePaths.size} 個本機圖片、${indexedArticles.length} 篇文章。`,
    );
  } finally {
    await stopPreview(child);
  }
}

await verify();
