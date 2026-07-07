import { NotFoundState } from "@/components/ui/not-found-state";

export function AuthorNotFoundState() {
  return (
    <NotFoundState
      title="Author not found"
      backHref="/authors"
      backLabel="Back to authors"
    />
  );
}
