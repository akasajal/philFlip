import { z } from "zod";

import { apiClient } from "@/services/api/client";

const authorSummarySchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
});

const sourceSummarySchema = z.object({
  id: z.number(),
  title: z.string(),
});

const themeSummarySchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
});

export const quoteSchema = z.object({
  id: z.number(),
  slug: z.string(),
  text: z.string(),
  context: z.string().nullable(),
  themes: z.array(themeSummarySchema),
  interpretation: z.string().nullable(),
  language: z.string(),
  is_verified: z.boolean(),
  author: authorSummarySchema,
  source: sourceSummarySchema.nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const quotesResponseSchema = z.object({
  items: z.array(quoteSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

export type QuoteListParams = {
  page: number;
  size: number;
  author?: string;
  theme?: string;
  language?: string;
  verified?: boolean;
  sort?: string;
};

export async function getQuotes(params: QuoteListParams) {
  const response = await apiClient.get("/quotes/", {
    params,
  });

  return quotesResponseSchema.parse(response.data);
}

export async function getQuote(slug: string) {
  const response = await apiClient.get(`/quotes/${slug}`);

  return quoteSchema.parse(response.data);
}

export async function getRelatedQuotes(slug: string) {
  const response = await apiClient.get(`/quotes/${slug}/related`);

  return z.array(quoteSchema).parse(response.data);
}

export async function getRandomQuote() {
  const response = await apiClient.get("/quotes/random");

  return quoteSchema.parse(response.data);
}
