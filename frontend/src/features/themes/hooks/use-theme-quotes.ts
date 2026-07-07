"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import {
  getThemeQuotes,
  type ThemeQuotesParams,
} from "@/features/themes/api/themes-api";
import { themeQueryKeys } from "@/features/themes/api/query-keys";

export function useThemeQuotes(params: ThemeQuotesParams, enabled: boolean) {
  return useQuery({
    queryKey: themeQueryKeys.quotes(params),
    queryFn: () => getThemeQuotes(params),
    enabled,
    placeholderData: keepPreviousData,
  });
}
