import type { ReactNode } from "react";
import { importantDates } from "@/data/conference";

export function seo(title: string, description: string) {
  const full = `${title} | ICDMBT-27 – SCOPE`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`bg-panel p-2 text-[13px] leading-relaxed ${className}`}>{children}</div>;
}

export function Bar({ children, tone = "black", as: As = "h2" }: { children: ReactNode; tone?: "black" | "orange"; as?: "h1" | "h2" }) {
  return (
    <As className={`mb-3 px-3 py-1 text-lg font-normal text-primary-foreground ${tone === "black" ? "bg-ink" : "bg-bar-orange"}`}>
      {children}
    </As>
  );
}

export function Body({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-3 px-1 pb-3 [&_a]:text-teal [&_a]:underline [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-bold [&_h3]:pt-2 [&_h3]:text-base [&_h3]:font-normal [&_h3]:text-primary [&_li]:break-words [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-8">
      {children}
    </div>
  );
}

export function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="!list-none space-y-1 !pl-3">
      {items.map((i) => (
        <li key={i}>✔ {i}</li>
      ))}
    </ul>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-primary before:h-px before:w-6 before:bg-primary">
      {children}
    </p>
  );
}

/** Light green page banner with a large watermark, used on stand-alone pages. */
export function SoftHero({ eyebrow, children, intro }: { eyebrow: string; children: ReactNode; intro?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-brand-tint px-5 py-10 sm:px-10 sm:py-14">
      <span aria-hidden="true" className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 text-[120px] font-bold leading-none text-primary/5 sm:text-[220px]">
        SCOPE
      </span>
      <div className="relative mx-auto max-w-[1250px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-3xl font-bold leading-tight text-ink sm:text-[40px] [&_em]:text-primary">{children}</h1>
        {intro && <div className="mt-4 max-w-2xl text-sm text-muted-foreground">{intro}</div>}
      </div>
    </section>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-brand-soft bg-secondary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-primary">
      {children}
    </span>
  );
}

export function DatesTable({ dates = importantDates }: { dates?: readonly (readonly [string, string])[] }) {
  return (
    <table className="w-full border-collapse text-center text-[13px] font-bold">
      <tbody>
        {dates.map(([k, v]) => (
          <tr key={k}>
            <th scope="row" className="w-[58%] border border-ink/70 px-2 py-3.5">{k}</th>
            <td className="border border-ink/70 px-2 py-3.5">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const greenBtn =
  "inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-[13px] font-bold text-primary-foreground no-underline hover:bg-brand-bright";
