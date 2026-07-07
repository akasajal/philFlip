"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getStories, getStory } from "@/features/stories/api/stories-api";
import { storiesQueryKeys } from "@/features/stories/api/query-keys";

const PAGE_SIZE = 12;

export function useStories(page: number) {
  return useQuery({
    queryKey: storiesQueryKeys.list(page, PAGE_SIZE),
    queryFn: () => getStories({ page, size: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
}

export function useStory(slug: string) {
  return useQuery({
    queryKey: storiesQueryKeys.detail(slug),
    queryFn: () => getStory(slug),
  });
}
