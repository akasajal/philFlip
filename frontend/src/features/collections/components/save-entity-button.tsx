"use client";

import { Bookmark, BookmarkCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  usePersonalLibrary,
  type SavedEntityType,
} from "@/features/collections/hooks/use-personal-library";

interface SaveEntityButtonProps {
  type: SavedEntityType;
  slug: string;
  title: string;
  subtitle?: string;
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  showLabel?: boolean;
  labels?: {
    save: string;
    saved: string;
  };
}

export function SaveEntityButton({
  type,
  slug,
  title,
  subtitle,
  variant = "secondary",
  size = "sm",
  className = "",
  showLabel = true,
  labels,
}: SaveEntityButtonProps) {
  const { isSaved, toggleItem, isLoaded } = usePersonalLibrary();
  const saved = isLoaded && isSaved(type, slug);

  const defaultLabels: Record<SavedEntityType, { save: string; saved: string }> = {
    book: { save: "Add to Reading List", saved: "In Reading List" },
    idea: { save: "Bookmark Concept", saved: "Saved to Codex" },
    story: { save: "Save Story", saved: "Saved" },
    author: { save: "Star Thinker", saved: "Starred" },
  };

  const activeLabels = labels || defaultLabels[type];
  const Icon = type === "author" ? Star : saved ? BookmarkCheck : Bookmark;

  return (
    <Button
      type="button"
      variant={saved ? "default" : variant}
      size={size}
      onClick={() => toggleItem({ type, slug, title, subtitle })}
      className={`inline-flex items-center gap-2 transition-all ${
        saved ? "bg-accent text-accent-foreground shadow-sm" : ""
      } ${className}`}
      aria-pressed={saved}
      title={saved ? activeLabels.saved : activeLabels.save}
    >
      <Icon
        className={`size-4 transition-transform ${
          saved && type === "author" ? "fill-amber-400 text-amber-400" : ""
        }`}
      />
      {showLabel && (
        <span className="text-xs font-medium">
          {saved ? activeLabels.saved : activeLabels.save}
        </span>
      )}
    </Button>
  );
}
