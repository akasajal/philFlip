import { EmptyState } from "@/components/ui/empty-state";

export function AuthorEmptyState() {
  return (
    <EmptyState
      title="No authors found"
      description="Check back once more philosophers have been added."
    />
  );
}
