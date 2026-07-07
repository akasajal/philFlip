"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

const SECONDARY_LINKS = [
  { label: "Authors", href: "/authors" },
  { label: "Themes", href: "/themes" },
  { label: "Search", href: "/search" },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-4xl py-8 text-center sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Philosophy, followed by association
        </p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-6xl">
          A quiet library for difficult thoughts.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Read quotes, trace themes, and move through philosophy by following
          the relationships between authors, sources, and ideas.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <Link href="/quotes">
              Explore quotes
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          {SECONDARY_LINKS.map((link) => (
            <Button key={link.href} asChild variant="ghost">
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
