"use client";

import { isAxiosError } from "axios";
import { useEffect, useState } from "react";

import { useBreadcrumbLabel } from "@/components/layout/breadcrumb-context";
import { PageShell } from "@/components/ui/page-shell";
import { AuthorDetail } from "@/features/authors/components/author-detail";
import { AuthorDetailErrorState } from "@/features/authors/components/author-detail-error-state";
import { AuthorDetailSkeleton } from "@/features/authors/components/author-detail-skeleton";
import { AuthorNotFoundState } from "@/features/authors/components/author-not-found-state";
import { AuthorQuotes } from "@/features/authors/components/author-quotes";
import { useAuthor } from "@/features/authors/hooks/use-author";
import { useAuthorQuotes } from "@/features/authors/hooks/use-author-quotes";

const QUOTES_PAGE_SIZE = 10;

type AuthorDetailPageProps = {
  slug: string;
};

export function AuthorDetailPage({ slug }: AuthorDetailPageProps) {
  const authorQuery = useAuthor(slug);
  const [quotesPage, setQuotesPage] = useState(1);
  const quotesQuery = useAuthorQuotes(
    { slug, page: quotesPage, size: QUOTES_PAGE_SIZE },
    authorQuery.isSuccess,
  );
  const { setCurrentLabel } = useBreadcrumbLabel();

  useEffect(() => {
    if (!authorQuery.data) {
      setCurrentLabel(undefined);
      return;
    }

    setCurrentLabel(authorQuery.data.name);

    return () => setCurrentLabel(undefined);
  }, [authorQuery.data, setCurrentLabel]);

  if (authorQuery.isLoading) {
    return (
      <PageShell>
        <AuthorDetailSkeleton />
      </PageShell>
    );
  }

  if (authorQuery.isError) {
    if (isAxiosError(authorQuery.error) && authorQuery.error.response?.status === 404) {
      return (
        <PageShell>
          <AuthorNotFoundState />
        </PageShell>
      );
    }

    return (
      <PageShell>
        <AuthorDetailErrorState onRetry={() => authorQuery.refetch()} />
      </PageShell>
    );
  }

  if (!authorQuery.data) {
    return (
      <PageShell>
        <AuthorDetailSkeleton />
      </PageShell>
    );
  }

  return (
    <PageShell className="space-y-12">
      <AuthorDetail author={authorQuery.data} />
      <div className="mx-auto max-w-3xl">
        <AuthorQuotes
          quotes={quotesQuery.data?.items ?? []}
          pagination={quotesQuery.data?.pagination}
          isLoading={quotesQuery.isLoading}
          isError={quotesQuery.isError}
          onRetry={() => quotesQuery.refetch()}
          onPageChange={setQuotesPage}
        />
      </div>
    </PageShell>
  );
}
