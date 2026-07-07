import type { Metadata } from "next";

import { PageShell } from "@/components/ui/page-shell";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "Create account",
};

export default function Page() {
  return (
    <PageShell className="flex min-h-[60vh] items-center justify-center py-12">
      <RegisterForm />
    </PageShell>
  );
}
