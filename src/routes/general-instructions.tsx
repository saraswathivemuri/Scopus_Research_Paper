import { Link, createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { GalleryBanner, GalleryFooter } from "@/routes/gallery";

export const Route = createFileRoute("/general-instructions")({
  head: () =>
    seo(
      "General Instructions",
      "Registration, travel, conduct, schedules, certificates, and support information for SCOPE conference participants.",
    ),
  component: GeneralInstructions,
});

const importantLinks = [
  ["Editorial Board", "/editorial-board"],
  ["Plagiarism", "/publication-plagiarism-policy"],
  ["Organize", "/organize"],
  ["Collaborate", "/collaboration"],
  ["General Instructions", "/general-instructions"],
] as const;

const instructions = [
  {
    title: "1. Registrations",
    items: [
      "Registration Deadline: All participants must complete the registration process before the deadline to secure their spot in the conference.",
      "Payment: The registration fee must be paid in full at the time of registration. Only paid registrations will be considered complete.",
      "Confirmation: After completing registration and payment, you will receive a confirmation email with further details and an invitation letter (if applicable).",
    ],
  },
  {
    title: "2. Visa and Travel",
    items: [
      "If you require a visa, please apply well in advance. The SCOPE Organizing Committee is not responsible for visa issuance, and we advise you to start your application as early as possible.",
      "Should your visa application be denied, SCOPE cannot change the decision made by the embassy.",
    ],
  },
  {
    title: "3. Code of Conduct",
    items: [
      "Participants are expected to adhere to high standards of professional conduct during the conference.",
      "Harassment, inappropriate behavior, or disruptive actions will not be tolerated.",
      "Attendees are expected to engage respectfully in all discussions, both online and in-person.",
    ],
  },
  {
    title: "4. Networking and Interaction",
    items: [
      "Attendees are encouraged to network with fellow researchers, academics, and professionals to exchange knowledge and foster collaboration.",
      "Be prepared to engage in discussions during Q&A sessions, poster presentations, and virtual forums.",
    ],
  },
  {
    title: "5. Event Schedule",
    items: [
      "Please adhere to the conference schedule and be on time for all sessions, including keynote speeches, paper presentations, and panel discussions.",
      "Detailed schedules will be provided to all registered participants prior to the event.",
    ],
  },
  {
    title: "6. Certificate of Participation",
    items: [
      "All registered participants (oral presenters, poster presenters, and attendees) will receive a Certificate of Participation after the event.",
      "Virtual presenters will receive a soft copy of their certificate and conference proceedings after the event concludes.",
    ],
  },
  {
    title: "7. Technical Assistance",
    items: [
      "For any technical support or issues during the conference, please reach out to the dedicated help desk or the support team available on-site or virtually.",
    ],
  },
];

function GeneralInstructions() {
  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <GalleryBanner />
      <main className="bg-white py-8">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-[2fr_0.95fr] lg:gap-10">
          <article className="text-[13px] leading-[1.7] text-[#6b7280]">
            <h1 className="text-xl font-bold text-[#202b3a] sm:text-2xl">General Instructions</h1>
            <span className="mt-3 block h-[4px] w-24 bg-[#2fa34a]" aria-hidden="true" />
            {instructions.map((section) => (
              <section key={section.title} className="mt-6">
                <h2 className="text-lg font-bold text-[#167a43]">{section.title}</h2>
                <ul className="mt-2 list-disc space-y-2 pl-6">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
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
