import type { BlogNavigation } from "../scripts/blog-navigation.mjs";

declare module "nuxt/schema" {
  interface PublicRuntimeConfig {
    blogNavigation: BlogNavigation;
    siteUrl: string;
  }
}
