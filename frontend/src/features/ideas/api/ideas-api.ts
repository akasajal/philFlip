import { z } from "zod";

import { apiClient } from "@/services/api/client";

export const ideaSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const ideasResponseSchema = z.object({
  items: z.array(ideaSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

export type Idea = z.infer<typeof ideaSchema>;
export type IdeaListParams = { page?: number; size?: number };

export async function getIdeas(params: IdeaListParams = { page: 1, size: 24 }) {
  const queryParams = {
    page: params.page ?? 1,
    size: params.size ?? 24,
  };
  const response = await apiClient.get("/ideas/", { params: queryParams });
  return ideasResponseSchema.parse(response.data);
}

export async function getIdea(slug: string) {
  const response = await apiClient.get(`/ideas/${slug}`);
  return ideaSchema.parse(response.data);
}
