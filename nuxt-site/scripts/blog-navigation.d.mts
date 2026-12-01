export interface BlogArticle {
  contentPath: string;
  title: string;
  url: string;
  date: string;
  categories: string[];
  tags: string[];
}

export interface BlogGroup {
  articleUrls: string[];
  count: number;
  name: string;
  slug: string;
  url: string;
}

export interface BlogNavigation {
  articles: BlogArticle[];
  pageSize: number;
  categories: BlogGroup[];
  tags: BlogGroup[];
  archives: BlogGroup[];
}

export interface BlogListingPage {
  articles: BlogArticle[];
  baseUrl: string;
  kind: "blog" | "category" | "tag" | "archive";
  label: string;
  page: number;
  pageCount: number;
  total: number;
}

export function parseBlogArticle(
  markdown: string,
  options: { contentPath: string; url: string },
): BlogArticle;

export function sortBlogArticles(articles: BlogArticle[]): BlogArticle[];

export function taxonomySlug(value: string): string;

export function createBlogNavigation(
  articles: BlogArticle[],
  options?: { pageSize?: number },
): BlogNavigation;

export function listingPageUrl(baseUrl: string, page: number): string;

export function parseBlogListingRoute(
  pathname: string,
  kind: "blog" | "category" | "tag" | "archive",
): { page: number; slug?: string } | null;

export function getBlogListingPage(
  navigation: BlogNavigation,
  options: {
    kind: "blog" | "category" | "tag" | "archive";
    page?: number | string;
    slug?: string;
  },
): BlogListingPage | null;

export function buildBlogPrerenderRoutes(navigation: BlogNavigation): string[];
