"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronDown, Compass, History, Search, Sparkles } from "lucide-react";

import { type HistoricalEvent } from "@/features/events/api/events-api";
import { cn } from "@/lib/utils";

type EraType = "all" | "contemporary" | "modern" | "medieval" | "antiquity";

interface EventTimelineProps {
  events: HistoricalEvent[];
}

function getEventEra(event: HistoricalEvent): {
  id: EraType;
  label: string;
  sublabel: string;
} {
  const year = event.year_num ?? (event.event_date ? parseInt(event.event_date.slice(0, 4), 10) : 0);
  const era = event.era ?? (year < 1 ? "BCE" : "CE");

  if (era === "BCE" || year < 500) {
    return {
      id: "antiquity",
      label: "Classical Antiquity",
      sublabel: "585 BCE – 500 CE",
    };
  }
  if (year < 1600) {
    return {
      id: "medieval",
      label: "Medieval & Renaissance",
      sublabel: "500 – 1599 CE",
    };
  }
  if (year < 1900) {
    return {
      id: "modern",
      label: "Modern & Enlightenment",
      sublabel: "1600 – 1899 CE",
    };
  }
  return {
    id: "contemporary",
    label: "Contemporary Era",
    sublabel: "1900 – Present",
  };
}

function formatDisplayDate(event: HistoricalEvent): {
  badge: string;
  formattedDate: string;
} {
  const yearDisplay = event.year_display || (event.event_date ? event.event_date.slice(0, 4) : "Historical");
  const isBce = event.era === "BCE" || yearDisplay.includes("BCE");

  const badge = isBce
    ? yearDisplay.includes("BCE") ? yearDisplay : `${yearDisplay} BCE`
    : yearDisplay.includes("CE") ? yearDisplay : `${yearDisplay} CE`;

  if (isBce || !event.event_date) {
    return { badge, formattedDate: badge };
  }

  try {
    const d = new Date(event.event_date);
    if (!isNaN(d.getTime())) {
      const formatted = d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      return { badge, formattedDate: formatted };
    }
  } catch {
    // fallback
  }

  return { badge, formattedDate: badge };
}

