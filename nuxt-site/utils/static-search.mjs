function normalizeSearchText(value) {
  return String(value)
    .normalize("NFKC")
    .toLocaleLowerCase("zh-Hant")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseSearchIndex(value) {
  if (
    !value
    || value.version !== 1
    || !Array.isArray(value.entries)
  ) {
    throw new Error("搜尋索引格式無效。");
  }

  for (const entry of value.entries) {
    if (
      typeof entry.url !== "string"
      || typeof entry.title !== "string"
      || typeof entry.type !== "string"
      || typeof entry.body !== "string"
    ) {
      throw new Error("搜尋索引包含無效項目。");
    }
  }

  return value.entries;
}

export function searchStaticIndex(entries, query) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];

  return entries.flatMap((entry) => {
    const title = normalizeSearchText(entry.title);
    const body = normalizeSearchText(entry.body);
    const titleIndex = title.indexOf(normalizedQuery);
    const bodyIndex = body.indexOf(normalizedQuery);
    if (titleIndex < 0 && bodyIndex < 0) return [];

    const originalBody = entry.body.replace(/\s+/g, " ").trim();
    const sourceIndex = bodyIndex >= 0 ? bodyIndex : 0;
    const excerptStart = Math.max(0, sourceIndex - 48);
    const excerptEnd = Math.min(originalBody.length, sourceIndex + normalizedQuery.length + 96);
    return [{
      ...entry,
      excerpt: originalBody.slice(excerptStart, excerptEnd),
    }];
  }).sort((left, right) =>
    normalizeSearchText(left.title).includes(normalizedQuery) === normalizeSearchText(right.title).includes(normalizedQuery)
      ? left.title.localeCompare(right.title, "zh-Hant")
      : normalizeSearchText(left.title).includes(normalizedQuery)
        ? -1
        : 1);
}
