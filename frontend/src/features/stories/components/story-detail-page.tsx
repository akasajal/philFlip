"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Feather, Sparkles } from "lucide-react";

import { EntityDetailPage } from "@/components/ui/entity-detail-page";
import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { SaveEntityButton } from "@/features/collections/components/save-entity-button";
import { getStoryTradition } from "@/features/stories/components/story-card";
import { useStory } from "@/features/stories/hooks/use-stories";
import { cn } from "@/lib/utils";

type StoryDetailPageProps = { slug: string };

export function StoryDetailPage({ slug }: StoryDetailPageProps) {
  const query = useStory(slug);

  return (
    <EntityDetailPage query={query} listHref="/stories" listLabel="Stories">
      {(story) => {
        const { label, badgeClass, Icon } = getStoryTradition(story);
        const wordCount = (story.content ?? story.summary ?? "").split(/\s+/).length;
        const readTime = Math.max(1, Math.ceil(wordCount / 160));

        const quoteMatch = story.summary?.match(/['"]([^'"]+)['"]/);
        const punchline = quoteMatch ? quoteMatch[1] : null;

        return (
          <article className="mx-auto max-w-3xl space-y-10">
            {/* Back Navigation */}
            <nav aria-label="Breadcrumb">
              <Link
                href="/stories"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-3.5" />
                <span>Back to philosophical anthology</span>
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

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground/80">
                    <Clock className="size-3.5" />
                    <span>{readTime} min read</span>
                  </span>
                  <SaveEntityButton
                    type="story"
                    slug={slug}
                    title={story.title}
                    subtitle={label}
                    size="sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Philosophical Narrative
                </p>
                <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {story.title}
                </h1>
              </div>

              {punchline && (
                <div className="mt-4 rounded-xl border-l-4 border-primary bg-surface/80 p-4 font-serif text-base italic text-foreground shadow-xs">
                  &ldquo;{punchline}&rdquo;
                </div>
              )}
            </header>

            {/* Narrative Content */}
            {story.content ? (
              <section className="space-y-4 rounded-2xl border border-border/60 bg-surface/50 p-6 sm:p-8 shadow-xs">
                <ReadingSectionTitle className="flex items-center gap-2 text-lg font-serif">
                  <Feather className="size-4 text-primary" />
                  <span>The Narrative</span>
                </ReadingSectionTitle>
                <ReadingBody className="font-serif text-lg leading-relaxed text-foreground/90">
                  {story.content}
                </ReadingBody>
              </section>
            ) : story.summary ? (
              <section className="space-y-3 rounded-2xl border border-border/60 bg-surface/50 p-6 sm:p-8">
                <ReadingSectionTitle className="text-lg font-serif">
                  The Account
                </ReadingSectionTitle>
                <ReadingBody className="font-serif text-lg leading-relaxed text-foreground/90">
                  {story.summary}
                </ReadingBody>
              </section>
            ) : null}

            {/* Philosophical Moral / Reflection */}
            <section className="space-y-4 rounded-2xl border border-border/60 bg-card/40 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground font-serif">
                <Sparkles className="size-4 text-primary" />
                <span>Philosophical Takeaway & Lesson</span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                In the classical tradition, anecdotes and parables served as living demonstrations of philosophical principles. Rather than dry formal syllogisms, stories embodied radical virtue, mental detachment, and the fragility of worldly power.
              </p>
              <div className="pt-2">
                <Link
                  href="/quotes"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <span>Explore quotes from this tradition &rarr;</span>
                </Link>
              </div>
            </section>
          </article>
        );
      }}
    </EntityDetailPage>
  );
}
