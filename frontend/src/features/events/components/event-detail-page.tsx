"use client";

import { EntityDetailPage } from "@/components/ui/entity-detail-page";
import { EntityDetailShell } from "@/components/ui/entity-detail-shell";
import { ReadingSectionTitle } from "@/components/ui/typography";
import { useEvent } from "@/features/events/hooks/use-events";

type EventDetailPageProps = { slug: string };

function formatEventDate(dateStr: string | null): string | null {
  if (!dateStr) return null;
  try {
    return new Date(dateStr).toLocaleDateString("en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function EventDetailPage({ slug }: EventDetailPageProps) {
  const query = useEvent(slug);

  return (
    <EntityDetailPage query={query} listHref="/events" listLabel="Events">
      {(event) => (
        <EntityDetailShell
          entityLabel="Historical event"
          title={event.title}
          description={event.description}
          meta={
            event.event_date != null ? (
              <div className="space-y-2">
                <ReadingSectionTitle>Date</ReadingSectionTitle>
                <p className="text-xl font-medium text-foreground">
                  {formatEventDate(event.event_date)}
                </p>
              </div>
            ) : null
          }
          placeholders={[
            {
              title: "Connected philosophers",
              description:
                "Thinkers who witnessed or responded to this event will connect here soon.",
            },
            {
              title: "Related quotes",
              description: "Quotes from this period will connect here soon.",
            },
          ]}
        />
      )}
    </EntityDetailPage>
  );
}
