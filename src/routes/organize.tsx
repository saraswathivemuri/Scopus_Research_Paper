import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { GalleryBanner, GalleryFooter } from "@/routes/gallery";

export const Route = createFileRoute("/organize")({
  head: () =>
    seo(
      "Organize an International Conference",
      "Partner with SCOPE to organize an international conference at your university or institution.",
    ),
  component: OrganizeConference,
});

const importantLinks = [
  ["Editorial Board", "/editorial-board"],
  ["Plagiarism", "/publication-plagiarism-policy"],
  ["Organize", "/organize"],
  ["Collaborate", "/collaboration"],
  ["General Instructions", "/general-instructions"],
] as const;

const services = [
  [
    "Sponsorship:",
    "SCOPE can sponsor 50% of the total cost incurred in organizing the conference, easing the financial load on your institution.",
  ],
  [
    "Expert Review & Publication Process:",
    "Our expert Technical Panel will handle the Publication and Review process, ensuring that your conference content meets the highest academic standards.",
  ],
  [
    "Timely Proceedings Delivery:",
    "SCOPE-conference services will guarantee that Proceedings are delivered accurately, either in electronic or printed format, on time.",
  ],
  [
    "Journal Publication:",
    "Selected papers from your conference will be published in various issues of SCOPE-associated international journals, providing global visibility for the contributors.",
  ],
  [
    "Event Promotion:",
    "The conference will be launched and promoted on the SCOPE portal, helping to reach a wider audience and increasing exposure for all involved.",
  ],
] as const;

function OrganizeConference() {
  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <GalleryBanner />
      <main className="bg-white py-8">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-[2fr_0.95fr] lg:gap-10">
          <article className="text-[13px] leading-[1.7] text-[#6b7280]">
            <h1 className="text-xl font-bold text-[#202b3a] sm:text-2xl">
              Organize an International Conference at Your University/Institution
            </h1>
            <span className="mt-3 block h-[4px] w-24 bg-[#2fa34a]" aria-hidden="true" />
            <p className="mt-5">
              Are you interested in hosting an International Conference at your university or
              institution? The Scholarly Centre for Outreach, Publishing and Education (SCOPE)
              provides a prestigious platform for academic institutions to collaborate with us in
              organizing impactful conferences. If you would like to partner with us, please send
              an email with a detailed profile of yourself and your institution.
            </p>
            <p className="mt-3">
              Contact us at{" "}
              <a
                className="font-bold text-[#167a43] underline"
                href="mailto:support@scoperesearch.org"
              >
                support@scoperesearch.org
              </a>
              .
            </p>

            <h2 className="mt-7 text-lg font-bold text-[#167a43]">
              Services We Offer to Your University/Institution
            </h2>
            <ul className="mt-3 list-disc space-y-3 pl-6">
              {services.map(([title, description]) => (
                <li key={title}>
                  <strong className="text-[#273548]">{title}</strong> {description}
                </li>
              ))}
            </ul>

            <p className="mt-6">
              By hosting a conference with SCOPE, your institution will have the opportunity to
              showcase cutting-edge research and create valuable networks with global experts.
            </p>
            <p className="mt-4">
              We look forward to your partnership and discussing how we can successfully organize a
              conference together!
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
