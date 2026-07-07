import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { Chip } from "@/components/ui/chip";
import type { Quote } from "@/features/quotes/types/quote";

type QuoteCardProps = {
  quote: Quote;
};

export function QuoteCard({ quote }: QuoteCardProps) {
  return (
    <article className="rounded-md border border-border bg-background shadow-sm transition-colors hover:border-primary/50">
      <Link href={`/quotes/${quote.slug}`} className="block p-5">
        <div className="space-y-4">
          <blockquote className="text-lg leading-8 text-foreground">
            &ldquo;{quote.text}&rdquo;
          </blockquote>

          <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="font-medium text-foreground">
                {quote.author.name}
              </span>
              {quote.source ? <span> · {quote.source.title}</span> : null}
            </p>

            {quote.is_verified ? (
              <span
                className="inline-flex items-center gap-1 text-xs"
                aria-label="Verified quote"
              >
                <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                <span className="text-muted-foreground">Verified</span>
              </span>
            ) : null}
          </div>

          {quote.context ? (
            <p className="break-words border-l-2 border-border pl-4 text-sm leading-6 text-muted-foreground">
              {quote.context}
            </p>
          ) : null}

          {quote.themes.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {quote.themes.map((theme) => (
                <Chip key={theme.slug} className="text-xs">
                  {theme.name}
                </Chip>
              ))}
            </div>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
