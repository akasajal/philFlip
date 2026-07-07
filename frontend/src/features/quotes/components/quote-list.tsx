import { QuoteCard } from "@/features/quotes/components/quote-card";
import type { Quote } from "@/features/quotes/types/quote";

type QuoteListProps = {
  quotes: Quote[];
};

export function QuoteList({ quotes }: QuoteListProps) {
  return (
    <div className="grid gap-4">
      {quotes.map((quote) => (
        <QuoteCard key={quote.slug} quote={quote} />
      ))}
    </div>
  );
}
