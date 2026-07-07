import { ErrorState } from "@/components/ui/error-state";

type AuthorErrorStateProps = {
  onRetry: () => void;
};

export function AuthorErrorState({ onRetry }: AuthorErrorStateProps) {
  return <ErrorState title="Authors could not be loaded" onRetry={onRetry} />;
}
