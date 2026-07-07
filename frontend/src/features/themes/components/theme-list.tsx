import { ThemeCard } from "@/features/themes/components/theme-card";
import type { Theme } from "@/features/themes/types/theme";

type ThemeListProps = {
  themes: Theme[];
};

export function ThemeList({ themes }: ThemeListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {themes.map((theme) => (
        <ThemeCard key={theme.slug} theme={theme} />
      ))}
    </div>
  );
}
