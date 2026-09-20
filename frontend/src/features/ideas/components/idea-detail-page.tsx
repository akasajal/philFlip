"use client";

import Link from "next/link";
import { ArrowLeft, Lightbulb, Sparkles } from "lucide-react";

import { EntityDetailPage } from "@/components/ui/entity-detail-page";
import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { SaveEntityButton } from "@/features/collections/components/save-entity-button";
import { getIdeaCategory } from "@/features/ideas/components/idea-card";
import { useIdea } from "@/features/ideas/hooks/use-ideas";
import { cn } from "@/lib/utils";

type IdeaDetailPageProps = { slug: string };

export function IdeaDetailPage({ slug }: IdeaDetailPageProps) {
  const query = useIdea(slug);

  return (
    <EntityDetailPage query={query} listHref="/ideas" listLabel="Ideas">
      {(idea) => {
        const { label, badgeClass, Icon } = getIdeaCategory(idea);

        return (
          <article className="mx-auto max-w-3xl space-y-10">
            {/* Back Navigation */}
            <nav aria-label="Breadcrumb">
              <Link
                href="/ideas"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-3.5" />
                <span>Back to all ideas & paradoxes</span>
              </Link>
            </nav>

            {/* Header Section */}
            <header className="space-y-4 rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wide uppercase",
                    badgeClass,
                  )}
                >
                  <Icon className="size-3.5" />
                  <span>{label}</span>
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground/70">
                    IDEA-#{idea.id}
                  </span>
                  <SaveEntityButton
                    type="idea"
                    slug={slug}
                    title={idea.title}
                    subtitle={label}
                    size="sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Philosophical Concept & Inquiry
                </p>
                <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {idea.title}
                </h1>
              </div>
            </header>

            {/* Dilemma / Core Statement */}
            {idea.description && (
              <section className="space-y-3 rounded-2xl border border-border/60 bg-surface/50 p-6 sm:p-7 shadow-xs">
                <ReadingSectionTitle className="flex items-center gap-2 text-lg font-serif">
                  <Lightbulb className="size-5 text-primary" />
                  <span>The Core Thesis & Dilemma</span>
                </ReadingSectionTitle>
                <ReadingBody className="leading-relaxed text-foreground/90 font-sans">
                  {idea.description}
                </ReadingBody>
              </section>
            )}

            {/* Philosophical Dialectic & Reflection */}
            <section className="space-y-4 rounded-2xl border border-border/60 bg-card/40 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground font-serif">
                <Sparkles className="size-4 text-primary" />
                <span>Dialectic & Epistemic Significance</span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                This {label.toLowerCase()} tests fundamental assumptions about truth, identity, ethics, or human knowledge. By challenging intuitive common-sense views, it forces thinkers to re-examine the boundaries between empirical observation and rational necessity.
              </p>
              <div className="pt-2">
                <Link
                  href={`/quotes?theme=${slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <span>Explore quotes engaging with this idea in the catalog &rarr;</span>
                </Link>
              </div>
            </section>
          </article>
        );
      }}
    </EntityDetailPage>
  );
}
