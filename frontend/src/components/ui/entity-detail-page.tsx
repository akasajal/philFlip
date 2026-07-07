"use client";

import { isAxiosError } from "axios";
import { useEffect } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { useBreadcrumbLabel } from "@/components/layout/breadcrumb-context";
import { ErrorState } from "@/components/ui/error-state";
import { NotFoundState } from "@/components/ui/not-found-state";
import { PageShell } from "@/components/ui/page-shell";
import { Skeleton } from "@/components/ui/skeleton";

type HasLabel = { title?: string; name?: string };

type EntityDetailPageProps<T extends HasLabel> = {
  query: UseQueryResult<T>;
  listHref: string;
  listLabel: string;
  children: (data: T) => ReactNode;
};

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <div className="space-y-6">
        <Skeleton className="h-4 w-20" />
        <Skeleton strong className="h-12 w-3/4" />
      </div>
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

export function EntityDetailPage<T extends HasLabel>({
  query,
  listHref,
  listLabel,
  children,
}: EntityDetailPageProps<T>) {
  const { setCurrentLabel } = useBreadcrumbLabel();

  useEffect(() => {
    const label = query.data?.title ?? query.data?.name;
    setCurrentLabel(label);
    return () => setCurrentLabel(undefined);
  }, [query.data, setCurrentLabel]);

  if (query.isLoading) {
    return (
      <PageShell>
        <DetailSkeleton />
      </PageShell>
    );
  }

  if (query.isError) {
    if (isAxiosError(query.error) && query.error.response?.status === 404) {
      return (
        <PageShell>
          <NotFoundState
            title={`${listLabel.replace(/s$/i, "")} not found`}
            backHref={listHref}
            backLabel={`Back to ${listLabel.toLowerCase()}`}
          />
        </PageShell>
      );
    }
    return (
      <PageShell>
        <ErrorState
          title="Could not be loaded"
          titleAs="h1"
          className="mx-auto max-w-xl"
          onRetry={() => query.refetch()}
        />
      </PageShell>
    );
  }

  if (!query.data) {
    return (
      <PageShell>
        <DetailSkeleton />
      </PageShell>
    );
  }

  return <PageShell className="space-y-12">{children(query.data)}</PageShell>;
}
