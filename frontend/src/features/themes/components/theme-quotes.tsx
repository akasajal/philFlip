import { ThemePagination } from "@/features/themes/components/theme-pagination";
import { ThemeQuoteCard } from "@/features/themes/components/theme-quote-card";
import type { ThemeQuote } from "@/features/themes/api/themes-api";
import type { PaginationMeta } from "@/types/api";

type ThemeQuotesProps = {
  quotes: ThemeQuote[];
  pagination: PaginationMeta | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onPageChange: (page: number) => void;
};

export function ThemeQuotes({
  quotes,
  pagination,
  isLoading,
  isError,
  onRetry,
  onPageChange,
}: ThemeQuotesProps) {
  return (
    <section className="space-y-5 border-t border-border pt-10">
      <h2 className="text-2xl font-semibold tracking-normal">Quotes</h2>

      {isLoading ? (
        <div className="grid gap-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-20 animate-pulse rounded-md border border-border bg-background"
            />
          ))}
        </div>
      ) : null}

      {isError ? (
        <button
          type="button"
          className="text-sm font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onRetry}
        >
          Quotes could not be loaded. Try again.
        </button>
      ) : null}

      {!isLoading && !isError && quotes.length === 0 ? (
        <p className="rounded-md border border-border bg-background p-5 text-sm text-muted-foreground">
          No quotes have been connected to this theme yet.
        </p>
      ) : null}

      {!isLoading && !isError && quotes.length > 0 ? (
        <div className="space-y-5">
          <div className="grid gap-3">
            {quotes.map((quote) => (
              <ThemeQuoteCard key={quote.slug} quote={quote} />
            ))}
          </div>
          {pagination ? (
            <ThemePagination
              pagination={pagination}
              onPageChange={onPageChange}
              itemLabel="quotes"
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
