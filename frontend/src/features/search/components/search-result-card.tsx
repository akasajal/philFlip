import Link from "next/link";

import type {
  AuthorSearchResult,
  QuoteSearchResult,
  ThemeSearchResult,
} from "@/features/search/api/search-api";
import { HighlightedText } from "@/features/search/utils/highlighted-text";

type SearchResultCardProps =
  | {
      type: "quote";
      item: QuoteSearchResult;
      query: string;
    }
  | {
      type: "author";
      item: AuthorSearchResult;
      query: string;
    }
  | {
      type: "theme";
      item: ThemeSearchResult;
      query: string;
    };

export function SearchResultCard({ item, type, query }: SearchResultCardProps) {
  if (type === "quote") {
    return (
      <Link
        href={`/quotes/${item.slug}`}
        className="block rounded-md border border-border bg-background p-5 transition-colors hover:border-primary/50"
      >
        <p className="text-lg leading-8 text-foreground">
          &ldquo;<HighlightedText text={item.text} query={query} />&rdquo;
        </p>
        <p className="mt-3 text-sm font-medium text-muted-foreground">
          {item.author.name}
        </p>
      </Link>
    );
  }

  return (
    <article className="rounded-md border border-border bg-background p-5">
      <p className="text-lg font-medium text-foreground">
        <HighlightedText text={item.name} query={query} />
      </p>
      <p className="mt-2 text-sm text-muted-foreground">Full page coming soon</p>
    </article>
  );
}
