import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  strong?: boolean;
};

export function Skeleton({ className, strong = false, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md",
        strong ? "bg-surface-strong" : "bg-surface",
        className,
      )}
      {...props}
    />
  );
}
