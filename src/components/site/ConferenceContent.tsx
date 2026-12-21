import { Link } from "@tanstack/react-router";
import { CircleHelp, Mail, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { Bar, Body, Panel } from "./content";
import { DemoForm, Field, inputCls, Select } from "./form";
import { conf, countries, dialCodes } from "@/data/conference";

export function TextPage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Panel className="p-4">
      <Body>
        <h1>{title}</h1>
        {children}
      </Body>
    </Panel>
  );
}

export function ApplicationForm({
  title,
  description,
  success,
  type,
}: {
  title: string;
  description: ReactNode;
  success: string;
  type: "speaker" | "committee" | "listener";
}) {
  if (type === "committee") {
    return <CommitteeApplicationForm title={title} description={description} success={success} />;
  }

  return (
    <Panel>
      <Bar as="h1">{title}</Bar>
      <div className="px-2 pb-3">
        <p className="mb-3 text-[13px] leading-relaxed">{description}</p>
        <DemoForm success={success} className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
          <Field label="Full Name" required>
            <input autoComplete="name" />
          </Field>
          <Field label="Email Address" required>
            <input type="email" autoComplete="email" />
          </Field>
          <Field label="Country" required>
            <Select options={countries} placeholder="Select Country" />
          </Field>
          <Field label="Organization / Institution" required>
            <input />
          </Field>
          {type === "speaker" && (
            <>
              <Field label="Professional Title" required>
                <input />
              </Field>
              <Field label="Presentation Mode" required>
                <Select options={["Physical", "Virtual (Live)", "Virtual (Pre-recorded)"]} />
              </Field>
              <Field label="Presentation Title" required className="sm:col-span-2">
                <input />
              </Field>
              <Field label="Abstract" required className="sm:col-span-2">
                <textarea rows={5} />
              </Field>
            </>
          )}
          {type === "listener" && (
            <>
              <Field label="Participation Mode" required>
                <Select options={["Physical", "Virtual"]} />
              </Field>
              <Field label="Designation" required>
                <input />
              </Field>
              <Field label="Country" required>
                <Select options={countries} placeholder="Select Country" />
              </Field>
            </>
          )}
          <fieldset>
            <legend className="mb-1 text-xs font-bold">Phone Number</legend>
            <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-2">
              <Select options={dialCodes} placeholder="Code" aria-label="Phone country code" />
              <input
                type="tel"
                aria-label="Phone number"
                className="w-full rounded-sm border border-input bg-background px-2.5 py-2 text-[13px]"
                required
              />
            </div>
          </fieldset>
          <Field label="Message" className="sm:col-span-2">
            <textarea rows={4} />
          </Field>
          {type === "speaker" && (
            <Field label="Curriculum Vitae" required hint="(PDF or DOC)" className="sm:col-span-2">
              <input type="file" accept=".pdf,.doc,.docx" />
            </Field>
          )}
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-sm bg-primary px-4 py-2 text-[13px] font-bold text-primary-foreground hover:bg-brand-bright"
            >
              Submit Application
            </button>
          </div>
        </DemoForm>
      </div>
    </Panel>
  );
}

