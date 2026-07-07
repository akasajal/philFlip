"use client";

import { useMemo, useState } from "react";

import { useThemes } from "@/features/themes/hooks/use-themes";
import type { Theme } from "@/features/themes/types/theme";

const PAGE_SIZE = 12;
const DEFAULT_PAGE = 1;

export function useThemeExplorer() {
  const query = useThemes();
  const [filterText, setFilterTextValue] = useState("");
  const [page, setPage] = useState(DEFAULT_PAGE);

  const allThemes = useMemo(() => query.data?.items ?? [], [query.data]);

  const filteredThemes = useMemo(
    () => filterThemes(allThemes, filterText),
    [allThemes, filterText],
  );

  const pageCount = Math.max(Math.ceil(filteredThemes.length / PAGE_SIZE), 1);
  const currentPage = Math.min(page, pageCount);

  const pageThemes = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredThemes.slice(start, start + PAGE_SIZE);
  }, [filteredThemes, currentPage]);

  const pagination = {
    page: currentPage,
    size: PAGE_SIZE,
    total: filteredThemes.length,
    pages: pageCount,
    has_next: currentPage < pageCount,
    has_previous: currentPage > 1,
  };

  function setFilterText(value: string) {
    setFilterTextValue(value);
    setPage(DEFAULT_PAGE);
  }

  return {
    query,
    themes: pageThemes,
    pagination,
    filterText,
    setFilterText,
    setPage,
  };
}

function filterThemes(themes: Theme[], filterText: string) {
  const normalized = filterText.trim().toLowerCase();

  if (normalized.length === 0) {
    return themes;
  }

  return themes.filter(
    (theme) =>
      theme.name.toLowerCase().includes(normalized) ||
      (theme.description?.toLowerCase().includes(normalized) ?? false),
  );
}
