import { Link, useRouter } from "@tanstack/react-router";
import {
  ChevronDown,
  FileText,
  Handshake,
  Home,
  Image,
  Mail,
  Menu,
  Phone,
  SquarePen,
  Star,
  X,
} from "lucide-react";
import { useState } from "react";
import { conf, img, mainNav } from "@/data/conference";

const icons = { home: Home, file: FileText, edit: SquarePen };

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.6-1.6h1.7V4.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.6H7.6V14h2.8v8h3.1z" />
    </svg>
  );
}

function StandardHeader() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);

  return (
    <header>
      <div className="bg-brand-dark text-primary-foreground">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-center gap-x-5 gap-y-1 px-3 py-1.5 text-xs sm:justify-between lg:px-[11%]">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <a href={conf.phoneHref} className="inline-flex items-center gap-1.5 hover:underline">
              <Phone className="size-3" /> {conf.phone}
            </a>
            <a
              href={`mailto:${conf.email}`}
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <Mail className="size-3" /> {conf.email}
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link to="/gallery" className="inline-flex items-center gap-1.5 hover:underline">
              <Image className="size-3" /> Gallery
            </Link>
            <Link to="/sponsorship" className="inline-flex items-center gap-1.5 hover:underline">
              <Star className="size-3" /> Sponsor Our Events
            </Link>
            <Link
              to="/academic-partnership"
              className="inline-flex items-center gap-1.5 rounded bg-brand-bright px-3 py-0.5 font-bold text-brand-deep hover:bg-brand-soft"
            >
              <Handshake className="size-3" /> Academic Partnership
            </Link>
            <a
              href={conf.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="SCOPE on Facebook"
              className="hover:opacity-80"
            >
              <FacebookIcon className="size-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-3 py-1.5 lg:px-6">
          <Link to="/" className="shrink-0" aria-label={`${conf.org} home`}>
            <img
              src={img.logo}
              alt={`${conf.org} logo`}
              width={190}
              height={60}
              className="h-12 w-auto sm:h-14"
            />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Menu"
            className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3 py-2 text-sm font-bold text-primary-foreground xl:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />} Menu
          </button>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex flex-wrap items-center justify-end gap-1">
              {mainNav.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <li key={item.label} className="group relative">
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1 rounded-sm border border-primary bg-brand-bright px-2 py-1 text-[13px] text-primary-foreground transition-colors hover:bg-primary"
                      activeOptions={{ exact: true }}
                      activeProps={{ className: "bg-primary" }}
                    >
                      <Icon className="size-3.5" /> {item.label}
                      {item.children && <ChevronDown className="size-3" />}
                    </Link>
                    {item.children && (
                      <div className="invisible absolute right-0 top-full z-40 min-w-56 border border-border bg-background py-1 opacity-0 shadow-card transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.to}
                            className="block px-3 py-2 text-[13px] text-foreground hover:bg-accent hover:text-primary"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {open && (
          <nav
            aria-label="Main mobile"
            className="border-t border-border bg-brand-tint px-3 py-2 xl:hidden"
          >
            <ul className="mx-auto grid max-w-2xl gap-1">
              {mainNav.map((item) => {
                const Icon = icons[item.icon];
                const expanded = sub === item.label;
                return (
                  <li key={item.label}>
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setSub(expanded ? null : item.label)}
                          aria-expanded={expanded}
                          className="flex w-full items-center justify-between rounded-sm bg-brand-bright px-3 py-2.5 text-left text-sm text-primary-foreground"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Icon className="size-4" /> {item.label}
                          </span>
                          <ChevronDown
                            className={`size-3 transition-transform ${expanded ? "rotate-180" : ""}`}
                          />
                        </button>
                        {expanded && (
                          <ul className="border-x border-b border-border bg-background">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <Link
                                  to={child.to}
                                  onClick={() => setOpen(false)}
                                  className="block px-4 py-2.5 text-sm hover:bg-accent"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 rounded-sm bg-brand-bright px-3 py-2.5 text-sm text-primary-foreground"
                      >
                        <Icon className="size-4" /> {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

export function SiteHeader() {
  const router = useRouter();
  const pathname = router.state.location.pathname;

  if (pathname === "/invitation-letter") {
    return <InvitationHeader />;
  }

  return pathname === "/gallery" ||
    pathname === "/about" ||
    pathname === "/advisory-board" ||
    pathname === "/committee-team" ||
    pathname === "/upcoming-conferences" ||
    pathname === "/collaboration" ||
    pathname === "/editorial-board" ||
    pathname === "/publication-plagiarism-policy" ||
    pathname === "/organize" ||
    pathname === "/general-instructions" ||
    pathname === "/digital-library" ? (
    <GalleryHeader />
  ) : (
    <StandardHeader />
  );
}

function InvitationHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30 bg-[#f0f3ef]">
      <div className="bg-[#102f19] text-white">
        <div className="mx-auto flex h-[41px] max-w-[1400px] items-center justify-between px-4 text-xs sm:px-8">
          <div className="flex items-center gap-5">
            <a href={conf.phoneHref} className="inline-flex items-center gap-1.5">
              <Phone className="size-3.5" /> {conf.phone}
            </a>
            <a href={`mailto:${conf.email}`} className="hidden items-center gap-1.5 sm:inline-flex">
              <Mail className="size-3.5" /> {conf.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/gallery" className="inline-flex items-center gap-1.5">
              <Image className="size-3.5" /> Gallery
            </Link>
            <Link to="/sponsorship" className="hidden items-center gap-1.5 sm:inline-flex">
              <Star className="size-3.5" /> Sponsor Our Events
            </Link>
            <Link
              to="/academic-partnership"
              className="hidden items-center gap-1.5 rounded-md bg-[#59c85d] px-3 py-1 font-bold text-[#092713] md:inline-flex"
            >
              <Handshake className="size-3.5" /> Academic Partnership
            </Link>
            <a
              href={conf.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="SCOPE on Facebook"
              className="border-l border-white/30 pl-4"
            >
              <FacebookIcon className="size-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative h-[91px] bg-[#f0f3ef]">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-5 lg:px-8">
          <Link to="/" className="shrink-0" aria-label={`${conf.org} home`}>
            <img
              src={img.logo}
              alt={`${conf.org} logo`}
              width={190}
              height={60}
              className="h-12 w-auto"
            />
          </Link>
          <div className="hidden items-center lg:flex">
            <a
              href={conf.phoneHref}
              className="flex min-w-[225px] items-center gap-3 px-5 text-[#1f2937]"
            >
              <Phone className="size-7 fill-[#078445] text-[#078445]" />
              <span>
                <span className="block text-sm font-bold">Call Us</span>
                <span className="block text-sm">{conf.phone2}</span>
              </span>
            </a>
            <a
              href={`mailto:${conf.email}`}
              className="flex min-w-[285px] items-center gap-3 px-5 text-[#1f2937]"
            >
              <Mail className="size-7 text-[#078445]" />
              <span>
                <span className="block text-sm font-bold">Mail Us</span>
                <span className="block text-sm">{conf.email}</span>
              </span>
            </a>
            <a
              href={conf.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex min-w-[220px] items-center gap-3 px-5 text-[#1f2937]"
            >
              <span className="text-2xl text-[#078445]">◉</span>
              <span>
                <span className="block text-sm font-bold">Whatsapp</span>
                <span className="block text-sm">{conf.phone}</span>
              </span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Menu"
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#17833d] px-3 py-2 text-sm font-bold text-white lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />} Menu
          </button>
        </div>
        <nav
          aria-label="Invitation letter navigation"
          className="absolute bottom-[-18px] left-1/2 hidden h-[48px] w-[min(924px,90vw)] -translate-x-1/2 bg-gradient-to-r from-[#75b83d] to-[#006c3b] lg:block"
        >
          <ul className="flex h-full items-center px-2">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Conferences", "/upcoming-conferences"],
              ["Journals", "/journal-publication"],
              ["Gallery", "/gallery"],
              ["Organizing Committee", "/organizing-committee"],
              ["Global Speakers", "/speaker-criteria"],
              ["Contact Us", "/contact"],
            ].map(([label, to]) => (
              <li key={label} className="h-full">
                <Link
                  to={to as "/"}
                  className="flex h-full items-center px-3 text-[13px] font-bold text-white hover:bg-[#006c3b]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {open && (
        <nav
          aria-label="Invitation letter mobile navigation"
          className="border-t border-[#dfe5df] bg-white px-3 py-2 lg:hidden"
        >
          {mainNav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setOpen(false)}
              className="mb-1 block rounded-sm bg-[#17833d] px-3 py-2.5 text-sm font-semibold text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function GalleryHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="bg-[#0c0d0e] text-white">
        <div className="mx-auto flex h-7 max-w-[1440px] items-center justify-between px-4 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <a href={conf.phoneHref} className="inline-flex items-center gap-1.5">
              <Phone className="size-3" /> {conf.phone}
            </a>
            <a href={`mailto:${conf.email}`} className="hidden items-center gap-1.5 sm:inline-flex">
              <Mail className="size-3" /> {conf.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/gallery" className="inline-flex items-center gap-1.5">
              <Image className="size-3" /> Gallery
            </Link>
            <Link to="/sponsorship" className="hidden items-center gap-1.5 sm:inline-flex">
              <Star className="size-3" /> Sponsor Our Events
            </Link>
            <Link
              to="/academic-partnership"
              className="hidden items-center gap-1.5 rounded-sm bg-[#eef8f1] px-3 py-1 font-bold text-[#17833d] md:inline-flex"
            >
              <Handshake className="size-3" /> Academic Partnership
            </Link>
            <a href={conf.facebook} target="_blank" rel="noreferrer" aria-label="SCOPE on Facebook">
              <FacebookIcon className="size-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0" aria-label={`${conf.org} home`}>
            <img
              src={img.logo}
              alt={`${conf.org} logo`}
              width={190}
              height={60}
              className="h-14 w-auto"
            />
          </Link>
          <div className="hidden items-stretch lg:flex">
            <a
              href={conf.phoneHref}
              className="flex min-w-[210px] items-center gap-3 border-r border-[#dfe4e1] px-7 text-[#1f2937]"
            >
              <Phone className="size-7 fill-[#0d8a43] text-[#0d8a43]" />
              <span>
                <span className="block text-sm font-bold">Call Us</span>
                <span className="block text-sm text-[#4b5563]">{conf.phone2}</span>
              </span>
            </a>
            <a
              href={`mailto:${conf.email}`}
              className="flex min-w-[245px] items-center gap-3 border-r border-[#dfe4e1] px-7 text-[#1f2937]"
            >
              <Mail className="size-7 text-[#0d8a43]" />
              <span>
                <span className="block text-sm font-bold">Mail Us</span>
                <span className="block text-sm text-[#4b5563]">{conf.email}</span>
              </span>
            </a>
            <a
              href={conf.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex min-w-[205px] items-center gap-3 px-7 text-[#1f2937]"
            >
              <span className="text-2xl text-[#0d8a43]">☏</span>
              <span>
                <span className="block text-sm font-bold">Whatsapp</span>
                <span className="block text-sm text-[#4b5563]">{conf.phone}</span>
              </span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Menu"
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#17833d] px-3 py-2 text-sm font-bold text-white lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />} Menu
          </button>
        </div>

        <nav aria-label="Main gallery" className="hidden h-[48px] bg-[#17833d] lg:block">
          <ul className="mx-auto flex h-full max-w-[980px] items-center justify-center">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Conferences", "/paper-submission"],
              ["Journals", "/journal-publication"],
              ["Gallery", "/gallery"],
              ["Organizing Committee", "/organizing-committee"],
              ["Global Speakers", "/speaker-criteria"],
              ["Contact Us", "/contact"],
            ].map(([label, to]) => (
              <li key={label} className="h-full">
                <Link
                  to={to as "/"}
                  className="flex h-full items-center px-[13px] text-[13px] font-bold text-white hover:bg-[#0f642e]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {open && (
          <nav
            aria-label="Main mobile gallery"
            className="border-t border-[#e5e7eb] bg-white px-3 py-2 lg:hidden"
          >
            {mainNav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="mb-1 block rounded-sm bg-[#17833d] px-3 py-2.5 text-sm font-semibold text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
