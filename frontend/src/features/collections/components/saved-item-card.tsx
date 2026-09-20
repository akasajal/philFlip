"use client";

import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lightbulb,
  Scroll,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type {
  ReadingStatus,
  SavedItem,
} from "@/features/collections/hooks/use-personal-library";

interface SavedItemCardProps {
  item: SavedItem;
  onRemove: (type: SavedItem["type"], slug: string) => void;
  onUpdateStatus?: (
    type: SavedItem["type"],
    slug: string,
    status: ReadingStatus,
  ) => void;
}

const TYPE_CONFIG = {
  book: {
    label: "Treatise",
    hrefPrefix: "/books",
    icon: BookOpen,
    accent: "border-amber-500/30 bg-amber-500/5 text-amber-600 dark:text-amber-400",
  },
  idea: {
    label: "Concept",
    hrefPrefix: "/ideas",
    icon: Lightbulb,
    accent: "border-sky-500/30 bg-sky-500/5 text-sky-600 dark:text-sky-400",
  },
  story: {
    label: "Parable",
    hrefPrefix: "/stories",
    icon: Scroll,
    accent: "border-emerald-500/30 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400",
  },
  author: {
    label: "Thinker",
    hrefPrefix: "/authors",
    icon: UserCheck,
    accent: "border-purple-500/30 bg-purple-500/5 text-purple-600 dark:text-purple-400",
  },
};

export function SavedItemCard({
  item,
  onRemove,
  onUpdateStatus,
}: SavedItemCardProps) {
  const config = TYPE_CONFIG[item.type];
  const Icon = config.icon;
  const href = `${config.hrefPrefix}/${item.slug}`;

  return (
    <article className="group relative flex flex-col justify-between rounded-xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:border-border hover:shadow-md">
      <div className="space-y-3">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium ${config.accent}`}
          >
            <Icon className="size-3" />
            {config.label}
          </span>

          <button
            type="button"
            onClick={() => onRemove(item.type, item.slug)}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            title="Remove from saved"
            aria-label={`Remove ${item.title}`}
          >
            <Trash2 className="size-4" />
          </button>
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3 className="font-serif text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
            <Link href={href} className="inline-flex items-center gap-1.5 hover:underline">
              {item.title}
              <ExternalLink className="size-3.5 opacity-0 transition-opacity group-hover:opacity-60" />
            </Link>
          </h3>
          {item.subtitle && (
            <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
          )}
        </div>
      </div>

      {/* Footer Controls (e.g. Reading status for books) */}
      <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3 text-xs">
        {item.type === "book" && onUpdateStatus ? (
          <div className="flex items-center gap-1">
            {(
              [
                { id: "to-read", label: "To Read", icon: Clock },
                { id: "reading", label: "Reading", icon: Sparkles },
                { id: "completed", label: "Completed", icon: CheckCircle2 },
              ] as const
            ).map((status) => {
              const active = item.status === status.id;
              const StatusIcon = status.icon;
              return (
                <button
                  key={status.id}
                  type="button"
                  onClick={() => onUpdateStatus("book", item.slug, status.id)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground font-semibold"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  <StatusIcon className="size-3" />
                  {status.label}
                </button>
              );
            })}
          </div>
        ) : (
          <span className="text-[11px] text-muted-foreground">
            Saved {new Date(item.savedAt).toLocaleDateString()}
          </span>
        )}

        <Button asChild variant="ghost" size="sm" className="h-7 text-xs">
          <Link href={href}>View Details &rarr;</Link>
        </Button>
      </div>
    </article>
  );
}
