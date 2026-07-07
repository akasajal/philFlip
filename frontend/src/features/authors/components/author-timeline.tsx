import { ReadingSectionTitle } from "@/components/ui/typography";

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
    <div className="grid gap-6 border-y border-border py-6 sm:grid-cols-2">
      <section className="space-y-2">
        <ReadingSectionTitle>Born</ReadingSectionTitle>
        <p className="text-xl font-medium text-foreground">
          {birthYear ?? "Unknown"}
          {birthPlace ? (
            <span className="block text-base font-normal text-muted-foreground">
              {birthPlace}
            </span>
          ) : null}
        </p>
      </section>

      <section className="space-y-2">
        <ReadingSectionTitle>Died</ReadingSectionTitle>
        <p className="text-xl font-medium text-foreground">
          {deathYear ?? "Unknown"}
        </p>
      </section>
    </div>
  );
}
