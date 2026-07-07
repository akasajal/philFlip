"use client";

import { PageShell } from "@/components/ui/page-shell";
import { Lead, PageTitle } from "@/components/ui/typography";
import { AuthorEmptyState } from "@/features/authors/components/author-empty-state";
import { AuthorErrorState } from "@/features/authors/components/author-error-state";
import { AuthorList } from "@/features/authors/components/author-list";
import { AuthorListSkeleton } from "@/features/authors/components/author-list-skeleton";
import { AuthorPagination } from "@/features/authors/components/author-pagination";
import { useAuthorExplorer } from "@/features/authors/hooks/use-author-explorer";

export function AuthorsPage() {
  const { page, query, setPage } = useAuthorExplorer();

  const authors = query.data?.items ?? [];
  const pagination = query.data?.pagination;

  return (
    <PageShell className="space-y-8">
      <section className="space-y-3 border-b border-border pb-6">
        <PageTitle>Authors</PageTitle>
        <Lead>
          Philosophers, writers, and thinkers whose words shaped the ideas in
          PhilFlip.
        </Lead>
      </section>

      {query.isLoading ? <AuthorListSkeleton /> : null}

      {query.isError ? <AuthorErrorState onRetry={() => query.refetch()} /> : null}

      {query.isSuccess && authors.length === 0 ? <AuthorEmptyState /> : null}

      {query.isSuccess && authors.length > 0 ? (
        <div className="space-y-6">
          <AuthorList authors={authors} />
          {pagination ? (
            <AuthorPagination pagination={pagination} onPageChange={setPage} />
          ) : null}
        </div>
      ) : null}

      {query.isFetching && !query.isLoading ? (
        <p className="text-sm text-muted-foreground">Refreshing page {page}...</p>
      ) : null}
    </PageShell>
  );
}
