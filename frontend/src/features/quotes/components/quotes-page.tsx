"use client";

import { PageShell } from "@/components/ui/page-shell";
import { Lead, PageTitle } from "@/components/ui/typography";
import { QuoteEmptyState } from "@/features/quotes/components/quote-empty-state";
import { QuoteErrorState } from "@/features/quotes/components/quote-error-state";
import { QuoteFilterBar } from "@/features/quotes/components/quote-filter-bar";
import { QuoteList } from "@/features/quotes/components/quote-list";
import { QuoteListSkeleton } from "@/features/quotes/components/quote-list-skeleton";
import { QuotePagination } from "@/features/quotes/components/quote-pagination";
import { QuoteSortSelect } from "@/features/quotes/components/quote-sort-select";
import { useQuoteExplorer } from "@/features/quotes/hooks/use-quote-explorer";

export function QuotesPage() {
  const {
    page,
    filters,
    sort,
    query,
    setPage,
    setSort,
    applyFilters,
    resetFilters,
  } = useQuoteExplorer();

  const quotes = query.data?.items ?? [];
  const pagination = query.data?.pagination;

  return (
    <PageShell className="space-y-8">
      <section className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <PageTitle>Quotes</PageTitle>
          <Lead>
            Read philosophical fragments with enough context to keep the thought
            alive.
          </Lead>
        </div>
        <QuoteSortSelect value={sort} onChange={setSort} />
      </section>

      <QuoteFilterBar
        filters={filters}
        onApply={applyFilters}
        onReset={resetFilters}
      />

      {query.isLoading ? <QuoteListSkeleton /> : null}

      {query.isError ? <QuoteErrorState onRetry={() => query.refetch()} /> : null}

      {query.isSuccess && quotes.length === 0 ? <QuoteEmptyState /> : null}

      {query.isSuccess && quotes.length > 0 ? (
        <div className="space-y-6">
          <QuoteList quotes={quotes} />
          {pagination ? (
            <QuotePagination pagination={pagination} onPageChange={setPage} />
          ) : null}
        </div>
      ) : null}

      {query.isFetching && !query.isLoading ? (
        <p className="text-sm text-muted-foreground">Refreshing page {page}...</p>
      ) : null}
    </PageShell>
  );
}
