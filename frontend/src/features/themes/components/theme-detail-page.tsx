"use client";

import { isAxiosError } from "axios";
import { useEffect, useState } from "react";

import { useBreadcrumbLabel } from "@/components/layout/breadcrumb-context";
import { PageShell } from "@/components/ui/page-shell";
import { ThemeDetail } from "@/features/themes/components/theme-detail";
import { ThemeDetailErrorState } from "@/features/themes/components/theme-detail-error-state";
import { ThemeDetailSkeleton } from "@/features/themes/components/theme-detail-skeleton";
import { ThemeNotFoundState } from "@/features/themes/components/theme-not-found-state";
import { ThemeQuotes } from "@/features/themes/components/theme-quotes";
import { useTheme } from "@/features/themes/hooks/use-theme";
import { useThemeQuotes } from "@/features/themes/hooks/use-theme-quotes";

const QUOTES_PAGE_SIZE = 10;

type ThemeDetailPageProps = {
  slug: string;
};

export function ThemeDetailPage({ slug }: ThemeDetailPageProps) {
  const themeQuery = useTheme(slug);
  const [quotesPage, setQuotesPage] = useState(1);
  const quotesQuery = useThemeQuotes(
    { slug, page: quotesPage, size: QUOTES_PAGE_SIZE },
    themeQuery.isSuccess,
  );
  const { setCurrentLabel } = useBreadcrumbLabel();

  useEffect(() => {
    if (!themeQuery.data) {
      setCurrentLabel(undefined);
      return;
    }

    setCurrentLabel(themeQuery.data.name);

    return () => setCurrentLabel(undefined);
  }, [themeQuery.data, setCurrentLabel]);

  if (themeQuery.isLoading) {
    return (
      <PageShell>
        <ThemeDetailSkeleton />
      </PageShell>
    );
  }

  if (themeQuery.isError) {
    if (isAxiosError(themeQuery.error) && themeQuery.error.response?.status === 404) {
      return (
        <PageShell>
          <ThemeNotFoundState />
        </PageShell>
      );
    }

    return (
      <PageShell>
        <ThemeDetailErrorState onRetry={() => themeQuery.refetch()} />
      </PageShell>
    );
  }

  if (!themeQuery.data) {
    return (
      <PageShell>
        <ThemeDetailSkeleton />
      </PageShell>
    );
  }

  return (
    <PageShell className="space-y-12">
      <ThemeDetail theme={themeQuery.data} />
      <div className="mx-auto max-w-3xl">
        <ThemeQuotes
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
