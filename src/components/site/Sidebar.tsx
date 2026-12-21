import { Link } from "@tanstack/react-router";
import { Bell, ChevronDown, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { img, sideNav, updates } from "@/data/conference";

export function SideMenu() {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Conference pages">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between border-2 border-ink/60 bg-background px-3 py-2.5 text-sm font-bold lg:hidden"
      >
        Conference Menu{" "}
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <ul className={`${open ? "block" : "hidden"} lg:block`}>
        {sideNav.map((l) => (
          <li key={l.label} className="mt-0.5 first:mt-0.5 lg:first:mt-0">
            <Link
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-primary text-primary-foreground" }}
              className="block border-2 border-ink/50 bg-background px-3 py-2 text-sm transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SideExtras({
  autoScroll = false,
  showConferenceUpdates = true,
  showUsefulLinks = true,
  showSubscription = true,
}: {
  autoScroll?: boolean;
  showConferenceUpdates?: boolean;
  showUsefulLinks?: boolean;
  showSubscription?: boolean;
}) {
  const [done, setDone] = useState(false);
  const updatesRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);

  useEffect(() => {
    if (!autoScroll || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intervalId = window.setInterval(() => {
      const container = updatesRef.current;
      if (!container || isHoveredRef.current || isFocusedRef.current) return;

      const maxScroll = container.scrollHeight - container.clientHeight;
      if (maxScroll <= 0) return;

      if (container.scrollTop >= maxScroll - 1) {
        container.scrollTop = 0;
      } else {
        container.scrollTop += 1;
      }
    }, 40);

    return () => window.clearInterval(intervalId);
  }, [autoScroll]);

  return (
    <div className="space-y-6">
      {showConferenceUpdates && (
        <section className="border border-border bg-background p-4 shadow-card">
          <h2 className="text-base font-bold text-brand-soft">Conference Updates:</h2>
          <p className="mt-3 text-[13px] font-bold leading-snug">
            "Stay updated with SCOPE Conference Scholars Conference news. This section will keep you
            informed of all key announcements, registration updates, and any changes to the event
            schedule."
          </p>
          <div
            ref={updatesRef}
            role="region"
            aria-label="Conference updates"
            tabIndex={0}
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
            }}
            onFocus={() => {
              isFocusedRef.current = true;
            }}
            onBlur={() => {
              isFocusedRef.current = false;
            }}
            className="mt-3 max-h-96 space-y-2 overflow-y-auto pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            {updates.map(([t, d]) => (
              <div key={t}>
                <h3 className="brand-gradient px-2 py-1.5 text-[13px] font-bold text-primary-foreground">
                  {t}
                </h3>
                <p className="py-2 text-xs leading-relaxed">"{d}"</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {showUsefulLinks && (
        <section className="text-center">
          <h2 className="text-base text-teal">Useful Links</h2>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-4 lg:flex-col">
            <a href="https://internationalconferencealerts.com/" target="_blank" rel="noreferrer">
              <img
                src={img.icas}
                alt="International Conference Alerts"
                width={150}
                height={50}
                loading="lazy"
                className="h-12 w-auto"
              />
            </a>
            <a href="https://allconferencealert.net/" target="_blank" rel="noreferrer">
              <img
                src={img.aca}
                alt="All Conference Alert"
                width={150}
                height={40}
                loading="lazy"
                className="h-9 w-auto"
              />
            </a>
          </div>
        </section>
      )}

      {showSubscription && <section className="brand-gradient rounded-xl p-5 text-center text-primary-foreground shadow-lift">
        <h2 className="inline-flex items-center gap-2 text-base font-bold">
          <Mail className="size-4" /> Stay Ahead in Global Research
        </h2>
        <p className="mt-2 text-xs leading-relaxed">
          Discover international conferences and opportunities tailored to your interests. Never
          miss the right platform to showcase your work.
        </p>
        {done ? (
          <p
            role="status"
            className="mt-3 rounded bg-background px-3 py-2 text-xs font-bold text-primary"
          >
            Thank you for subscribing!
          </p>
        ) : (
          <form
            className="mt-3 space-y-2"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <label className="sr-only" htmlFor="subscribe-email">
              Email address
            </label>
            <input
              id="subscribe-email"
              type="email"
              required
              placeholder="Your email address"
              className="w-full rounded bg-background px-3 py-2 text-xs text-foreground outline-hidden focus:ring-2 focus:ring-flex-yellow"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded bg-background px-4 py-2 text-xs font-bold text-primary hover:bg-brand-tint"
            >
              <Bell className="size-3.5" /> Subscribe Now
            </button>
          </form>
        )}
      </section>}
    </div>
  );
}
