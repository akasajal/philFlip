import type { Metadata } from "next";

import { ThemesPage } from "@/features/themes/components/themes-page";

export const metadata: Metadata = {
  title: "Themes",
};

export default function Page() {
  return <ThemesPage />;
}
