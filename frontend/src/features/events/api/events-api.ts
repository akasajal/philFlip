import { z } from "zod";

import { apiClient } from "@/services/api/client";

export const eventSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  event_date: z.string().nullable(),
  description: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const eventsResponseSchema = z.object({
  items: z.array(eventSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

// Named HistoricalEvent to avoid collision with the global DOM Event type
export type HistoricalEvent = z.infer<typeof eventSchema>;
export type EventListParams = { page: number; size: number };

export async function getEvents(params: EventListParams) {
  const response = await apiClient.get("/events/", { params });
  return eventsResponseSchema.parse(response.data);
}

export async function getEvent(slug: string) {
  const response = await apiClient.get(`/events/${slug}`);
  return eventSchema.parse(response.data);
}
