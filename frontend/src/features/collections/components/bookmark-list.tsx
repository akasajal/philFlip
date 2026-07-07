import { BookmarkCard } from "@/features/collections/components/bookmark-card";
import type { BookmarkedQuote } from "@/features/collections/api/collections-api";

type BookmarkListProps = {
  quotes: BookmarkedQuote[];
};

export function BookmarkList({ quotes }: BookmarkListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {quotes.map((quote) => (
        <BookmarkCard key={quote.id} quote={quote} />
      ))}
    </div>
  );
}