export function EventTimeline({ events }: EventTimelineProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEra, setSelectedEra] = useState<EraType>("all");

  // Filter events based on search and selected era
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const eraInfo = getEventEra(event);
      if (selectedEra !== "all" && eraInfo.id !== selectedEra) {
        return false;
      }
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const titleMatch = event.title.toLowerCase().includes(q);
      const descMatch = event.description?.toLowerCase().includes(q) ?? false;
      const yearMatch = (event.year_display || "").toLowerCase().includes(q);
      const dateMatch = (event.event_date || "").includes(q);

      return titleMatch || descMatch || yearMatch || dateMatch;
    });
  }, [events, searchQuery, selectedEra]);

  const eraCounts = useMemo(() => {
    const counts: Record<EraType, number> = {
      all: events.length,
      contemporary: 0,
      modern: 0,
      medieval: 0,
      antiquity: 0,
    };
    for (const e of events) {
      const era = getEventEra(e);
      counts[era.id]++;
    }
    return counts;
  }, [events]);

  return (
    <div className="w-full">
      {/* Controls: Search & Era Pills */}
      <div className="mb-12 space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Real-time search */}
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search historical events, thinkers, or dates..."
              className="w-full rounded-xl border border-border bg-surface/60 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-background focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>

          {/* Timeline Milestones Counter */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <History className="size-4 text-primary" />
            <span>
              Showing <strong className="text-foreground">{filteredEvents.length}</strong> of{" "}
              <strong className="text-foreground">{events.length}</strong> milestones (1971 CE &rarr; 585 BCE)
            </span>
          </div>
        </div>

        {/* Era Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
            <Compass className="size-3.5" /> Era:
          </span>
          {(
            [
              { id: "all", label: "All Milestones" },
              { id: "contemporary", label: "Contemporary (1900+)" },
              { id: "modern", label: "Modern (1600–1899)" },
              { id: "medieval", label: "Medieval (500–1599)" },
              { id: "antiquity", label: "Antiquity (BCE–500)" },
            ] as const
          ).map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => setSelectedEra(era.id)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                selectedEra === era.id
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-surface border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {era.label}
              <span className="ml-1.5 opacity-70">({eraCounts[era.id]})</span>
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <History className="mx-auto size-10 text-muted-foreground opacity-50" />
          <p className="mt-3 text-base font-medium text-foreground">No events match your criteria</p>
          <p className="mt-1 text-sm text-muted-foreground">Try clearing the search query or selecting another era.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedEra("all");
            }}
            className="mt-4 rounded-lg bg-surface border border-border px-4 py-2 text-xs font-medium text-foreground hover:border-primary"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="relative mx-auto max-w-5xl">
          {/* Continuous Central Vertical Line (Desktop: 50%, Mobile: left-6) */}
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-8 w-0.5 -translate-x-1/2 bg-border"
            aria-hidden="true"
          />
          <div
            className="md:hidden absolute left-6 top-4 bottom-8 w-0.5 bg-border"
            aria-hidden="true"
          />

          {/* Timeline Stack Header Indicator */}
          <div className="flex items-center justify-center pb-8 pt-2">
            <div className="z-10 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-surface-strong/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary shadow-xs">
              <Sparkles className="size-3.5" />
              <span>Latest Events (Present &rarr; Antiquity)</span>
              <ChevronDown className="size-3.5 animate-bounce" />
            </div>
          </div>

          {/* Timeline Items */}
          <div className="space-y-10 sm:space-y-14">
            {filteredEvents.map((event, index) => {
              const isEven = index % 2 === 0;
              const { badge, formattedDate } = formatDisplayDate(event);
              const eraInfo = getEventEra(event);

              // Check if era changes to render an era transition badge
              const prevEvent = index > 0 ? filteredEvents[index - 1] : null;
              const prevEraInfo = prevEvent ? getEventEra(prevEvent) : null;
              const isFirstInEra = !prevEraInfo || prevEraInfo.id !== eraInfo.id;

              return (
                <div key={event.id} className="relative">
                  {/* Era Separator Milestone */}
                  {isFirstInEra && index > 0 && (
                    <div className="relative z-20 my-10 flex justify-center">
                      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1 text-xs font-semibold tracking-wider text-muted-foreground shadow-xs">
                        <span className="text-primary font-bold">•</span>
                        <span>{eraInfo.label}</span>
                        <span className="font-mono text-[11px] opacity-70">({eraInfo.sublabel})</span>
                      </div>
                    </div>
                  )}

                  <div className="relative group">
                    {/* Central Node Dot on the vertical line */}
                    <div
                      className="absolute top-6 z-20 flex size-6 items-center justify-center rounded-full border-2 border-primary bg-background shadow-xs transition-transform duration-200 group-hover:scale-125 group-hover:bg-primary/20
                        left-6 -translate-x-1/2 md:left-1/2 md:-translate-x-1/2"
                      title={badge}
                    >
                      <span className="size-2 rounded-full bg-primary" />
                    </div>

                    {/* Desktop Alternating Grid (Left / Right of line) */}
                    <div className="hidden md:grid md:grid-cols-2 md:gap-14 items-start">
                      {/* Left Column */}
                      {isEven ? (
                        <div className="relative text-right pr-2">
                          {/* Horizontal Connector Line towards center */}
                          <div
                            className="absolute right-[-2.25rem] top-9 h-0.5 w-9 bg-border group-hover:bg-primary/50 transition-colors"
                            aria-hidden="true"
                          />
                          <EventCard
                            event={event}
                            badge={badge}
                            formattedDate={formattedDate}
                            align="right"
                          />
                        </div>
                      ) : (
                        <div className="hidden md:block" />
                      )}

                      {/* Right Column */}
                      {!isEven ? (
                        <div className="relative text-left pl-2">
                          {/* Horizontal Connector Line towards center */}
                          <div
                            className="absolute left-[-2.25rem] top-9 h-0.5 w-9 bg-border group-hover:bg-primary/50 transition-colors"
                            aria-hidden="true"
                          />
                          <EventCard
                            event={event}
                            badge={badge}
                            formattedDate={formattedDate}
                            align="left"
                          />
                        </div>
                      ) : (
                        <div className="hidden md:block" />
                      )}
                    </div>

                    {/* Mobile Layout (Stacked on the right of the line) */}
                    <div className="md:hidden ml-14 pl-1 relative">
                      {/* Horizontal Connector Line to left node */}
                      <div
                        className="absolute left-[-1.5rem] top-9 h-0.5 w-5 bg-border group-hover:bg-primary/50 transition-colors"
                        aria-hidden="true"
                      />
                      <EventCard
                        event={event}
                        badge={badge}
                        formattedDate={formattedDate}
                        align="left"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Timeline Bottom Cap (The Oldest Foundations) */}
          <div className="mt-16 flex items-center justify-center">
            <div className="z-10 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-muted-foreground shadow-xs">
              <span className="size-2 rounded-full bg-primary" />
              <span>Origins of Natural Philosophy • Thales of Miletus (585 BCE)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface EventCardProps {
  event: HistoricalEvent;
  badge: string;
  formattedDate: string;
  align: "left" | "right";
}

function EventCard({ event, badge, formattedDate, align }: EventCardProps) {
  const isRight = align === "right";

  return (
    <article
      className={cn(
        "rounded-2xl border border-border/80 bg-surface/70 p-5 sm:p-6 shadow-xs backdrop-blur-xs transition-all duration-200",
        "hover:border-primary/40 hover:bg-surface hover:shadow-md",
        isRight ? "md:items-end" : "md:items-start",
      )}
    >
      {/* Date & Year Header */}
      <div
        className={cn(
          "flex flex-wrap items-center gap-2 mb-2.5",
          isRight ? "md:justify-end" : "justify-start",
        )}
      >
        <span className="inline-flex items-center rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
          {badge}
        </span>
        {formattedDate !== badge && (
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-mono">
            <Calendar className="size-3" />
            {formattedDate}
          </span>
        )}
      </div>

      {/* Event Title linked to detail page */}
      <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        <Link
          href={`/events/${event.slug}`}
          className="hover:text-primary transition-colors focus:outline-none focus:underline"
        >
          {event.title}
        </Link>
      </h3>

      {/* Event Description */}
      {event.description && (
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {event.description}
        </p>
      )}

      {/* Read More Link */}
      <div
        className={cn(
          "mt-4 pt-3 border-t border-border/50 flex",
          isRight ? "md:justify-end" : "justify-start",
        )}
      >
        <Link
          href={`/events/${event.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline group-hover:translate-x-0.5 transition-transform"
        >
          <span>Explore event details</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
