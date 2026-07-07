"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getQuotes, type QuoteListParams } from "@/features/quotes/api/quotes-api";
import { quoteQueryKeys } from "@/features/quotes/api/query-keys";

export function useQuotes(params: QuoteListParams) {
  return useQuery({
    queryKey: quoteQueryKeys.list(params),
    queryFn: () => getQuotes(params),
    placeholderData: keepPreviousData,
  });
}
