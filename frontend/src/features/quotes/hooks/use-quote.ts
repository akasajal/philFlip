"use client";

import { useQuery } from "@tanstack/react-query";

import { getQuote } from "@/features/quotes/api/quotes-api";
import { quoteQueryKeys } from "@/features/quotes/api/query-keys";

export function useQuote(slug: string) {
  return useQuery({
    queryKey: quoteQueryKeys.detail(slug),
    queryFn: () => getQuote(slug),
  });
}
