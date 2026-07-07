import { ErrorState } from "@/components/ui/error-state";

type SearchErrorStateProps = {
  onRetry: () => void;
};

export function SearchErrorState({ onRetry }: SearchErrorStateProps) {
  return (
    <ErrorState
      title="Search could not be loaded"
      className="mx-auto max-w-3xl"
      onRetry={onRetry}
    />
  );
}
