import { z } from "zod";

import { apiClient } from "@/services/api/client";

export const themeSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const themesResponseSchema = z.object({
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

export type ThemeListParams = {
  page: number;
  size: number;
};

export async function getThemes(params: ThemeListParams) {
  const response = await apiClient.get("/themes/", {
    params,
  });

  return themesResponseSchema.parse(response.data);
}

export async function getTheme(slug: string) {
  const response = await apiClient.get(`/themes/${slug}`);

  return themeSchema.parse(response.data);
}

// Deliberately minimal, same reasoning as features/authors/api/authors-api.ts:
// this page only renders a preview card per quote, not the full quote
// detail shape, so it doesn't need the quotes feature's full schema.
const themeQuoteSchema = z.object({
  slug: z.string(),
  text: z.string(),
});

export type ThemeQuote = z.infer<typeof themeQuoteSchema>;

const themeQuotesResponseSchema = z.object({
  items: z.array(themeQuoteSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

export type ThemeQuotesParams = {
  slug: string;
  page: number;
  size: number;
};

export async function getThemeQuotes({ slug, page, size }: ThemeQuotesParams) {
  const response = await apiClient.get("/quotes/", {
    params: { theme: slug, page, size },
  });

  return themeQuotesResponseSchema.parse(response.data);
}
