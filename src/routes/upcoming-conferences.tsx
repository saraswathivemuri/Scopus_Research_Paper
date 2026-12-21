import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";
import { img } from "@/data/conference";
import { GalleryBanner } from "@/routes/gallery";
import { GalleryFooter } from "@/routes/gallery";

export const Route = createFileRoute("/upcoming-conferences")({
  head: () =>
    seo(
      "Upcoming Conferences",
      "Browse upcoming SCOPE international conferences by country, city, and date.",
    ),
  component: UpcomingConferences,
});

const months = [
  "Dec 2026",
  "Jan 2027",
  "Feb 2027",
  "Mar 2027",
  "Apr 2027",
  "May 2027",
  "Jun 2027",
];

const conferences = [
  {
    title: "International Conference on Geological Hazards and Risk Assessment",
    code: "ICGHRA-26",
    country: "Albania",
    city: "Rogner",
    month: "Dec 2026",
    date: "23–24 Dec 2026",
    day: "23",
    monthLabel: "Dec 2026",
    image: img.gallery[4],
  },
  {
    title: "International Conference on Telecommunications Analytics with Big Data",
    code: "ICTABDA-26",
    country: "Albania",
    city: "Rogner",
    month: "Dec 2026",
    date: "23–24 Dec 2026",
    day: "23",
    monthLabel: "Dec 2026",
    image: img.gallery[5],
  },
  {
    title: "International Conference on Digital Marketplaces and Business Transformation",
    code: "ICDMBT-27",
    country: "Brazil",
    city: "Rio De Janeiro",
    month: "Jan 2027",
    date: "5–6 Jan 2027",
    day: "5",
    monthLabel: "Jan 2027",
    image: img.gallery[0],
  },
  {
    title: "International Conference on Sustainable Education and Global Research",
    code: "ICSEGR-27",
    country: "United Kingdom",
    city: "London",
    month: "Feb 2027",
    date: "18–19 Feb 2027",
    day: "18",
    monthLabel: "Feb 2027",
    image: img.gallery[6],
  },
];

