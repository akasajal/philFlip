"use client";

import { EntityDetailPage } from "@/components/ui/entity-detail-page";
import { EntityDetailShell } from "@/components/ui/entity-detail-shell";
import { useIdea } from "@/features/ideas/hooks/use-ideas";

type IdeaDetailPageProps = { slug: string };

export function IdeaDetailPage({ slug }: IdeaDetailPageProps) {
  const query = useIdea(slug);

  return (
    <EntityDetailPage query={query} listHref="/ideas" listLabel="Ideas">
      {(idea) => (
        <EntityDetailShell
          entityLabel="Idea"
          title={idea.title}
          description={idea.description}
          placeholders={[
            {
              title: "Related quotes",
              description: "Quotes connected to this idea will appear here soon.",
            },
            {
              title: "Related ideas",
              description: "Connected philosophical concepts will appear here soon.",
            },
          ]}
        />
      )}
    </EntityDetailPage>
  );
}
