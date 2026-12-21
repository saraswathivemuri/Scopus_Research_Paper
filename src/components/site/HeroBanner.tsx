import { Link } from "@tanstack/react-router";
import { FileText, SquarePen, UserRound } from "lucide-react";
import { conf, img } from "@/data/conference";

function WorldGlobe() {
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
      <defs>
        <radialGradient id="hero-globe-ocean" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#f4fbff" />
          <stop offset=".62" stopColor="#c8e1f4" />
          <stop offset="1" stopColor="#8fb9dc" />
        </radialGradient>
        <clipPath id="hero-globe-clip">
          <circle cx="50" cy="50" r="48" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#hero-globe-ocean)" />
      <g clipPath="url(#hero-globe-clip)" fill="#f8fcff">
        <path d="m13 29 5-9 10-5 9 2 4 6 8 2-1 7-7 3-4 8-7 3-4 9-6-2-2-8-7-5-3-7z" />
        <path d="m32 47 7 1 4 7-2 8-4 8-3 10-5-8-1-9-4-7 3-7z" />
        <path d="m43 23 7-5 8 2 4 4 8-2 8 4 7 1 4 7-6 5-8-1-5 5-7-2-5 5-7-3-5-6-7 1-4-6z" />
        <path d="m48 38 8-2 7 6-1 9-5 7-3 10-7-4-3-9-4-8 3-6z" />
        <path d="m71 57 8-2 6 5-4 6-8 1-5-4z" />
        <path d="m29 15 4-5 6 2 1 5-5 3z" />
      </g>
      <circle cx="50" cy="50" r="47.5" fill="none" stroke="#fff" strokeOpacity=".7" />
    </svg>
  );
}

function SdgOrbit() {
  return (
    <span
      role="img"
      aria-label="The 17 Sustainable Development Goals orbiting a globe"
      className="relative inline-flex size-28 shrink-0 items-center justify-center rounded-full bg-white shadow-card sm:size-36"
    >
      <img
        src={img.sdgWheel}
        alt=""
        width={160}
        height={160}
        className="sdg-wheel absolute inset-0 size-full object-contain"
      />
      <span className="absolute z-10 inline-flex size-12 items-center justify-center rounded-full bg-white text-[#1672a5] shadow-card sm:size-14">
        <WorldGlobe />
      </span>
    </span>
  );
}

export function HeroBanner({ asHeading = false }: { asHeading?: boolean }) {
  const Title = asHeading ? "h1" : "p";
  return (
    <section aria-label="Conference" className="bg-panel p-2 sm:p-3">
      <div className="relative isolate overflow-hidden px-4 py-8 text-center text-primary-foreground sm:px-8 sm:py-12">
        <img
          src={img.hero}
          alt=""
          fetchPriority="high"
          width={1600}
          height={600}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="hero-overlay absolute inset-0 -z-10" />
        <p className="text-base font-bold text-flex-yellow sm:text-lg">{conf.mode}</p>
        <Title className="mx-auto mt-1 max-w-5xl text-xl font-bold leading-tight sm:text-2xl lg:text-[28px]">
          {conf.name} - ({conf.short})
        </Title>
        <div className="mx-auto mt-5 grid max-w-5xl items-center gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div>
            <div className="mx-auto max-w-xl border-l-4 border-flex-yellow bg-ink/40 px-4 py-2.5 lg:mx-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Conference Theme</p>
              <p className="mt-1 text-[13px] italic sm:text-sm">{conf.theme}</p>
            </div>
            <p className="mt-4 text-base font-bold sm:text-lg">
              {conf.dates} , {conf.city} - {conf.country}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <Link
                to="/listener-registration"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-[13px] font-bold shadow-card hover:bg-brand-bright"
              >
                <SquarePen className="size-3.5" /> Listener Participation
              </Link>
              <Link
                to="/paper-submission"
                className="inline-flex items-center gap-2 rounded-sm bg-teal px-4 py-2 text-[13px] font-bold shadow-card hover:opacity-90"
              >
                <FileText className="size-3.5" /> Present at Conference
              </Link>
            </div>
            <Link
              to="/registration"
              className="mt-4 inline-flex items-center gap-3 text-left hover:opacity-90"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary-foreground/20">
                <UserRound className="size-4" />
              </span>
              <span>
                <span className="block text-sm font-bold">Registration Options →</span>
                <span className="block text-xs opacity-80">
                  Access Flexible Participation Categories
                </span>
              </span>
            </Link>
          </div>
          <Link
            to="/session-tracks"
            aria-label="Explore the Sustainable Development Goals"
            className="flex items-center justify-center gap-4 hover:opacity-90"
          >
            <span className="text-left">
              <span className="block text-base font-bold">Relevant SDGs</span>
              <span className="block text-[10px] uppercase leading-relaxed tracking-[0.2em] opacity-80">
                Sustainable
                <br />
                Development
                <br />
                Goals
              </span>
            </span>
            <SdgOrbit />
          </Link>
        </div>
      </div>
    </section>
  );
}
