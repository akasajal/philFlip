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

const searchResponseSchema = z.object({
  query: z.string(),
  quotes: z.array(quoteSearchResultSchema),
  authors: z.array(authorSummarySchema),
  themes: z.array(themeSearchResultSchema),
});

export type SearchResponse = z.infer<typeof searchResponseSchema>;
export type QuoteSearchResult = z.infer<typeof quoteSearchResultSchema>;
export type AuthorSearchResult = z.infer<typeof authorSummarySchema>;
export type ThemeSearchResult = z.infer<typeof themeSearchResultSchema>;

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
