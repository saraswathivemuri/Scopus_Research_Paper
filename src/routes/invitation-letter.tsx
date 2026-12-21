import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  Gavel,
  Mail,
  Paperclip,
  Search,
  Send,
  Shield,
} from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { GalleryFooter } from "@/routes/gallery";
import { conf } from "@/data/conference";

export const Route = createFileRoute("/invitation-letter")({
  head: () =>
    seo(
      "Invitation Letter",
      "Information for registered participants requesting an official SCOPE conference invitation letter.",
    ),
  component: InvitationLetter,
});

const requestSteps = [
  {
    title: "Registration Completion",
    description:
      "Complete the conference registration and ensure that payment is successfully processed.",
    icon: Check,
  },
  {
    title: "Submission of Required Details",
    description:
      "A Registration Form link will be shared after confirmation. Participants must submit all necessary information accurately.",
    icon: CreditCard,
  },
  {
    title: "Verification Stage",
    description:
      "The submitted information will be reviewed for completeness and correctness.",
    icon: Search,
  },
  {
    title: "Issuance of Letter",
    description:
      "Upon successful verification, the Invitation Letter will be issued and sent to the participant’s registered email address.",
    icon: Send,
  },
];

const importantInformation = [
  {
    title: "Approval Disclaimer:",
    description:
      "The Invitation Letter does not influence or guarantee approval decisions.",
    icon: Gavel,
  },
  {
    title: "Processing Timeline:",
    description:
      "Processing timelines vary depending on the country and authority. Early application is strongly recommended.",
    icon: Clock3,
  },
  {
    title: "Official Communication Channel:",
    description: "All Invitation Letters will be issued only through:",
    icon: Mail,
  },
  {
    title: "Security Notice:",
    description:
      "Any communication received from unauthorized sources should be reported immediately.",
    icon: Shield,
  },
];

const additionalNotes = [
  "Invitation Letters are issued only after successful completion of registration and submission requirements",
  "Participants must ensure that all submitted details are accurate to avoid delays",
  "Early application is recommended to prevent last-minute complications",
  "Scholarly Centre for Outreach, Publishing and Education is not responsible for decisions or delays caused by external authorities",
];

function InvitationLetter() {
  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <section className="relative isolate flex min-h-[315px] items-center overflow-hidden bg-gradient-to-r from-[#f6faf4] to-[#e2f1d5]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-1/2 -z-10 -translate-y-1/2 select-none text-[clamp(150px,18vw,270px)] font-black leading-none tracking-[-0.08em] text-[#187537]/[0.055]"
        >
          SCOPE
        </span>
        <div className="mx-auto w-full max-w-[1720px] px-6 py-12 sm:px-10 lg:px-16">
          <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.32em] text-[#155f34] sm:text-xs">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[#6cb94c]" />
            Scholarly Centre for Outreach, Publishing and Education
          </p>
          <h1 className="mt-7 max-w-[580px] text-5xl font-bold leading-[1.05] text-[#202020] sm:text-[52px]">
            Conference
            <br />
            <span className="italic text-[#236b2b]">Participation</span> Letter
          </h1>
        </div>
      </section>
      <main className="bg-[#f1f5ef] px-4 py-8 sm:px-6 lg:py-10">
        <div className="mx-auto grid max-w-[1120px] items-start gap-7 lg:grid-cols-2 lg:gap-9">
          <div className="space-y-7">
            <section className="rounded-2xl border-t-[5px] border-[#17652b] bg-white px-6 py-7 shadow-[0_12px_30px_rgba(27,56,35,.08)] sm:px-9 sm:py-9">
              <p className="inline-flex rounded-full border border-[#d2e8c4] bg-[#f1f8e9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#236b2b]">
                Scholarly Centre for Outreach, Publishing and Education
              </p>
              <h2 className="mt-5 text-2xl font-bold leading-tight text-[#1d2938] sm:text-[30px]">
                Conference Participation Letter
              </h2>
              <p className="mt-5 text-[14px] leading-[1.8] text-[#465264]">
                The Scholarly Centre for Outreach, Publishing and Education issues an official
                Invitation Letter to participants who have successfully completed their conference
                registration. This document serves as confirmation of participation and is provided
                in English for submission to the relevant authorities as part of the application
                process.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-lg border border-[#cde5bd] bg-[#f0f7e9] p-4 text-[13px] font-semibold leading-relaxed text-[#284b2e]">
                <AlertTriangle
                  className="mt-0.5 size-5 shrink-0 fill-[#17652b] text-white"
                  aria-hidden="true"
                />
                <p>
                  Please note that this letter is issued solely as a supporting document and does
                  not guarantee approval, as all decisions are made independently by embassies or
                  consulates.
                </p>
              </div>
            </section>

            <section className="relative overflow-hidden rounded-2xl bg-[#176027] px-6 py-7 text-white shadow-[0_12px_30px_rgba(27,56,35,.12)] sm:px-9 sm:py-9">
              <h2 className="text-2xl font-bold">Important Information</h2>
              <ul className="mt-6 space-y-5">
                {importantInformation.map(({ title, description, icon: Icon }) => (
                  <li key={title} className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                      <Icon className="size-5 text-white" aria-hidden="true" />
                    </span>
                    <div className="pt-0.5 text-[13px] leading-relaxed">
                      <h3 className="font-bold text-[#c5e99b]">{title}</h3>
                      <p className="mt-1 text-white/95">
                        {description}
                        {title === "Official Communication Channel:" && (
                          <>
                            {" "}
                            <a className="font-bold underline" href={`mailto:${conf.email}`}>
                              {conf.email}
                            </a>
                          </>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="space-y-7">
            <section className="rounded-2xl bg-white px-6 py-7 shadow-[0_12px_30px_rgba(27,56,35,.08)] sm:px-8 sm:py-9">
              <h2 className="text-2xl font-bold text-[#1d2938]">
                Invitation Letter Request Process
              </h2>
              <p className="mt-2 text-[13px] text-[#6b7280]">
                Participants are required to complete the following steps:
              </p>
              <ol className="relative mt-8 space-y-6 before:absolute before:bottom-7 before:left-[17px] before:top-5 before:w-px before:bg-[#a8d58a]">
                {requestSteps.map(({ title, description, icon: Icon }) => (
                  <li key={title} className="relative flex gap-3">
                    <span className="z-10 flex size-[36px] shrink-0 items-center justify-center rounded-full border-2 border-[#329348] bg-white text-[#17652b]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="flex-1 rounded-lg border border-[#d6e8cd] bg-[#f0f7e9] px-5 py-5">
                      <h3 className="text-[15px] font-bold text-[#17652b]">{title}</h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#273548]">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border-l-[5px] border-[#287b35] bg-white px-6 py-7 shadow-[0_12px_30px_rgba(27,56,35,.08)] sm:px-8 sm:py-8">
              <h2 className="flex items-center gap-3 text-xl font-bold text-[#17652b]">
                <Paperclip className="size-5 text-[#77b94f]" aria-hidden="true" />
                Additional Notes
              </h2>
              <ul className="mt-6 space-y-4">
                {additionalNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-[13px] leading-relaxed text-[#273548]"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-[18px] shrink-0 fill-[#89c96c] text-white"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
    </Page>
  );
}
