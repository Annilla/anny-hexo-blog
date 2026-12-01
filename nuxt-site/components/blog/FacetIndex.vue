<script setup lang="ts">
type FacetKind = "category" | "tag" | "archive";

const props = defineProps<{ kind: FacetKind }>();
const navigation = useRuntimeConfig().public.blogNavigation;
const settings = {
  category: { title: "Categories", description: "文章分類", field: "categories" },
  tag: { title: "Tags", description: "文章標籤", field: "tags" },
  archive: { title: "Archives", description: "文章年度彙整", field: "archives" },
} as const;
const setting = settings[props.kind];
const groups = navigation[setting.field];

useSeoMeta({
  title: `${setting.title} - Anny Chang`,
  description: `Anny Chang 的${setting.description}。`,
});
</script>

<template>
  <main id="main-content" class="facet-page">
    <header class="facet-heading">
      <p class="section-eyebrow">FROM THE BLOG</p>
      <h1>{{ setting.title }}</h1>
    </header>

    <nav class="blog-index-navigation" aria-label="文章索引">
      <NuxtLink to="/blog/">全部文章</NuxtLink>
      <NuxtLink to="/categories/">分類</NuxtLink>
      <NuxtLink to="/tags/">標籤</NuxtLink>
      <NuxtLink to="/archives/">彙整</NuxtLink>
      <NuxtLink to="/search/">搜尋</NuxtLink>
    </nav>

    <p v-if="groups.length === 0" class="facet-empty">
      目前沒有{{ setting.description }}。
    </p>
    <ul v-else class="facet-list" role="list" :aria-label="setting.description">
      <li v-for="group in groups" :key="group.slug">
        <NuxtLink :to="group.url">
          <span>{{ group.name }}{{ props.kind === 'archive' ? ' 年' : '' }}</span>
          <small>{{ group.count }} 篇</small>
        </NuxtLink>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.facet-page {
  width: min(100% - 3rem, 58rem);
  flex: 1;
  margin: 0 auto;
  padding: 9rem 0 5rem;
}

.facet-heading .section-eyebrow {
  margin: 0 0 0.25rem;
}

.facet-heading h1 {
  margin: 0 0 2rem;
  font-family: var(--font-display);
  font-size: 3rem;
  font-style: italic;
  line-height: 1.25;
}

.blog-index-navigation {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  margin-bottom: 1.5rem;
}

.blog-index-navigation a {
  color: var(--color-ink);
  text-underline-offset: 0.2em;
}

.facet-empty {
  padding: 1.5rem 0;
  border-top: 1px solid rgb(0 17 62 / 18%);
}

.facet-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.facet-list a {
  display: flex;
  min-height: 4rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border: 1px solid rgb(0 17 62 / 18%);
  color: var(--color-ink);
  text-decoration: none;
}

.facet-list small {
  color: var(--color-rose);
  white-space: nowrap;
}

@media (max-width: 45rem) {
  .facet-page {
    width: calc(100% - 2rem);
    padding: 7rem 0 3rem;
  }

  .facet-heading h1 {
    font-size: 2rem;
  }

  .facet-list {
    grid-template-columns: 1fr;
  }
}
</style>
