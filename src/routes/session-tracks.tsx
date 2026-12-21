import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Page";
import { TextPage } from "@/components/site/ConferenceContent";
import { seo } from "@/components/site/content";
import { tracks } from "@/data/people";

export const Route = createFileRoute("/session-tracks")({
  head: () => seo("Conference Tracks", "Academic session tracks for ICDMBT-27."),
  component: () => (
    <Page>
      <TextPage title="Conference Session Tracks">
        <p>
          This conference covers the following key areas in digital marketplaces and business
          transformation.
        </p>
        <div className="mt-4 space-y-3">
          {tracks.map((track) => (
            <section
              key={track.no}
              className="grid grid-cols-[44px_minmax(0,1fr)] gap-3 border border-border bg-background p-3"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {track.no}
              </span>
              <div>
                <h2 className="text-base font-bold text-primary">{track.title}</h2>
                <p className="mt-1 text-[13px] leading-relaxed">{track.desc}</p>
              </div>
            </section>
          ))}
        </div>
      </TextPage>
    </Page>
  ),
});
