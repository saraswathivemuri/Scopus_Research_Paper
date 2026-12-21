import { createFileRoute } from "@tanstack/react-router";
import { AwardCard } from "@/components/site/cards";
import { seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";
import { awards } from "@/data/people";

export const Route = createFileRoute("/best-paper-awards")({
  head: () => seo("Awards", "Recent best paper and conference award recipients."),
  component: () => (
    <Page>
      <section className="bg-panel p-3">
        <h1 className="mb-4 border-b-2 border-primary px-2 py-2 text-xl font-bold text-ink">
          Awards and Recent Awardees
        </h1>
        <ul className="grid gap-4 sm:grid-cols-2">
          {awards.map((award) => (
            <li key={`${award.conf}-${award.winner}`}>
              <AwardCard a={award} />
            </li>
          ))}
        </ul>
      </section>
    </Page>
  ),
});
