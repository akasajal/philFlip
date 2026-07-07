"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getAuthors, type AuthorListParams } from "@/features/authors/api/authors-api";
import { authorQueryKeys } from "@/features/authors/api/query-keys";

export function useAuthors(params: AuthorListParams) {
  return useQuery({
    queryKey: authorQueryKeys.list(params),
    queryFn: () => getAuthors(params),
    placeholderData: keepPreviousData,
  });
}
