import { EmptyState } from "@/components/ui/empty-state";

type ThemeEmptyStateProps = {
  filterText?: string;
};

export function ThemeEmptyState({ filterText }: ThemeEmptyStateProps) {
  const isFiltered = Boolean(filterText && filterText.trim().length > 0);

  return (
    <EmptyState
      title={isFiltered ? "No themes match" : "No themes found"}
      description={
        isFiltered
          ? `Nothing matches "${filterText}". Try a different word.`
          : "Check back once more themes have been added."
      }
    />
  );
}
