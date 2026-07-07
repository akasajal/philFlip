import { AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ErrorStateProps = {
  title: string;
  description?: string;
  onRetry: () => void;
  className?: string;
  titleAs?: "h1" | "h2";
};

export function ErrorState({
  title,
  description = "The API may be unavailable or the request may have failed.",
  onRetry,
  className,
  titleAs: TitleTag = "h2",
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-border bg-background p-8 text-center",
        className,
      )}
    >
      <AlertCircle className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
      <TitleTag className="mt-4 text-lg font-semibold">{title}</TitleTag>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      <Button type="button" className="mt-5" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}
