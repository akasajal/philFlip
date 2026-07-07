import { ErrorState } from "@/components/ui/error-state";

type QuoteErrorStateProps = {
  onRetry: () => void;
};

export function QuoteErrorState({ onRetry }: QuoteErrorStateProps) {
  return <ErrorState title="Quotes could not be loaded" onRetry={onRetry} />;
}
