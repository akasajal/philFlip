"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getIdea, getIdeas } from "@/features/ideas/api/ideas-api";
import { ideasQueryKeys } from "@/features/ideas/api/query-keys";

const DEFAULT_SIZE = 100;

export function useIdeas(page: number = 1, size: number = DEFAULT_SIZE) {
  return useQuery({
    queryKey: ideasQueryKeys.list(page, size),
    queryFn: () => getIdeas({ page, size }),
    placeholderData: keepPreviousData,
  });
}

export function useIdea(slug: string) {
  return useQuery({
    queryKey: ideasQueryKeys.detail(slug),
    queryFn: () => getIdea(slug),
  });
}
