export const homeQueryKeys = {
  all: ["home"] as const,
  randomQuote: () => [...homeQueryKeys.all, "random-quote"] as const,
  latestQuotes: () => [...homeQueryKeys.all, "latest-quotes"] as const,
  featuredThemes: () => [...homeQueryKeys.all, "featured-themes"] as const,
  featuredAuthors: () => [...homeQueryKeys.all, "featured-authors"] as const,
};
