import Link from "next/link";
import { ArrowRight, BookOpenText, Clock, Feather, MessageSquareQuote, Sparkles } from "lucide-react";

import { type Story } from "@/features/stories/api/stories-api";
import { cn } from "@/lib/utils";

export type StoryTradition = "all" | "dialogue" | "parable" | "anecdote" | "allegory";

export function getStoryTradition(story: Story): {
  type: StoryTradition;
  label: string;
  badgeClass: string;
  Icon: React.ComponentType<{ className?: string }>;
} {
  const text = `${story.title} ${story.slug} ${story.summary ?? ""}`.toLowerCase();

  if (text.includes("parable") || text.includes("mustard seed") || text.includes("horse") || text.includes("elephant")) {
    return {
      type: "parable",
      label: "Parable & Koan",
      badgeClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
      Icon: Sparkles,
    };
  }

  if (text.includes("allegory") || text.includes("cave") || text.includes("chariot") || text.includes("ring")) {
    return {
      type: "allegory",
      label: "Philosophical Allegory",
      badgeClass: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20",
      Icon: BookOpenText,
    };
  }

  if (text.includes("dialogue") || text.includes("solon") || text.includes("diotima") || text.includes("socrates")) {
    return {
      type: "dialogue",
      label: "Classical Dialogue",
      badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
      Icon: Feather,
    };
  }

  return {
    type: "anecdote",
    label: "Historical Anecdote",
    badgeClass: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20",
    Icon: MessageSquareQuote,
  };
}

interface StoryCardProps {
  story: Story;
}

export function StoryCard({ story }: StoryCardProps) {
  const { label, badgeClass, Icon } = getStoryTradition(story);

  // Estimate reading time based on word count
  const wordCount = (story.content ?? story.summary ?? "").split(/\s+/).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 160));

  // Check if there's a quoted punchline inside the summary
  const quoteMatch = story.summary?.match(/['"]([^'"]+)['"]/);
  const punchline = quoteMatch ? quoteMatch[1] : null;

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-surface/70 shadow-xs backdrop-blur-xs transition-all duration-200 hover:border-primary/40 hover:bg-surface hover:shadow-md">
      <div className="p-6 sm:p-7 space-y-4">
        {/* Header Ribbon */}
        <div className="flex items-center justify-between gap-2 border-b border-border/50 pb-3">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide",
              badgeClass,
            )}
          >
            <Icon className="size-3" />
            <span>{label}</span>
          </span>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground opacity-70">
            <Clock className="size-3" />
            <span>{readTime} min read</span>
          </span>
        </div>

        {/* Story Title */}
        <h2 className="text-xl font-bold tracking-tight text-foreground font-serif group-hover:text-primary transition-colors">
          <Link
            href={`/stories/${story.slug}`}
            className="focus:outline-none focus:underline"
          >
            {story.title}
          </Link>
        </h2>

        {/* Punchline Callout Box if present */}
        {punchline && (
          <div className="rounded-xl border-l-2 border-primary bg-surface-strong/60 px-4 py-2.5 text-xs font-medium italic text-foreground/90 font-serif">
            &ldquo;{punchline}&rdquo;
          </div>
        )}

        {/* Summary */}
        {story.summary && (
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {story.summary}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border/50 px-6 py-3.5 flex items-center justify-between">
        <span className="text-[11px] font-mono text-muted-foreground opacity-60">
          Anthology #{story.id}
        </span>

        <Link
          href={`/stories/${story.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline group-hover:translate-x-0.5 transition-transform"
        >
          <span>Read full narrative</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
