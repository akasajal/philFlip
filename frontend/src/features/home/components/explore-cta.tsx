import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const SECTIONS = [
  { label: "Authors", href: "/authors", description: "Every philosopher in the collection." },
  { label: "Themes", href: "/themes", description: "Ideas that cross schools and centuries." },
  { label: "Ideas", href: "/ideas", description: "Philosophical concepts traced across time." },
  { label: "Books", href: "/books", description: "Written works that shaped the canon." },
  { label: "Stories", href: "/stories", description: "Narrative accounts of philosophical moments." },
  { label: "Events", href: "/events", description: "Moments in history that changed thought." },
  { label: "Search", href: "/search", description: "Follow any word into the library." },
];

export function ExploreCta() {
  return (
    <section className="mx-auto max-w-4xl space-y-6 rounded-md border border-border bg-surface p-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold tracking-normal">
          Continue exploring
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
          PhilFlip is built around connections. Every quote leads to an author,
          every author to a school, every school to an idea.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SECTIONS.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="rounded-md border border-border bg-background p-4 transition-colors hover:border-primary/50"
          >
            <p className="font-medium text-foreground">{section.label}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {section.description}
            </p>
          </Link>
        ))}
      </div>

      <div className="text-center">
        <Button asChild>
          <Link href="/quotes">
            Browse all quotes
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
