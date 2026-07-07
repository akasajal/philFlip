"use client";

import Link from "next/link";
import { Bookmark, LogOut } from "lucide-react";
import { useState } from "react";

import { useAuth } from "@/features/auth/hooks/use-auth";

export function UserMenu() {
  const { state, logout } = useAuth();
  const [open, setOpen] = useState(false);

  if (state.status === "loading") {
    return <div className="size-7 animate-pulse rounded-full bg-surface" />;
  }

  if (state.status === "unauthenticated") {
    return (
      <Link
        href="/login"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Sign in
      </Link>
    );
  }

  const { user } = state;
  const initial = (user.display_name ?? user.email).charAt(0).toUpperCase();

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onBlur={() => window.setTimeout(() => setOpen(false), 150)}
        aria-label="User menu"
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {initial}
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-20 mt-2 min-w-[180px] rounded-md border border-border bg-background p-1 shadow-md"
        >
          <div className="px-3 py-2 text-xs text-muted-foreground">
            {user.display_name ? (
              <>
                <p className="font-medium text-foreground">{user.display_name}</p>
                <p className="mt-0.5 truncate">{user.email}</p>
              </>
            ) : (
              <p className="truncate">{user.email}</p>
            )}
          </div>
          <div className="my-1 border-t border-border" />
          <Link
            href="/collection"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Bookmark className="size-3.5" aria-hidden="true" />
            My collection
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              logout();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogOut className="size-3.5" aria-hidden="true" />
            Sign out
          </button>
        </div>
      ) : null}
    </div>
  );
}
