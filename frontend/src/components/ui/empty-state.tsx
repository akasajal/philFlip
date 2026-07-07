import { SearchX } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  icon = <SearchX className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />,
  children,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-border bg-background p-8 text-center",
        className,
      )}
    >
      {icon}
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      {description ? (
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-6">{children}</div> : null}
    </div>
  );
}
