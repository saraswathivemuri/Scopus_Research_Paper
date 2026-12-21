import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Bar, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";

export const Route = createFileRoute("/venue")({
  head: () => seo("Venue", "Tentative venue for ICDMBT-27: Hilton Barra Rio de Janeiro, Barra da Tijuca, Brazil."),
  component: Venue,
});

function Venue() {
  return (
    <Page>
      <Panel>
        <Bar as="h1">Venue</Bar>
        <div className="grid gap-4 p-3 md:grid-cols-2">
          <address className="text-base not-italic leading-loose">
            <span className="mb-2 flex items-center gap-2 text-lg text-primary"><MapPin className="size-5" /> Tentative Venue Details :</span>
            <strong>Hilton Barra Rio de Janeiro,</strong><br />
            Av. Embaixador Abelardo Bueno,<br />1430 - Barra da Tijuca,<br />Rio de Janeiro - RJ,<br />22775-040,<br />Brazil
          </address>
          <iframe
            title="Map of Hilton Barra Rio de Janeiro"
            src="https://www.google.com/maps?q=Hilton+Barra+Rio+de+Janeiro&output=embed"
            loading="lazy"
            className="aspect-4/3 w-full border border-border"
          />
        </div>
      </Panel>
    </Page>
  );
}
