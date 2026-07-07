"use client";

import { useState } from "react";

import { EntityListPage } from "@/components/ui/entity-list-page";
import { useStories } from "@/features/stories/hooks/use-stories";

export function StoriesPage() {
  const [page, setPage] = useState(1);
  const query = useStories(page);

  return (
    <EntityListPage
      pageTitle="Stories"
      lead="Narrative accounts of philosophical moments, movements, and lives."
      entityLabel="stories"
      basePath="/stories"
      query={query}
      onPageChange={setPage}
    />
  );
}
