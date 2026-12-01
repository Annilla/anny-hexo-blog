export const siteUrl = "https://annilla.github.io";

function siteUrlObject(pathname) {
  if (!pathname || !pathname.startsWith("/")) {
    throw new Error(`站點路徑必須以斜線開始：${pathname}`);
  }

  const url = new URL(pathname, `${siteUrl}/`);
  if (url.origin !== siteUrl) {
    throw new Error(`站點路徑不可切換來源：${pathname}`);
  }
  url.search = "";
  url.hash = "";
  return url;
}

export function siteFileUrl(pathname) {
  return siteUrlObject(pathname).toString();
}

export function canonicalSiteUrl(pathname) {
  const url = siteUrlObject(pathname);
  if (url.pathname !== "/" && !url.pathname.endsWith("/")) {
    url.pathname = `${url.pathname}/`;
  }
  return url.toString();
}
