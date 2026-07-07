import { Button } from "@/components/ui/button";

type HomeSectionErrorProps = {
  onRetry: () => void;
};

export function HomeSectionError({ onRetry }: HomeSectionErrorProps) {
  return (
    <div className="rounded-md border border-border bg-background p-5 text-center">
      <p className="text-sm text-muted-foreground">This section could not be loaded.</p>
      <Button type="button" variant="ghost" className="mt-3" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

export function HomeSectionEmpty() {
  return (
    <p className="rounded-md border border-border bg-background p-5 text-sm text-muted-foreground">
      Nothing has been added here yet.
    </p>
  );
}
