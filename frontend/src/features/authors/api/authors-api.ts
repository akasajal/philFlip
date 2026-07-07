import { z } from "zod";

import { apiClient } from "@/services/api/client";

export const authorSchema = z.object({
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

export const authorsResponseSchema = z.object({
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

export type AuthorListParams = {
  page: number;
  size: number;
};

export async function getAuthors(params: AuthorListParams) {
  const response = await apiClient.get("/authors/", {
    params,
  });

  return authorsResponseSchema.parse(response.data);
}

export async function getAuthor(slug: string) {
  const response = await apiClient.get(`/authors/${slug}`);

  return authorSchema.parse(response.data);
}

// A deliberately minimal shape: the author page only needs enough of each
// quote to render a preview card and link to its detail page. Pulling in
// the full quote feature's schema here would couple this feature to
// quotes internals it doesn't need.
const authorQuoteSchema = z.object({
  slug: z.string(),
  text: z.string(),
});

export type AuthorQuote = z.infer<typeof authorQuoteSchema>;

const authorQuotesResponseSchema = z.object({
  items: z.array(authorQuoteSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

export type AuthorQuotesParams = {
  slug: string;
  page: number;
  size: number;
};

export async function getAuthorQuotes({ slug, page, size }: AuthorQuotesParams) {
  const response = await apiClient.get("/quotes/", {
    params: { author: slug, page, size },
  });

  return authorQuotesResponseSchema.parse(response.data);
}
