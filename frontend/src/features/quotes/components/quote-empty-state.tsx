import { EmptyState } from "@/components/ui/empty-state";

export function QuoteEmptyState() {
  return (
    <EmptyState
      title="No quotes found"
      description="Try widening the filters or clearing one of the fields."
    />
  );
}
