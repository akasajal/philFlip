import type { QuoteListParams } from "@/features/quotes/api/quotes-api";

export const quoteQueryKeys = {
  all: ["quotes"] as const,
  lists: () => [...quoteQueryKeys.all, "list"] as const,
  list: (params: QuoteListParams) => [...quoteQueryKeys.lists(), params] as const,
  detail: (slug: string) => [...quoteQueryKeys.all, "detail", slug] as const,
  related: (slug: string) => [...quoteQueryKeys.detail(slug), "related"] as const,
};
