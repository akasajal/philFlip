"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, CheckCircle2, Copy, Quote as QuoteIcon } from "lucide-react";

import { Chip } from "@/components/ui/chip";
import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { BookmarkButton } from "@/features/auth/components/bookmark-button";
import { QuoteAuthor } from "@/features/quotes/components/quote-author";
import { QuoteSource } from "@/features/quotes/components/quote-source";
import type { Quote } from "@/features/quotes/types/quote";

type QuoteDetailProps = {
  quote: Quote;
};

export function QuoteDetail({ quote }: QuoteDetailProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`"${quote.text}" — ${quote.author.name}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard write failures
    }
  }

  return (
    <article className="mx-auto max-w-3xl space-y-10">
      {/* Back navigation */}
      <nav aria-label="Breadcrumb">
        <Link
          href="/quotes"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to quotes directory</span>
        </Link>
      </nav>

      {/* Quote Display Header */}
      <header className="space-y-6 rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 shadow-xs">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Philosophical Fragment
            </span>
            {quote.is_verified ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="size-3" />
                <span>Verified</span>
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              title="Copy quote with attribution"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-500" />
                  <span className="text-emerald-500 font-medium">Copied citation</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copy quote</span>
                </>
              )}
            </button>
            <BookmarkButton quoteId={quote.id} />
          </div>
        </div>

        <blockquote className="font-serif text-2xl font-medium leading-relaxed text-foreground sm:text-4xl sm:leading-snug">
          <QuoteIcon className="inline size-6 text-primary/40 -mt-2 mr-2" />
          &ldquo;{quote.text}&rdquo;
        </blockquote>
      </header>

      {/* Author & Source */}
      <div className="grid gap-6 border-y border-border/80 py-6 sm:grid-cols-2">
        <QuoteAuthor author={quote.author} />
        <QuoteSource source={quote.source} />
      </div>

      {/* Themes */}
      {quote.themes.length > 0 && (
        <div className="space-y-2">
          <ReadingSectionTitle className="text-xs">
            Philosophical Themes & Branches
          </ReadingSectionTitle>
          <div className="flex flex-wrap gap-2">
            {quote.themes.map((theme) => (
              <Link key={theme.slug} href={`/themes/${theme.slug}`}>
                <Chip className="hover:border-primary/50 hover:text-primary transition-colors">
                  {theme.name}
                </Chip>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Context */}
      {quote.context ? (
        <section className="space-y-3 rounded-2xl border border-border/60 bg-surface/50 p-6 sm:p-7">
          <ReadingSectionTitle className="text-base font-serif">
            Historical & Textual Context
          </ReadingSectionTitle>
          <ReadingBody className="leading-relaxed text-foreground/90 font-sans">
            {quote.context}
          </ReadingBody>
        </section>
      ) : null}

      {/* Interpretation */}
      {quote.interpretation ? (
        <section className="space-y-3 rounded-2xl border border-border/60 bg-surface/50 p-6 sm:p-7">
          <ReadingSectionTitle className="text-base font-serif">
            Philosophical Interpretation & Meaning
          </ReadingSectionTitle>
          <ReadingBody className="leading-relaxed text-foreground/90 font-sans">
            {quote.interpretation}
          </ReadingBody>
        </section>
      ) : null}
    </article>
  );
}
