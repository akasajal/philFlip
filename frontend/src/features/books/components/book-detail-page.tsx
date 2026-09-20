"use client";

import { EntityDetailPage } from "@/components/ui/entity-detail-page";
import { EntityDetailShell } from "@/components/ui/entity-detail-shell";
import { ReadingSectionTitle } from "@/components/ui/typography";
import { useBook } from "@/features/books/hooks/use-books";

import { formatHistoricalYear } from "@/lib/format-year";

type BookDetailPageProps = { slug: string };

export function BookDetailPage({ slug }: BookDetailPageProps) {
  const query = useBook(slug);

  return (
    <EntityDetailPage query={query} listHref="/books" listLabel="Books">
      {(book) => (
        <EntityDetailShell
          entityLabel="Book"
          title={book.title}
          description={book.summary}
          meta={
            book.published_year != null ? (
              <div className="space-y-2">
                <ReadingSectionTitle>Published</ReadingSectionTitle>
                <p className="text-xl font-medium text-foreground">
                  {formatHistoricalYear(book.published_year)}
                </p>
              </div>
            ) : null
          }
          placeholders={[
            {
              title: "Author",
              description: "The author of this book will connect here soon.",
            },
            {
              title: "Quotes from this book",
              description: "Quotes sourced from this book will appear here soon.",
            },
          ]}
        />
      )}
    </EntityDetailPage>
  );
}
