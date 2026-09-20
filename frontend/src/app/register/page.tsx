import type { Metadata } from "next";

import { PageShell } from "@/components/ui/page-shell";
import { AuthShowcase } from "@/features/auth/components/auth-showcase";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "Create account",
};

export default function Page() {
  return (
    <PageShell className="flex min-h-[75vh] items-center justify-center py-10">
      <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border/80 bg-background shadow-lg md:flex-row md:items-stretch">
        <AuthShowcase
          quote={{
            text: "He who has a why to live can bear almost any how.",
            author: "Friedrich Nietzsche",
            work: "Twilight of the Idols",
          }}
        />
        <div className="flex w-full items-center justify-center p-6 sm:p-10 md:w-1/2">
          <RegisterForm />
        </div>
      </div>
    </PageShell>
  );
}
