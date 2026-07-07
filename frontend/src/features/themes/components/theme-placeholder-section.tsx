import { PlaceholderSection } from "@/components/ui/placeholder-section";

type ThemePlaceholderSectionProps = {
  title: string;
  description: string;
};

export function ThemePlaceholderSection({
  title,
  description,
}: ThemePlaceholderSectionProps) {
  return <PlaceholderSection title={title} description={description} />;
}
