import { CalendarDays, GraduationCap } from "lucide-react";
import type { awards, pastSpeakers } from "@/data/people";

export function SpeakerCard({ s }: { s: (typeof pastSpeakers)[number] }) {
  return (
    <article className="h-full rounded-lg border-t-4 border-brand-bright bg-background p-4 shadow-card">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <img src={s.img} alt={s.name} width={64} height={64} loading="lazy" className="size-16 rounded-full border-2 border-brand-soft object-cover" />
        <div className="min-w-0">
          <h3 className="text-base font-bold leading-tight text-ink">{s.name}</h3>
          {s.dept && <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-brand-bright">{s.dept}</p>}
        </div>
      </div>
      {s.role && <p className="mt-3 border-b border-border pb-2 text-[13px] font-bold text-muted-foreground">{s.role}</p>}
      {s.org && <p className="mt-2 text-[13px] italic text-primary">{s.org}</p>}
    </article>
  );
}

export function AwardCard({ a }: { a: (typeof awards)[number] }) {
  return (
    <article className="h-full overflow-hidden rounded-lg bg-background shadow-card">
      <div className="brand-gradient flex items-center justify-between gap-2 px-4 py-2 text-primary-foreground">
        <span className="text-xs font-bold">{a.conf}</span>
        <span className="rounded-sm bg-background px-2 py-0.5 text-[9px] font-bold uppercase text-primary">Best Paper Award</span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span className="inline-flex size-11 items-center justify-center rounded-full border border-brand-soft bg-secondary text-primary">
            <GraduationCap className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <CalendarDays className="size-3" /> {a.when}
            </p>
            <h3 className="text-base font-bold leading-snug text-ink">{a.winner}</h3>
            <p className="text-xs italic text-primary">{a.org}</p>
          </div>
        </div>
        <div className="mt-4 border-l-4 border-primary bg-brand-tint px-3 py-2">
          <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Research Contribution</p>
          <p className="text-[13px] font-bold text-ink">{a.title}</p>
          {a.sdg && <p className="text-[13px] font-bold text-ink">SDG: {a.sdg}</p>}
        </div>
      </div>
    </article>
  );
}
