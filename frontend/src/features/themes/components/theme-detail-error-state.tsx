import { ErrorState } from "@/components/ui/error-state";

type ThemeDetailErrorStateProps = {
  onRetry: () => void;
};

export function ThemeDetailErrorState({ onRetry }: ThemeDetailErrorStateProps) {
  return (
    <ErrorState
      title="Theme could not be loaded"
      titleAs="h1"
      className="mx-auto max-w-xl"
      onRetry={onRetry}
    />
  );
}
