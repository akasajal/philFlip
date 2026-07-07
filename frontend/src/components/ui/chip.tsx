import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "outlined";
};

export function Chip({ className, variant = "default", ...props }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1.5 text-sm font-medium",
        variant === "default" && "bg-surface text-muted-foreground",
        variant === "outlined" &&
          "border border-border bg-surface text-foreground",
        className,
      )}
      {...props}
    />
  );
}
