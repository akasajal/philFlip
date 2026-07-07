import { Chip } from "@/components/ui/chip";
import { ReadingSectionTitle } from "@/components/ui/typography";

type QuoteThemeListProps = {
  themes: Array<{
    slug: string;
    name: string;
  }>;
};

export function QuoteThemeList({ themes }: QuoteThemeListProps) {
  if (themes.length === 0) {
    return null;
  }

  return (
    <section className="space-y-3">
      <ReadingSectionTitle>Themes</ReadingSectionTitle>
      <div className="flex flex-wrap gap-2">
        {themes.map((theme) => (
          <Chip key={theme.slug}>{theme.name}</Chip>
        ))}
      </div>
    </section>
  );
}
