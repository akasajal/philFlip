"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { PageShell } from "@/components/ui/page-shell";
import { Lead, PageTitle } from "@/components/ui/typography";
import { SearchEmptyState } from "@/features/search/components/search-empty-state";
import { SearchErrorState } from "@/features/search/components/search-error-state";
import { SearchForm } from "@/features/search/components/search-form";
import { SearchResults } from "@/features/search/components/search-results";
import { SearchSkeleton } from "@/features/search/components/search-skeleton";
import { useRecentSearches } from "@/features/search/hooks/use-recent-searches";
import { useSearchResults } from "@/features/search/hooks/use-search-results";
import { useDebouncedValue } from "@/hooks/use-debounced-value";

const SEARCH_DEBOUNCE_MS = 300;
const SUGGESTION_LIMIT = 5;
const MIN_SUGGESTION_LENGTH = 2;

type SearchPageProps = {
  initialQuery: string;
};

export function SearchPage({ initialQuery }: SearchPageProps) {
  const router = useRouter();
  const [term, setTerm] = useState(initialQuery);
  const debouncedTerm = useDebouncedValue(term.trim(), SEARCH_DEBOUNCE_MS);
  const { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearches } =
    useRecentSearches();

  const query = useSearchResults({
    q: initialQuery.trim(),
  });

  // Reuses the same search hook/endpoint at a smaller limit for the
  // type-ahead dropdown, rather than introducing a second query path.
  const suggestionsQuery = useSearchResults({
    q: debouncedTerm.length >= MIN_SUGGESTION_LENGTH ? debouncedTerm : "",
    limit: SUGGESTION_LIMIT,
  });

  const liveSuggestions = useMemo(() => {
    if (!suggestionsQuery.data) {
      return [];
    }

    const names = [
      ...(suggestionsQuery.data.authors ?? []).map((author) => author.name),
      ...(suggestionsQuery.data.books ?? []).map((book) => book.title),
      ...(suggestionsQuery.data.ideas ?? []).map((idea) => idea.title),
      ...(suggestionsQuery.data.themes ?? []).map((theme) => theme.name),
    ];

    return Array.from(new Set(names)).slice(0, SUGGESTION_LIMIT);
  }, [suggestionsQuery.data]);

  const resultCount = useMemo(() => {
    if (!query.data) {
      return 0;
    }

    return (
      (query.data.quotes?.length ?? 0) +
      (query.data.authors?.length ?? 0) +
      (query.data.themes?.length ?? 0) +
      (query.data.books?.length ?? 0) +
      (query.data.ideas?.length ?? 0) +
      (query.data.stories?.length ?? 0) +
      (query.data.events?.length ?? 0)
    );
  }, [query.data]);

  useEffect(() => {
    if (debouncedTerm === initialQuery.trim()) {
      return;
    }

    updateSearchUrl(debouncedTerm, router.replace);
  }, [debouncedTerm, initialQuery, router.replace]);

  function submitSearch(value: string) {
    const trimmed = value.trim();
    setTerm(trimmed);
    updateSearchUrl(trimmed, router.push);
    addRecentSearch(trimmed);
  }

  return (
    <PageShell className="space-y-8">
      <section className="mx-auto max-w-3xl space-y-3 text-center">
        <PageTitle>Search PhilFlip</PageTitle>
        <Lead className="mx-auto">
          Find quotes, authors, and themes by following words that matter.
        </Lead>
      </section>

      <SearchForm
        value={term}
        onChange={setTerm}
        onSubmit={() => submitSearch(term)}
        onSelectSuggestion={submitSearch}
        recentSearches={recentSearches}
        suggestions={liveSuggestions}
        isSuggestionsLoading={suggestionsQuery.isFetching}
        onClearRecentSearches={clearRecentSearches}
        onRemoveRecentSearch={removeRecentSearch}
      />

      {initialQuery.trim().length === 0 ? (
        <SearchEmptyState
          recentSearches={recentSearches}
          onSelectRecentSearch={submitSearch}
        />
      ) : null}

      {query.isLoading ? <SearchSkeleton /> : null}

      {query.isError ? <SearchErrorState onRetry={() => query.refetch()} /> : null}

      {query.isSuccess && resultCount === 0 ? (
        <SearchEmptyState query={initialQuery} />
      ) : null}

      {query.isSuccess && resultCount > 0 ? (
        <SearchResults
          query={initialQuery}
          results={query.data}
          resultCount={resultCount}
        />
      ) : null}
    </PageShell>
  );
}

function updateSearchUrl(
  query: string,
  navigate: (href: string, options?: { scroll?: boolean }) => void,
) {
  const params = new URLSearchParams();

  if (query.length > 0) {
    params.set("q", query);
  }

  const href = params.size > 0 ? `/search?${params.toString()}` : "/search";
  navigate(href, { scroll: false });
}
