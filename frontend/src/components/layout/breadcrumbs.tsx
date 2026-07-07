"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { Container } from "@/components/ui/container";

const STATIC_LABELS: Record<string, string> = {
  quotes: "Quotes",
  search: "Search",
  themes: "Themes",
  authors: "Authors",
};

type BreadcrumbsProps = {
  currentLabel?: string;
};

export function Breadcrumbs({ currentLabel }: BreadcrumbsProps) {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  const segments = pathname.split("/").filter(Boolean);
  const items = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    const isCurrent = index === segments.length - 1;
    const label = isCurrent && currentLabel ? currentLabel : formatSegment(segment);

    return {
      href,
      label,
      isCurrent,
    };
  });

  return (
    <Container className="pt-5">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex min-w-0 items-center gap-1">
          <li>
            <Link className="transition-colors hover:text-foreground" href="/">
              Home
            </Link>
          </li>
          {items.map((item) => (
            <li key={item.href} className="flex min-w-0 items-center gap-1">
              <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
              {item.isCurrent ? (
                <span
                  className="truncate text-foreground"
                  aria-current="page"
                  title={item.label}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  className="truncate transition-colors hover:text-foreground"
                  href={item.href}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </Container>
  );
}

function formatSegment(segment: string) {
  if (STATIC_LABELS[segment]) {
    return STATIC_LABELS[segment];
  }

  return segment
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
