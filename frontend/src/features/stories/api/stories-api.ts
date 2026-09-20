import { z } from "zod";

import { apiClient } from "@/services/api/client";

export const storySchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  summary: z.string().nullable(),
  content: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const storiesResponseSchema = z.object({
  items: z.array(storySchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

export type Story = z.infer<typeof storySchema>;
export type StoryListParams = { page?: number; size?: number };

export async function getStories(params: StoryListParams = { page: 1, size: 50 }) {
  const queryParams = {
    page: params.page ?? 1,
    size: params.size ?? 50,
  };
  const response = await apiClient.get("/stories/", { params: queryParams });
  return storiesResponseSchema.parse(response.data);
}

export async function getStory(slug: string) {
  const response = await apiClient.get(`/stories/${slug}`);
  return storySchema.parse(response.data);
}
