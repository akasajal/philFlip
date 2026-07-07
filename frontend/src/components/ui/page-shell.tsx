import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className }: PageShellProps) {
  return (
    <Container className={cn("py-8 sm:py-12", className)}>
      {children}
    </Container>
  );
}
