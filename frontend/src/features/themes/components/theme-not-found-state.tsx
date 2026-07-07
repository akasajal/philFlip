import { NotFoundState } from "@/components/ui/not-found-state";

export function ThemeNotFoundState() {
  return (
    <NotFoundState
      title="Theme not found"
      backHref="/themes"
      backLabel="Back to themes"
    />
  );
}
