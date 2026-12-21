import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { GalleryBanner, GalleryFooter } from "@/routes/gallery";

export const Route = createFileRoute("/editorial-board")({
  head: () =>
    seo(
      "Editorial Board",
      "Editorial and advisory board responsibilities, membership eligibility, and privileges at SCOPE.",
    ),
  component: EditorialBoard,
});

const importantLinks = [
  ["Editorial Board", "/editorial-board"],
  ["Plagiarism", "/publication-plagiarism-policy"],
  ["Organize", "/organize"],
  ["Collaborate", "/collaboration"],
  ["General Instructions", "/general-instructions"],
] as const;

const responsibilities = [
  "Reviewing submitted papers as blind peer reviewers and offering suggestions regarding paper selection for the journal.",
  "Approaching potential authors to submit original papers for publication.",
  "Engaging with editors, publishers, and organizations to establish valuable collaborations.",
  "Endorsing the organization to authors, readers, and subscribers and encouraging colleagues to submit their best research work.",
];

const candidates = [
  "Editors, Associate Editors, and Editorial Board Members from International Journals.",
  "Institutional Heads, Professors, Principal Scientists, and HODs from leading academic and research institutions.",
  "Qualifications: Bachelor's degree with 7+ years of experience, Master's degree, Ph.D., or Postdoctoral qualifications.",
];

const privileges = [
  "Global Networking: Connect with peers from across the world, expanding your professional network.",
  "Recognition: Your name, photo, and affiliation will be listed on the Advisory Board page and Journal Editorial page, enhancing your personal profile.",
  "Special Certificate: Receive a certificate from SCOPE recognizing your contributions as an Advisory/Editorial Board member.",
  "Visibility: Send your articles, publications, and conference photos to be highlighted in our Monthly News for subscribers.",
  "Exclusive Discounts: Enjoy a 20% discount on Conference or Journal Registration starting from the second year of your membership.",
];

function EditorialBoard() {
  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <GalleryBanner />
      <main className="bg-white py-8">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-[2fr_0.95fr] lg:gap-10">
          <article className="text-[13px] leading-[1.7] text-[#6b7280]">
            <h1 className="text-xl font-bold text-[#202b3a] sm:text-2xl">Editorial Board</h1>
            <span className="mt-3 block h-[4px] w-24 bg-[#2fa34a]" aria-hidden="true" />
            <p className="mt-5">
              The Editorial/Advisory Board of the Scholarly Centre for Outreach, Publishing and
              Education (SCOPE) consists of a distinguished group of experts from various fields,
              who play a vital role in shaping the direction of the forum. These members act as
              ambassadors for the organization, bringing their wealth of knowledge, expertise, and
              connections to support the growth and development of the SCOPE community.
            </p>

            <h2 className="mt-6 text-lg font-bold text-[#167a43]">
              Work Responsibilities of the Advisory/Editorial Board
            </h2>
            <p className="mt-1">
              The Advisory/Editorial Board is instrumental in advising and assisting the Conference
              Management Team and editors with the following responsibilities:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              {responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>

            <h2 className="mt-6 text-lg font-bold text-[#167a43]">Who Can Join?</h2>
            <p className="mt-1">
              We welcome individuals with extensive experience and expertise in their respective
              fields to join our Advisory/Editorial Board. Ideal candidates include:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              {candidates.map((candidate) => (
                <li key={candidate}>{candidate}</li>
              ))}
            </ul>

            <h2 className="mt-6 text-lg font-bold text-[#167a43]">Editorial Privileges</h2>
            <p className="mt-1">
              As an Advisory/Editorial Board member, you will enjoy a range of benefits, including:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              {privileges.map((privilege) => (
                <li key={privilege}>{privilege}</li>
              ))}
            </ul>

            <h2 className="mt-6 text-lg font-bold text-[#167a43]">
              How to Join the Advisory/Editorial Board?
            </h2>
            <p className="mt-1">
              Joining the Advisory/Editorial Board is an excellent opportunity for networking and
              enhancing your professional profile. To apply, please send your latest CV along with
              a color photo to:{" "}
              <a className="font-bold text-[#167a43] underline" href="mailto:support@scoperesearch.org">
                support@scoperesearch.org
              </a>
            </p>
            <p className="mt-2">
              <strong className="text-[#202b3a]">Subject Line:</strong> "Application for
              Advisory/Editorial Member for Scholarly Centre for Outreach, Publishing and
              Education"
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
