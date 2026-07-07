import { ErrorState } from "@/components/ui/error-state";

type ThemeErrorStateProps = {
  onRetry: () => void;
};

export function ThemeErrorState({ onRetry }: ThemeErrorStateProps) {
  return <ErrorState title="Themes could not be loaded" onRetry={onRetry} />;
}
