"use client";

import { useMemo, useState } from "react";
import { Compass, Heart, Landmark, Layers, Lightbulb, Scale, Search } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { PageShell } from "@/components/ui/page-shell";
import { Lead, PageTitle } from "@/components/ui/typography";
import { getThemeBranch, ThemeCard, type ThemeBranch } from "@/features/themes/components/theme-card";
import { ThemeErrorState } from "@/features/themes/components/theme-error-state";
import { ThemeListSkeleton } from "@/features/themes/components/theme-list-skeleton";
import { ThemePagination } from "@/features/themes/components/theme-pagination";
import { useThemeExplorer } from "@/features/themes/hooks/use-theme-explorer";
import { cn } from "@/lib/utils";

export function ThemesPage() {
  const { query, themes: rawThemes, pagination, setPage } = useThemeExplorer();
  const [selectedBranch, setSelectedBranch] = useState<ThemeBranch>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter in memory by branch and search
  const filteredThemes = useMemo(() => {
    return rawThemes.filter((theme) => {
      if (selectedBranch !== "all") {
        const { branch } = getThemeBranch(theme);
        if (branch !== selectedBranch) return false;
      }
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const nameMatch = theme.name.toLowerCase().includes(q);
      const descMatch = theme.description?.toLowerCase().includes(q) ?? false;
      return nameMatch || descMatch;
    });
  }, [rawThemes, selectedBranch, searchQuery]);

  return (
    <PageShell className="space-y-8">
      {/* Editorial Header */}
      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Conceptual Constellations
        </p>
        <PageTitle>Philosophical Themes</PageTitle>
        <Lead>
          Recurring questions, archetypes, and inquiries that connect quotes,
          thinkers, and schools across millennia of human reflection.
        </Lead>
      </header>

      {/* Controls Bar: Search & Branch Pills */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search themes, inquiries, concepts..."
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
            <Layers className="size-4 text-primary" />
            <span>
              Showing <strong className="text-foreground">{filteredThemes.length}</strong> of{" "}
              <strong className="text-foreground">{rawThemes.length}</strong> themes on this page
            </span>
          </div>
        </div>

        {/* Branch Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
            <Compass className="size-3.5" /> Branch:
          </span>
          {[
            { id: "all", label: "All Themes", icon: Layers },
            { id: "ethics", label: "Ethics & Good Life", icon: Scale },
            { id: "epistemology", label: "Epistemology & Reason", icon: Lightbulb },
            { id: "metaphysics", label: "Metaphysics & Reality", icon: Compass },
            { id: "human-condition", label: "Human Condition", icon: Heart },
            { id: "politics", label: "Politics & Society", icon: Landmark },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedBranch(id as ThemeBranch)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                selectedBranch === id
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
        <ThemeListSkeleton />
      ) : query.isError ? (
        <ThemeErrorState onRetry={() => query.refetch()} />
      ) : filteredThemes.length === 0 ? (
        <EmptyState
          title="No themes match your filters."
          description="Try clearing the search query or selecting another philosophical branch."
        >
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedBranch("all");
            }}
            className="rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground hover:border-primary"
          >
            Reset Filters
          </button>
        </EmptyState>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredThemes.map((theme) => (
              <ThemeCard key={theme.slug} theme={theme} />
            ))}
          </div>

          <ThemePagination pagination={pagination} onPageChange={setPage} />
        </div>
      )}
    </PageShell>
  );
}
