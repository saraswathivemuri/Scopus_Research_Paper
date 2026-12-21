import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Page";
import { TextPage } from "@/components/site/ConferenceContent";
import { seo } from "@/components/site/content";
import { conf } from "@/data/conference";

export const Route = createFileRoute("/academic-partnership")({
  head: () => seo("Academic Partnership", "Institutional and academic partnership opportunities."),
  component: () => (
    <Page>
      <TextPage title="Academic Partnership">
        <p>
          Academic institutions and professional organizations are invited to collaborate with SCOPE
          in developing international research exchange and conference participation.
        </p>
        <h3>Partnership Areas</h3>
        <ul>
          <li>Faculty and student participation.</li>
          <li>Scientific committee and review collaboration.</li>
          <li>Institutional promotion and knowledge exchange.</li>
          <li>Special sessions and invited academic programs.</li>
        </ul>
        <p>
          To discuss a partnership proposal, email{" "}
          <a href={`mailto:${conf.email}`} className="text-teal underline">
            {conf.email}
          </a>
          .
        </p>
      </TextPage>
    </Page>
  ),
});
