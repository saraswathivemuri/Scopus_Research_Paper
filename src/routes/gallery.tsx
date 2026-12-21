import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Globe2,
  GraduationCap,
  Users,
} from "lucide-react";
import type { FormEvent } from "react";
import { z } from "zod";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { conf, img } from "@/data/conference";
import { FacebookIcon } from "@/components/site/SiteHeader";

const galleryPhotos = [
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85",
    alt: "Audience attending a conference presentation",
  },
  {
    src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=85",
    alt: "Presentation screen in a conference hall",
  },
  {
    src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=85",
    alt: "Microphone ready for a conference speaker",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85",
    alt: "Researchers discussing ideas around a laptop",
  },
  {
    src: "https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=1400&q=85",
    alt: "Attendees listening to a conference session",
  },
  {
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    alt: "Colleagues collaborating on a project",
  },
  {
    src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1400&q=85",
    alt: "Speaker presenting to a small conference audience",
  },
  {
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85",
    alt: "University lecture hall prepared for a conference",
  },
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85",
    alt: "Students taking part in a classroom discussion",
  },
  {
    src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85",
    alt: "Research team working together at a table",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
    alt: "Facilitator leading a collaborative workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85",
    alt: "Attendee using a laptop during a session",
  },
  {
    src: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=1400&q=85",
    alt: "Large audience listening to a speaker",
  },
  {
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=85",
    alt: "Instructor speaking with participants in a classroom",
  },
  {
    src: "https://images.unsplash.com/photo-1560439514-4e9645039924?auto=format&fit=crop&w=1400&q=85",
    alt: "Conference attendees gathered in an exhibition hall",
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85",
    alt: "Team sharing ideas during a working session",
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85",
    alt: "Students studying and collaborating in a library",
  },
  {
    src: "https://images.unsplash.com/photo-1561489396-888724a1543d?auto=format&fit=crop&w=1400&q=85",
    alt: "Panelists taking part in a conference discussion",
  },
  {
    src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1400&q=85",
    alt: "University students celebrating together on campus",
  },
  {
    src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=85",
    alt: "Attendees meeting at a professional event",
  },
  {
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85",
    alt: "Collaborators sharing ideas around a worktable",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
    alt: "Small group discussing research together",
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=85",
    alt: "Colleagues collaborating at desktop computers",
  },
  {
    src: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=85",
    alt: "Researchers discussing work in a meeting",
  },
  {
    src: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1400&q=85",
    alt: "Audience seated for a conference presentation",
  },
  {
    src: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=1400&q=85",
    alt: "Attendee taking notes during a talk",
  },
] as const;

const gallerySearchSchema = z.object({
  album: z.enum(["conference-highlights"]).optional(),
  photo: z.coerce
    .number()
    .int()
    .min(0)
    .max(galleryPhotos.length - 1)
    .optional()
    .catch(undefined),
});

export const Route = createFileRoute("/gallery")({
  validateSearch: gallerySearchSchema,
  head: () => seo("Gallery", "Browse photographs and highlights from SCOPE conferences."),
  component: Gallery,
});

