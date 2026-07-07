import Link from "next/link";

import { ReadingSectionTitle } from "@/components/ui/typography";

type QuoteAuthorProps = {
  author: {
    slug: string;
    name: string;
  };
};

export function QuoteAuthor({ author }: QuoteAuthorProps) {
  return (
    <section className="space-y-2">
      <ReadingSectionTitle>Author</ReadingSectionTitle>
      <Link
        href={`/authors/${author.slug}`}
        className="text-xl font-medium text-foreground underline-offset-2 transition-colors hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {author.name}
      </Link>
    </section>
  );
}
