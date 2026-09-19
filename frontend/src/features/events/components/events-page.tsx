"use client";

import { ErrorState } from "@/components/ui/error-state";
import { PageShell } from "@/components/ui/page-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { Lead, PageTitle } from "@/components/ui/typography";
import { EventTimeline } from "@/features/events/components/event-timeline";
import { useTimelineEvents } from "@/features/events/hooks/use-events";

function TimelineSkeleton() {
  return (
    <div className="relative mx-auto max-w-5xl space-y-12 py-8">
      <div className="hidden md:block absolute left-1/2 top-4 bottom-8 w-0.5 -translate-x-1/2 bg-border/50" />
      <div className="md:hidden absolute left-6 top-4 bottom-8 w-0.5 bg-border/50" />

      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="relative group">
          <div className="absolute top-6 left-6 -translate-x-1/2 md:left-1/2 md:-translate-x-1/2 z-10 size-5 rounded-full border-2 border-border bg-background" />
          <div className="hidden md:grid md:grid-cols-2 md:gap-14">
            {i % 2 === 0 ? (
              <div className="rounded-2xl border border-border/60 bg-surface/50 p-6 space-y-3">
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton strong className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ) : (
              <div />
            )}
            {i % 2 !== 0 ? (
              <div className="rounded-2xl border border-border/60 bg-surface/50 p-6 space-y-3">
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton strong className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ) : (
              <div />
            )}
          </div>
          <div className="md:hidden ml-14 rounded-2xl border border-border/60 bg-surface/50 p-6 space-y-3">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton strong className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EventsPage() {
  const query = useTimelineEvents();

  return (
    <PageShell>
      <div className="space-y-12">
        {/* Editorial Header */}
        <header className="space-y-3 border-b border-border pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Chronology of Thought
          </p>
          <PageTitle>The Philosophical Timeline</PageTitle>
          <Lead>
            Key turning points in history that transformed human thought — arranged
            in reverse-chronological order from contemporary philosophy back to the
            birth of rational inquiry in 585 BCE.
          </Lead>
        </header>

        {/* Content State Handling */}
        {query.isPending ? (
          <TimelineSkeleton />
        ) : query.isError ? (
          <ErrorState message="Could not load historical events timeline." onRetry={() => query.refetch()} />
        ) : (
          <EventTimeline events={query.data.items} />
        )}
      </div>
    </PageShell>
  );
}

