"use client";

import Link from "next/link";
import type { UseQueryResult } from "@tanstack/react-query";

import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Pagination } from "@/components/ui/pagination";
import { PageShell } from "@/components/ui/page-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { Lead, PageTitle } from "@/components/ui/typography";
import type { PaginationMeta } from "@/types/api";

type EntityListItem = {
  slug: string;
  title?: string;
  name?: string;
  description?: string | null;
  summary?: string | null;
};

type EntityListData = {
  items: EntityListItem[];
  pagination: PaginationMeta;
};

type EntityListPageProps = {
  pageTitle: string;
  lead: string;
  entityLabel: string;
  basePath: string;
  query: UseQueryResult<EntityListData>;
  onPageChange: (page: number) => void;
};

function EntityCard({
  item,
  basePath,
}: {
  item: EntityListItem;
  basePath: string;
}) {
  const label = item.title ?? item.name ?? "";
  const blurb = item.description ?? item.summary ?? null;

  return (
    <article className="rounded-md border border-border bg-background shadow-sm transition-colors hover:border-primary/50">
      <Link href={`${basePath}/${item.slug}`} className="block p-5 space-y-2">
        <h2 className="text-lg font-medium text-foreground">{label}</h2>
        {blurb ? (
          <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
            {blurb}
          </p>
        ) : null}
      </Link>
    </article>
  );
}

function EntityListSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="rounded-md border border-border bg-background p-5 shadow-sm"
        >
          <div className="space-y-3">
            <Skeleton strong className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EntityListPage({
  pageTitle,
  lead,
  entityLabel,
  basePath,
  query,
  onPageChange,
}: EntityListPageProps) {
  const items = query.data?.items ?? [];
  const pagination = query.data?.pagination;

  return (
    <PageShell className="space-y-8">
      <section className="space-y-3 border-b border-border pb-6">
        <PageTitle>{pageTitle}</PageTitle>
        <Lead>{lead}</Lead>
      </section>

      {query.isLoading ? <EntityListSkeleton /> : null}

      {query.isError ? (
        <ErrorState
          title={`${pageTitle} could not be loaded`}
          onRetry={() => query.refetch()}
        />
      ) : null}

      {query.isSuccess && items.length === 0 ? (
        <EmptyState
          title={`No ${entityLabel} found`}
          description="Check back once more entries have been added."
        />
      ) : null}

      {query.isSuccess && items.length > 0 ? (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <EntityCard key={item.slug} item={item} basePath={basePath} />
            ))}
          </div>
          {pagination ? (
            <Pagination
              pagination={pagination}
              onPageChange={onPageChange}
              itemLabel={entityLabel}
            />
          ) : null}
        </div>
      ) : null}
    </PageShell>
  );
}
