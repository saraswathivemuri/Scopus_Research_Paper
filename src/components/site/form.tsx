import { CheckCircle2 } from "lucide-react";
import { useId, useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import { cloneElement } from "react";

export const inputCls =
  "w-full rounded-sm border border-input bg-background px-2.5 py-2 text-[13px] text-foreground outline-hidden placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/30 read-only:bg-muted";

export function Field({
  label,
  required,
  hint,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: ReactElement<{ id?: string; required?: boolean; className?: string }>;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-xs font-bold">
        {label} {required && <span className="text-destructive">*</span>}
        {hint && <span className="font-normal italic text-destructive"> {hint}</span>}
      </label>
      {cloneElement(children, { id, ...(required ? { required: true } : {}), className: children.props.className ?? inputCls })}
    </div>
  );
}

export function Select({ options, placeholder = "-Select-", ...rest }: { options: readonly string[]; placeholder?: string } & React.ComponentProps<"select">) {
  return (
    <select defaultValue="" {...rest}>
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

/** Front-end only form: shows a confirmation instead of sending anywhere. */
export function DemoForm({ success, className = "", children }: { success: string; className?: string; children: ReactNode }) {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div role="status" className="flex items-start gap-3 rounded border border-brand-soft bg-secondary p-5 text-sm text-secondary-foreground">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
        <div>
          <p className="font-bold">{success}</p>
          <button type="button" onClick={() => setSent(false)} className="mt-2 text-xs text-primary underline">
            Submit another response
          </button>
        </div>
      </div>
    );
  }
  return (
    <form
      className={className}
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        setSent(true);
        window.scrollTo({ top: (e.currentTarget as HTMLElement).getBoundingClientRect().top + window.scrollY - 120, behavior: "smooth" });
      }}
    >
      {children}
    </form>
  );
}
