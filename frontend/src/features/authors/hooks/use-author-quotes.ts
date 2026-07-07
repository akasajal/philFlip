"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import {
  getAuthorQuotes,
  type AuthorQuotesParams,
} from "@/features/authors/api/authors-api";
import { authorQueryKeys } from "@/features/authors/api/query-keys";

export function useAuthorQuotes(params: AuthorQuotesParams, enabled: boolean) {
  return useQuery({
    queryKey: authorQueryKeys.quotes(params),
    queryFn: () => getAuthorQuotes(params),
    enabled,
    placeholderData: keepPreviousData,
  });
}
