import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenText, CircleCheck, FileText, Info, Plus } from "lucide-react";
import { seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";
import { conf } from "@/data/conference";

export const Route = createFileRoute("/call-for-papers")({
  head: () =>
    seo(
      "Call for Papers",
      "Topics and submission areas invited for ICDMBT-27 in E-Commerce, Business and Marketing.",
    ),
  component: CallForPapers,
});

const topics = [
  "Digital marketplaces and financial innovation",
  "Impact of e-commerce on traditional businesses",
  "Challenges in digital business transformation",
  "Role of technology in marketplace dynamics",
  "Future of consumer behavior in digital markets",
  "Data analytics for marketplace strategies",
  "Ethics in digital marketplace operations",
  "Trends in online consumer trust and security",
  "Impact of social media on digital sales",
  "Innovations in digital payment systems",
  "Future of logistics in e-commerce",
  "Digital marketing strategies for marketplace growth",
  "Challenges of competition in digital markets",
  "Impact of mobile technology on e-commerce",
  "Sustainability in digital marketplace practices",
  "Future skills for e-commerce professionals",
  "Data privacy considerations in online transactions",
  "Best practices for digital marketplace management",
  "Impact of globalization on digital commerce",
  "Future of customer experience in e-commerce",
];

function CallForPapers() {
  return (
    <Page
      variant="sidebar"
      stickyHeader
      showConferenceUpdates={false}
      showUsefulLinks={false}
      showSubscription={false}
    >
      <section className="rounded-2xl border border-brand-soft bg-brand-tint px-5 py-10 shadow-card sm:px-8 sm:py-12 lg:mx-[7%] lg:px-10 lg:py-16">
        <h1 className="text-center text-3xl font-extrabold leading-tight text-primary sm:text-4xl">
          Call For Papers
        </h1>

        <div className="mx-auto mt-4 max-w-3xl space-y-4 text-center text-sm leading-relaxed text-muted-foreground">
          <p>
            The <strong className="text-foreground">({conf.short})</strong> emphasizes
            interdisciplinary collaboration by bringing together experts from diverse fields. It
            encourages research that integrates multiple perspectives to address complex global
            challenges.
          </p>
          <p>
            Key areas such as{" "}
            <strong className="text-foreground">E Commerce, Business, Marketing</strong> are
            explored to promote cross-domain knowledge exchange and collaborative innovation.
          </p>
          <p>
            Authors are invited to submit papers addressing, but not limited to, the following
            areas:
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl rounded-r-2xl border-l-4 border-primary bg-background p-5 shadow-card sm:p-8">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {topics.map((topic, index) => (
              <li
                key={topic}
                className={`flex min-h-[72px] items-center gap-3 rounded-md bg-brand-tint px-4 py-3 text-[13px] font-semibold leading-relaxed text-foreground lg:col-span-2 ${
                  index === 18 ? "lg:col-start-2" : index === 19 ? "lg:col-start-4" : ""
                }`}
              >
                <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-brand-soft" />
                {topic}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article className="min-h-[250px] rounded-xl border-t-4 border-primary bg-background p-6 shadow-card">
            <span className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-brand-tint text-primary">
              <FileText className="size-5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-primary">Assessment</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              All submissions will undergo peer review to ensure quality and interdisciplinary
              relevance. Accepted papers will be presented and considered for publication in
              journals and conference proceedings.
            </p>
          </article>
          <article className="min-h-[250px] rounded-xl border-t-4 border-primary bg-background p-6 shadow-card">
            <span className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-brand-tint text-primary">
              <Info className="size-5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-primary">Registration</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              Registering for the conference provides access to keynote sessions, technical
              presentations, and networking opportunities with global experts.
            </p>
          </article>
          <article className="min-h-[250px] rounded-xl border-t-4 border-primary bg-background p-6 shadow-card sm:col-span-2 lg:col-span-1">
            <span className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-brand-tint text-primary">
              <BookOpenText className="size-5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-primary">Publication</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              Publishing through the conference enhances the visibility of your research and
              connects your work with a broader academic audience.
            </p>
          </article>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/paper-submission"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-[13px] font-bold text-primary-foreground shadow-card transition-colors hover:bg-brand-bright"
          >
            <Plus className="size-4" aria-hidden="true" />
            Submit Your Research Work
          </Link>
          <Link
            to="/registration"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-primary bg-background px-6 py-3 text-[13px] font-bold text-primary transition-colors hover:bg-brand-tint"
          >
            <CircleCheck className="size-4" aria-hidden="true" />
            Register Now
          </Link>
        </div>
      </section>
    </Page>
  );
}
