import type {
  AuthorSearchResult,
  QuoteSearchResult,
  ThemeSearchResult,
} from "@/features/search/api/search-api";
import { SearchResultCard } from "@/features/search/components/search-result-card";

type SearchResultSectionProps =
  | {
      title: string;
      type: "quote";
      items: QuoteSearchResult[];
      query: string;
    }
  | {
      title: string;
      type: "author";
      items: AuthorSearchResult[];
      query: string;
    }
  | {
      title: string;
      type: "theme";
      items: ThemeSearchResult[];
      query: string;
    };

export function SearchResultSection(props: SearchResultSectionProps) {
  if (props.items.length === 0) {
    return null;
  }

  const { title, query } = props;

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {title}
      </h2>
      <div className="grid gap-3">
        {props.type === "quote"
          ? props.items.map((item) => (
              <SearchResultCard
                key={`quote-${item.slug}`}
                item={item}
                type="quote"
                query={query}
              />
            ))
          : props.type === "author"
            ? props.items.map((item) => (
                <SearchResultCard
                  key={`author-${item.slug}`}
                  item={item}
                  type="author"
                  query={query}
                />
              ))
            : props.items.map((item) => (
                <SearchResultCard
                  key={`theme-${item.slug}`}
                  item={item}
                  type="theme"
                  query={query}
                />
              ))}
      </div>
    </section>
  );
}
