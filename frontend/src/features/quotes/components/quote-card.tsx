"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Copy, Quote as QuoteIcon } from "lucide-react";

import { Chip } from "@/components/ui/chip";
import type { Quote } from "@/features/quotes/types/quote";

type QuoteCardProps = {
  quote: Quote;
};

export function QuoteCard({ quote }: QuoteCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(`"${quote.text}" — ${quote.author.name}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard write failures
    }
  }

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card/60 p-5 sm:p-6 shadow-xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-lg hover:shadow-primary/5">
      <div className="space-y-4">
        {/* Header Ribbon with Quote Icon & Copy Button */}
        <div className="flex items-center justify-between gap-3">
          <QuoteIcon className="size-5 text-primary/60 shrink-0" />

          <div className="flex items-center gap-2">
            {quote.is_verified ? (
              <span
                className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400"
                aria-label="Verified authentic quote"
              >
                <CheckCircle2 className="size-3" aria-hidden="true" />
                <span>Verified</span>
              </span>
            ) : null}

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-lg border border-border/80 bg-surface/80 px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              title="Copy quote with attribution"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-500" />
                  <span className="text-emerald-500 font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quote text */}
        <Link href={`/quotes/${quote.slug}`} className="block group-hover:text-primary transition-colors">
          <blockquote className="font-serif text-lg sm:text-xl leading-relaxed text-foreground">
            &ldquo;{quote.text}&rdquo;
          </blockquote>
        </Link>

        {/* Author & Source */}
        <div className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground pt-1 border-t border-border/40">
          <Link
            href={`/authors/${quote.author.slug}`}
            className="font-serif font-bold text-foreground hover:text-primary transition-colors"
          >
            {quote.author.name}
          </Link>
          {quote.source ? (
            <span className="text-xs italic text-muted-foreground/80">
              · {quote.source.title}
            </span>
          ) : null}
        </div>

        {/* Context snippet if available */}
        {quote.context ? (
          <p className="border-l-2 border-primary/30 pl-3.5 text-xs leading-relaxed text-muted-foreground/90 font-sans italic">
            {quote.context}
          </p>
        ) : null}

        {/* Themes */}
        {quote.themes.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {quote.themes.map((theme) => (
              <Link key={theme.slug} href={`/themes/${theme.slug}`}>
                <Chip className="text-[11px] hover:border-primary/50 hover:text-primary transition-colors">
                  {theme.name}
                </Chip>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
