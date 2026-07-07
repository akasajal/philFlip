import Link from "next/link";

import type { Theme } from "@/features/themes/types/theme";

type ThemeCardProps = {
  theme: Theme;
};

export function ThemeCard({ theme }: ThemeCardProps) {
  return (
    <article className="rounded-md border border-border bg-background shadow-sm transition-colors hover:border-primary/50">
      <Link href={`/themes/${theme.slug}`} className="block p-5">
        <div className="space-y-2">
          <h2 className="text-lg font-medium text-foreground">{theme.name}</h2>

          {theme.description ? (
            <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
              {theme.description}
            </p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
