"use client";

import { useMemo, useState } from "react";
import { BookOpenText, Feather, MessageSquareQuote, ScrollText, Search, Sparkles } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { PageShell } from "@/components/ui/page-shell";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Lead, PageTitle } from "@/components/ui/typography";
import { getStoryTradition, StoryCard, type StoryTradition } from "@/features/stories/components/story-card";
import { useStories } from "@/features/stories/hooks/use-stories";
import { cn } from "@/lib/utils";

function StoriesSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-border/60 bg-surface/50 p-6 space-y-4"
        >
          <div className="flex justify-between items-center pb-3 border-b border-border/40">
            <Skeleton className="h-5 w-28 rounded-full" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton strong className="h-6 w-3/4" />
          <Skeleton className="h-10 w-full rounded-xl" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <div className="pt-4 border-t border-border/40 flex justify-between">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function StoriesPage() {
  const [page, setPage] = useState(1);
  const [selectedTradition, setSelectedTradition] = useState<StoryTradition>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const query = useStories(page);
  const items = useMemo(() => query.data?.items ?? [], [query.data?.items]);
  const pagination = query.data?.pagination;

  // Filter in memory by tradition and search
  const filteredItems = useMemo(() => {
    return items.filter((story) => {
      if (selectedTradition !== "all") {
        const { type } = getStoryTradition(story);
        if (type !== selectedTradition) return false;
      }
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const titleMatch = story.title.toLowerCase().includes(q);
      const summaryMatch = story.summary?.toLowerCase().includes(q) ?? false;
      const contentMatch = story.content?.toLowerCase().includes(q) ?? false;
      return titleMatch || summaryMatch || contentMatch;
    });
  }, [items, selectedTradition, searchQuery]);

  return (
    <PageShell className="space-y-8">
      {/* Editorial Header */}
      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Literary & Historical Anthology
        </p>
        <PageTitle>Stories & Philosophical Parables</PageTitle>
        <Lead>
          Anecdotes of wit, legendary dialogues, and allegorical parables that
          bring the human drama of philosophy to life across the centuries.
        </Lead>
      </header>

      {/* Controls Bar: Search & Tradition Pills */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dialogues, parables, encounters..."
              className="w-full rounded-xl border border-border bg-surface/60 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-background focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ScrollText className="size-4 text-primary" />
            <span>
              Showing <strong className="text-foreground">{filteredItems.length}</strong> of{" "}
              <strong className="text-foreground">{items.length}</strong> stories
            </span>
          </div>
        </div>

        {/* Tradition Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
            <ScrollText className="size-3.5" /> Genre:
          </span>
          {[
            { id: "all", label: "All Narratives", icon: ScrollText },
            { id: "anecdote", label: "Historical Anecdotes", icon: MessageSquareQuote },
            { id: "parable", label: "Parables & Koans", icon: Sparkles },
            { id: "dialogue", label: "Classical Dialogues", icon: Feather },
            { id: "allegory", label: "Allegories", icon: BookOpenText },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedTradition(id as StoryTradition)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                selectedTradition === id
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-surface border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              <Icon className="size-3" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      {query.isLoading ? (
        <StoriesSkeleton />
      ) : query.isError ? (
        <ErrorState title="Could not load philosophical stories." onRetry={() => query.refetch()} />
      ) : filteredItems.length === 0 ? (
        <EmptyState
          title="No stories match your filters."
          description="Try clearing the search query or selecting another genre."
        >
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedTradition("all");
            }}
            className="rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground hover:border-primary"
          >
            Reset Filters
          </button>
        </EmptyState>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((story) => (
              <StoryCard key={story.slug} story={story} />
            ))}
          </div>

          {pagination && pagination.pages > 1 && (
            <Pagination
              pagination={pagination}
              onPageChange={setPage}
            />
          )}
        </div>
      )}
    </PageShell>
  );
}
