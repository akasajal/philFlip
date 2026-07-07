import type { Metadata } from "next";

import { QuotesPage } from "@/features/quotes/components/quotes-page";

export const metadata: Metadata = {
  title: "Quotes",
};

export default function Page() {
  return <QuotesPage />;
}
