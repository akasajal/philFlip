"use client";

import { useMemo, useState } from "react";
import { Brain, Compass, HelpCircle, Layers, Search, Sparkles } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { PageShell } from "@/components/ui/page-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { Lead, PageTitle } from "@/components/ui/typography";
import { getIdeaCategory, IdeaCard, type IdeaCategory } from "@/features/ideas/components/idea-card";
import { useIdeas } from "@/features/ideas/hooks/use-ideas";
import { cn } from "@/lib/utils";

type FilterCategory = "all" | IdeaCategory;

function IdeasSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-border/60 bg-surface/50 overflow-hidden space-y-4"
        >
          <div className="h-10 bg-surface-strong/50 px-5 py-3 flex items-center justify-between">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-3 w-8" />
          </div>
          <div className="p-6 space-y-3">
            <Skeleton strong className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          <div className="border-t border-border/40 px-6 py-4">
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function IdeasPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const query = useIdeas(1, 100);
  const items = useMemo(() => query.data?.items ?? [], [query.data?.items]);

  // Compute live counts per category across all items
  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      all: items.length,
      "thought-experiment": 0,
      paradox: 0,
      principle: 0,
      concept: 0,
    };
    for (const idea of items) {
      const cat = getIdeaCategory(idea);
      counts[cat.type]++;
    }
    return counts;
  }, [items]);

  // Filter items in memory by category and search
  const filteredItems = useMemo(() => {
    return items.filter((idea) => {
      if (selectedCategory !== "all") {
        const cat = getIdeaCategory(idea);
        if (cat.type !== selectedCategory) return false;
      }
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const titleMatch = idea.title.toLowerCase().includes(q);
      const descMatch = idea.description?.toLowerCase().includes(q) ?? false;
      return titleMatch || descMatch;
    });
  }, [items, selectedCategory, searchQuery]);

  return (
    <PageShell className="space-y-8">
      {/* Editorial Header */}
      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Philosophical Constructs
        </p>
        <PageTitle>Ideas & Thought Experiments</PageTitle>
        <Lead>
          Conceptual paradoxes, moral dilemmas, and foundational theories that
          challenge our understanding of reality, consciousness, and truth.
        </Lead>
      </header>

      {/* Controls Bar: Search & Category Pills */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts, paradoxes, dilemmas..."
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

          <div className="text-xs text-muted-foreground">
            Showing <strong className="text-foreground">{filteredItems.length}</strong> of{" "}
            <strong className="text-foreground">{items.length}</strong> philosophical concepts
          </div>
        </div>

        {/* Category Pills with Live Counts */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
            <Layers className="size-3.5" /> Filter:
          </span>
          {[
            { id: "all", label: "All Concepts", icon: Sparkles },
            { id: "thought-experiment", label: "Thought Experiments", icon: Brain },
            { id: "paradox", label: "Paradoxes & Dilemmas", icon: HelpCircle },
            { id: "principle", label: "Principles & Methods", icon: Compass },
            { id: "concept", label: "Core Concepts", icon: Layers },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedCategory(id as FilterCategory)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                selectedCategory === id
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-surface border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              <Icon className="size-3" />
              <span>{label}</span>
              <span className="ml-1 opacity-70">({categoryCounts[id as FilterCategory]})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      {query.isLoading ? (
        <IdeasSkeleton />
      ) : query.isError ? (
        <ErrorState title="Could not load philosophical ideas." onRetry={() => query.refetch()} />
      ) : filteredItems.length === 0 ? (
        <EmptyState
          title="No ideas match your filters."
          description="Try clearing the search query or selecting another category."
        >
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground hover:border-primary"
          >
            Reset Filters
          </button>
        </EmptyState>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((idea) => (
            <IdeaCard key={idea.slug} idea={idea} />
          ))}
        </div>
      )}
    </PageShell>
  );
}
