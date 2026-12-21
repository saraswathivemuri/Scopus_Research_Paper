import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpenCheck,
  Compass,
  FileCheck2,
  Globe2,
  Layers3,
  Mail,
  Phone,
  SearchCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { conf } from "@/data/conference";

export const Route = createFileRoute("/journal-publication")({
  head: () =>
    seo(
      "Journal Publication",
      "Learn about journal opportunities, publication stages, and the peer-review process for SCOPE researchers.",
    ),
  component: JournalPublication,
});

const insights: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: BookOpenCheck,
    title: "Indexed Journal Opportunities",
    description:
      "Suitable research may be considered by journals indexed in databases such as Scopus, Web of Science, SCI, PubMed, and Google Scholar.",
  },
  {
    icon: Globe2,
    title: "International Research Fit",
    description:
      "We aim to align each manuscript with journals relevant to its topic, audience, and scholarly standards.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Based Assessment",
    description:
      "Submissions are assessed for academic contribution, clarity, and technical readiness before journal consideration.",
  },
  {
    icon: Compass,
    title: "Relevant Journal Selection",
    description:
      "Potential publication venues are identified with attention to the manuscript’s scope and subject area.",
  },
  {
    icon: FileCheck2,
    title: "Author Preparation",
    description:
      "Authors receive guidance on preparing their work to meet the formatting and submission requirements of a selected journal.",
  },
  {
    icon: Sparkles,
    title: "Wider Research Reach",
    description:
      "Publication in a suitable journal can help increase a study’s visibility and connect it with a broader academic audience.",
  },
];

const publicationStages = [
  {
    title: "Manuscript Submission",
    description:
      "Authors submit their manuscript through the conference’s official submission channel.",
  },
  {
    title: "Initial Screening",
    description: "The submission is checked for completeness, relevance, and basic requirements.",
  },
  {
    title: "Originality Check",
    description: "The work is reviewed for originality and appropriate citation of sources.",
  },
  {
    title: "Academic Evaluation",
    description: "Reviewers assess the manuscript’s clarity, structure, and research contribution.",
  },
  {
    title: "Revision",
    description: "Authors may be asked to respond to feedback and revise their manuscript.",
  },
  {
    title: "Publication Decision",
    description:
      "Eligible manuscripts proceed according to the standards and policies of the publication.",
  },
  {
    title: "Editing and Preparation",
    description: "Approved work is prepared with final language and formatting corrections.",
  },
  {
    title: "Publication Confirmation",
    description: "Authors are provided with publication details when the work is published.",
  },
];

const reviewStages = [
  {
    title: "Initial Assessment",
    description:
      "A first check confirms submission requirements and relevance to the research area.",
  },
  {
    title: "Reviewer Assignment",
    description: "The manuscript is assigned to reviewers whose expertise fits its subject.",
  },
  {
    title: "Evaluation Criteria",
    description:
      "Reviewers consider originality, methodology, clarity, accuracy, and contribution.",
  },
  {
    title: "Confidential Review",
    description: "The review is handled confidentially to support a fair and impartial assessment.",
  },
  {
    title: "Reviewer Feedback",
    description: "Authors receive constructive comments to help strengthen their manuscript.",
  },
  {
    title: "Author Revisions",
    description:
      "Authors address the review comments and submit an updated version where required.",
  },
  {
    title: "Further Assessment",
    description:
      "Revised work may be reviewed again to confirm that key feedback has been addressed.",
  },
  {
    title: "Editorial Decision",
    description:
      "The editorial team considers reviewer recommendations and publication requirements.",
  },
  {
    title: "Final Approval",
    description:
      "A final decision is made after the required quality and review checks are complete.",
  },
];

