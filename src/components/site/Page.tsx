import type { ReactNode } from "react";
import { img } from "@/data/conference";
import { HeroBanner } from "./HeroBanner";
import { SideExtras, SideMenu } from "./Sidebar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function IndexLogos({ count = 8 }: { count?: number }) {
  return (
    <ul className="mx-auto flex max-w-[1250px] flex-wrap items-center justify-center gap-3 px-4 py-6">
      {img.indexing.slice(0, count).map(([name, src]) => (
        <li key={name} className="rounded border border-border bg-background p-2 shadow-xs">
          <img
            src={src}
            alt={name}
            width={120}
            height={60}
            loading="lazy"
            className="h-12 w-28 object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

type Props = {
  /** conference: banner + side menu; sidebar: side menu only; plain: full width */
  variant?: "conference" | "sidebar" | "plain";
  home?: boolean;
  stickyHeader?: boolean;
  showSideExtras?: boolean;
  showConferenceUpdates?: boolean;
  showUsefulLinks?: boolean;
  showSubscription?: boolean;
  showIndexLogos?: boolean;
  children: ReactNode;
  after?: ReactNode;
  footer?: ReactNode;
};

export function Page({
  variant = "conference",
  home = false,
  stickyHeader = false,
  showSideExtras = true,
  showConferenceUpdates = true,
  showUsefulLinks = true,
  showSubscription = true,
  showIndexLogos = true,
  children,
  after,
  footer,
}: Props) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <div className={stickyHeader ? "sticky top-0 z-30" : ""}>
        <SiteHeader />
      </div>
      {variant === "plain" ? (
        <main>{children}</main>
      ) : (
        <>
          {variant === "conference" && <HeroBanner asHeading={home} />}
          <div className="mx-auto flex max-w-[1920px] flex-col gap-4 px-2 py-4 lg:grid lg:grid-cols-[minmax(0,23%)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6">
            <div className="lg:col-start-1 lg:row-start-1">
              <SideMenu />
            </div>
            <main
              className={`min-w-0 lg:col-start-2 lg:row-start-1 ${showSideExtras ? "lg:row-span-2" : ""}`}
            >
              {children}
            </main>
            {showSideExtras && (
              <aside className="lg:col-start-1 lg:row-start-2">
                <SideExtras
                  autoScroll={home}
                  showConferenceUpdates={showConferenceUpdates}
                  showUsefulLinks={showUsefulLinks}
                  showSubscription={showSubscription}
                />
              </aside>
            )}
          </div>
          {after}
          {!home && showIndexLogos && <IndexLogos />}
        </>
      )}
      {footer ?? <SiteFooter />}
    </div>
  );
}
