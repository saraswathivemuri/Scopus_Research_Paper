import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SpeakerCard } from "@/components/site/cards";
import { seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";
import { pastSpeakers } from "@/data/people";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/past-speakers")({
  head: () => seo("Past Speakers", "Global speakers from previous SCOPE conferences."),
  component: () => (
    <Page showSideExtras={false}>
      <div className="space-y-7">
        <section className="rounded-xl bg-white p-5 shadow-sm sm:p-8">
          <h1 className="text-2xl font-extrabold tracking-wide text-ink sm:text-[28px]">
            PAST CONFERENCE <span className="text-brand-bright">SPEAKERS</span>
          </h1>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            SCOPE conferences have featured leading academicians, researchers, and industry experts
            from universities and research organizations worldwide. Their contributions have
            supported interdisciplinary research discussions and strengthened global academic
            collaborations.
          </p>
          <p className="mt-5 rounded-lg border-l-4 border-brand-bright bg-brand-tint px-5 py-5 text-sm font-semibold italic leading-6 text-primary">
            We sincerely appreciate our past speakers for sharing their expertise and supporting
            SCOPE’s mission to promote international research excellence.
          </p>
          <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-ink">
              Interested in speaking at an upcoming Scholarly Centre for Outreach, Publishing and
              Education conference?
            </p>
            <Link
              to="/apply-to-speak"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border-2 border-primary px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              Submit your application <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="rounded-xl bg-[#f3f7f5] px-4 py-8 sm:px-7 sm:py-10">
          <h2 className="mb-8 text-center text-xl font-extrabold tracking-wide text-primary sm:text-2xl">
            OUR ESTEEMED PAST KEYNOTE SPEAKERS
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pastSpeakers.map((speaker) => (
              <li key={speaker.name}>
                <SpeakerCard s={speaker} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Page>
  ),
});
