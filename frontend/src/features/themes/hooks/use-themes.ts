"use client";

import { useQuery } from "@tanstack/react-query";

import { getThemes } from "@/features/themes/api/themes-api";
import { themeQueryKeys } from "@/features/themes/api/query-keys";

// Themes are a small, curated taxonomy (unlike quotes or authors), so the
// explorer fetches one page at the backend's maximum size and does
// filtering/pagination over that set in the browser rather than round
// tripping per keystroke or per page.
const CATALOG_PARAMS = { page: 1, size: 100 };

export function useThemes() {
  return useQuery({
    queryKey: themeQueryKeys.list(CATALOG_PARAMS),
    queryFn: () => getThemes(CATALOG_PARAMS),
  });
}
