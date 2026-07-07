"use client";

import { useQuery } from "@tanstack/react-query";

import { getRelatedQuotes } from "@/features/quotes/api/quotes-api";
import { quoteQueryKeys } from "@/features/quotes/api/query-keys";

export function useRelatedQuotes(slug: string, enabled: boolean) {
  return useQuery({
    queryKey: quoteQueryKeys.related(slug),
    queryFn: () => getRelatedQuotes(slug),
    enabled,
  });
}
