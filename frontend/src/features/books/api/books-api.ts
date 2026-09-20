import { z } from "zod";

import { apiClient } from "@/services/api/client";

export const bookSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.string(),
  summary: z.string().nullable(),
  published_year: z.number().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const booksResponseSchema = z.object({
  items: z.array(bookSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

export type Book = z.infer<typeof bookSchema>;
export type BookListParams = { page?: number; size?: number; author?: string };

export async function getBooks(params: BookListParams = { page: 1, size: 24 }) {
  const queryParams: Record<string, string | number> = {
    page: params.page ?? 1,
    size: params.size ?? 24,
  };
  if (params.author) {
    queryParams.author = params.author;
  }
  const response = await apiClient.get("/books/", { params: queryParams });
  return booksResponseSchema.parse(response.data);
}

export async function getBook(slug: string) {
  const response = await apiClient.get(`/books/${slug}`);
  return bookSchema.parse(response.data);
}
