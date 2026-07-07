import type { Metadata } from "next";

import { HomePage } from "@/features/home/components/home-page";

export const metadata: Metadata = {
  title: "PhilFlip — A quiet library for difficult thoughts",
  description:
    "Read quotes, trace themes, and move through philosophy by following the relationships between authors, sources, and ideas.",
};

export default function Home() {
  return <HomePage />;
}
