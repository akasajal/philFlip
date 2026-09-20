"use client";

import { useMemo, useState } from "react";
import { BookMarked, BookOpen, Compass, Search } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { PageShell } from "@/components/ui/page-shell";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Lead, PageTitle } from "@/components/ui/typography";
import { BookCard, type BookEra, getBookEra } from "@/features/books/components/book-card";
import { useBooks } from "@/features/books/hooks/use-books";
import { cn } from "@/lib/utils";

function BooksSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-border/60 bg-surface/50 border-l-[6px] border-l-border p-6 space-y-4"
        >
          <div className="flex justify-between items-center pb-3 border-b border-border/40">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-3 w-16" />
          </div>
          <Skeleton strong className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <div className="pt-4 border-t border-border/40 flex justify-between">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function BooksPage() {
  const [page, setPage] = useState(1);
  const [selectedEra, setSelectedEra] = useState<BookEra>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const query = useBooks(page);
  const items = useMemo(() => query.data?.items ?? [], [query.data?.items]);
  const pagination = query.data?.pagination;

  // Filter in memory by era and search query
  const filteredItems = useMemo(() => {
    return items.filter((book) => {
      if (selectedEra !== "all") {
        const { era } = getBookEra(book);
        if (era !== selectedEra) return false;
      }
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const titleMatch = book.title.toLowerCase().includes(q);
      const summaryMatch = book.summary?.toLowerCase().includes(q) ?? false;
      const yearMatch = (book.published_year?.toString() || "").includes(q);
      return titleMatch || summaryMatch || yearMatch;
    });
  }, [items, selectedEra, searchQuery]);

  return (
    <PageShell className="space-y-8">
      {/* Editorial Header */}
      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          The Philosophical Library
        </p>
        <PageTitle>Books & Canonical Treatises</PageTitle>
        <Lead>
          Masterworks of philosophical literature — dialogues, meditations, aphorisms,
          and foundational treatises that defined epochs of human culture.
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
              placeholder="Search treatises, dialogues, years..."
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
            <BookMarked className="size-4 text-primary" />
            <span>
              Showing <strong className="text-foreground">{filteredItems.length}</strong> of{" "}
              <strong className="text-foreground">{items.length}</strong> books on this page
            </span>
          </div>
        </div>

        {/* Era Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
            <Compass className="size-3.5" /> Era:
          </span>
          {[
            { id: "all", label: "All Volumes" },
            { id: "antiquity", label: "Antiquity (BCE–500)" },
            { id: "medieval", label: "Medieval & Renaissance (500–1600)" },
            { id: "enlightenment", label: "Enlightenment (1600–1800)" },
            { id: "nineteenth", label: "19th Century (1800–1899)" },
            { id: "twentieth", label: "20th Century (1900+)" },
          ].map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedEra(id as BookEra)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                selectedEra === id
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-surface border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              <BookOpen className="size-3" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      {query.isLoading ? (
        <BooksSkeleton />
      ) : query.isError ? (
        <ErrorState title="Could not load philosophical books." onRetry={() => query.refetch()} />
      ) : filteredItems.length === 0 ? (
        <EmptyState
          title="No books match your filters."
          description="Try clearing the search query or selecting another era."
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
            {filteredItems.map((book) => (
              <BookCard key={book.slug} book={book} />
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
