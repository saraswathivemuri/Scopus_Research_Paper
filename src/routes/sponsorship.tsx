import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Page";
import { TextPage } from "@/components/site/ConferenceContent";
import { seo } from "@/components/site/content";
import { conf } from "@/data/conference";

export const Route = createFileRoute("/sponsorship")({
  head: () => seo("Sponsorship", "Conference sponsorship and exhibition opportunities."),
  component: () => (
    <Page>
      <TextPage title="Sponsor Our Conference">
        <p>
          Sponsorship provides organizations with an opportunity to connect with researchers,
          educators, industry professionals, and institutional leaders attending the conference.
        </p>
        <h3>Sponsorship Opportunities</h3>
        <ul>
          <li>Conference-wide and session sponsorship.</li>
          <li>Exhibition and information display opportunities.</li>
          <li>Digital recognition across conference communication.</li>
          <li>Brand visibility in physical and virtual participation environments.</li>
        </ul>
        <p>
          For available packages and proposal details, contact{" "}
          <a href={`mailto:${conf.email}`} className="text-teal underline">
            {conf.email}
          </a>{" "}
          or call {conf.phone}.
        </p>
      </TextPage>
    </Page>
  ),
});
