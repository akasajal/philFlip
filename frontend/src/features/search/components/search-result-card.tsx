import Link from "next/link";
import { ArrowRight, BookOpen, Brain, Calendar, Feather, Landmark, Quote as QuoteIcon, Sparkles, User } from "lucide-react";

import type {
  AuthorSearchResult,
  BookSearchResult,
  EventSearchResult,
  IdeaSearchResult,
  QuoteSearchResult,
  StorySearchResult,
  ThemeSearchResult,
} from "@/features/search/api/search-api";
import { HighlightedText } from "@/features/search/utils/highlighted-text";
import { formatHistoricalYear } from "@/lib/format-year";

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
    }
  | {
      type: "book";
      item: BookSearchResult;
      query: string;
    }
  | {
      type: "idea";
      item: IdeaSearchResult;
      query: string;
    }
  | {
      type: "story";
      item: StorySearchResult;
      query: string;
    }
  | {
      type: "event";
      item: EventSearchResult;
      query: string;
    };

export function SearchResultCard({ item, type, query }: SearchResultCardProps) {
  if (type === "quote") {
    return (
      <Link
        href={`/quotes/${item.slug}`}
        className="group block rounded-2xl border border-border/80 bg-card/60 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-md"
      >
        <div className="flex items-start gap-3">
          <QuoteIcon className="size-4 text-primary/60 shrink-0 mt-1" />
          <div className="flex-1 space-y-2">
            <blockquote className="font-serif text-base sm:text-lg leading-relaxed text-foreground transition-colors group-hover:text-primary">
              &ldquo;<HighlightedText text={item.text} query={query} />&rdquo;
            </blockquote>
            <p className="font-serif text-xs font-semibold text-muted-foreground">
              — {item.author.name}
            </p>
          </div>
        </div>
      </Link>
    );
  }

  if (type === "author") {
    return (
      <Link
        href={`/authors/${item.slug}`}
        className="group flex items-center justify-between rounded-2xl border border-border/80 bg-card/60 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-md"
      >
        <div className="flex items-center gap-3.5">
          <div className="flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <User className="size-4" />
          </div>
          <div>
            <p className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
              <HighlightedText text={item.name} query={query} />
            </p>
            <p className="text-xs text-muted-foreground">Philosopher / Author Dossier</p>
          </div>
        </div>
        <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
      </Link>
    );
  }

  if (type === "theme") {
    return (
      <Link
        href={`/themes/${item.slug}`}
        className="group flex items-center justify-between rounded-2xl border border-border/80 bg-card/60 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-md"
      >
        <div className="flex items-center gap-3.5">
          <div className="flex size-10 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10 text-teal-600 dark:text-teal-400">
            <Sparkles className="size-4" />
          </div>
          <div>
            <p className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
              <HighlightedText text={item.name} query={query} />
            </p>
            <p className="text-xs text-muted-foreground">Philosophical Branch & Thread</p>
          </div>
        </div>
        <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
      </Link>
    );
  }

  if (type === "book") {
    return (
      <Link
        href={`/books/${item.slug}`}
        className="group block rounded-2xl border border-border/80 bg-card/60 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-md"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="flex size-10 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
              <BookOpen className="size-4" />
            </div>
            <div className="space-y-1">
              <p className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                <HighlightedText text={item.title} query={query} />
              </p>
              {item.summary && (
                <p className="line-clamp-2 text-xs text-muted-foreground">
                  {item.summary}
                </p>
              )}
            </div>
          </div>
          {item.published_year != null && (
            <span className="font-mono text-xs text-primary font-medium shrink-0">
              {formatHistoricalYear(item.published_year)}
            </span>
          )}
        </div>
      </Link>
    );
  }

  if (type === "idea") {
    return (
      <Link
        href={`/ideas/${item.slug}`}
        className="group block rounded-2xl border border-border/80 bg-card/60 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-md"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex size-10 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
            <Brain className="size-4" />
          </div>
          <div className="space-y-1">
            <p className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
              <HighlightedText text={item.title} query={query} />
            </p>
            {item.description && (
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {item.description}
              </p>
            )}
          </div>
        </div>
      </Link>
    );
  }

  if (type === "story") {
    return (
      <Link
        href={`/stories/${item.slug}`}
        className="group block rounded-2xl border border-border/80 bg-card/60 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-md"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex size-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
            <Feather className="size-4" />
          </div>
          <div className="space-y-1">
            <p className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
              <HighlightedText text={item.title} query={query} />
            </p>
            {item.summary && (
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {item.summary}
              </p>
            )}
          </div>
        </div>
      </Link>
    );
  }

  // Event
  return (
    <Link
      href={`/events/${item.slug}`}
      className="group block rounded-2xl border border-border/80 bg-card/60 p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-card hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <div className="flex size-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400 shrink-0">
            <Landmark className="size-4" />
          </div>
          <div className="space-y-1">
            <p className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
              <HighlightedText text={item.title} query={query} />
            </p>
            {item.description && (
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {item.description}
              </p>
            )}
          </div>
        </div>
        {item.year_display && (
          <span className="font-mono text-xs text-primary font-medium shrink-0 flex items-center gap-1">
            <Calendar className="size-3" />
            <span>{item.year_display}</span>
          </span>
        )}
      </div>
    </Link>
  );
}
