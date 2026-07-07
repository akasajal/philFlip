import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import type { HomeAuthor } from "@/features/home/api/home-api";
import {
  HomeSectionEmpty,
  HomeSectionError,
} from "@/features/home/components/section-state";

type FeaturedAuthorsProps = {
  authors: HomeAuthor[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

function formatLifespan(birthYear: number | null, deathYear: number | null) {
  if (birthYear === null && deathYear === null) return null;
  const birth = birthYear ?? "?";
  const death = deathYear ?? "present";
  return `${birth}–${death}`;
}

export function FeaturedAuthors({
  authors,
  isLoading,
  isError,
  onRetry,
}: FeaturedAuthorsProps) {
  return (
    <section className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-normal">
            Philosophers
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Follow a thinker and discover the ideas they left behind.
          </p>
        </div>
        <Link
          href="/authors"
          className="shrink-0 text-sm font-medium text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
        >
          All authors
          <ArrowRight className="ml-1 inline size-3.5" aria-hidden="true" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="rounded-md border border-border bg-background p-4"
            >
              <div className="space-y-2">
                <Skeleton strong className="h-5 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {isError ? <HomeSectionError onRetry={onRetry} /> : null}

      {!isLoading && !isError && authors.length === 0 ? (
        <HomeSectionEmpty />
      ) : null}

      {!isLoading && !isError && authors.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => {
            const lifespan = formatLifespan(author.birth_year, author.death_year);
            return (
              <Link
                key={author.slug}
                href={`/authors/${author.slug}`}
                className="block rounded-md border border-border bg-background p-4 transition-colors hover:border-primary/50"
              >
                <h3 className="font-medium text-foreground">{author.name}</h3>
                {lifespan || author.birth_place ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {[lifespan, author.birth_place].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
              </Link>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
