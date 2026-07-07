import { ErrorState } from "@/components/ui/error-state";

type QuoteDetailErrorStateProps = {
  onRetry: () => void;
};

export function QuoteDetailErrorState({ onRetry }: QuoteDetailErrorStateProps) {
  return (
    <ErrorState
      title="Quote could not be loaded"
      titleAs="h1"
      className="mx-auto max-w-xl"
      onRetry={onRetry}
    />
  );
}
