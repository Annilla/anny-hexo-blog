<script setup lang="ts">
import type { SearchEntry, SearchResult } from "~/utils/static-search.mjs";
import {
  parseSearchIndex,
  searchStaticIndex,
} from "~/utils/static-search.mjs";

type LoadState = "loading" | "ready" | "error";

const route = useRoute();
const router = useRouter();
const initialQuery = Array.isArray(route.query.q)
  ? route.query.q[0] ?? ""
  : route.query.q ?? "";
const query = ref(String(initialQuery));
const entries = shallowRef<SearchEntry[]>([]);
const results = shallowRef<SearchResult[]>([]);
const loadState = ref<LoadState>("loading");
const loadError = ref("");
const hasSearched = ref(false);
const submittedQuery = ref("");
let activeRequest: AbortController | null = null;

function updateResults() {
  submittedQuery.value = query.value.trim();
  hasSearched.value = submittedQuery.value.length > 0;
  results.value = hasSearched.value
    ? searchStaticIndex(entries.value, submittedQuery.value)
    : [];
}

async function loadIndex() {
  activeRequest?.abort();
  const controller = new AbortController();
  activeRequest = controller;
  loadState.value = "loading";
  loadError.value = "";

  try {
    const response = await fetch("/search-index.json", {
      headers: { accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`搜尋索引載入失敗（HTTP ${response.status}）。`);
    }

    entries.value = parseSearchIndex(await response.json());
    loadState.value = "ready";
    if (query.value.trim()) updateResults();
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") return;
    loadState.value = "error";
    loadError.value = error instanceof Error
      ? error.message
      : "搜尋索引載入失敗。";
  } finally {
    if (activeRequest === controller) activeRequest = null;
  }
}

function submitSearch() {
  query.value = query.value.trim();
  void router.replace({
    path: "/search/",
    query: query.value ? { q: query.value } : {},
  });
  if (loadState.value === "ready") updateResults();
}

onMounted(loadIndex);
onUnmounted(() => activeRequest?.abort());

useSeoMeta({
  title: "Search - Anny Chang",
  description: "搜尋 Anny Chang 的公開文章與作品。",
});
</script>

<template>
  <main id="main-content" class="search-page">
    <header class="search-heading">
      <p class="section-eyebrow">FIND SOMETHING</p>
      <h1>Search</h1>
    </header>

    <section role="search" aria-labelledby="search-form-title">
      <form
        action="/search/"
        method="get"
        class="search-form"
        :aria-busy="loadState === 'loading'"
        @submit.prevent="submitSearch"
      >
        <h2 id="search-form-title">搜尋公開文章與作品</h2>
        <label for="search-query">關鍵字</label>
        <div class="search-control">
          <input
            id="search-query"
            v-model="query"
            type="search"
            name="q"
            autocomplete="off"
            autocapitalize="none"
            autocorrect="off"
            spellcheck="false"
            enterkeyhint="search"
          >
          <button type="submit">搜尋</button>
        </div>
      </form>
    </section>

    <p v-if="loadState === 'loading'" class="search-state" role="status">
      搜尋索引載入中…
    </p>
    <div v-else-if="loadState === 'error'" class="search-error" role="alert">
      <p>{{ loadError }}</p>
      <button type="button" @click="loadIndex">重新載入索引</button>
    </div>
    <template v-else>
      <p
        v-if="hasSearched"
        id="search-status"
        class="search-state"
        role="status"
        aria-live="polite"
      >
        找到 {{ results.length }} 筆「{{ submittedQuery }}」的搜尋結果。
      </p>
      <p v-else class="search-state">
        輸入中文、英文或技術關鍵字後搜尋。
      </p>

      <ol
        v-if="results.length > 0"
        class="search-results"
        role="list"
        aria-describedby="search-status"
      >
        <li v-for="result in results" :key="result.url">
          <article>
            <p class="search-result-type">
              {{ result.type === "project" ? "作品" : "文章" }}
            </p>
            <h2>
              <NuxtLink :to="result.url">{{ result.title }}</NuxtLink>
            </h2>
            <p class="search-result-excerpt">{{ result.excerpt }}</p>
          </article>
        </li>
      </ol>
      <p v-else-if="hasSearched" class="search-empty">
        找不到符合「{{ submittedQuery }}」的公開文章或作品。
      </p>
    </template>

    <noscript>
      <p class="search-error">
        搜尋需要啟用 JavaScript；公開文章與作品仍可從 Blog 與 Portfolio 導覽。
      </p>
    </noscript>
  </main>
</template>

<style scoped>
.search-page {
  width: min(100% - 3rem, 58rem);
  flex: 1;
  margin: 0 auto;
  padding: 9rem 0 5rem;
}

.search-heading .section-eyebrow {
  margin: 0 0 0.25rem;
}

.search-heading h1 {
  margin: 0 0 2rem;
  font-family: var(--font-display);
  font-size: 3rem;
  font-style: italic;
  line-height: 1.25;
}

.search-form h2 {
  margin: 0 0 1rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
}

.search-form label {
  display: block;
  margin-bottom: 0.35rem;
  font-weight: 700;
}

.search-control {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem;
}

.search-control input {
  min-width: 0;
  min-height: 3rem;
  padding: 0.65rem 0.85rem;
  border: 2px solid var(--color-ink);
  border-radius: 0;
  background: var(--color-white);
  color: var(--color-ink);
  font: inherit;
  font-size: max(1rem, 1em);
}

.search-control button,
.search-error button {
  min-height: 3rem;
  padding: 0.65rem 1.25rem;
  border: 2px solid var(--color-ink);
  background: var(--color-ink);
  color: var(--color-white);
  font: inherit;
  font-weight: 700;
}

.search-state,
.search-error,
.search-empty {
  margin: 1.5rem 0 0;
  padding: 1rem;
  border: 1px solid rgb(0 17 62 / 18%);
}

.search-error p {
  margin: 0 0 1rem;
}

.search-results {
  margin: 2rem 0 0;
  padding: 0;
  border-top: 1px solid rgb(0 17 62 / 18%);
  list-style: none;
}

.search-results > li {
  padding: 1.5rem 0;
  border-bottom: 1px solid rgb(0 17 62 / 18%);
}

.search-result-type {
  margin: 0 0 0.25rem;
  color: var(--color-rose);
  font-size: 0.8125rem;
  font-weight: 700;
}

.search-results h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  line-height: 1.4;
}

.search-results h2 a {
  color: var(--color-ink);
  text-underline-offset: 0.2em;
}

.search-result-excerpt {
  margin: 0.75rem 0 0;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

@media (max-width: 45rem) {
  .search-page {
    width: calc(100% - 2rem);
    padding: 7rem 0 3rem;
  }

  .search-heading h1 {
    font-size: 2rem;
  }

  .search-control {
    grid-template-columns: 1fr;
  }
}
</style>
