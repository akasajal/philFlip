import type { Metadata } from "next";

import { AuthorsPage } from "@/features/authors/components/authors-page";

export const metadata: Metadata = {
  title: "Authors",
};

export default function Page() {
  return <AuthorsPage />;
}
