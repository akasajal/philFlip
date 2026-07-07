import { z } from "zod";

import { apiClient } from "@/services/api/client";

// Mirrors QuoteSummary from the backend schema
const bookmarkedQuoteSchema = z.object({
  id: z.number(),
  slug: z.string(),
  text: z.string(),
  author: z.object({
    id: z.number(),
    slug: z.string(),
    name: z.string(),
  }),
});

export type BookmarkedQuote = z.infer<typeof bookmarkedQuoteSchema>;

export async function getBookmarkedQuotes(): Promise<BookmarkedQuote[]> {
  const response = await apiClient.get("/auth/bookmarks/quotes");
  return z.array(bookmarkedQuoteSchema).parse(response.data);
}
