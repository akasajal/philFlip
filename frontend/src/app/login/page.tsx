import type { Metadata } from "next";

import { PageShell } from "@/components/ui/page-shell";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function Page() {
  return (
    <PageShell className="flex min-h-[60vh] items-center justify-center py-12">
      <LoginForm />
    </PageShell>
  );
}
