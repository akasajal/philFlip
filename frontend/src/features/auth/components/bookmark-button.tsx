"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks/use-auth";

type BookmarkButtonProps = {
  quoteId: number;
};

export function BookmarkButton({ quoteId }: BookmarkButtonProps) {
  const { state, toggleBookmark, isBookmarked } = useAuth();
  const bookmarked = isBookmarked(quoteId);

  if (state.status === "loading") {
    return null;
  }

  if (state.status === "unauthenticated") {
    return (
      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
      >
        <Bookmark className="size-4" aria-hidden="true" />
        Save quote
      </Link>
    );
  }

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={() => toggleBookmark(quoteId)}
      aria-label={bookmarked ? "Remove from bookmarks" : "Save to bookmarks"}
      aria-pressed={bookmarked}
    >
      {bookmarked ? (
        <BookmarkCheck className="size-4" aria-hidden="true" />
      ) : (
        <Bookmark className="size-4" aria-hidden="true" />
      )}
      {bookmarked ? "Saved" : "Save quote"}
    </Button>
  );
}
