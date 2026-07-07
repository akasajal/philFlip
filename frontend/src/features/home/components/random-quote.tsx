import Link from "next/link";
import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { HomeQuote } from "@/features/home/api/home-api";
import { HomeSectionError } from "@/features/home/components/section-state";
import { QuotePreviewSkeleton } from "@/features/home/components/quote-preview-skeleton";

type RandomQuoteProps = {
  quote: HomeQuote | undefined;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function RandomQuote({
  quote,
  isLoading,
  isError,
  onRetry,
}: RandomQuoteProps) {
  return (
    <section className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-normal">A quote for now</h2>
        <Button type="button" variant="ghost" size="sm" onClick={onRetry}>
          <RefreshCw className="size-4" aria-hidden="true" />
          Refresh
        </Button>
      </div>

      {isLoading ? <QuotePreviewSkeleton /> : null}

      {isError ? <HomeSectionError onRetry={onRetry} /> : null}

      {!isLoading && !isError && !quote ? (
        <p className="rounded-md border border-border bg-background p-5 text-sm text-muted-foreground">
          No quote is available yet.
        </p>
      ) : null}

      {quote ? (
        <Link
          href={`/quotes/${quote.slug}`}
          className="block rounded-md border border-border bg-background p-6 transition-colors hover:border-primary/50"
        >
          <blockquote className="text-2xl leading-10 text-foreground">
            &ldquo;{quote.text}&rdquo;
          </blockquote>
          <p className="mt-5 text-sm font-medium text-muted-foreground">
            {quote.author.name}
          </p>
        </Link>
      ) : null}
    </section>
  );
}
