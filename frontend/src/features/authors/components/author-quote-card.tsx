"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Quote as QuoteIcon } from "lucide-react";

import type { AuthorQuote } from "@/features/authors/api/authors-api";

type AuthorQuoteCardProps = {
  quote: AuthorQuote;
};

export function AuthorQuoteCard({ quote }: AuthorQuoteCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(`"${quote.text}"`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard write failures
    }
  }

  return (
    <article className="group relative flex flex-col justify-between rounded-xl border border-border/80 bg-card/60 p-4 sm:p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-md">
      <Link href={`/quotes/${quote.slug}`} className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <QuoteIcon className="size-4 text-primary/60 shrink-0 mt-0.5" />
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md border border-border/80 bg-surface/60 px-2 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            title="Copy quote to clipboard"
          >
            {copied ? (
              <>
                <Check className="size-3 text-emerald-500" />
                <span className="text-emerald-500 font-medium">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <p className="font-serif text-base leading-relaxed text-foreground transition-colors group-hover:text-primary">
          &ldquo;{quote.text}&rdquo;
        </p>
      </Link>
    </article>
  );
}
