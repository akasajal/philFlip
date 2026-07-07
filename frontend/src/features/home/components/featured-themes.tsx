import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import type { Theme } from "@/features/home/api/home-api";
import {
  HomeSectionEmpty,
  HomeSectionError,
} from "@/features/home/components/section-state";

type FeaturedThemesProps = {
  themes: Theme[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function FeaturedThemes({
  themes,
  isLoading,
  isError,
  onRetry,
}: FeaturedThemesProps) {
  return (
    <section className="space-y-5">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl font-semibold tracking-normal">
          Featured themes
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Begin with a thread and let the library open from there.
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-28 border border-border" />
          ))}
        </div>
      ) : null}

      {isError ? <HomeSectionError onRetry={onRetry} /> : null}

      {!isLoading && !isError && themes.length === 0 ? (
        <HomeSectionEmpty />
      ) : null}

      {!isLoading && !isError && themes.length > 0 ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {themes.map((theme) => (
              <Link
                key={theme.slug}
                href={`/themes/${theme.slug}`}
                className="block rounded-md border border-border bg-background p-5 transition-colors hover:border-primary/50"
              >
                <h3 className="text-lg font-semibold">{theme.name}</h3>
                {theme.description ? (
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {theme.description}
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/themes"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
            >
              Browse all themes
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </>
      ) : null}
    </section>
  );
}
