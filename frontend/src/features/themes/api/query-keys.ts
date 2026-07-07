import type {
  ThemeListParams,
  ThemeQuotesParams,
} from "@/features/themes/api/themes-api";

export const themeQueryKeys = {
  all: ["themes"] as const,
  lists: () => [...themeQueryKeys.all, "list"] as const,
  list: (params: ThemeListParams) => [...themeQueryKeys.lists(), params] as const,
  detail: (slug: string) => [...themeQueryKeys.all, "detail", slug] as const,
  quotes: (params: ThemeQuotesParams) =>
    [...themeQueryKeys.detail(params.slug), "quotes", params] as const,
};
