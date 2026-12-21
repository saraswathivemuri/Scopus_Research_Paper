import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/Page";
import { conf } from "@/data/conference";
import { Eyebrow, seo } from "@/components/site/content";

const qualifications = [
  "Faculty members, senior researchers, or industry professionals with significant research contributions",
  "Hold a postgraduate qualification (M.Tech, M.Sc., MBA, MA, or equivalent), with preference for PhD or postdoctoral experience",
  "Demonstrated record of publications in peer-reviewed journals or high-impact research",
  "Expertise in advanced research, applied innovation, or interdisciplinary studies",
  "Experience in delivering research talks, leading academic workshops, or guiding scholarly projects",
] as const;

const speakerRoles = [
  "Deliver a 15–20 minute presentation during their assigned session",
  "Present research breakthroughs, interdisciplinary studies, or global best practices",
  "Engage in discussions and answer questions from international participants",
  "Contribute to high-level academic knowledge exchange",
] as const;

const preparationRequirements = [
  "Submit a concise abstract or presentation summary for review",
  "Provide presentation slides and a professional biography before the event",
  "Ensure submitted material is original, research-focused, and academically robust",
  "Follow session schedules and conference guidelines",
  "Participate in a technical orientation if presenting online",
] as const;

const speakerBenefits = [
  [
    "Official Recognition",
    "Recognition as an official conference speaker at an international forum",
  ],
  [
    "Speaker Certificate",
    "A speaker certificate issued by Scholarly Centre for Outreach, Publishing and Education",
  ],
  [
    "Global Audience",
    "An opportunity to present work to a global academic and professional audience",
  ],
  ["Elite Networking", "Networking with senior researchers, academicians, and industry experts"],
  ["Session Recordings", "Access to all conference session recordings"],
  ["SCOPE Website Feature", "Recognition on the SCOPE website as a featured speaker"],
  [
    "Future Collaborations",
    "Opportunities to participate in future international conferences and collaborations",
  ],
] as const;

export const Route = createFileRoute("/speaker-criteria")({
  head: () =>
    seo("Speaker Criteria", "Eligibility and selection criteria for SCOPE conference speakers."),
  component: () => (
    <Page variant="sidebar" showSideExtras={false} showIndexLogos={false}>
      <div className="space-y-0">
        <section className="grid gap-8 px-5 py-8 sm:px-8 sm:py-10 xl:grid-cols-[1fr_1.05fr] xl:gap-10">
          <div>
            <Eyebrow>Speaker Criteria</Eyebrow>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-[38px]">
              Academic Qualifications for Speakers
            </h1>
            <p className="mt-6 text-sm leading-6 text-foreground">
              Scholarly Centre for Outreach, Publishing and Education invites senior academicians,
              researchers, and industry leaders to participate as speakers in its international
              conferences. These sessions focus on high-impact research, interdisciplinary
              innovations, and global scholarly insights, providing an exclusive platform for
              experts to present their work to an international academic audience. SCOPE encourages
              collaboration among scholars, research institutions, and industry organizations
              worldwide. Speakers contribute to shaping global academic discussions and advancing
              applied and theoretical research in their respective fields.
            </p>
            <p className="mt-4 text-sm leading-6 text-foreground">
              Applicants interested in speaking at SCOPE conferences should generally meet the
              following criteria:
            </p>
            <div className="mt-5 rounded-xl border border-brand-soft bg-secondary p-4 text-sm leading-6 text-foreground">
              <span className="mr-3 font-bold text-brand-bright" aria-hidden="true">
                ★
              </span>
              Preference will be given to speakers with international research collaborations,
              patents, or leadership roles in their field.
            </div>
          </div>
          <ol className="space-y-2">
            {qualifications.map((qualification, index) => (
              <li
                key={qualification}
                className="flex gap-3 rounded-xl border border-border bg-muted px-4 py-3 text-sm leading-6 text-foreground"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-brand-soft bg-secondary text-xs font-bold text-primary">
                  {index + 1}
                </span>
                <span>{qualification}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-8 bg-brand-dark px-5 py-10 text-primary-foreground sm:px-8 sm:py-12 xl:grid-cols-2 xl:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-soft before:h-px before:w-6 before:bg-brand-soft">
              Role
            </p>
            <h2 className="mt-3 text-2xl font-bold sm:text-[30px]">Role of Conference Speakers</h2>
            <ol className="mt-6 space-y-3">
              {speakerRoles.map((role, index) => (
                <li
                  key={role}
                  className="flex gap-4 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-4 text-sm leading-6"
                >
                  <span className="shrink-0 font-bold text-brand-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{role}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="xl:border-l xl:border-primary-foreground/10 xl:pl-10">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-soft before:h-px before:w-6 before:bg-brand-soft">
              Preparation
            </p>
            <h2 className="mt-3 text-2xl font-bold sm:text-[30px]">
              Speaker Preparation Requirements
            </h2>
            <ul className="mt-6 space-y-3">
              {preparationRequirements.map((requirement) => (
                <li
                  key={requirement}
                  className="flex gap-3 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-4 text-sm leading-6"
                >
                  <span
                    className="flex size-5 shrink-0 items-center justify-center rounded bg-primary-foreground/15 text-xs font-bold text-brand-soft"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-tint px-5 py-10 sm:px-8 sm:py-12">
          <Eyebrow>Benefits</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-[38px]">
            Benefits of Being a SCOPE Speaker
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
            {speakerBenefits.map(([title, description], index) => (
              <li
                key={title}
                className="group relative rounded-2xl border border-border bg-background p-5 transition duration-200 before:absolute before:left-0 before:top-0 before:h-0.5 before:w-0 before:rounded-full before:bg-brand-bright before:transition-all before:duration-200 hover:-translate-y-1 hover:border-brand-soft hover:shadow-lift hover:before:w-1/2 active:-translate-y-1 active:border-brand-soft active:shadow-lift active:before:w-1/2 sm:p-6"
              >
                <span className="text-4xl font-bold leading-none text-brand-soft/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-base font-bold text-brand-dark">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-6 bg-ink px-5 py-10 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-12">
          <div>
            <h2 className="text-2xl font-bold sm:text-[30px]">Ready to speak?</h2>
            <p className="mt-1 text-sm text-primary-foreground/70">
              For additional information, reach out to us directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${conf.email}`}
              className="rounded-full bg-primary px-5 py-3 text-sm font-medium hover:bg-brand-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <span className="mr-2 text-brand-soft" aria-hidden="true">
                ●
              </span>
              {conf.email}
            </a>
            <a
              href={conf.phoneHref}
              className="rounded-full border border-primary-foreground/15 bg-primary-foreground/5 px-5 py-3 text-sm font-medium hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
            >
              <span className="mr-2 text-brand-soft" aria-hidden="true">
                ●
              </span>
              {conf.phone}
            </a>
          </div>
        </section>
      </div>
    </Page>
  ),
});
