import Link from "next/link";

import type { ThemeQuote } from "@/features/themes/api/themes-api";

type ThemeQuoteCardProps = {
  quote: ThemeQuote;
};

export function ThemeQuoteCard({ quote }: ThemeQuoteCardProps) {
  return (
    <Link
      href={`/quotes/${quote.slug}`}
      className="block rounded-md border border-border bg-background p-4 transition-colors hover:border-primary/50"
    >
      <p className="text-base leading-7 text-foreground">&ldquo;{quote.text}&rdquo;</p>
    </Link>
  );
}
