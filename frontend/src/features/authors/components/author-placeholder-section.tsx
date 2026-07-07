import { PlaceholderSection } from "@/components/ui/placeholder-section";

type AuthorPlaceholderSectionProps = {
  title: string;
  description: string;
};

export function AuthorPlaceholderSection({
  title,
  description,
}: AuthorPlaceholderSectionProps) {
  return <PlaceholderSection title={title} description={description} />;
}
