import { ReadingSectionTitle } from "@/components/ui/typography";

type QuoteSourceProps = {
  source: {
    title: string;
  } | null;
};

export function QuoteSource({ source }: QuoteSourceProps) {
  return (
    <section className="space-y-2">
      <ReadingSectionTitle>Source</ReadingSectionTitle>
      <p className="text-xl font-medium text-foreground">
        {source ? source.title : "Unknown source"}
      </p>
    </section>
  );
}
