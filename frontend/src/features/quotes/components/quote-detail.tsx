import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { BookmarkButton } from "@/features/auth/components/bookmark-button";
import { QuoteAuthor } from "@/features/quotes/components/quote-author";
import { QuoteSource } from "@/features/quotes/components/quote-source";
import { QuoteThemeList } from "@/features/quotes/components/quote-theme-list";
import type { Quote } from "@/features/quotes/types/quote";

type QuoteDetailProps = {
  quote: Quote;
};

export function QuoteDetail({ quote }: QuoteDetailProps) {
  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Quote
          </p>
          <BookmarkButton quoteId={quote.id} />
        </div>
        <blockquote className="text-3xl font-medium leading-tight tracking-normal text-foreground sm:text-5xl sm:leading-tight">
          &ldquo;{quote.text}&rdquo;
        </blockquote>
      </header>

      <div className="grid gap-6 border-y border-border py-6 sm:grid-cols-2">
        <QuoteAuthor author={quote.author} />
        <QuoteSource source={quote.source} />
      </div>

      <QuoteThemeList themes={quote.themes} />

      {quote.context ? (
        <section className="space-y-3">
          <ReadingSectionTitle>Context</ReadingSectionTitle>
          <ReadingBody>{quote.context}</ReadingBody>
        </section>
      ) : null}

      {quote.interpretation ? (
        <section className="space-y-3">
          <ReadingSectionTitle>Interpretation</ReadingSectionTitle>
          <ReadingBody>{quote.interpretation}</ReadingBody>
        </section>
      ) : null}
    </article>
  );
}
