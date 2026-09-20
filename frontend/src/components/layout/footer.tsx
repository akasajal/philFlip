import Link from "next/link";

import { Container } from "@/components/ui/container";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Quotes", href: "/quotes" },
  { label: "Authors", href: "/authors" },
  { label: "Themes", href: "/themes" },
  { label: "Ideas", href: "/ideas" },
  { label: "Books", href: "/books" },
  { label: "Stories", href: "/stories" },
  { label: "Events", href: "/events" },
  { label: "Traditions", href: "/schools" },
  { label: "Search", href: "/search" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>PhilFlip — a quiet philosophy knowledge library.</p>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
