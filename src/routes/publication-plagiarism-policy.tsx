import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { GalleryBanner, GalleryFooter } from "@/routes/gallery";

export const Route = createFileRoute("/publication-plagiarism-policy")({
  head: () =>
    seo(
      "Plagiarism",
      "SCOPE plagiarism policy, academic integrity standards, and guidance for authors.",
    ),
  component: PlagiarismPolicy,
});

const importantLinks = [
  ["Editorial Board", "/editorial-board"],
  ["Plagiarism", "/publication-plagiarism-policy"],
  ["Organize", "/organize"],
  ["Collaborate", "/collaboration"],
  ["General Instructions", "/general-instructions"],
] as const;

const plagiarismTypes = [
  "Copying text, data, or images without appropriate citation.",
  "Paraphrasing or summarizing someone else's ideas or work without giving credit.",
  "Submitting a paper or work that has been previously published or submitted elsewhere without disclosure.",
  "Using another person’s research or findings without permission or proper acknowledgment.",
];

const policyItems = [
  "Zero Tolerance: SCOPE has a zero-tolerance policy toward plagiarism. Any submission found to contain plagiarized content will be rejected immediately.",
  "Detection Process: All submitted papers, presentations, and research will be subjected to plagiarism detection tools to ensure that all content is original and properly cited.",
  "Consequences for Plagiarism: If plagiarism is detected in a submitted work, the author(s) will be notified and the paper will be disqualified from the conference or publication process. Further action may be taken, including blacklisting the author from future submissions or events.",
  "Author Responsibility: It is the responsibility of the authors to ensure that all content submitted to SCOPE is original, properly cited, and follows the appropriate academic standards.",
  "Self-Plagiarism: Self-plagiarism, or the reuse of one’s own previously published work without proper citation or permission, is also prohibited.",
];

const avoidanceTips = [
  "Always provide proper citations and references for any work, ideas, or content that is not your own.",
  "Ensure that all quotes and paraphrases are accurately attributed to the original source.",
  "Use plagiarism detection tools before submitting your work to check for any unintentional plagiarism.",
  "When reusing your own previous work, make sure to reference it appropriately.",
];

function PolicySection({
  title,
  image,
  imageAlt,
  children,
}: {
  title: string;
  image: string;
  imageAlt: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8 grid items-start gap-5 md:grid-cols-[260px_minmax(0,1fr)] md:gap-7">
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        className="aspect-square w-full max-w-[260px] object-contain object-center"
      />
      <div>
        <h2 className="text-lg font-bold text-[#167a43]">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function PlagiarismPolicy() {
  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <GalleryBanner />
      <main className="bg-white py-8">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-[2fr_0.95fr] lg:gap-10">
          <article className="text-[13px] leading-[1.7] text-[#6b7280]">
            <h1 className="text-xl font-bold text-[#202b3a] sm:text-2xl">Plagiarism</h1>
            <span className="mt-3 block h-[4px] w-24 bg-[#2fa34a]" aria-hidden="true" />
            <p className="mt-5">
              At the Scholarly Centre for Outreach, Publishing and Education (SCOPE), we are
              committed to maintaining the highest standards of academic integrity. Plagiarism is
              a serious offense and goes against the core values of research and scholarship. To
              ensure a fair and transparent process for all authors and participants, we have
              established a strict plagiarism policy that applies to all submissions, including
              conference papers, journal articles, and other academic works.
            </p>

            <PolicySection
              title="What is Plagiarism?"
              image="https://scoperesearch.org/images/PlagiarismImage.jpg"
              imageAlt="Academic integrity and plagiarism"
            >
              <p className="mt-2">
                Plagiarism is the act of using someone else's work, ideas, or intellectual property
                without proper acknowledgment or citation. This includes, but is not limited to:
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-6">
                {plagiarismTypes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </PolicySection>

            <PolicySection
              title="Our Plagiarism Policy"
              image="https://scoperesearch.org/images/policy.jpg"
              imageAlt="SCOPE plagiarism policy"
            >
              <ul className="mt-2 list-disc space-y-1 pl-6">
                {policyItems.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </PolicySection>

            <PolicySection
              title="How to Avoid Plagiarism"
              image="https://scoperesearch.org/images/avoid.png"
              imageAlt="Guidance on avoiding plagiarism"
            >
              <ul className="mt-2 list-disc space-y-1 pl-6">
                {avoidanceTips.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </PolicySection>

            <p className="mt-7">
              For more information or inquiries about our plagiarism policy, please contact us at{" "}
              <a className="font-bold text-[#167a43] underline" href="mailto:support@scoperesearch.org">
                support@scoperesearch.org
              </a>
              .
            </p>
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
