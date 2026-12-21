import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Page";
import { SpeakerApplicationForm } from "@/components/site/SpeakerApplicationForm";
import { seo } from "@/components/site/content";

export const Route = createFileRoute("/apply-to-speak")({
  head: () =>
    seo("Apply to Speak", "Apply as a keynote, invited, or technical speaker at ICDMBT-27."),
  component: () => (
    <Page variant="sidebar" showSideExtras={false} showIndexLogos={false}>
      <SpeakerApplicationForm />
    </Page>
  ),
});
