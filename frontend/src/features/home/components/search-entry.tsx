"use client";

import Link from "next/link";
import { Search } from "lucide-react";

const SUGGESTED_SEARCHES = ["virtue", "death", "knowledge", "freedom", "time"];

export function SearchEntry() {
  return (
    <section className="mx-auto max-w-3xl space-y-3">
      <Link
        href="/search"
        className="flex items-center gap-3 rounded-md border border-border bg-background px-4 py-3.5 text-muted-foreground shadow-sm transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Open search"
      >
        <Search className="size-4 shrink-0" aria-hidden="true" />
        <span className="text-sm">Search quotes, authors, themes, and ideas…</span>
        <kbd className="ml-auto hidden rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-xs text-muted-foreground sm:block">
          /
        </kbd>
      </Link>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 px-1">
        <span className="text-xs text-muted-foreground">Try:</span>
        {SUGGESTED_SEARCHES.map((term) => (
          <Link
            key={term}
            href={`/search?q=${term}`}
            className="text-xs text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
          >
            {term}
          </Link>
        ))}
      </div>
    </section>
  );
}
