import type { ReactNode } from "react";

import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { PlaceholderSection } from "@/components/ui/placeholder-section";

type EntityDetailShellProps = {
  entityLabel: string;
  title: string;
  description?: string | null;
  meta?: ReactNode;
  placeholders?: Array<{ title: string; description: string }>;
  children?: ReactNode;
};

export function EntityDetailShell({
  entityLabel,
  title,
  description,
  meta,
  placeholders = [],
  children,
}: EntityDetailShellProps) {
  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {entityLabel}
        </p>
        <h1 className="text-3xl font-medium leading-tight tracking-normal text-foreground sm:text-5xl sm:leading-tight">
          {title}
        </h1>
      </header>

      {meta ? (
        <div className="border-y border-border py-6">{meta}</div>
      ) : null}

      {description ? (
        <section className="space-y-3">
          <ReadingSectionTitle>Description</ReadingSectionTitle>
          <ReadingBody>{description}</ReadingBody>
        </section>
      ) : null}

      {children ?? null}

      {placeholders.map((p) => (
        <PlaceholderSection key={p.title} title={p.title} description={p.description} />
      ))}
    </article>
  );
}
