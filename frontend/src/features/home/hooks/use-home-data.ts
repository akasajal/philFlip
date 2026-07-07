"use client";

import { useQuery } from "@tanstack/react-query";

import {
  getHomeFeaturedAuthors,
  getHomeFeaturedThemes,
  getHomeLatestQuotes,
  getHomeRandomQuote,
} from "@/features/home/api/home-api";
import { homeQueryKeys } from "@/features/home/api/query-keys";

export function useHomeData() {
  const randomQuoteQuery = useQuery({
    queryKey: homeQueryKeys.randomQuote(),
    queryFn: getHomeRandomQuote,
  });

  const latestQuotesQuery = useQuery({
    queryKey: homeQueryKeys.latestQuotes(),
    queryFn: getHomeLatestQuotes,
  });

  const featuredThemesQuery = useQuery({
    queryKey: homeQueryKeys.featuredThemes(),
    queryFn: getHomeFeaturedThemes,
  });

  const featuredAuthorsQuery = useQuery({
    queryKey: homeQueryKeys.featuredAuthors(),
    queryFn: getHomeFeaturedAuthors,
  });

  return {
    randomQuoteQuery,
    latestQuotesQuery,
    featuredThemesQuery,
    featuredAuthorsQuery,
  };
}
