import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { AuthorPlaceholderSection } from "@/features/authors/components/author-placeholder-section";
import { AuthorTimeline } from "@/features/authors/components/author-timeline";
import type { Author } from "@/features/authors/types/author";

type AuthorDetailProps = {
  author: Author;
};

export function AuthorDetail({ author }: AuthorDetailProps) {
  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Author
        </p>
        <h1 className="text-3xl font-medium leading-tight tracking-normal text-foreground sm:text-5xl sm:leading-tight">
          {author.name}
        </h1>
      </header>

      <AuthorTimeline
        birthYear={author.birth_year}
        deathYear={author.death_year}
        birthPlace={author.birth_place}
      />

      {author.biography ? (
        <section className="space-y-3">
          <ReadingSectionTitle>Biography</ReadingSectionTitle>
          <ReadingBody>{author.biography}</ReadingBody>
        </section>
      ) : null}

      <AuthorPlaceholderSection
        title="Schools"
        description="Philosophical schools and traditions will connect here soon."
      />

      <AuthorPlaceholderSection
        title="Books"
        description="Books and written works will connect here soon."
      />

      <AuthorPlaceholderSection
        title="Related philosophers"
        description="Thinkers who shaped or were shaped by this author will connect here soon."
      />
    </article>
  );
}
