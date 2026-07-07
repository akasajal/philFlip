"use client";

import { useQuery } from "@tanstack/react-query";

import { getTheme } from "@/features/themes/api/themes-api";
import { themeQueryKeys } from "@/features/themes/api/query-keys";

export function useTheme(slug: string) {
  return useQuery({
    queryKey: themeQueryKeys.detail(slug),
    queryFn: () => getTheme(slug),
  });
}