function Gallery() {
  const { album, photo } = Route.useSearch();
  const viewingPhoto = album === "conference-highlights" && photo !== undefined;

  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <GalleryBanner />
      <div className="bg-white py-10 sm:py-12">
        {viewingPhoto && photo !== undefined ? (
          <section className="mx-auto max-w-6xl px-4 sm:px-8">
            <Link
              to="/gallery"
              search={{}}
              className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Gallery
            </Link>
            <figure className="overflow-hidden bg-black">
              <img
                src={galleryPhotos[photo].src}
                alt={galleryPhotos[photo].alt}
                width={1600}
                height={1067}
                className="mx-auto max-h-[75vh] w-full object-contain"
              />
            </figure>
            <nav aria-label="Photo navigation" className="mt-5 flex items-center justify-between">
              {photo > 0 ? (
                <Link
                  to="/gallery"
                  search={{ album: "conference-highlights", photo: photo - 1 }}
                  className="inline-flex items-center gap-2 border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-800 transition-colors hover:bg-gray-100"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Previous
                </Link>
              ) : (
                <span />
              )}
              <span className="text-sm tabular-nums text-gray-600">
                {String(photo + 1).padStart(2, "0")} /{" "}
                {String(galleryPhotos.length).padStart(2, "0")}
              </span>
              {photo < galleryPhotos.length - 1 ? (
                <Link
                  to="/gallery"
                  search={{ album: "conference-highlights", photo: photo + 1 }}
                  className="inline-flex items-center gap-2 border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-800 transition-colors hover:bg-gray-100"
                >
                  Next
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </section>
        ) : (
          <section id="photo-grid" className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h2 className="inline-block border-b-[3px] border-[#1d8a3f] pb-2 text-2xl font-bold uppercase tracking-wide text-[#111827] sm:text-3xl">
                Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {galleryPhotos.map(({ src, alt }, index) => (
                <Link
                  key={src}
                  to="/gallery"
                  search={{ album: "conference-highlights", photo: index }}
                  aria-label={`View conference photo ${index + 1}`}
                  className="group block aspect-[4/3] w-full overflow-hidden bg-gray-100"
                >
                  <img
                    src={src}
                    alt={alt}
                    width={900}
                    height={675}
                    loading={index < 8 ? "eager" : "lazy"}
                    className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </Page>
  );
}

export function GalleryBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-[#edf7ef]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_30%,rgba(75,143,91,.09)_0,transparent_28%),linear-gradient(135deg,#f6fbf7_0%,#edf7ef_68%,#dcefdc_100%)]" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[65%] bg-white/20 [clip-path:polygon(0_0,100%_0,70%_100%,0_100%)]"
      />
      <div className="mx-auto grid min-h-[620px] max-w-[1920px] grid-cols-1 lg:grid-cols-[43%_57%]">
        <div className="z-10 flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12 xl:px-[72px]">
          <img
            src={img.logo}
            alt={`${conf.org} logo`}
            width={520}
            height={180}
            className="h-28 w-[500px] max-w-full object-contain object-left sm:h-36"
          />
          <div className="mt-4 h-px w-[430px] max-w-full bg-gradient-to-r from-[#1d8a3f] to-[#83c96f]" />
          <h1 className="mt-7 max-w-[520px] text-3xl font-bold leading-[1.02] tracking-tight text-[#0d6b35] sm:text-[46px]">
            Advancing
            <br />
            Scholarly
            <br />
            Communication.
          </h1>
          <p className="mt-5 max-w-[430px] text-xl leading-[1.12] text-[#1f2937] sm:text-[28px]">
            Empowering Education
            <br />
            for a Global Impact.
          </p>

          <div className="mt-10 grid max-w-[520px] grid-cols-4 gap-2">
            {(
              [
                [BookOpen, "PUBLISHING", "SUPPORT"],
                [Users, "ACADEMIC", "OUTREACH"],
                [GraduationCap, "EDUCATION", "INITIATIVES"],
                [Globe2, "GLOBAL", "ENGAGEMENT"],
              ] as const
            ).map(([Icon, line1, line2]) => (
              <div key={String(line1)} className="min-w-0">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#0d7a3d] text-white sm:size-16">
                  <Icon className="size-6 sm:size-8" strokeWidth={2} />
                </div>
                <p className="mt-3 text-center text-[10px] font-bold leading-tight text-[#1f2937]">
                  {String(line1)}
                  <br />
                  {String(line2)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden min-h-[620px] overflow-hidden bg-[#1d8a3f] lg:block">
          <div
            aria-hidden="true"
            className="absolute -left-[17%] -top-[24%] h-[52%] w-[76%] rotate-[16deg] bg-[#b5df40]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-[30%] -left-[8%] h-[46%] w-[82%] rotate-[-17deg] bg-[#82c94e]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-[20%] -right-[13%] h-[52%] w-[82%] rotate-[-17deg] bg-[#16883d]"
          />
          <img
            src={galleryPhotos[0].src}
            alt={galleryPhotos[0].alt}
            className="absolute inset-0 h-full w-full object-cover object-[50%_45%]"
          />
          <div className="absolute left-[5%] top-[10%] h-[38%] w-[40%] -rotate-[2deg] overflow-hidden border-[6px] border-white bg-white [clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)] shadow-[0_0_0_5px_#78bd47,0_12px_30px_rgba(0,0,0,.28)]">
            <img
              src={galleryPhotos[1].src}
              alt={galleryPhotos[1].alt}
              className="h-full w-full object-cover object-[50%_35%]"
            />
          </div>
          <div className="absolute bottom-[8%] left-[1%] h-[39%] w-[43%] rotate-[1deg] overflow-hidden border-[6px] border-white bg-white [clip-path:polygon(18%_0,100%_0,82%_100%,0_100%)] shadow-[0_0_0_5px_#1d8a3f,0_12px_30px_rgba(0,0,0,.3)]">
            <img
              src={galleryPhotos[2].src}
              alt={galleryPhotos[2].alt}
              className="h-full w-full object-cover object-[50%_42%]"
            />
          </div>
          <div className="absolute bottom-5 right-5 z-20 rounded-sm bg-[#0b0d0c]/75 px-6 py-3 text-[15px] font-semibold tracking-wide text-white">
            www.scoperesearch.org
          </div>
        </div>
      </div>
    </section>
  );
}

export function GalleryFooter() {
  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string") {
      throw new Error("The newsletter form is missing its email address.");
    }

    const subject = encodeURIComponent("SCOPE newsletter subscription");
    const body = encodeURIComponent(`Please send newsletter updates to ${email}.`);
    window.location.href = `mailto:${conf.email}?subject=${subject}&body=${body}`;
  }

  return (
    <footer className="relative overflow-hidden bg-[#0c0d0e] text-white/85">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(22,101,52,0.22),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.35fr_0.85fr_0.85fr_1.25fr] lg:gap-12 lg:px-10">
        <div>
          <Link
            to="/"
            className="inline-block rounded-xs bg-white px-2.5 py-1.5"
            aria-label="SCOPE home"
          >
            <img
              src={img.logo}
              alt={`${conf.org} logo`}
              width={140}
              height={44}
              loading="lazy"
              className="h-9 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/80">
            The Scholarly Centre for Outreach, Publishing and Education (SCOPE) is a premier
            platform dedicated to empowering researchers, innovators, and professionals by fostering
            collaboration, innovation, and knowledge dissemination.
          </p>
          <a
            href={conf.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="SCOPE on Facebook"
            className="mt-5 inline-flex size-9 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
          >
            <FacebookIcon className="size-4" />
          </a>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold text-white">Quick Links</h2>
          <ul className="space-y-2.5 text-xs text-white/85">
            <li>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                About
              </Link>
            </li>
            <li>
              <Link
                to="/advisory-board"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                Advisory Board
              </Link>
            </li>
            <li>
              <Link
                to="/upcoming-conferences"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                Upcoming Conference
              </Link>
            </li>
            <li>
              <Link
                to="/collaboration"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                Collaboration
              </Link>
            </li>
            <li>
              <Link
                to="/author-guidelines"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                Author Guidelines
              </Link>
            </li>
            <li>
              <Link
                to="/virtual-guidelines"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                General Instructions
              </Link>
            </li>
            <li>
              <Link
                to="/invitation-letter"
                className="inline-flex items-center gap-1.5 font-medium text-[#ef4444] hover:underline"
              >
                <ChevronRight className="size-3.5 text-[#ef4444]" aria-hidden="true" />
                Invitation Letter
              </Link>
            </li>
            <li>
              <Link
                to="/digital-library"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                Digital Library
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold text-white">For Researchers</h2>
          <ul className="space-y-2.5 text-xs text-white/85">
            <li>
              <Link
                to="/apply-to-speak"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                Speaker Application
              </Link>
            </li>
            <li>
              <Link
                to="/publication-opportunities"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                Publication
              </Link>
            </li>
            <li>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              >
                <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
                Gallery
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold text-white">NewsLetter</h2>
          <p className="mb-4 text-xs leading-relaxed text-white/80">
            Sign Up to Our Newsletter to Get Latest Updates &amp; Services
          </p>
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex border border-white/35 bg-black/40"
          >
            <label className="sr-only" htmlFor="gallery-newsletter-email">
              Your email
            </label>
            <input
              id="gallery-newsletter-email"
              name="email"
              type="email"
              required
              placeholder="Enter Your Email"
              className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-xs text-white outline-hidden placeholder:text-white/50 focus-visible:ring-2 focus-visible:ring-[#f03e1d]"
            />
            <button
              type="submit"
              aria-label="Request newsletter updates"
              className="grid w-12 shrink-0 place-items-center bg-[#f03e1d] text-white transition-colors hover:bg-[#d93416]"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <p className="relative mx-auto max-w-[1320px] border-t border-white/10 px-5 py-4 text-center text-xs text-white/75 sm:px-8 lg:px-10">
        Copyright © {new Date().getFullYear()} {conf.org}. All rights reserved.{" "}
        <Link to="/publication-plagiarism-policy" className="hover:text-white hover:underline">
          Terms &amp; Condition
        </Link>
      </p>
    </footer>
  );
}
