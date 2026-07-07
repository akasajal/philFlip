"use client";

import Link from "next/link";
import { Bookmark, X } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import type { BookmarkedQuote } from "@/features/collections/api/collections-api";
import { collectionQueryKeys } from "@/features/collections/api/query-keys";
import { useAuth } from "@/features/auth/hooks/use-auth";

type BookmarkCardProps = {
  quote: BookmarkedQuote;
};

export function BookmarkCard({ quote }: BookmarkCardProps) {
  const { toggleBookmark } = useAuth();
  const queryClient = useQueryClient();

  async function handleRemove() {
    // Optimistically remove from the cached list before awaiting the API call
    queryClient.setQueryData<BookmarkedQuote[]>(
      collectionQueryKeys.bookmarks(),
      (prev) => prev?.filter((q) => q.id !== quote.id) ?? [],
    );
    await toggleBookmark(quote.id);
  }

  return (
    <article className="group relative rounded-md border border-border bg-background p-5 shadow-sm transition-colors hover:border-primary/50">
      <Link href={`/quotes/${quote.slug}`} className="block space-y-3">
        <p className="text-base leading-7 text-foreground">
          &ldquo;{quote.text}&rdquo;
        </p>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Bookmark className="size-3.5 shrink-0" aria-hidden="true" />
          {quote.author.name}
        </p>
      </Link>

      <button
        type="button"
        onClick={handleRemove}
        aria-label={`Remove "${quote.author.name}" quote from bookmarks`}
        className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </article>
  );
}
