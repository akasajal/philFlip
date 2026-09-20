import Link from "next/link";
import { ArrowRight, Brain, Compass, HelpCircle, Sparkles } from "lucide-react";

import { type Idea } from "@/features/ideas/api/ideas-api";
import { cn } from "@/lib/utils";

export type IdeaCategory = "thought-experiment" | "paradox" | "principle" | "concept";

export function getIdeaCategory(idea: Idea): {
  type: IdeaCategory;
  label: string;
  badgeClass: string;
  Icon: React.ComponentType<{ className?: string }>;
} {
  const text = `${idea.title} ${idea.slug} ${idea.description ?? ""}`.toLowerCase();

  if (
    text.includes("paradox") ||
    text.includes("problem") ||
    text.includes("dilemma") ||
    text.includes("zeno") ||
    text.includes("sorites") ||
    text.includes("buridan") ||
    text.includes("ship of theseus") ||
    text.includes("antimony")
  ) {
    return {
      type: "paradox",
      label: "Paradox & Dilemma",
      badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
      Icon: HelpCircle,
    };
  }

  if (
    text.includes("machine") ||
    text.includes("room") ||
    text.includes("cave") ||
    text.includes("vat") ||
    text.includes("veil") ||
    text.includes("trolley") ||
    text.includes("beetle") ||
    text.includes("ring of gyges") ||
    text.includes("experiment") ||
    text.includes("demon")
  ) {
    return {
      type: "thought-experiment",
      label: "Thought Experiment",
      badgeClass: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20",
      Icon: Brain,
    };
  }

  if (
    text.includes("imperative") ||
    text.includes("method") ||
    text.includes("dialectic") ||
    text.includes("falsification") ||
    text.includes("razor") ||
    text.includes("principle") ||
    text.includes("cogito") ||
    text.includes("tabula rasa")
  ) {
    return {
      type: "principle",
      label: "Principle & Method",
      badgeClass: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20",
      Icon: Compass,
    };
  }

  return {
    type: "concept",
    label: "Core Concept",
    badgeClass: "bg-primary/10 text-primary border-primary/20",
    Icon: Sparkles,
  };
}

interface IdeaCardProps {
  idea: Idea;
}

export function IdeaCard({ idea }: IdeaCardProps) {
  const { label, badgeClass, Icon } = getIdeaCategory(idea);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-surface/70 shadow-xs backdrop-blur-xs transition-all duration-200 hover:border-primary/40 hover:bg-surface hover:shadow-md">
      <div>
        {/* Two-tone header bar */}
        <div className="flex items-center justify-between border-b border-border/60 bg-surface-strong/40 px-5 py-3">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide",
              badgeClass,
            )}
          >
            <Icon className="size-3" />
            <span>{label}</span>
          </span>

          <span className="font-mono text-[11px] text-muted-foreground opacity-60">
            #{idea.id}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6 space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            <Link
              href={`/ideas/${idea.slug}`}
              className="focus:outline-none focus:underline"
            >
              {idea.title}
            </Link>
          </h2>

          {idea.description && (
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {idea.description}
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border/50 px-5 py-3.5 sm:px-6">
        <Link
          href={`/ideas/${idea.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline group-hover:translate-x-0.5 transition-transform"
        >
          <span>Examine idea & implications</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
