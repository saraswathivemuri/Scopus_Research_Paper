import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  ChartNoAxesCombined,
  ChevronRight,
  Globe,
  List,
  Mail,
  Mic,
  Network,
  Phone,
  Play,
  Send,
  Star,
  Trophy,
  UsersRound,
} from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { conf } from "@/data/conference";

const rolesAndResponsibilities = [
  "Manage event processes to ensure efficient coordination and smooth execution of conference activities.",
  "Support communication between speakers, participants, and organizing members for effective coordination.",
  "Assist in planning schedules, session flow, and logistical arrangements.",
  "Contribute to aligning conference activities with planned objectives and timelines.",
  "Ensure proper handling of participant engagement and event updates.",
  "Maintain organized execution of tasks throughout the conference lifecycle.",
  "Promote SCOPE initiatives within academic and professional networks.",
];

const eligibilityCriteria = [
  "Hold a Master's degree or higher qualification in a relevant field.",
  "Have experience in event coordination, academic support, or administrative roles.",
  "Possess strong organizational and communication skills.",
  "Be actively involved in academic, institutional, or professional activities.",
  "Demonstrate the ability to manage responsibilities efficiently.",
  "Show commitment to supporting academic events and collaborative initiatives.",
];

const benefitsOfJoining = [
  {
    icon: Award,
    description:
      "Receive a Certificate of Appreciation recognizing your contribution to event organization.",
  },
  {
    icon: Star,
    description: "Be featured as an Organizing Committee Member on official platforms.",
  },
  {
    icon: Mic,
    description: "Opportunity to serve as a Session Chair or Keynote Speaker based on involvement.",
  },
  {
    icon: Network,
    description:
      "Participate in coordinating and connecting keynote speakers and session contributors.",
  },
  {
    icon: Play,
    description: "Gain access to conference sessions and recordings for professional development.",
  },
  {
    icon: ChartNoAxesCombined,
    description: "Improve visibility of your profile through SCOPE promotional activities.",
  },
  {
    icon: Globe,
    description: "Build connections with academicians, researchers, and professionals globally.",
  },
];

