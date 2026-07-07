import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Chip } from "@/components/ui/chip";
import type { HomeQuote } from "@/features/home/api/home-api";
import {
  HomeSectionEmpty,
  HomeSectionError,
} from "@/features/home/components/section-state";
import { QuotePreviewSkeleton } from "@/features/home/components/quote-preview-skeleton";

type LatestQuotesProps = {
  quotes: HomeQuote[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function LatestQuotes({
  quotes,
  isLoading,
  isError,
  onRetry,
}: LatestQuotesProps) {
  return (
    <section className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-normal">
            Recently added
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Newly added fragments from the collection.
          </p>
        </div>
        <Link
          href="/quotes?sort=-created_at"
          className="shrink-0 text-sm font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
        >
          See all
          <ArrowRight className="ml-1 inline size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <QuotePreviewSkeleton key={index} />
          ))}
        </div>
      ) : null}

      {isError ? <HomeSectionError onRetry={onRetry} /> : null}

      {!isLoading && !isError && quotes.length === 0 ? (
        <HomeSectionEmpty />
      ) : null}

      {!isLoading && !isError && quotes.length > 0 ? (
        <div className="grid gap-4">
          {quotes.map((quote) => (
            <Link
              key={quote.slug}
              href={`/quotes/${quote.slug}`}
              className="block rounded-md border border-border bg-background p-5 transition-colors hover:border-primary/50"
            >
              <p className="text-lg leading-8 text-foreground">
                &ldquo;{quote.text}&rdquo;
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground">
                  {quote.author.name}
                </span>
                {quote.themes.length > 0 ? (
                  <>
                    <span className="text-muted-foreground/40" aria-hidden="true">·</span>
                    {quote.themes.slice(0, 2).map((theme) => (
                      <Chip key={theme.slug} className="text-xs">
                        {theme.name}
                      </Chip>
                    ))}
                  </>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
}
