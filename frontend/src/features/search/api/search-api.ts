import { z } from "zod";

import { apiClient } from "@/services/api/client";

const authorSummarySchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
});

const quoteSearchResultSchema = z.object({
  id: z.number(),
  slug: z.string(),
  text: z.string(),
  author: authorSummarySchema,
});

const themeSearchResultSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
});

const bookSearchResultSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  summary: z.string().nullable().optional(),
  published_year: z.number().nullable().optional(),
});

const ideaSearchResultSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  description: z.string().nullable().optional(),
});

const storySearchResultSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  summary: z.string().nullable().optional(),
  content: z.string().nullable().optional(),
});

const eventSearchResultSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  description: z.string().nullable().optional(),
  year_display: z.string().optional(),
  era: z.string().optional(),
});

const searchResponseSchema = z.object({
  query: z.string(),
  quotes: z.array(quoteSearchResultSchema).default([]),
  authors: z.array(authorSummarySchema).default([]),
  themes: z.array(themeSearchResultSchema).default([]),
  books: z.array(bookSearchResultSchema).default([]),
  ideas: z.array(ideaSearchResultSchema).default([]),
  stories: z.array(storySearchResultSchema).default([]),
  events: z.array(eventSearchResultSchema).default([]),
});

export type SearchResponse = z.infer<typeof searchResponseSchema>;
export type QuoteSearchResult = z.infer<typeof quoteSearchResultSchema>;
export type AuthorSearchResult = z.infer<typeof authorSummarySchema>;
export type ThemeSearchResult = z.infer<typeof themeSearchResultSchema>;
export type BookSearchResult = z.infer<typeof bookSearchResultSchema>;
export type IdeaSearchResult = z.infer<typeof ideaSearchResultSchema>;
export type StorySearchResult = z.infer<typeof storySearchResultSchema>;
export type EventSearchResult = z.infer<typeof eventSearchResultSchema>;

export type SearchParams = {
  q: string;
  limit?: number;
};

export async function searchPhilFlip({ q, limit = 12 }: SearchParams) {
  const response = await apiClient.get("/search/", {
    params: {
      q,
      limit,
    },
  });

  return searchResponseSchema.parse(response.data);
}
