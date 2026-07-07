import type {
  AuthorListParams,
  AuthorQuotesParams,
} from "@/features/authors/api/authors-api";

export const authorQueryKeys = {
  all: ["authors"] as const,
  lists: () => [...authorQueryKeys.all, "list"] as const,
  list: (params: AuthorListParams) => [...authorQueryKeys.lists(), params] as const,
  detail: (slug: string) => [...authorQueryKeys.all, "detail", slug] as const,
  quotes: (params: AuthorQuotesParams) =>
    [...authorQueryKeys.detail(params.slug), "quotes", params] as const,
};
