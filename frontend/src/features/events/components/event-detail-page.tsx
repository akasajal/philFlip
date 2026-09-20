"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Compass, Landmark, Sparkles } from "lucide-react";

import { EntityDetailPage } from "@/components/ui/entity-detail-page";
import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { useEvent } from "@/features/events/hooks/use-events";

type EventDetailPageProps = { slug: string };

function formatEventDate(
  dateStr: string | null,
  era?: string,
  yearDisplay?: string,
): string | null {
  if (yearDisplay && (era === "BCE" || yearDisplay.includes("BCE"))) {
    return yearDisplay.includes("BCE") ? yearDisplay : `${yearDisplay} BCE`;
  }
  if (!dateStr) return yearDisplay || null;
  try {
    const formatted = new Date(dateStr).toLocaleDateString("en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    return era === "CE" ? `${formatted} CE` : formatted;
  } catch {
    return yearDisplay || dateStr;
  }
}

export function EventDetailPage({ slug }: EventDetailPageProps) {
  const query = useEvent(slug);

  return (
    <EntityDetailPage query={query} listHref="/events" listLabel="Events">
      {(event) => {
        const formattedDate = formatEventDate(event.event_date, event.era, event.year_display);

        return (
          <article className="mx-auto max-w-3xl space-y-10">
            {/* Back Navigation */}
            <nav aria-label="Breadcrumb">
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-3.5" />
                <span>Back to philosophical timeline</span>
              </Link>
            </nav>

            {/* Header Section */}
            <header className="space-y-4 rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Landmark className="size-3.5" />
                  <span>Historical Milestone</span>
                </span>
                <span className="font-mono text-xs text-muted-foreground/70">
                  EVENT-#{event.id}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Chronicle of World Philosophy
                </p>
                <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {event.title}
                </h1>
              </div>

              {formattedDate && (
                <div className="flex items-center gap-1.5 font-mono text-xs text-primary font-medium pt-2">
                  <Calendar className="size-3.5 text-primary/70 shrink-0" />
                  <span>Occurred: {formattedDate}</span>
                </div>
              )}
            </header>

            {/* Description / Account */}
            {event.description && (
              <section className="space-y-3 rounded-2xl border border-border/60 bg-surface/50 p-6 sm:p-8 shadow-xs">
                <ReadingSectionTitle className="text-lg font-serif">
                  Historical Account & Record
                </ReadingSectionTitle>
                <ReadingBody className="leading-relaxed text-foreground/90 font-sans">
                  {event.description}
                </ReadingBody>
              </section>
            )}

            {/* Timeline Context & Impact */}
            <section className="space-y-4 rounded-2xl border border-border/60 bg-card/40 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground font-serif">
                <Compass className="size-4 text-primary" />
                <span>Historical Context & Legacy</span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                This event represents a critical turning point in intellectual history—shaping the schools, trials, treatises, or debates that established foundational philosophical traditions.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                <Link
                  href="/events"
                  className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore nearby milestones on the timeline &rarr;</span>
                </Link>
                <Link
                  href="/authors"
                  className="font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <Sparkles className="size-3 text-primary" />
                  <span>Browse active thinkers of this era</span>
                </Link>
              </div>
            </section>
          </article>
        );
      }}
    </EntityDetailPage>
  );
}
