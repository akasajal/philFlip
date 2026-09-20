import { Calendar, MapPin } from "lucide-react";

import { ReadingSectionTitle } from "@/components/ui/typography";
import { formatHistoricalYear } from "@/lib/format-year";

type AuthorTimelineProps = {
  birthYear: number | null;
  deathYear: number | null;
  birthPlace: string | null;
};

export function AuthorTimeline({
  birthYear,
  deathYear,
  birthPlace,
}: AuthorTimelineProps) {
  if (birthYear === null && deathYear === null && birthPlace === null) {
    return null;
  }

  return (
    <div className="grid gap-6 border-y border-border/80 py-6 sm:grid-cols-2">
      <section className="space-y-2">
        <ReadingSectionTitle className="flex items-center gap-1.5 text-xs">
          <Calendar className="size-3.5 text-primary" />
          <span>Born / Origin</span>
        </ReadingSectionTitle>
        <p className="font-serif text-xl font-medium text-foreground">
          {formatHistoricalYear(birthYear)}
          {birthPlace ? (
            <span className="mt-1 flex items-center gap-1.5 font-sans text-sm font-normal text-muted-foreground">
              <MapPin className="size-3.5 text-muted-foreground/70 shrink-0" />
              <span>{birthPlace}</span>
            </span>
          ) : null}
        </p>
      </section>

      <section className="space-y-2">
        <ReadingSectionTitle className="flex items-center gap-1.5 text-xs">
          <Calendar className="size-3.5 text-muted-foreground" />
          <span>Departed</span>
        </ReadingSectionTitle>
        <p className="font-serif text-xl font-medium text-foreground">
          {formatHistoricalYear(deathYear, "Present / Unknown")}
        </p>
      </section>
    </div>
  );
}