function CommitteeApplicationForm({
  title,
  description,
  success,
}: {
  title: string;
  description: ReactNode;
  success: string;
}) {
  return (
    <Panel className="overflow-hidden border-t-4 border-t-[#159447] p-4 shadow-sm sm:p-7">
      <header className="border-b border-[#e5eee7] pb-5">
        <h1 className="text-2xl font-bold leading-tight text-[#17251b] sm:text-[28px]">
          {title} – SCOPE
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
        <p className="mt-2 text-sm italic text-muted-foreground">
          Please complete the application form below with accurate and relevant details.
        </p>
      </header>

      <DemoForm success={success} className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
        <CommitteeSectionHeading>Personal Information</CommitteeSectionHeading>
        <Field label="First Name" required>
          <input autoComplete="given-name" placeholder="Example: Thabo" />
        </Field>
        <Field label="Last Name" required>
          <input autoComplete="family-name" placeholder="Example: Nkosi" />
        </Field>
        <Field label="Email Address" required>
          <input type="email" autoComplete="email" placeholder="Example: name@example.com" />
        </Field>
        <div>
          <label htmlFor="committee-phone" className="mb-1 block text-xs font-bold">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <div className="grid grid-cols-[minmax(96px,0.65fr)_minmax(0,1.35fr)] gap-2">
            <Select
              options={dialCodes}
              placeholder="Country"
              aria-label="Phone country code"
              className={inputCls}
              required
            />
            <input
              id="committee-phone"
              type="tel"
              autoComplete="tel-national"
              className={inputCls}
              placeholder="Example: 821234567"
              required
            />
          </div>
        </div>

        <CommitteeSectionHeading>Professional Details</CommitteeSectionHeading>
        <Field label="Organization / Institution Name" required className="sm:col-span-2">
          <input
            autoComplete="organization"
            placeholder="Example: Academic Events Management Group"
          />
        </Field>
        <Field label="Current Designation" required>
          <Select
            options={[
              "Professor",
              "Associate Professor",
              "Assistant Professor",
              "Lecturer",
              "Researcher",
              "Academic Coordinator",
              "Event Coordinator",
              "Other",
            ]}
            placeholder="Select Designation"
          />
        </Field>
        <Field label="Highest Qualification" required>
          <input placeholder="Example: MBA in Operations Management" />
        </Field>
        <Field label="Total Experience" required>
          <input placeholder="Example: 7+ Years" />
        </Field>
        <Field label="Department" required>
          <input placeholder="Example: Event Operations Unit" />
        </Field>

        <CommitteeSectionHeading>Research Profile</CommitteeSectionHeading>
        <Field label="Research Areas / Expertise" required className="sm:col-span-2">
          <input placeholder="Example: Event Coordination, Organizational Management" />
        </Field>
        <Field label="Publications / Achievements" className="sm:col-span-2">
          <input placeholder="Share relevant publications, achievements, or experience" />
        </Field>
        <Field label="Interested in Keynote?" required>
          <Select options={["Yes", "No"]} placeholder="Select Option" />
        </Field>
        <Field label="Location" required>
          <input autoComplete="address-level2" placeholder="Example: Johannesburg, South Africa" />
        </Field>

        <CommitteeSectionHeading>Uploads</CommitteeSectionHeading>
        <Field
          label="Upload CV (.pdf, .doc)"
          required
          className="rounded-md border border-dashed border-[#8fcba2] bg-[#f7fbf8] p-3"
        >
          <input type="file" accept=".pdf,.doc,.docx" />
        </Field>
        <Field
          label="Upload Professional Photo (.jpg, .png)"
          required
          className="rounded-md border border-dashed border-[#8fcba2] bg-[#f7fbf8] p-3"
        >
          <input type="file" accept=".jpg,.jpeg,.png" />
        </Field>

        <CommitteeSectionHeading>Additional Information</CommitteeSectionHeading>
        <Field label="Statement of Interest" className="sm:col-span-2">
          <textarea
            rows={5}
            className={`${inputCls} min-h-28 resize-y focus:border-[#159447]`}
            placeholder="Tell us why you are interested in supporting academic event planning and coordination..."
          />
        </Field>
        <div className="sm:col-span-2 flex justify-center pt-1">
          <button
            type="submit"
            className="rounded-md bg-[#079447] px-8 py-3 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#087d3e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#079447]"
          >
            Submit Application
          </button>
        </div>
      </DemoForm>

      <aside className="mt-7 rounded-md border border-[#e3ece5] border-l-4 border-l-[#159447] bg-[#f8faf8] p-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#17251b]">
          <CircleHelp className="size-4 text-[#159447]" aria-hidden="true" />
          Need Assistance?
        </h2>
        <p className="mt-1 text-[13px] leading-5 text-muted-foreground">
          If you experience any issues completing the application, please contact our team.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
          <a
            href={conf.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-foreground hover:text-[#159447]"
          >
            <MessageCircle className="size-4 text-[#159447]" aria-hidden="true" />
            Call / WhatsApp: {conf.phone}
          </a>
          <a
            href={`mailto:${conf.email}`}
            className="inline-flex items-center gap-2 text-foreground hover:text-[#159447]"
          >
            <Mail className="size-4 text-[#159447]" aria-hidden="true" />
            Email: {conf.email}
          </a>
        </div>
      </aside>
    </Panel>
  );
}

function CommitteeSectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="sm:col-span-2 flex items-center gap-2 border-b border-dashed border-[#64bd7e] pb-2 pt-2 text-sm font-bold text-[#17251b]">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-[#3788e7]" />
      {children}
    </h2>
  );
}

export function ActionLink({
  to,
  children,
}: {
  to:
    | "/"
    | "/paper-submission"
    | "/registration"
    | "/contact"
    | "/apply-to-speak"
    | "/join-committee";
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="inline-flex rounded-sm bg-primary px-4 py-2 text-[13px] font-bold text-primary-foreground no-underline hover:bg-brand-bright"
    >
      {children}
    </Link>
  );
}
