import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Page";
import { ApplicationForm } from "@/components/site/ConferenceContent";
import { seo } from "@/components/site/content";

export const Route = createFileRoute("/listener-registration")({
  head: () =>
    seo("Listener Registration", "Register to attend ICDMBT-27 as a physical or virtual listener."),
  component: () => (
    <Page>
      <ApplicationForm
        title="Listener / Attendee Registration"
        description="Use this form to register interest in attending conference sessions as a physical or virtual listener."
        success="Your listener registration details have been submitted for follow-up."
        type="listener"
      />
    </Page>
  ),
});
