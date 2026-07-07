import { NotFoundState } from "@/components/ui/not-found-state";

export function QuoteNotFoundState() {
  return (
    <NotFoundState
      title="Quote not found"
      backHref="/quotes"
      backLabel="Back to quotes"
    />
  );
}
