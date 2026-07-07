"use client";

import { useState } from "react";

import { EntityListPage } from "@/components/ui/entity-list-page";
import { useIdeas } from "@/features/ideas/hooks/use-ideas";

export function IdeasPage() {
  const [page, setPage] = useState(1);
  const query = useIdeas(page);

  return (
    <EntityListPage
      pageTitle="Ideas"
      lead="Philosophical concepts that recur across thinkers, texts, and centuries."
      entityLabel="ideas"
      basePath="/ideas"
      query={query}
      onPageChange={setPage}
    />
  );
}
