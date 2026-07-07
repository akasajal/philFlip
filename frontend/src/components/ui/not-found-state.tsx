import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NotFoundStateProps = {
  title: string;
  description?: string;
  backHref: string;
  backLabel: string;
  className?: string;
};

export function NotFoundState({
  title,
  description = "This item may have been moved, renamed, or removed.",
  backHref,
  backLabel,
  className,
}: NotFoundStateProps) {
  return (
    <div
      className={cn(
        "mx-auto max-w-xl rounded-md border border-border bg-background p-8 text-center",
        className,
      )}
    >
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      <Button asChild className="mt-5">
        <Link href={backHref}>{backLabel}</Link>
      </Button>
    </div>
  );
}
