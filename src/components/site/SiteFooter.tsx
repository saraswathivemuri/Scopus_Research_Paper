import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { useState } from "react";
import { conf, img, type To } from "@/data/conference";
import { FacebookIcon } from "./SiteHeader";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.300-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.100-1.500-.700-1.700-.800s-.4-.100-.600.100-.6.800-.800 1-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.100-.200 0-.300 0-.500l-.8-1.800c-.2-.500-.4-.400-.600-.400h-.5a1 1 0 0 0-.700.300 2.900 2.900 0 0 0-.9 2.100 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.700 2.300.800 3.100.600a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .2-1.200c-.1-.100-.3-.200-.500-.300z" />
    </svg>
  );
}

const thisConf: { label: string; to: To }[] = [
  { label: "Paper Submission", to: "/paper-submission" },
  { label: "Registration", to: "/registration" },
  { label: "Important Dates", to: "/important-dates" },
  { label: "Tentative Program", to: "/program" },
  { label: "Venue", to: "/venue" },
  { label: "Invitation Letter", to: "/invitation-letter" },
];

function Heading({ children }: { children: string }) {
  return (
    <h2 className="mb-4 text-sm font-bold text-primary-foreground after:mt-2 after:block after:h-0.5 after:w-8 after:bg-brand-bright">
      {children}
    </h2>
  );
}

export function SiteFooter() {
  const [alert, setAlert] = useState(true);
  return (
    <>
      <footer
        className={`bg-brand-dark text-primary-foreground/85 ${alert ? "pb-28 sm:pb-20" : "pb-6"}`}
      >
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 pt-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1.2fr_0.8fr_1.1fr]">
          <div>
            <span className="inline-block rounded-sm bg-background p-1.5">
              <img
                src={img.logo}
                alt={`${conf.org} logo`}
                width={140}
                height={44}
                loading="lazy"
                className="h-10 w-auto"
              />
            </span>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed">
              The {conf.orgFull} ({conf.org}) is a premier platform dedicated to empowering
              researchers, innovators and professionals by fostering collaboration, innovation and
              knowledge dissemination.
            </p>
            <a
              href={conf.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="SCOPE on Facebook"
              className="mt-4 inline-flex size-9 items-center justify-center rounded-full border border-primary-foreground/30 hover:bg-primary"
            >
              <FacebookIcon className="size-4" />
            </a>
          </div>
          <div>
            <Heading>This Conference</Heading>
            <ul className="space-y-2.5 text-[13px]">
              {thisConf.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="hover:text-primary-foreground hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Heading>SCOPE</Heading>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/about" className="hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link to="/advisory-board" className="hover:underline">
                  Advisory Board
                </Link>
              </li>
              <li>
                <Link to="/upcoming-conferences" className="hover:underline">
                  Upcoming Conferences
                </Link>
              </li>
              <li>
                <Link to="/apply-to-speak" className="hover:underline">
                  Speaker Application
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:underline">
                  Gallery
                </Link>
              </li>
              <li>
                <a
                  href="https://scoperesearch.org/condition.php"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>
          <div>
            <Heading>Keep in Touch</Heading>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <a
                  href={`mailto:${conf.email}`}
                  className="inline-flex items-center gap-2 break-all hover:underline"
                >
                  <Mail className="size-3.5 shrink-0" /> {conf.email}
                </a>
              </li>
              <li>
                <a href={conf.phoneHref} className="inline-flex items-center gap-2 hover:underline">
                  <Phone className="size-3.5" /> {conf.phone}
                </a>
              </li>
              <li>
                <a
                  href="tel:+442080892983"
                  className="inline-flex items-center gap-2 hover:underline"
                >
                  <Phone className="size-3.5" /> {conf.phone2}
                </a>
              </li>
              <li>
                <a
                  href={conf.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:underline"
                >
                  <WhatsAppIcon className="size-3.5" /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-[1200px] border-t border-primary-foreground/15 px-5 pt-4 text-center text-[13px]">
          Copyright © 2026 {conf.org}. All rights reserved |{" "}
          <a
            href="https://scoperesearch.org/condition.php"
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            Our Terms &amp; Condition
          </a>
        </p>
      </footer>

      <a
        href={conf.whatsapp}
        target="_blank"
        rel="noreferrer"
        className={`fixed left-3 z-40 inline-flex items-center gap-2 ${alert ? "bottom-28 sm:bottom-20" : "bottom-4"}`}
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-card">
          <WhatsAppIcon className="size-7" />
        </span>
        <span className="hidden rounded bg-background px-2.5 py-1.5 text-xs font-bold text-ink shadow-card sm:inline">
          Message us
        </span>
      </a>

      {alert && (
        <div
          role="region"
          aria-label="Security alert"
          className="fixed inset-x-0 bottom-0 z-50 bg-ink/95 text-primary-foreground"
        >
          <div className="mx-auto grid max-w-[1250px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5 text-[11px] leading-snug sm:text-xs">
            <p className="min-w-0">
              <strong className="block text-alert">Security Alert :</strong>
              {conf.orgFull} Conference does not authorize any third-party individuals or agencies
              to collect payments. Avoid making payments through unofficial channels. For secure
              transactions, use our official website and report any fraud to {conf.email}.
            </p>
            <button
              type="button"
              onClick={() => setAlert(false)}
              className="shrink-0 rounded-sm bg-alert px-3 py-1.5 text-xs font-bold text-primary-foreground hover:opacity-90"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
