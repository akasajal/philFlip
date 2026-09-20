"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Library } from "lucide-react";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Container } from "@/components/ui/container";
import { NAV_ITEMS } from "@/constants/navigation";
import { UserMenu } from "@/features/auth/components/user-menu";
import { cn } from "@/lib/utils";

export function MainNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 rounded-md text-sm font-semibold tracking-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-9 items-center justify-center rounded-md border border-border bg-surface text-foreground">
            <Library className="size-4" aria-hidden="true" />
          </span>
          <span className="truncate text-base">PhilFlip</span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              label={item.label}
              status={item.status}
              isActive={isActivePath(pathname, item.href)}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <UserMenu />
          <ThemeToggle />
        </div>
      </Container>

      <div className="border-t border-border md:hidden">
        <Container>
          <nav
            className="flex gap-1 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                label={item.label}
                status={item.status}
                isActive={isActivePath(pathname, item.href)}
              />
            ))}
          </nav>
        </Container>
      </div>
    </header>
  );
}

type NavItemProps = {
  href: string;
  label: string;
  status: "active" | "coming-soon";
  isActive: boolean;
};

function NavItem({ href, label, status, isActive }: NavItemProps) {
  const className = cn(
    "inline-flex h-9 shrink-0 items-center rounded-md px-2.5 lg:px-3 text-xs lg:text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
    isActive
      ? "bg-surface text-foreground shadow-xs font-semibold"
      : "text-muted-foreground hover:bg-surface hover:text-foreground",
    status === "coming-soon" && "cursor-not-allowed opacity-60 hover:bg-transparent",
  );

  if (status === "coming-soon") {
    return (
      <span className={className} aria-disabled="true" title="Coming soon">
        {label}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
