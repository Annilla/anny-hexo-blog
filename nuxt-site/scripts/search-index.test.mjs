import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { parseSearchIndex, searchStaticIndex } from "../utils/static-search.mjs";
import {
  createSearchIndexEntries,
  parseGeneratedPage,
  stripHtml,
  writeSearchIndex,
} from "./search-index.mjs";

function page(title, body) {
  return [
    "<!doctype html>",
    "<html><head><title>Fallback title</title></head><body>",
    `<main id="main-content"><h1>${title}</h1><p>${body}</p></main>`,
    "</body></html>",
  ].join("");
}

test("靜態頁解析保留中文正文並移除 HTML 標籤", () => {
  const entry = parseGeneratedPage(
    page("中文文章", "搜尋<strong>傳統中文</strong>內容 &amp; 技術。"),
    { type: "article", url: "/articles/chinese/" },
  );

  assert.equal(entry.title, "中文文章");
  assert.match(entry.body, /搜尋傳統中文內容 & 技術。/);
  assert.equal(stripHtml("<p>第一行</p><p>第二行</p>"), "第一行 第二行");
});

test("靜態索引只收錄公開文章及作品頁", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "spectra-search-index-"));
  const outputDirectory = path.join(root, "public");
  const manifestPath = path.join(root, "manifest.json");
  const manifestEntries = [
    {
      kind: "article",
      published: true,
      targetUrl: "/2026/01/01/chinese/",
    },
    {
      kind: "excluded",
      published: false,
      targetUrl: null,
    },
  ];

  try {
    await mkdir(path.join(outputDirectory, "2026", "01", "01", "chinese"), { recursive: true });
    await mkdir(path.join(outputDirectory, "projects", "ai-agent"), { recursive: true });
    await writeFile(
      path.join(outputDirectory, "2026", "01", "01", "chinese", "index.html"),
      page("中文文章", "這篇文章包含使用者搜尋的指定中文短句。"),
    );
    await writeFile(
      path.join(outputDirectory, "projects", "index.html"),
      page("Portfolio", "作品集正文包含 Planning System。"),
    ).catch(async (error) => {
      if (error.code !== "ENOENT") throw error;
      await mkdir(path.join(outputDirectory, "projects"), { recursive: true });
      await writeFile(
        path.join(outputDirectory, "projects", "index.html"),
        page("Portfolio", "作品集正文包含 Planning System。"),
      );
    });
    await writeFile(
      path.join(outputDirectory, "projects", "ai-agent", "index.html"),
      page("AI Agent", "BTIA AI Agent 的介面畫面"),
    );
    await writeFile(manifestPath, JSON.stringify({ entries: manifestEntries }));

    const entries = await writeSearchIndex({ manifestPath, outputDirectory });
    const index = JSON.parse(await readFile(path.join(outputDirectory, "search-index.json"), "utf8"));
    const parsedEntries = parseSearchIndex(index);
    const matches = searchStaticIndex(parsedEntries, "指定中文短句");

    assert.equal(entries.length, 3);
    assert.equal(matches.length, 1);
    assert.equal(matches[0].url, "/2026/01/01/chinese/");
    assert.ok(entries.some((entry) => entry.url === "/projects/"));
    assert.ok(entries.some((entry) => entry.url === "/projects/ai-agent/"));
    assert.equal(entries.some((entry) => entry.type === "draft"), false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("索引缺少公開靜態頁時以具體網址失敗", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "spectra-search-index-missing-"));
  const outputDirectory = path.join(root, "public");

  try {
    await mkdir(path.join(outputDirectory, "projects"), { recursive: true });
    await assert.rejects(
      createSearchIndexEntries({
        manifestEntries: [{
          kind: "article",
          published: true,
          targetUrl: "/missing/",
        }],
        outputDirectory,
      }),
      /搜尋索引找不到靜態頁面：\/missing\//,
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("查無結果不回傳舊搜尋資料", () => {
  const entries = parseSearchIndex({
    version: 1,
    entries: [{ title: "Vue", type: "article", url: "/vue/", body: "Composition API" }],
  });

  assert.deepEqual(searchStaticIndex(entries, "不存在"), []);
  assert.deepEqual(searchStaticIndex(entries, "   "), []);
});
