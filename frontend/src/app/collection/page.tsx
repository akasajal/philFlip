import type { Metadata } from "next";

import { CollectionPage } from "@/features/collections/components/collection-page";

export const metadata: Metadata = {
  title: "Your collection",
};

export default function Page() {
  return <CollectionPage />;
}
