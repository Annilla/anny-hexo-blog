function dateTimestamp(value) {
  if (value instanceof Date) return value.getTime();
  if (value && typeof value.toDate === "function") return value.toDate().getTime();
  if (value === null || value === undefined || value === "") return Number.NaN;
  return Date.parse(String(value));
}

export function toNuxtContentPath(contentPath) {
  const normalizedPath = typeof contentPath === "string"
    ? contentPath.replaceAll("\\", "/")
    : "";
  const match = normalizedPath.match(/^content\/(.+)\.md$/i);

  if (!match) {
    throw new Error(`無法由匯入檔建立 Nuxt 內容路徑：${contentPath ?? "(missing)"}`);
  }

  const segments = match[1].split("/");
  if (segments.some((segment) => !segment || segment === "." || segment === "..")) {
    throw new Error(`Nuxt 內容路徑包含無效區段：${contentPath}`);
  }

  return `/${match[1].toLowerCase()}`;
}

export function toNuxtContentRoute(contentPath) {
  return `${toNuxtContentPath(contentPath)}/`;
}

export function resolveArticleTargetUrl({
  contentPath,
  generationDate = new Date(),
  legacyUrl,
  publicationDate,
}) {
  const generationTimestamp = dateTimestamp(generationDate);
  if (!Number.isFinite(generationTimestamp)) {
    throw new Error(`無法取得 Nuxt 文章路由產生日期：${generationDate}`);
  }

  const publicationTimestamp = dateTimestamp(publicationDate);
  if (Number.isFinite(publicationTimestamp) && publicationTimestamp > generationTimestamp) {
    return toNuxtContentRoute(contentPath);
  }

  return legacyUrl ?? null;
}
