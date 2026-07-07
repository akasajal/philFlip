"use client";

import { PageShell } from "@/components/ui/page-shell";
import { ExploreCta } from "@/features/home/components/explore-cta";
import { FeaturedAuthors } from "@/features/home/components/featured-authors";
import { FeaturedThemes } from "@/features/home/components/featured-themes";
import { Hero } from "@/features/home/components/hero";
import { LatestQuotes } from "@/features/home/components/latest-quotes";
import { RandomQuote } from "@/features/home/components/random-quote";
import { SearchEntry } from "@/features/home/components/search-entry";
import { useHomeData } from "@/features/home/hooks/use-home-data";

export function HomePage() {
  const {
    randomQuoteQuery,
    latestQuotesQuery,
    featuredThemesQuery,
    featuredAuthorsQuery,
  } = useHomeData();

  return (
    <PageShell className="space-y-14 sm:space-y-20">
      <Hero />
      <SearchEntry />
      <RandomQuote
        quote={randomQuoteQuery.data}
        isLoading={randomQuoteQuery.isLoading}
        isError={randomQuoteQuery.isError}
        onRetry={() => randomQuoteQuery.refetch()}
      />
      <FeaturedThemes
        themes={featuredThemesQuery.data ?? []}
        isLoading={featuredThemesQuery.isLoading}
        isError={featuredThemesQuery.isError}
        onRetry={() => featuredThemesQuery.refetch()}
      />
      <FeaturedAuthors
        authors={featuredAuthorsQuery.data ?? []}
        isLoading={featuredAuthorsQuery.isLoading}
        isError={featuredAuthorsQuery.isError}
        onRetry={() => featuredAuthorsQuery.refetch()}
      />
      <LatestQuotes
        quotes={latestQuotesQuery.data ?? []}
        isLoading={latestQuotesQuery.isLoading}
        isError={latestQuotesQuery.isError}
        onRetry={() => latestQuotesQuery.refetch()}
      />
      <ExploreCta />
    </PageShell>
  );
}
