import type { SearchResponse } from "@/features/search/api/search-api";
import { SearchResultSection } from "@/features/search/components/search-result-section";

type SearchResultsProps = {
  query: string;
  results: SearchResponse;
  resultCount: number;
};

export function SearchResults({ query, results, resultCount }: SearchResultsProps) {
  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
        {resultCount} results for{" "}
        <span className="text-foreground">&ldquo;{query}&rdquo;</span>
      </p>

      <SearchResultSection
        title="Quotes"
        items={results.quotes}
        type="quote"
        query={query}
      />
      <SearchResultSection
        title="Authors"
        items={results.authors}
        type="author"
        query={query}
      />
      <SearchResultSection
        title="Themes"
        items={results.themes}
        type="theme"
        query={query}
      />
    </section>
  );
}
