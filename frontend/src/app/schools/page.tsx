import type { Metadata } from "next";
import { SchoolsPage } from "@/features/schools/components/schools-page";

export const metadata: Metadata = {
  title: "Schools of Thought & Traditions",
  description:
    "Explore canonical philosophical traditions, from ancient Stoicism and Daoism to German Idealism and Existentialism.",
};

export default function Page() {
  return <SchoolsPage />;
}
