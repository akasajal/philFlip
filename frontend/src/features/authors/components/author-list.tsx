import { AuthorCard } from "@/features/authors/components/author-card";
import type { Author } from "@/features/authors/types/author";

type AuthorListProps = {
  authors: Author[];
};

export function AuthorList({ authors }: AuthorListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {authors.map((author) => (
        <AuthorCard key={author.slug} author={author} />
      ))}
    </div>
  );
}
