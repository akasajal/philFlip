"use client";

import { useQuery } from "@tanstack/react-query";

import { searchPhilFlip, type SearchParams } from "@/features/search/api/search-api";
import { searchQueryKeys } from "@/features/search/api/query-keys";

export function useSearchResults(params: SearchParams) {
  return useQuery({
    queryKey: searchQueryKeys.results(params),
    queryFn: () => searchPhilFlip(params),
    enabled: params.q.trim().length > 0,
  });
}
