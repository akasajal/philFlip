import { AuthorPagination } from "@/features/authors/components/author-pagination";
import { AuthorQuoteCard } from "@/features/authors/components/author-quote-card";
import type { AuthorQuote } from "@/features/authors/api/authors-api";
import type { PaginationMeta } from "@/types/api";

type AuthorQuotesProps = {
  quotes: AuthorQuote[];
  pagination: PaginationMeta | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onPageChange: (page: number) => void;
};

export function AuthorQuotes({
  quotes,
  pagination,
  isLoading,
  isError,
  onRetry,
  onPageChange,
}: AuthorQuotesProps) {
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
          No quotes have been added for this author yet.
        </p>
      ) : null}

      {!isLoading && !isError && quotes.length > 0 ? (
        <div className="space-y-5">
          <div className="grid gap-3">
            {quotes.map((quote) => (
              <AuthorQuoteCard key={quote.slug} quote={quote} />
            ))}
          </div>
          {pagination ? (
            <AuthorPagination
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
