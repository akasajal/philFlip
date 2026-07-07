"use client";

import { useState } from "react";

import { EntityListPage } from "@/components/ui/entity-list-page";
import { useEvents } from "@/features/events/hooks/use-events";

export function EventsPage() {
  const [page, setPage] = useState(1);
  const query = useEvents(page);

  return (
    <EntityListPage
      pageTitle="Historical events"
      lead="Moments in history that changed how people thought about the world."
      entityLabel="events"
      basePath="/events"
      query={query}
      onPageChange={setPage}
    />
  );
}
