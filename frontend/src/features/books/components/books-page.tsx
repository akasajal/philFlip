"use client";

import { useState } from "react";

import { EntityListPage } from "@/components/ui/entity-list-page";
import { useBooks } from "@/features/books/hooks/use-books";

export function BooksPage() {
  const [page, setPage] = useState(1);
  const query = useBooks(page);

  return (
    <EntityListPage
      pageTitle="Books"
      lead="Written works that shaped or were shaped by the ideas in PhilFlip."
      entityLabel="books"
      basePath="/books"
      query={query}
      onPageChange={setPage}
    />
  );
}
