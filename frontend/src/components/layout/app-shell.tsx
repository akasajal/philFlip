import { BreadcrumbProvider } from "@/components/layout/breadcrumb-context";
import { BreadcrumbSlot } from "@/components/layout/breadcrumb-slot";
import { Footer } from "@/components/layout/footer";
import { MainNav } from "@/components/layout/main-nav";
import { PageTransition } from "@/components/layout/page-transition";
import { CommandPalette } from "@/features/search/components/command-palette";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <BreadcrumbProvider>
      <div className="flex min-h-dvh flex-col bg-background text-foreground">
        <MainNav />
        <CommandPalette />
        <BreadcrumbSlot />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </div>
    </BreadcrumbProvider>
  );
}
