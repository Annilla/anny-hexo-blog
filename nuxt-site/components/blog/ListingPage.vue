<script setup lang="ts">
import {
  getBlogListingPage,
  listingPageUrl,
  parseBlogListingRoute,
  taxonomySlug,
} from "~/scripts/blog-navigation.mjs";

type ListingKind = "blog" | "category" | "tag" | "archive";

const props = defineProps<{ kind: ListingKind }>();
const route = useRoute();
const navigation = useRuntimeConfig().public.blogNavigation;

const listingRoute = parseBlogListingRoute(route.path, props.kind);
if (!listingRoute) {
  throw createError({ statusCode: 404, statusMessage: "找不到此文章列表" });
}

const listing = getBlogListingPage(navigation, {
  kind: props.kind,
  page: listingRoute.page,
  slug: listingRoute.slug,
});

if (!listing) {
  throw createError({ statusCode: 404, statusMessage: "找不到此文章列表" });
}

const title = computed(() => {
  const labels = {
    blog: "Blog",
    category: `分類：${listing.label}`,
    tag: `標籤：${listing.label}`,
    archive: `彙整：${listing.label}`,
  };
  return `${labels[props.kind]}${listing.page > 1 ? ` - 第 ${listing.page} 頁` : ""}`;
});
const pagination = computed(() =>
  Array.from({ length: listing.pageCount }, (_, index) => {
    const currentPage = index + 1;
    return {
      page: currentPage,
      url: listingPageUrl(listing.baseUrl, currentPage),
    };
  }));

useSeoMeta({
  title: computed(() => `${title.value} - Anny Chang`),
  description: computed(() => `Anny Chang 的${title.value}文章列表。`),
});
</script>

<template>
  <main id="main-content" class="blog-page">
    <header class="blog-heading">
      <p class="section-eyebrow">FROM THE BLOG</p>
      <h1>{{ title }}</h1>
      <p>{{ listing.total }} 篇文章</p>
    </header>

    <nav class="blog-index-navigation" aria-label="文章索引">
      <NuxtLink to="/blog/">全部文章</NuxtLink>
      <NuxtLink to="/categories/">分類</NuxtLink>
      <NuxtLink to="/tags/">標籤</NuxtLink>
      <NuxtLink to="/archives/">彙整</NuxtLink>
      <NuxtLink to="/search/">搜尋</NuxtLink>
    </nav>

    <p v-if="listing.articles.length === 0" class="blog-empty">
      目前沒有符合的已發布文章。
    </p>
    <ol v-else class="article-list" role="list" aria-label="文章">
      <li v-for="article in listing.articles" :key="article.url">
        <time :datetime="article.date.replaceAll('/', '-')">
          {{ article.date.replaceAll('/', '.') }}
        </time>
        <div class="article-summary">
          <h2>
            <NuxtLink :to="article.url">{{ article.title }}</NuxtLink>
          </h2>
          <ul
            v-if="article.categories.length || article.tags.length"
            class="article-taxonomy"
            role="list"
            aria-label="文章分類與標籤"
          >
            <li v-for="category in article.categories" :key="`category-${category}`">
              <NuxtLink :to="`/categories/${taxonomySlug(category)}/`">
                {{ category }}
              </NuxtLink>
            </li>
            <li v-for="tag in article.tags" :key="`tag-${tag}`">
              <NuxtLink :to="`/tags/${taxonomySlug(tag)}/`">
                #{{ tag }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </li>
    </ol>

    <nav
      v-if="listing.pageCount > 1"
      class="blog-pagination"
      aria-label="文章頁碼"
    >
      <ul role="list">
        <li v-for="item in pagination" :key="item.page">
          <span v-if="item.page === listing.page" aria-current="page">
            第 {{ item.page }} 頁
          </span>
          <NuxtLink v-else :to="item.url">
            第 {{ item.page }} 頁
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </main>
</template>

<style scoped>
.blog-page {
  width: min(100% - 3rem, 58rem);
  flex: 1;
  margin: 0 auto;
  padding: 9rem 0 5rem;
}

.blog-heading {
  margin-bottom: 2rem;
}

.blog-heading .section-eyebrow {
  margin: 0 0 0.25rem;
}

.blog-heading h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 3rem;
  font-style: italic;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.blog-heading > p:last-child {
  margin: 0.5rem 0 0;
  color: var(--color-rose);
}

.blog-index-navigation {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  margin-bottom: 1.5rem;
}

.blog-index-navigation a,
.article-taxonomy a {
  color: var(--color-ink);
  text-underline-offset: 0.2em;
}

.article-list {
  margin: 0;
  padding: 0;
  border-top: 1px solid rgb(0 17 62 / 18%);
  list-style: none;
}

.article-list > li {
  display: grid;
  grid-template-columns: 9rem minmax(0, 1fr);
  align-items: baseline;
  gap: 1rem;
  padding: 1.25rem 0;
  border-bottom: 1px solid rgb(0 17 62 / 18%);
}

.article-list time {
  color: var(--color-rose);
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 700;
}

.article-summary h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-style: italic;
  line-height: 1.4;
}

.article-summary h2 a {
  color: var(--color-ink);
  text-decoration-color: var(--color-pink-dark);
  text-underline-offset: 0.2em;
}

.article-taxonomy {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.9rem;
  margin: 0.65rem 0 0;
  padding: 0;
  color: var(--color-rose);
  font-size: 0.8125rem;
  list-style: none;
}

.blog-empty {
  padding: 1.5rem 0;
  border-top: 1px solid rgb(0 17 62 / 18%);
}

.blog-pagination {
  margin-top: 2rem;
}

.blog-pagination ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.blog-pagination a,
.blog-pagination span {
  display: inline-flex;
  min-width: 2.75rem;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 0.75rem;
  border: 1px solid rgb(0 17 62 / 28%);
}

.blog-pagination a {
  color: var(--color-ink);
}

.blog-pagination span {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: var(--color-white);
}

@media (max-width: 45rem) {
  .blog-page {
    width: calc(100% - 2rem);
    padding: 7rem 0 3rem;
  }

  .blog-heading h1 {
    font-size: 2rem;
  }

  .article-list > li {
    grid-template-columns: 1fr;
    gap: 0.35rem;
    padding: 1rem 0;
  }

  .article-summary h2 {
    font-size: 1rem;
  }
}
</style>