function UpcomingConferences() {
  const [activeMonth, setActiveMonth] = useState("Dec 2026");
  const [country, setCountry] = useState("Albania");
  const [city, setCity] = useState("Rogner");

  const visible = conferences.filter(
    (conference) =>
      conference.month === activeMonth &&
      conference.country === country &&
      conference.city === city,
  );

  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <GalleryBanner />
      <main className="bg-[#f3f6f4] py-10">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          {/* Page Heading */}
          <h1 className="text-2xl font-bold text-[#1e2b3a]">
            Upcoming Conferences
          </h1>
          <span
            aria-hidden="true"
            className="mt-2.5 block h-[3px] w-20 rounded-full bg-gradient-to-r from-[#31a64a] to-[#0a4b34]"
          />

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
            {/* Sidebar Filters */}
            <aside className="space-y-6">
              <div className="overflow-hidden rounded-lg bg-white shadow-[0_6px_20px_rgba(15,23,42,0.06)]">
                <h2 className="bg-gradient-to-r from-[#0a4b34] to-[#1f9d45] px-5 py-3 text-base font-bold text-white">
                  Conference by Country
                </h2>
                <div className="p-4">
                  <select
                    value={country}
                    onChange={(event) => setCountry(event.target.value)}
                    aria-label="Conference country"
                    className="h-11 w-full rounded-md border border-[#d6ddd9] bg-white px-3 text-sm text-[#3d4a57] outline-none focus:border-[#0d7a3d]"
                  >
                    <option>Albania</option>
                    <option>Brazil</option>
                    <option>United Kingdom</option>
                  </select>
                </div>
              </div>

              <div className="overflow-hidden rounded-lg bg-white shadow-[0_6px_20px_rgba(15,23,42,0.06)]">
                <h2 className="bg-gradient-to-r from-[#0a4b34] to-[#1f9d45] px-5 py-3 text-base font-bold text-white">
                  Conference by City
                </h2>
                <div className="p-4">
                  <select
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    aria-label="Conference city"
                    className="h-11 w-full rounded-md border border-[#d6ddd9] bg-white px-3 text-sm text-[#3d4a57] outline-none focus:border-[#0d7a3d]"
                  >
                    <option>Rogner</option>
                    <option>Rio De Janeiro</option>
                    <option>London</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* Main White Card Container */}
            <section className="min-w-0 rounded-2xl bg-white p-4 shadow-[0_10px_35px_rgba(15,23,42,0.06)] sm:p-10">
              {/* Month Tabs */}
              <div className="flex flex-wrap items-end gap-x-8 gap-y-3 border-b border-[#e5e9e7]">
                {months.map((month) => (
                  <button
                    key={month}
                    type="button"
                    onClick={() => setActiveMonth(month)}
                    className={`-mb-px pb-3.5 text-sm font-bold transition-colors ${
                      activeMonth === month
                        ? "border-b-[3px] border-[#1d8a3f] text-[#1d8a3f]"
                        : "border-b-[3px] border-transparent text-[#263548] hover:text-[#1d8a3f]"
                    }`}
                  >
                    {month}
                  </button>
                ))}
              </div>

              {/* Conference Cards */}
              {visible.length > 0 ? (
                <div className="mt-10 grid gap-10 md:grid-cols-2">
                  {visible.map((conference) => (
                    <article key={conference.code} className="relative flex min-w-0 flex-col">
                      {/* Top Row: Rounded Image + Date Badge & Code */}
                      <div className="relative z-20 flex items-start gap-4">
                        <img
                          src={conference.image}
                          alt={conference.title}
                          className="h-[140px] w-[min(42%,180px)] shrink-0 rounded-2xl object-cover shadow-[0_8px_20px_rgba(15,23,42,0.12)] sm:h-[175px] sm:w-[190px]"
                        />

                        <div className="flex min-w-0 flex-1 flex-col pt-1">
                          <div className="w-full rounded-2xl bg-gradient-to-br from-[#0e6b48] to-[#0a4b34] px-3 py-4 text-white shadow-[0_8px_20px_rgba(13,95,67,0.22)] sm:px-5">
                            <strong className="block text-2xl font-bold leading-none sm:text-3xl">
                              {conference.day}
                            </strong>
                            <span className="mt-2 block text-[10px] font-bold uppercase tracking-wide sm:text-xs">
                              {conference.monthLabel}
                            </span>
                          </div>

                          <div className="mt-4 pl-1">
                            <span className="block text-sm font-bold text-[#1e2b3a]">
                              {conference.code}
                            </span>
                            <p className="mt-0.5 text-xs text-[#586878]">
                              {conference.city}, {conference.country}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Middle Overlapping Title Box */}
                      <div className="relative z-10 -mt-5 ml-5 mr-1 rounded-2xl border-l-[3px] border-[#0d7a3d] bg-white px-5 pb-9 pt-8 shadow-[0_10px_28px_rgba(15,23,42,0.08)]">
                        <h2 className="min-h-[48px] text-[15px] font-bold leading-snug text-[#1e2b3a]">
                          {conference.title}
                        </h2>
                      </div>

                      {/* Bottom Overlapping Date & Action Bar */}
                      <div className="relative z-20 -mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#0d7a3d] bg-white px-4 py-2 shadow-[0_8px_20px_rgba(15,23,42,0.08)]">
                        <span className="whitespace-nowrap text-sm font-bold text-[#1e2b3a]">
                          {conference.date}
                        </span>
                        <Link
                          to="/registration"
                          className="rounded-lg bg-gradient-to-r from-[#0a4b34] to-[#137a45] px-3 py-2 text-xs font-bold text-white transition-opacity hover:opacity-95 sm:px-4"
                        >
                          View conference →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-10 rounded-xl border border-[#dfe5e2] bg-[#f9fbfa] px-6 py-12 text-center text-sm text-[#586878]">
                  No conferences are available for this selection.
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </Page>
  );
}