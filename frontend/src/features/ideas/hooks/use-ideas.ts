"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getIdea, getIdeas } from "@/features/ideas/api/ideas-api";
import { ideasQueryKeys } from "@/features/ideas/api/query-keys";

const PAGE_SIZE = 12;

export function useIdeas(page: number) {
  return useQuery({
    queryKey: ideasQueryKeys.list(page, PAGE_SIZE),
    queryFn: () => getIdeas({ page, size: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
}

export function useIdea(slug: string) {
  return useQuery({
    queryKey: ideasQueryKeys.detail(slug),
    queryFn: () => getIdea(slug),
  });
}
