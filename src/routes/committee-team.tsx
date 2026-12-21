import { Link, createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { committee } from "@/data/people";
import { GalleryBanner } from "@/routes/gallery";

export const Route = createFileRoute("/committee-team")({
  head: () => seo("Organizing Committee Team", "Members of the ICDMBT-27 organizing committee."),
  component: () => (
    <Page variant="plain">
      <GalleryBanner />
      <section className="bg-[#f7fbf9] pb-10 pt-8">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-[#7a91a5]">
            The SCOPE Organizing Committee Team includes professionals who contribute to managing
            event operations, coordinating activities, and ensuring the successful execution of
            academic conferences.
          </p>

          <div className="mt-8 text-center">
            <h1 className="text-xl font-bold text-[#28364a] sm:text-2xl">
              Organizing Committee Head
            </h1>
            <span className="mx-auto mt-3 block h-[3px] w-20 bg-[#31a64a]" aria-hidden="true" />
          </div>

          <article className="mx-auto mt-8 grid max-w-[540px] grid-cols-[110px_minmax(0,1fr)] items-center gap-5 border border-[#d6dfe6] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,.12)] sm:grid-cols-[120px_minmax(0,1fr)]">
            <img
              src="https://dashboard.ardaconference.com/images/past_speaker/dr-nure-mozammel-kiron_1778376188_Dr_Nure_Mozammel_Kiron.png"
              alt="Prof. Dr. Nure Mozammel Kiron"
              loading="eager"
              className="h-[130px] w-[110px] border border-[#eef1f4] object-cover object-top p-1 shadow-sm sm:w-[120px]"
            />
            <div>
              <h2 className="text-base font-bold leading-snug text-[#28364a] sm:text-lg">
                Prof.Dr. Nure Mozammel Kiron
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5f6d7e]">
                Gonoshasthaya Samaj Vittik Medical College & Hospital,
                <br />
                Bangladesh
              </p>
            </div>
          </article>

          <div className="mt-12">
            <h2 className="text-lg font-bold text-[#28364a] sm:text-xl">
              Organizing Committee Members
            </h2>
            <span className="mt-3 block h-[3px] w-20 bg-[#31a64a]" aria-hidden="true" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {committee.slice(1, 11).map((person) => (
              <article
                key={person.name}
                className="grid min-h-[150px] grid-cols-[130px_minmax(0,1fr)] items-center gap-5 border border-[#e1e5e9] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,.06)]"
              >
                <img
                  src={person.img}
                  alt={person.name}
                  loading="lazy"
                  className="h-[118px] w-[130px] object-cover object-top"
                />
                <div>
                  <h3 className="text-base font-bold text-[#28364a]">{person.name}</h3>
                  <div className="mt-2 space-y-1 text-[13px] leading-snug text-[#5f6d7e]">
                    {person.details.map((detail) => (
                      <p key={detail}>{detail}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-md bg-[#0f5f43] px-6 py-6 text-white shadow-sm sm:flex-row sm:items-center sm:px-8">
            <div>
              <h2 className="text-lg font-bold sm:text-xl">
                Interested in contributing to this team?
              </h2>
              <p className="mt-2 text-sm text-white/85">
                Apply to join the SCOPE Organizing Committee and support the planning and execution
                of our conferences.
              </p>
            </div>
            <Link
              to="/join-committee"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#55ad32] px-5 py-3 text-sm font-bold text-[#123118] transition-colors hover:bg-[#6fc640]"
            >
              <Send className="size-4" aria-hidden="true" />
              Join Organizing Committee
            </Link>
          </div>
        </div>
      </section>
    </Page>
  ),
});
