import type { BlogNavigation } from "./blog-navigation.mjs";

export interface MigrationManifestEntry {
  kind: string;
  published: boolean;
  targetUrl: string | null;
  contentPath: string | null;
}

export function loadBlogNavigation(
  entries: MigrationManifestEntry[],
  siteUrl: URL,
): {
  articleRoutes: Array<{ url: string; contentPath: string }>;
  blogNavigation: BlogNavigation;
};
