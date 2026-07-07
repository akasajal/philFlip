"use client";

import { PageShell } from "@/components/ui/page-shell";
import { Lead, PageTitle } from "@/components/ui/typography";
import { ThemeEmptyState } from "@/features/themes/components/theme-empty-state";
import { ThemeErrorState } from "@/features/themes/components/theme-error-state";
import { ThemeFilterBar } from "@/features/themes/components/theme-filter-bar";
import { ThemeList } from "@/features/themes/components/theme-list";
import { ThemeListSkeleton } from "@/features/themes/components/theme-list-skeleton";
import { ThemePagination } from "@/features/themes/components/theme-pagination";
import { useThemeExplorer } from "@/features/themes/hooks/use-theme-explorer";

export function ThemesPage() {
  const { query, themes, pagination, filterText, setFilterText, setPage } =
    useThemeExplorer();

  return (
    <PageShell className="space-y-8">
      <section className="space-y-3 border-b border-border pb-6">
        <PageTitle>Themes</PageTitle>
        <Lead>
          Recurring ideas that connect quotes and authors across schools of
          thought.
        </Lead>
      </section>

      {query.isSuccess ? (
        <ThemeFilterBar value={filterText} onChange={setFilterText} />
      ) : null}

      {query.isLoading ? <ThemeListSkeleton /> : null}

      {query.isError ? <ThemeErrorState onRetry={() => query.refetch()} /> : null}

      {query.isSuccess && themes.length === 0 ? (
        <ThemeEmptyState filterText={filterText} />
      ) : null}

      {query.isSuccess && themes.length > 0 ? (
        <div className="space-y-6">
          <ThemeList themes={themes} />
          <ThemePagination pagination={pagination} onPageChange={setPage} />
        </div>
      ) : null}
    </PageShell>
  );
}
