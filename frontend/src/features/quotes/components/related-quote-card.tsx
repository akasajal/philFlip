import Link from "next/link";

import type { Quote } from "@/features/quotes/types/quote";

type RelatedQuoteCardProps = {
  quote: Quote;
};

export function RelatedQuoteCard({ quote }: RelatedQuoteCardProps) {
  return (
    <Link
      href={`/quotes/${quote.slug}`}
      className="block rounded-md border border-border bg-background p-4 transition-colors hover:border-primary/50"
    >
      <p className="text-base leading-7 text-foreground">&ldquo;{quote.text}&rdquo;</p>
      <p className="mt-3 text-sm font-medium text-muted-foreground">
        {quote.author.name}
      </p>
    </Link>
  );
}
