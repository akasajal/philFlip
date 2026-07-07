import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { ThemePlaceholderSection } from "@/features/themes/components/theme-placeholder-section";
import type { Theme } from "@/features/themes/types/theme";

type ThemeDetailProps = {
  theme: Theme;
};

export function ThemeDetail({ theme }: ThemeDetailProps) {
  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Theme
        </p>
        <h1 className="text-3xl font-medium leading-tight tracking-normal text-foreground sm:text-5xl sm:leading-tight">
          {theme.name}
        </h1>
      </header>

      {theme.description ? (
        <section className="space-y-3">
          <ReadingSectionTitle>Description</ReadingSectionTitle>
          <ReadingBody>{theme.description}</ReadingBody>
        </section>
      ) : null}

      <ThemePlaceholderSection
        title="Related themes"
        description="Neighboring themes and ideas will connect here soon."
      />
    </article>
  );
}
