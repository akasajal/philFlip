"use client";

import { useState } from "react";
import { BookOpen, Brain, Feather, Landmark, MessageSquare, Sparkles, User } from "lucide-react";

import type { SearchResponse } from "@/features/search/api/search-api";
import { SearchResultSection } from "@/features/search/components/search-result-section";
import { cn } from "@/lib/utils";

type SearchCategory = "all" | "quote" | "author" | "book" | "idea" | "story" | "event" | "theme";

type SearchResultsProps = {
  query: string;
  results: SearchResponse;
  resultCount: number;
};

export function SearchResults({ query, results, resultCount }: SearchResultsProps) {
  const [activeTab, setActiveTab] = useState<SearchCategory>("all");

  const categories = [
    { id: "all", label: "All Results", count: resultCount, Icon: Sparkles },
    { id: "quote", label: "Quotes", count: results.quotes?.length ?? 0, Icon: MessageSquare },
    { id: "author", label: "Thinkers", count: results.authors?.length ?? 0, Icon: User },
    { id: "book", label: "Books", count: results.books?.length ?? 0, Icon: BookOpen },
    { id: "idea", label: "Ideas", count: results.ideas?.length ?? 0, Icon: Brain },
    { id: "story", label: "Stories", count: results.stories?.length ?? 0, Icon: Feather },
    { id: "event", label: "Timeline", count: results.events?.length ?? 0, Icon: Landmark },
    { id: "theme", label: "Themes", count: results.themes?.length ?? 0, Icon: Sparkles },
  ].filter((c) => c.id === "all" || c.count > 0);

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-4">
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          Found <strong className="text-foreground">{resultCount}</strong> philosophical results for{" "}
          <span className="font-serif italic text-foreground">&ldquo;{query}&rdquo;</span>
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto [scrollbar-width:none]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id as SearchCategory)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                activeTab === cat.id
                  ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                  : "bg-surface border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              )}
            >
              <cat.Icon className="size-3" />
              <span>{cat.label}</span>
              <span className={cn("text-[10px] rounded-full px-1.5 py-0.2", activeTab === cat.id ? "bg-black/20 text-white" : "bg-muted text-muted-foreground")}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {(activeTab === "all" || activeTab === "author") && (
          <SearchResultSection
            title="Philosophers & Authors"
            items={results.authors ?? []}
            type="author"
            query={query}
          />
        )}

        {(activeTab === "all" || activeTab === "book") && (
          <SearchResultSection
            title="Canonical Books & Treatises"
            items={results.books ?? []}
            type="book"
            query={query}
          />
        )}

        {(activeTab === "all" || activeTab === "idea") && (
          <SearchResultSection
            title="Ideas & Paradoxes"
            items={results.ideas ?? []}
            type="idea"
            query={query}
          />
        )}

        {(activeTab === "all" || activeTab === "story") && (
          <SearchResultSection
            title="Stories & Parables"
            items={results.stories ?? []}
            type="story"
            query={query}
          />
        )}

        {(activeTab === "all" || activeTab === "event") && (
          <SearchResultSection
            title="Historical Timeline Milestones"
            items={results.events ?? []}
            type="event"
            query={query}
          />
        )}

        {(activeTab === "all" || activeTab === "theme") && (
          <SearchResultSection
            title="Philosophical Themes & Branches"
            items={results.themes ?? []}
            type="theme"
            query={query}
          />
        )}

        {(activeTab === "all" || activeTab === "quote") && (
          <SearchResultSection
            title="Quotes & Fragments"
            items={results.quotes ?? []}
            type="quote"
            query={query}
          />
        )}
      </div>
    </section>
  );
}
