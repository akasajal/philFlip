import { z } from "zod";

import {
  getQuotes,
  getRandomQuote,
  quoteSchema,
} from "@/features/quotes/api/quotes-api";
import { apiClient } from "@/services/api/client";

const themeSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

const themesResponseSchema = z.object({
  items: z.array(themeSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

const authorSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  birth_year: z.number().nullable(),
  death_year: z.number().nullable(),
  birth_place: z.string().nullable(),
  biography: z.string().nullable(),
  image: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

const authorsResponseSchema = z.object({
  items: z.array(authorSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

export type Theme = z.infer<typeof themeSchema>;
export type HomeAuthor = z.infer<typeof authorSchema>;
export type HomeQuote = z.infer<typeof quoteSchema>;

export async function getHomeRandomQuote() {
  return getRandomQuote();
}

export async function getHomeLatestQuotes() {
  const response = await getQuotes({
    page: 1,
    size: 3,
    sort: "-created_at",
  });

  return response.items;
}

export async function getHomeFeaturedThemes() {
  const response = await apiClient.get("/themes/", {
    params: { page: 1, size: 6 },
  });

  return themesResponseSchema.parse(response.data).items;
}

export async function getHomeFeaturedAuthors() {
  const response = await apiClient.get("/authors/", {
    params: { page: 1, size: 6 },
  });

  return authorsResponseSchema.parse(response.data).items;
}