function JournalPublication() {
  return (
    <Page variant="plain">
      <div>
        <nav
          aria-label="Journal publication sections"
          className="sticky top-0 z-30 border-b border-[#e5ebe6] bg-white/95 backdrop-blur"
        >
          <div className="mx-auto flex max-w-[1320px] justify-center gap-8 overflow-x-auto px-5 py-3 text-xs font-medium text-[#425147] sm:gap-10">
            <a href="#insights" className="whitespace-nowrap hover:text-[#14743b]">
              Journal Insights
            </a>
            <a href="#publication" className="whitespace-nowrap hover:text-[#14743b]">
              Publication Process
            </a>
            <a href="#review" className="whitespace-nowrap hover:text-[#14743b]">
              Review Process
            </a>
          </div>
        </nav>

        <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#f3f9f1] to-[#e9f5e6]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-1/2 -z-10 -translate-y-1/2 text-[150px] font-black leading-none tracking-tight text-[#0e6b35]/[0.045] sm:text-[240px] lg:text-[300px]"
          >
            SCOPE
          </span>
          <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#377b49]">
              <span
                aria-hidden="true"
                className="mr-3 inline-block h-px w-6 bg-[#77b641] align-middle"
              />
              Journals
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-[#17211a] sm:text-5xl lg:text-6xl">
              Journal Publication <em className="text-[#14743b]">Platform</em> for Researchers
            </h1>
          </div>
        </section>

        <section id="insights" className="scroll-mt-14 bg-white px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[0.85fr_1.7fr] lg:gap-12">
            <div>
              <span className="inline-flex rounded-full bg-[#edf6e9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#34784a]">
                Journal Insights
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-[#1d2921]">
                Publication Insights &amp; Opportunities
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#59665e]">
                SCOPE supports researchers in exploring publication options across academic
                disciplines. Manuscripts are matched with potential journals according to their
                subject, research depth, and contribution.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#59665e]">
                Journal consideration is subject to registration and presentation requirements,
                editorial scope, review outcomes, and each publication’s policies.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {insights.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-xl border border-[#e7eee7] bg-[#f2f7f1] p-5"
                >
                  <Icon className="size-6 text-[#1b7940]" aria-hidden="true" />
                  <h3 className="mt-3 text-sm font-bold text-[#23372a]">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#59665e]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="publication"
          className="scroll-mt-14 relative overflow-hidden bg-[#0f642e] px-5 py-12 text-white sm:px-8 sm:py-16"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-0 text-[220px] font-black leading-none text-white/[0.025]"
          >
            S
          </span>
          <div className="relative mx-auto max-w-[1320px]">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b8df9b]">
              Publication Process
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Publication Process &amp; Stages
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {publicationStages.map((stage, index) => (
                <article
                  key={stage.title}
                  className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.06] p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-[#c5e5ad]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                      Stage {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-white">{stage.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-white/65">{stage.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="review" className="scroll-mt-14 bg-[#eef4ef] px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-[1320px]">
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#34784a]">
              Review Process
            </span>
            <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <h2 className="max-w-2xl text-3xl font-bold leading-tight text-[#1d2921]">
                  Peer Review Process &amp; Evaluation System
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#59665e]">
                  A structured review helps assess the quality, credibility, and relevance of each
                  manuscript before a publication decision is made.
                </p>
              </div>
              <aside className="rounded-lg border-l-2 border-[#81b958] bg-white p-5 text-sm leading-6 text-[#4c5a50]">
                <strong className="text-[#25382b]">A careful, consistent process.</strong> Review
                feedback supports academic integrity and gives authors clear guidance for revision.
              </aside>
            </div>

            <ol className="mt-8 space-y-3">
              {reviewStages.map((stage, index) => (
                <li key={stage.title} className="flex items-start gap-4">
                  <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border border-[#a5c99c] bg-[#f9fcf9] text-xs font-bold text-[#317b45]">
                    {index + 1}
                  </span>
                  <article className="min-w-0 flex-1 rounded-xl border border-[#e6ece7] bg-white px-5 py-4">
                    <h3 className="text-sm font-bold text-[#24352a]">{stage.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-[#59665e]">{stage.description}</p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white px-5 py-10 sm:px-8 sm:py-12">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-5 rounded-2xl bg-[#103f24] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-sm leading-6 text-white/85">
              Questions about journal publication or the review process? Our team can help.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <a
                href={`mailto:${conf.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[#c5e5ad] hover:bg-white/10"
              >
                <Mail className="size-4" aria-hidden="true" />
                {conf.email}
              </a>
              <a
                href={conf.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[#c5e5ad] hover:bg-white/10"
              >
                <Phone className="size-4" aria-hidden="true" />
                {conf.phone}
              </a>
            </div>
            <Link
              to="/paper-submission"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-white underline underline-offset-4 hover:text-[#c5e5ad]"
            >
              Paper submission <SearchCheck className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </Page>
  );
}
