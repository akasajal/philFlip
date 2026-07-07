import { ReadingSectionTitle } from "@/components/ui/typography";

type PlaceholderSectionProps = {
  title: string;
  description: string;
};

export function PlaceholderSection({ title, description }: PlaceholderSectionProps) {
  return (
    <section className="space-y-3">
      <ReadingSectionTitle>{title}</ReadingSectionTitle>
      <p className="rounded-md border border-dashed border-border bg-surface p-5 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </section>
  );
}
