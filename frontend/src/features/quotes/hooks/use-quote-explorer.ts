"use client";

import { useMemo, useState } from "react";

import type { QuoteFilterValues } from "@/features/quotes/types/quote-filters";
import { useQuotes } from "@/features/quotes/hooks/use-quotes";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_SORT = "-created_at";

const initialFilters: QuoteFilterValues = {
  author: "",
  theme: "",
  language: "",
  verified: "all",
};

export function useQuoteExplorer() {
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [filters, setFilters] = useState<QuoteFilterValues>(initialFilters);
  const [sort, setSortValue] = useState(DEFAULT_SORT);

  const queryParams = useMemo(
    () => ({
      page,
      size: DEFAULT_PAGE_SIZE,
      sort,
      ...(filters.author ? { author: filters.author } : {}),
      ...(filters.theme ? { theme: filters.theme } : {}),
      ...(filters.language ? { language: filters.language } : {}),
      ...(filters.verified === "all" ? {} : { verified: filters.verified === "true" }),
    }),
    [filters, page, sort],
  );

  const query = useQuotes(queryParams);

  function applyFilters(values: QuoteFilterValues) {
    setFilters({
      author: values.author.trim(),
      theme: values.theme.trim(),
      language: values.language.trim(),
      verified: values.verified,
    });
    setPage(DEFAULT_PAGE);
  }

  function resetFilters() {
    setFilters(initialFilters);
    setPage(DEFAULT_PAGE);
  }

  function setSort(sortValue: string) {
    setSortValue(sortValue);
    setPage(DEFAULT_PAGE);
  }

  return {
    page,
    filters,
    sort,
    query,
    setPage,
    setSort,
    applyFilters,
    resetFilters,
  };
}
