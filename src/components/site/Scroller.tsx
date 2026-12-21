import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

/** Horizontal, swipeable row with previous / next buttons (never moves on its own). */
export function Scroller({
  label,
  children,
  tone = "primary",
}: {
  label: string;
  children: ReactNode;
  tone?: "primary" | "navy" | "alert";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const bg =
    tone === "navy" ? "bg-navy" : tone === "alert" ? "bg-destructive rounded-md" : "bg-primary";
  const btn = `inline-flex size-9 shrink-0 items-center justify-center rounded-full text-primary-foreground shadow-card hover:opacity-85 ${bg}`;
  return (
    <div
      role="group"
      aria-label={label}
      className="contain-layout grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-4"
    >
      <button
        type="button"
        onClick={() => move(-1)}
        aria-label={`Previous ${label}`}
        className={btn}
      >
        <ChevronLeft className="size-5" />
      </button>
      <div
        ref={ref}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-3"
      >
        {children}
      </div>
      <button type="button" onClick={() => move(1)} aria-label={`Next ${label}`} className={btn}>
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}
