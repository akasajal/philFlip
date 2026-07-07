"use client";

import { EntityDetailPage } from "@/components/ui/entity-detail-page";
import { EntityDetailShell } from "@/components/ui/entity-detail-shell";
import { ReadingBody, ReadingSectionTitle } from "@/components/ui/typography";
import { useStory } from "@/features/stories/hooks/use-stories";

type StoryDetailPageProps = { slug: string };

export function StoryDetailPage({ slug }: StoryDetailPageProps) {
  const query = useStory(slug);

  return (
    <EntityDetailPage query={query} listHref="/stories" listLabel="Stories">
      {(story) => (
        <EntityDetailShell
          entityLabel="Story"
          title={story.title}
          description={story.content ? null : story.summary}
          placeholders={[
            {
              title: "Related philosophers",
              description: "Philosophers connected to this story will appear here soon.",
            },
          ]}
        >
          {story.content ? (
            <div className="mx-auto max-w-3xl space-y-10">
              {story.summary ? (
                <section className="space-y-3">
                  <ReadingSectionTitle>Summary</ReadingSectionTitle>
                  <ReadingBody>{story.summary}</ReadingBody>
                </section>
              ) : null}
              <section className="space-y-3">
                <ReadingSectionTitle>Full story</ReadingSectionTitle>
                <ReadingBody>{story.content}</ReadingBody>
              </section>
            </div>
          ) : null}
        </EntityDetailShell>
      )}
    </EntityDetailPage>
  );
}
