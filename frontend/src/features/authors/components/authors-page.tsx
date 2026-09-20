"use client";

import { useMemo, useState } from "react";
import { Compass, Search, UserCheck, Users } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { PageShell } from "@/components/ui/page-shell";
import { Lead, PageTitle } from "@/components/ui/typography";
import { AuthorCard } from "@/features/authors/components/author-card";
import { AuthorErrorState } from "@/features/authors/components/author-error-state";
import { AuthorListSkeleton } from "@/features/authors/components/author-list-skeleton";
import { AuthorPagination } from "@/features/authors/components/author-pagination";
import { useAuthorExplorer } from "@/features/authors/hooks/use-author-explorer";
import type { Author } from "@/features/authors/types/author";
import { cn } from "@/lib/utils";

type AuthorEra = "all" | "antiquity" | "medieval" | "early-modern" | "nineteenth" | "twentieth";

function getAuthorEra(author: Author): AuthorEra {
  const birth = author.birth_year ?? 0;
  if (birth < 500) return "antiquity";
  if (birth < 1500) return "medieval";
  if (birth < 1800) return "early-modern";
  if (birth < 1900) return "nineteenth";
  return "twentieth";
}

export function AuthorsPage() {
  const { query, setPage } = useAuthorExplorer();
  const [selectedEra, setSelectedEra] = useState<AuthorEra>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const rawAuthors = useMemo(() => query.data?.items ?? [], [query.data?.items]);
  const pagination = query.data?.pagination;

  // Filter in memory
  const authors = useMemo(() => {
    return rawAuthors.filter((author) => {
      if (selectedEra !== "all") {
        if (getAuthorEra(author) !== selectedEra) return false;
      }
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const nameMatch = author.name.toLowerCase().includes(q);
      const placeMatch = author.birth_place?.toLowerCase().includes(q) ?? false;
      const bioMatch = author.biography?.toLowerCase().includes(q) ?? false;
      return nameMatch || placeMatch || bioMatch;
    });
  }, [rawAuthors, selectedEra, searchQuery]);

  return (
    <PageShell className="space-y-8">
      {/* Editorial Header */}
      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Pantheon of Thinkers
        </p>
        <PageTitle>Philosophers & Authors</PageTitle>
        <Lead>
          The minds whose arguments, inquiries, and treatises established the traditions
          of world philosophy — from the Pre-Socratics to modern critical thought.
        </Lead>
      </header>

      {/* Controls Bar: Search & Era Pills */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search thinkers by name, birthplace..."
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
            <Users className="size-4 text-primary" />
            <span>
              Showing <strong className="text-foreground">{authors.length}</strong> of{" "}
              <strong className="text-foreground">{rawAuthors.length}</strong> thinkers on this page
            </span>
          </div>
        </div>

        {/* Era Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
            <Compass className="size-3.5" /> Epoch:
          </span>
          {[
            { id: "all", label: "All Thinkers" },
            { id: "antiquity", label: "Antiquity (BCE–500)" },
            { id: "medieval", label: "Medieval (500–1500)" },
            { id: "early-modern", label: "Early Modern & Enlightenment" },
            { id: "nineteenth", label: "19th Century" },
            { id: "twentieth", label: "20th Century" },
          ].map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedEra(id as AuthorEra)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                selectedEra === id
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-surface border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              <UserCheck className="size-3" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      {query.isLoading ? (
        <AuthorListSkeleton />
      ) : query.isError ? (
        <AuthorErrorState onRetry={() => query.refetch()} />
      ) : authors.length === 0 ? (
        <EmptyState
          title="No philosophers match your filters."
          description="Try clearing the search query or selecting another epoch."
        >
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedEra("all");
            }}
            className="rounded-lg border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground hover:border-primary"
          >
            Reset Filters
          </button>
        </EmptyState>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {authors.map((author) => (
              <AuthorCard key={author.slug} author={author} />
            ))}
          </div>

          {pagination && pagination.pages > 1 && (
            <AuthorPagination pagination={pagination} onPageChange={setPage} />
          )}
        </div>
      )}
    </PageShell>
  );
}
