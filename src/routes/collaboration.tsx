import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { GalleryFooter, GalleryBanner } from "@/routes/gallery";

export const Route = createFileRoute("/collaboration")({
  head: () =>
    seo(
      "Collaboration With SCOPE",
      "Collaborate with SCOPE to organize international conferences at your institution.",
    ),
  component: Collaboration,
});

const importantLinks = [
  ["Editorial Board", "/editorial-board"],
  ["Plagiarism", "/publication-plagiarism-policy"],
  ["Organize", "/organize"],
  ["Collaborate", "/collaboration"],
  ["General Instructions", "/general-instructions"],
] as const;

const managingServices = [
  "Designing, maintaining, and hosting the conference website.",
  "Managing the paper submission, review, and consolidation processes.",
  "Professional marketing of the conference.",
  "Providing high-quality, peer-reviewed conference publications in print, digital, and online formats.",
  "Copyright protection for research and possible indexing and abstracting.",
];

const benefits = [
  "Conference Website Management: Design, maintenance, and hosting of the conference website.",
  "Paper Submission Management: Handling the paper submission process, reviewing, and consolidating submissions.",
  "Author Communication: Maintaining communication with authors throughout the process.",
  "Keynote Speakers: Arranging professional keynote speakers for your event.",
  "Professional Marketing: Marketing the conference to attract a larger audience.",
  "Editing and Formatting: Ensuring the papers are professionally edited and formatted.",
  "Post-conference Sales & Distribution: Handling the sales and distribution of conference materials.",
  "Journal Special Issues: Possible publication of a special issue in affiliated journals.",
  "Extended Paper Publication: Providing opportunities for extended paper publication in journals.",
];

const collaborationSteps = [
  "Choose the Date, Topic, and Venue for the conference.",
  "Send us the Inquiry Form.",
  "Sign the MOU and send it back to us. We will provide you with a signed copy of the MOU.",
  "Collaboration Complete.",
];

function Collaboration() {
  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <GalleryBanner />
      <main className="bg-white py-8">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-[2fr_0.95fr] lg:gap-10">
          <article className="text-[13px] leading-[1.7] text-[#6b7280]">
            <h1 className="text-xl font-bold text-[#202b3a] sm:text-2xl">
              Collaboration with SCOPE
            </h1>
            <span className="mt-3 block h-[4px] w-24 bg-[#2fa34a]" aria-hidden="true" />
            <p className="mt-5">
              SCOPE is looking to collaborate with your institution/organization to organize
              International Conferences at your campus. We are committed to providing full
              scientific, technical, and networking assistance to your client universities and
              colleges.
            </p>

            <h2 className="mt-6 text-lg font-bold text-[#167a43]">Manuscript Requirements</h2>
            <p className="mt-1">
              To provide a world-class publication platform for organizers to publish research
              papers from international conferences, SCOPE seeks to collaborate with colleges,
              universities, and institutional organizers. Our goal is to bring together academicians
              and experts from across the globe to exchange knowledge and ideas, facilitating
              in-depth analysis and updates in various fields of study.
            </p>

            <h2 className="mt-6 text-lg font-bold text-[#167a43]">Managing Conferences</h2>
            <p className="mt-4">
              All quality conferences and papers deserve the widest possible exposure and
              recognition. SCOPE provides expertise in managing and publishing systems to help
              achieve this goal. We offer unmatched capabilities to ensure the success of your
              conference and publication. Our collaboration includes:
            </p>
            <ul className="mt-5 space-y-1">
              {managingServices.map((service) => (
                <li key={service} className="flex gap-2">
                  <span className="font-bold text-[#f04432]" aria-hidden="true">»</span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-6 text-lg font-bold text-[#167a43]">Association Benefits</h2>
            <p className="mt-1">When you collaborate with SCOPE, you receive the following benefits:</p>
            <ul className="mt-5 space-y-1">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex gap-2">
                  <span className="font-bold text-[#f04432]" aria-hidden="true">»</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-6 text-lg font-bold text-[#167a43]">
              How to Collaborate with SCOPE
            </h2>
            <p className="mt-1">
              To begin the collaboration process, please follow these simple steps:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              {collaborationSteps.map((step) => <li key={step}>{step}</li>)}
            </ul>
          </article>

          <aside>
            <h2 className="text-lg font-bold text-[#202b3a]">IMPORTANT LINKS</h2>
            <ul className="mt-3">
              {importantLinks.map(([label, to]) => (
                <li key={label} className="border-b border-[#dedede]">
                  <Link
                    to={to}
                    className="flex items-center gap-2 py-3 text-sm text-[#697586] hover:text-[#167a43]"
                  >
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex min-h-[220px] items-center justify-center overflow-hidden rounded-xl border border-[#d9dce2] bg-[#e5e7eb] p-6 text-center">
              <div>
                <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-[#dfe5e2] bg-white text-xs font-bold text-[#16883d]">
                  SCOPE
                </div>
                <p className="mt-3 max-w-[260px] font-bold leading-snug text-[#202b3a]">
                  Scholarly Centre for Outreach, Publishing and Education - SCOPE
                </p>
                <p className="mt-1 text-xs text-[#6b7280]">Follow us for updates and events</p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </Page>
  );
}
