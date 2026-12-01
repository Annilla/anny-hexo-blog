export interface SearchEntry {
  url: string;
  title: string;
  type: string;
  body: string;
}

export interface SearchResult extends SearchEntry {
  excerpt: string;
}

export function parseSearchIndex(value: unknown): SearchEntry[];

export function searchStaticIndex(
  entries: SearchEntry[],
  query: string,
): SearchResult[];
