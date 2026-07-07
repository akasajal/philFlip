import { ErrorState } from "@/components/ui/error-state";

type AuthorDetailErrorStateProps = {
  onRetry: () => void;
};

export function AuthorDetailErrorState({ onRetry }: AuthorDetailErrorStateProps) {
  return (
    <ErrorState
      title="Author could not be loaded"
      titleAs="h1"
      className="mx-auto max-w-xl"
      onRetry={onRetry}
    />
  );
}
