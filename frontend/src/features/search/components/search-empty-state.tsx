import { Search } from "lucide-react";

import { Chip } from "@/components/ui/chip";
import { EmptyState } from "@/components/ui/empty-state";

type SearchEmptyStateProps = {
  query?: string;
  recentSearches?: string[];
  onSelectRecentSearch?: (value: string) => void;
};

export function SearchEmptyState({
  query,
  recentSearches = [],
  onSelectRecentSearch,
}: SearchEmptyStateProps) {
  return (
    <EmptyState
      title={query ? "No results found" : "Begin with a word"}
      description={
        query
          ? "Try a different author, theme, or phrase."
          : "Search for a quote, author, theme, or philosophical thread."
      }
      icon={
        <Search className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
      }
    >
      {!query && recentSearches.length > 0 ? (
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Recent searches
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onSelectRecentSearch?.(term)}
                className="transition-colors hover:border-primary/50"
              >
                <Chip variant="outlined">{term}</Chip>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </EmptyState>
  );
}
