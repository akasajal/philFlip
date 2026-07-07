"use client";

import { useQuery } from "@tanstack/react-query";

import { getBookmarkedQuotes } from "@/features/collections/api/collections-api";
import { collectionQueryKeys } from "@/features/collections/api/query-keys";

export function useBookmarkedQuotes(enabled: boolean) {
  return useQuery({
    queryKey: collectionQueryKeys.bookmarks(),
    queryFn: getBookmarkedQuotes,
    enabled,
  });
}
