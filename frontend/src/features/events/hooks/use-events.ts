"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getEvent, getEvents } from "@/features/events/api/events-api";
import { eventsQueryKeys } from "@/features/events/api/query-keys";

const PAGE_SIZE = 12;

export function useEvents(page: number) {
  return useQuery({
    queryKey: eventsQueryKeys.list(page, PAGE_SIZE),
    queryFn: () => getEvents({ page, size: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
}

export function useTimelineEvents() {
  return useQuery({
    queryKey: eventsQueryKeys.list(1, 100),
    queryFn: () => getEvents({ page: 1, size: 100 }),
    placeholderData: keepPreviousData,
  });
}

export function useEvent(slug: string) {
  return useQuery({
    queryKey: eventsQueryKeys.detail(slug),
    queryFn: () => getEvent(slug),
  });
}
