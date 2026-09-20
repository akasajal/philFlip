"use client";

import { useState } from "react";
import { Compass, Search, Sparkles } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { PageShell } from "@/components/ui/page-shell";
import { SchoolCard } from "@/features/schools/components/school-card";
import { useSchools } from "@/features/schools/hooks/use-schools";

export function SchoolsPage() {
  const query = useSchools({ page: 1, size: 100 });
  const [filterQuery, setFilterQuery] = useState("");

  const schools = query.data?.items ?? [];
  const filtered = schools.filter(
    (s) =>
      s.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      (s.description && s.description.toLowerCase().includes(filterQuery.toLowerCase())),
  );

  return (
    <PageShell className="space-y-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 border-b border-border/70 pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
            <Sparkles className="size-3" />
            Lineages & Movements
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Schools of Thought & Traditions
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            From the Pre-Socratic monists of Ionia and Hellenistic Stoics to German
            Idealists, Kyoto School existentialists, and Classical Chinese masters.
          </p>
        </div>

        {/* Search filter */}
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter traditions..."
            className="w-full rounded-lg border border-border bg-surface pl-9 pr-3 py-2 text-xs outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </section>

      {/* Loading & Error States */}
      {query.isLoading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-2xl border border-border bg-card/40"
            />
          ))}
        </div>
      )}

      {query.isError && (
        <ErrorState
          title="Could not load philosophical schools"
          onRetry={() => query.refetch()}
        />
      )}

      {/* Results */}
      {query.isSuccess && filtered.length === 0 && (
        <EmptyState
          title="No traditions match your filter"
          description={`No schools of thought found matching "${filterQuery}".`}
          icon={<Compass className="mx-auto size-8 text-muted-foreground" />}
        />
      )}

      {query.isSuccess && filtered.length > 0 && (
        <div className="space-y-4">
          <p className="text-xs text-muted-foreground font-mono">
            Showing {filtered.length} of {schools.length} philosophical traditions
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((school) => (
              <SchoolCard key={school.slug} school={school} />
            ))}
          </div>
        </div>
      )}
    </PageShell>
  );
}
