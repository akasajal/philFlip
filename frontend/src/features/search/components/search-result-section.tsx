import type {
  AuthorSearchResult,
  BookSearchResult,
  EventSearchResult,
  IdeaSearchResult,
  QuoteSearchResult,
  StorySearchResult,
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
    }
  | {
      title: string;
      type: "book";
      items: BookSearchResult[];
      query: string;
    }
  | {
      title: string;
      type: "idea";
      items: IdeaSearchResult[];
      query: string;
    }
  | {
      title: string;
      type: "story";
      items: StorySearchResult[];
      query: string;
    }
  | {
      title: string;
      type: "event";
      items: EventSearchResult[];
      query: string;
    };

export function SearchResultSection(props: SearchResultSectionProps) {
  if (props.items.length === 0) {
    return null;
  }

  const { title, query } = props;

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between border-b border-border/40 pb-2">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {title}
        </h2>
        <span className="font-mono text-xs text-muted-foreground/70">
          {props.items.length} {props.items.length === 1 ? "match" : "matches"}
        </span>
      </div>

      <div className="grid gap-3">
        {props.type === "quote" &&
          props.items.map((item) => (
            <SearchResultCard key={`quote-${item.slug}`} item={item} type="quote" query={query} />
          ))}
        {props.type === "author" &&
          props.items.map((item) => (
            <SearchResultCard key={`author-${item.slug}`} item={item} type="author" query={query} />
          ))}
        {props.type === "theme" &&
          props.items.map((item) => (
            <SearchResultCard key={`theme-${item.slug}`} item={item} type="theme" query={query} />
          ))}
        {props.type === "book" &&
          props.items.map((item) => (
            <SearchResultCard key={`book-${item.slug}`} item={item} type="book" query={query} />
          ))}
        {props.type === "idea" &&
          props.items.map((item) => (
            <SearchResultCard key={`idea-${item.slug}`} item={item} type="idea" query={query} />
          ))}
        {props.type === "story" &&
          props.items.map((item) => (
            <SearchResultCard key={`story-${item.slug}`} item={item} type="story" query={query} />
          ))}
        {props.type === "event" &&
          props.items.map((item) => (
            <SearchResultCard key={`event-${item.slug}`} item={item} type="event" query={query} />
          ))}
      </div>
    </section>
  );
}