function ContentBadge({ icon: Icon, children }: { icon: typeof List; children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#a9d8b2] bg-[#edf7ef] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#16843a]">
      <Icon className="size-3" aria-hidden="true" />
      {children}
    </span>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2 className="mt-4 text-xl font-bold text-[#182b1c] sm:text-[22px]">{children}</h2>
      <span className="mt-1.5 block h-[3px] w-10 bg-[#35ad59]" aria-hidden="true" />
    </>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2 rounded-r-lg border border-[#c5e7cc] border-l-[3px] border-l-[#2ca34b] bg-[#f4faf5] px-3 py-3 text-[13px] leading-5 text-[#243329]"
        >
          <ChevronRight className="mt-0.5 size-3.5 shrink-0 text-[#209548]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export const Route = createFileRoute("/organizing-committee")({
  head: () =>
    seo(
      "Organizing Committee Eligibility",
      "Eligibility criteria for the ICDMBT-27 organizing committee.",
    ),
  component: () => (
    <Page>
      <section className="relative isolate min-h-[364px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#102b17] via-[#123b20] to-[#0d2916] px-6 py-9 text-white sm:px-11 sm:py-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_35%,rgba(44,139,61,0.2),transparent_55%)]"
        />
        <div className="max-w-4xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#219447]">
              <li>Organizing Committee</li>
              <li aria-hidden="true">
                <ChevronRight className="size-3" />
              </li>
              <li>Operations, Duties &amp; Eligibility</li>
            </ol>
          </nav>

          <h1 className="mt-4 text-2xl font-bold leading-tight sm:text-[28px]">
            About the Organizing Committee - <span className="text-[#2a9b45]">SCOPE</span>
          </h1>
          <p className="mt-1 text-[13px] uppercase tracking-wide text-white/60">
            Operations, Duties &amp; Eligibility
          </p>
          <span className="mt-5 block h-[3px] w-[52px] bg-[#2b9d4c]" aria-hidden="true" />
          <p className="mt-5 max-w-3xl text-sm leading-[1.7rem] text-white/90">
            The SCOPE Organizing Committee is responsible for managing conference operations,
            coordinating activities, and ensuring that all event processes are executed efficiently.
            The committee includes professionals who contribute to delivering well-structured and
            successful academic events.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/join-committee"
              className="inline-flex items-center gap-2 rounded-md bg-[#238d3e] px-6 py-3 text-xs font-bold uppercase text-white transition-colors hover:bg-[#2da54b]"
            >
              <Send className="size-4" aria-hidden="true" />
              Join Organizing Committee
            </Link>
            <Link
              to="/committee-team"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 text-xs font-bold uppercase text-white transition-colors hover:bg-white/10"
            >
              <UsersRound className="size-4" aria-hidden="true" />
              Meet Our Committee
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-[#c5e7cc] border-t-[3px] bg-white p-5 sm:p-8">
        <ContentBadge icon={List}>Roles &amp; Responsibilities</ContentBadge>
        <SectionHeading>
          Roles &amp; <span className="text-[#2b9f4c]">Responsibilities</span>
        </SectionHeading>
        <Checklist items={rolesAndResponsibilities} />
      </section>

      <section className="mt-5 rounded-xl border border-[#c5e7cc] border-t-[3px] bg-white p-5 sm:p-8">
        <ContentBadge icon={Star}>Eligibility Criteria</ContentBadge>
        <SectionHeading>
          Eligibility <span className="text-[#2b9f4c]">Criteria</span>
        </SectionHeading>
        <Checklist items={eligibilityCriteria} />
      </section>

      <section className="mt-5 rounded-xl border border-[#c5e7cc] border-t-[3px] bg-white p-5 sm:p-8">
        <ContentBadge icon={Trophy}>Benefits of Joining</ContentBadge>
        <SectionHeading>
          Benefits of <span className="text-[#2b9f4c]">Joining</span>
        </SectionHeading>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {benefitsOfJoining.map(({ icon: Icon, description }) => (
            <li
              key={description}
              className="rounded-xl border border-[#c5e7cc] bg-[#f4faf5] p-4 text-[13px] leading-5 text-[#243329]"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-lg border border-[#a9d8b2] bg-[#dff2e3] text-[#218f43]">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <p className="mt-3">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-5 rounded-xl border border-[#c5e7cc] border-t-[3px] bg-white p-5 sm:p-8">
        <ContentBadge icon={Send}>Join the Organizing Committee</ContentBadge>
        <div className="mt-4 flex flex-col gap-5 rounded-xl bg-gradient-to-r from-[#102b17] to-[#174423] px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <h2 className="text-lg font-bold">Join Organizing Committee</h2>
            <p className="mt-1 text-[13px] text-white/75">
              Be part of the team that powers world-class academic conferences at SCOPE.
            </p>
          </div>
          <Link
            to="/join-committee"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-white px-5 py-3 text-xs font-bold uppercase text-white transition-colors hover:bg-[#238d3e]"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
            Apply Now
          </Link>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-[#c5e7cc] border-t-[3px] bg-white p-5 sm:p-8">
        <ContentBadge icon={Phone}>Need Assistance?</ContentBadge>
        <SectionHeading>
          Need <span className="text-[#2b9f4c]">Assistance?</span>
        </SectionHeading>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <a
            href={conf.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[#c5e7cc] bg-[#f4faf5] p-4 text-[#16843a] transition-colors hover:bg-[#eaf6ed]"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-lg bg-[#218f43] text-white">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#849b8a]">
                Call / WhatsApp
              </span>
              <span className="mt-1 block text-sm font-bold">{conf.phone}</span>
            </span>
          </a>
          <a
            href={`mailto:${conf.email}`}
            className="flex items-center gap-3 rounded-xl border border-[#c5e7cc] bg-[#f4faf5] p-4 text-[#16843a] transition-colors hover:bg-[#eaf6ed]"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-lg bg-[#218f43] text-white">
              <Mail className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#849b8a]">
                Email
              </span>
              <span className="mt-1 block text-sm font-bold">{conf.email}</span>
            </span>
          </a>
        </div>
      </section>
    </Page>
  ),
});
