import Link from "next/link";

import type { Author } from "@/features/authors/types/author";

type AuthorCardProps = {
  author: Author;
};

export function AuthorCard({ author }: AuthorCardProps) {
  const lifespan = formatLifespan(author.birth_year, author.death_year);

  return (
    <article className="rounded-md border border-border bg-background shadow-sm transition-colors hover:border-primary/50">
      <Link href={`/authors/${author.slug}`} className="block p-5">
        <div className="space-y-2">
          <h2 className="text-lg font-medium text-foreground">{author.name}</h2>

          {lifespan || author.birth_place ? (
            <p className="text-sm text-muted-foreground">
              {[lifespan, author.birth_place].filter(Boolean).join(" · ")}
            </p>
          ) : null}

          {author.biography ? (
            <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
              {author.biography}
            </p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}

function formatLifespan(birthYear: number | null, deathYear: number | null) {
  if (birthYear === null && deathYear === null) {
    return null;
  }

  const birth = birthYear ?? "?";
  const death = deathYear ?? "present";

  return `${birth}–${death}`;
}
