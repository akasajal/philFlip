import { QuoteListSkeleton } from "@/features/quotes/components/quote-list-skeleton";
import { RelatedQuoteCard } from "@/features/quotes/components/related-quote-card";
import type { Quote } from "@/features/quotes/types/quote";

type RelatedQuotesProps = {
  quotes: Quote[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function RelatedQuotes({
  quotes,
  isLoading,
  isError,
  onRetry,
}: RelatedQuotesProps) {
  return (
    <section className="mx-auto max-w-3xl space-y-5 border-t border-border pt-10">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-normal">Related quotes</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          Follow nearby thoughts through shared authors, sources, and themes.
        </p>
      </div>

      {isLoading ? <QuoteListSkeleton /> : null}

      {isError ? (
        <button
          type="button"
          className="text-sm font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onRetry}
        >
          Related quotes could not be loaded. Try again.
        </button>
      ) : null}

      {!isLoading && !isError && quotes.length === 0 ? (
        <p className="rounded-md border border-border bg-background p-5 text-sm text-muted-foreground">
          No related quotes have been connected yet.
        </p>
      ) : null}

      {!isLoading && !isError && quotes.length > 0 ? (
        <div className="grid gap-3">
          {quotes.map((quote) => (
            <RelatedQuoteCard key={quote.slug} quote={quote} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
