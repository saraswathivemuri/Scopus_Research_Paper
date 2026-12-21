import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Page";
import { ApplicationForm } from "@/components/site/ConferenceContent";
import { seo } from "@/components/site/content";

export const Route = createFileRoute("/join-committee")({
  head: () =>
    seo("Join Organizing Committee", "Apply to join the organizing committee for ICDMBT-27."),
  component: () => (
    <Page showSideExtras={false}>
      <ApplicationForm
        title="Join Organizing Committee"
        description="Professionals and academicians are invited to join the SCOPE Organizing Committee and contribute to the planning and delivery of academic conferences and events."
        success="Thank you for applying to join the SCOPE Organizing Committee. Your application has been submitted successfully, and our team will review your details."
        type="committee"
      />
    </Page>
  ),
});
