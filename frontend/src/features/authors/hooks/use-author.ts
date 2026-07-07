"use client";

import { useQuery } from "@tanstack/react-query";

import { getAuthor } from "@/features/authors/api/authors-api";
import { authorQueryKeys } from "@/features/authors/api/query-keys";

export function useAuthor(slug: string) {
  return useQuery({
    queryKey: authorQueryKeys.detail(slug),
    queryFn: () => getAuthor(slug),
  });
}
