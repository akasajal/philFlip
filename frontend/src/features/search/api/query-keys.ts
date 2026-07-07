import type { SearchParams } from "@/features/search/api/search-api";

export const searchQueryKeys = {
  all: ["search"] as const,
  results: (params: SearchParams) =>
    [...searchQueryKeys.all, "results", params] as const,
};
