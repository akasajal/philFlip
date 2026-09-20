import Link from "next/link";
import { ArrowRight, Compass, Heart, Landmark, Lightbulb, Scale } from "lucide-react";

import type { Theme } from "@/features/themes/types/theme";
import { cn } from "@/lib/utils";

export type ThemeBranch = "all" | "ethics" | "metaphysics" | "epistemology" | "human-condition" | "politics";

export function getThemeBranch(theme: Theme): {
  branch: ThemeBranch;
  label: string;
  badgeClass: string;
  Icon: React.ComponentType<{ className?: string }>;
} {
  const text = `${theme.name} ${theme.slug} ${theme.description ?? ""}`.toLowerCase();

  if (
    text.includes("death") ||
    text.includes("self") ||
    text.includes("meaning") ||
    text.includes("suffering") ||
    text.includes("absurd") ||
    text.includes("love") ||
    text.includes("soul") ||
    text.includes("consciousness") ||
    text.includes("fear") ||
    text.includes("desire")
  ) {
    return {
      branch: "human-condition",
      label: "The Human Condition",
      badgeClass: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20",
      Icon: Heart,
    };
  }

  if (
    text.includes("knowledge") ||
    text.includes("reason") ||
    text.includes("truth") ||
    text.includes("language") ||
    text.includes("perception") ||
    text.includes("skepticism") ||
    text.includes("logic") ||
    text.includes("doubt")
  ) {
    return {
      branch: "epistemology",
      label: "Epistemology & Reason",
      badgeClass: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20",
      Icon: Lightbulb,
    };
  }

  if (
    text.includes("time") ||
    text.includes("reality") ||
    text.includes("being") ||
    text.includes("nature") ||
    text.includes("god") ||
    text.includes("free will") ||
    text.includes("determinism") ||
    text.includes("universe")
  ) {
    return {
      branch: "metaphysics",
      label: "Metaphysics & Reality",
      badgeClass: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20",
      Icon: Compass,
    };
  }

  if (
    text.includes("freedom") ||
    text.includes("power") ||
    text.includes("state") ||
    text.includes("liberty") ||
    text.includes("law") ||
    text.includes("democracy") ||
    text.includes("equality")
  ) {
    return {
      branch: "politics",
      label: "Politics & Society",
      badgeClass: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
      Icon: Landmark,
    };
  }

  return {
    branch: "ethics",
    label: "Ethics & The Good Life",
    badgeClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
    Icon: Scale,
  };
}

interface ThemeCardProps {
  theme: Theme;
}

export function ThemeCard({ theme }: ThemeCardProps) {
  const { label, badgeClass, Icon } = getThemeBranch(theme);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-surface/70 shadow-xs backdrop-blur-xs transition-all duration-200 hover:border-primary/40 hover:bg-surface hover:shadow-md">
      <div className="p-5 sm:p-6 space-y-3.5">
        {/* Branch Header */}
        <div className="flex items-center justify-between border-b border-border/50 pb-3">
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
            #{theme.id}
          </span>
        </div>

        {/* Theme Title */}
        <h2 className="text-xl font-bold tracking-tight text-foreground font-serif group-hover:text-primary transition-colors">
          <Link
            href={`/themes/${theme.slug}`}
            className="focus:outline-none focus:underline"
          >
            {theme.name}
          </Link>
        </h2>

        {/* Description */}
        {theme.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {theme.description}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border/50 px-5 py-3.5 sm:px-6 flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground opacity-60">
          Thematic Thread
        </span>

        <Link
          href={`/themes/${theme.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline group-hover:translate-x-0.5 transition-transform"
        >
          <span>Explore quotes</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
