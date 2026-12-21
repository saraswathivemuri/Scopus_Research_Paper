import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  FileText,
  Image,
  Info,
  Mail,
  Monitor,
  Phone,
  Send,
  UserRound,
} from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { conf } from "@/data/conference";

const fieldClass =
  "w-full rounded-lg border border-[#dce7dc] bg-[#f1f5f0] px-3 py-2.5 text-sm text-[#203a24] outline-none transition placeholder:text-[#a8b7a5] focus:border-[#3e9b52] focus:ring-2 focus:ring-[#3e9b52]/15";

function Section({
  icon,
  title,
  description,
  children,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#e5eee6] bg-white p-5 shadow-sm sm:p-8">
      <header className="mb-6 flex items-center gap-3 border-b border-[#e8eee8] pb-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#edf6e9] text-[#338b45]">
          {icon}
        </span>
        <div>
          <h2 className="text-lg font-bold text-[#203a24]">{title}</h2>
          <p className="text-sm text-[#858b85]">{description}</p>
        </div>
      </header>
      {children}
    </section>
  );
}

function Field({
  label,
  required = false,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#31723a]">
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      {children}
    </label>
  );
}

function countWords(value: string) {
  return value.trim() ? value.trim().split(/\s+/).length : 0;
}

export function SpeakerApplicationForm() {
  const [abstract, setAbstract] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [cvFileName, setCvFileName] = useState("");
  const [photoFileName, setPhotoFileName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const abstractInput = form.elements.namedItem("abstract");

    if (!(abstractInput instanceof HTMLTextAreaElement)) {
      throw new Error("Speaker application abstract field is missing.");
    }

    const words = countWords(abstract);
    abstractInput.setCustomValidity(
      words < 100
        ? "Please provide an abstract of at least 100 words."
        : words > 150
          ? "Please limit your abstract to 150 words."
          : "",
    );

    if (!form.reportValidity()) return;

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="mx-auto my-10 max-w-2xl rounded-2xl border border-[#d9ead9] bg-white p-6 text-center shadow-sm sm:p-10"
      >
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#eaf6e8] text-[#27843c]">
          <CheckCircle2 className="size-9" aria-hidden="true" />
        </span>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#388447]">
          Application submitted
        </p>
        <h2 className="mt-2 text-2xl font-bold text-[#18351e] sm:text-3xl">
          Thank you for your interest in speaking at SCOPE.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#68736a]">
          Your speaker application is ready for review by our scientific committee. Our team will
          contact you at the email address you provided within 5–7 business days.
        </p>
        <div className="mt-6 rounded-xl bg-[#f4f8f2] p-4 text-left">
          <p className="font-semibold text-[#29432d]">Need help in the meantime?</p>
          <a
            href={`mailto:${conf.email}`}
            className="mt-2 inline-flex items-center gap-2 text-sm text-[#338b45] hover:underline"
          >
            <Mail className="size-4" aria-hidden="true" />
            {conf.email}
          </a>
        </div>
        <Link
          to="/speaker-criteria"
          className="mt-7 inline-flex rounded-full bg-[#1d5e28] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#174c21]"
        >
          Return to Global Speakers
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="rounded-xl bg-[#173b1c] px-5 py-12 text-center text-white sm:px-10 sm:py-16">
        <h1 className="text-4xl font-medium tracking-tight sm:text-6xl">
          Apply to <em className="font-normal text-[#91c77c]">Speak</em>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
          Senior researchers, academicians, and industry professionals interested in presenting
          their expertise at SCOPE conferences may submit their details using the form below.
        </p>
        <span className="mx-auto mt-6 block h-0.5 w-10 bg-[#91c77c]" aria-hidden="true" />
      </section>

      <div className="mx-auto my-8 grid max-w-3xl gap-5 sm:my-10">
        <form onSubmit={handleSubmit} className="grid gap-5">
          <Section
            icon={<UserRound className="size-4" aria-hidden="true" />}
            title="Personal Information"
            description="Your contact and professional details"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" required>
                <input
                  className={fieldClass}
                  name="fullName"
                  autoComplete="name"
                  placeholder="e.g. Prof. Jonathan Meyer"
                  required
                />
              </Field>
              <Field label="Email ID" required>
                <input
                  className={fieldClass}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. jonathan.meyer@unige.ch"
                  required
                />
              </Field>
              <Field label="Phone Number" required>
                <input
                  className={fieldClass}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. +91 98765 43210"
                  required
                />
              </Field>
              <Field label="Designation & Institution">
                <input
                  className={fieldClass}
                  name="designation"
                  placeholder="e.g. Professor, University of Geneva"
                />
              </Field>
              <Field label="Area of Expertise / Research Field">
                <input
                  className={fieldClass}
                  name="expertise"
                  placeholder="e.g. Quantum Computing & Applied AI"
                />
              </Field>
              <Field label="City & State / Region">
                <input
                  className={fieldClass}
                  name="location"
                  autoComplete="address-level2"
                  placeholder="e.g. Chennai, Tamil Nadu"
                />
              </Field>
              <Field label="LinkedIn Profile or Professional Website" className="sm:col-span-2">
                <input
                  className={fieldClass}
                  name="profile"
                  type="url"
                  placeholder="e.g. https://linkedin.com/in/yourprofile"
                />
              </Field>
            </div>
          </Section>

          <Section
            icon={<Monitor className="size-4" aria-hidden="true" />}
            title="Presentation Information"
            description="Details about your proposed talk"
          >
            <div className="grid gap-5">
              <Field label="Proposed Talk Title" required>
                <input
                  className={fieldClass}
                  name="talkTitle"
                  placeholder="e.g. Quantum Computing Applications in Data Analytics"
                  required
                />
              </Field>
              <Field label="Abstract / Summary of Talk" required>
                <textarea
                  className={`${fieldClass} min-h-32 resize-y`}
                  name="abstract"
                  value={abstract}
                  onChange={(event) => {
                    const words = event.target.value.trim().split(/\s+/);
                    if (countWords(event.target.value) <= 150) setAbstract(event.target.value);
                    else setAbstract(words.slice(0, 150).join(" "));
                    event.target.setCustomValidity("");
                  }}
                  placeholder="Provide a concise overview of your proposed talk (100–150 words)..."
                  required
                />
                <span className="mt-1 block text-right text-xs text-[#8b928b]">
                  {countWords(abstract)} / 150 words
                </span>
              </Field>
            </div>
          </Section>

          <Section
            icon={<FileText className="size-4" aria-hidden="true" />}
            title="Upload Documents"
            description="Please ensure files are within 5 MB each"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="CV / Professional Bio (PDF or DOC)" required>
                <span className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#b8d5b2] bg-[#f2f8ed] px-4 py-5 text-center transition hover:bg-[#ebf5e5]">
                  {cvFileName ? (
                    <>
                      <CheckCircle2 className="mb-2 size-6 text-[#338b45]" aria-hidden="true" />
                      <span
                        role="status"
                        className="max-w-full break-all text-sm font-semibold text-[#386d3c]"
                      >
                        {cvFileName}
                      </span>
                      <span className="mt-1 text-xs text-[#4c9a50]">
                        File uploaded · Click to change
                      </span>
                    </>
                  ) : (
                    <>
                      <FileText className="mb-2 size-6 text-[#4c9a50]" aria-hidden="true" />
                      <span className="text-sm font-medium text-[#386d3c]">
                        Click to upload your CV
                      </span>
                      <span className="mt-1 text-xs text-[#82977e]">
                        Accepted formats: .pdf / .doc
                      </span>
                    </>
                  )}
                  <input
                    className="sr-only"
                    name="cv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    onChange={(event) => setCvFileName(event.currentTarget.files?.[0]?.name ?? "")}
                  />
                </span>
              </Field>
              <Field label="Professional Photograph (JPEG or PNG)" required>
                <span className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#b8d5b2] bg-[#f2f8ed] px-4 py-5 text-center transition hover:bg-[#ebf5e5]">
                  {photoFileName ? (
                    <>
                      <CheckCircle2 className="mb-2 size-6 text-[#338b45]" aria-hidden="true" />
                      <span
                        role="status"
                        className="max-w-full break-all text-sm font-semibold text-[#386d3c]"
                      >
                        {photoFileName}
                      </span>
                      <span className="mt-1 text-xs text-[#4c9a50]">
                        File uploaded · Click to change
                      </span>
                    </>
                  ) : (
                    <>
                      <Image className="mb-2 size-6 text-[#4c9a50]" aria-hidden="true" />
                      <span className="text-sm font-medium text-[#386d3c]">
                        Click to upload your photo
                      </span>
                      <span className="mt-1 text-xs text-[#82977e]">
                        Accepted formats: .jpeg / .png
                      </span>
                    </>
                  )}
                  <input
                    className="sr-only"
                    name="photo"
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    required
                    onChange={(event) =>
                      setPhotoFileName(event.currentTarget.files?.[0]?.name ?? "")
                    }
                  />
                </span>
              </Field>
            </div>
          </Section>

          <Section
            icon={<Info className="size-4" aria-hidden="true" />}
            title="Additional Information"
            description="Optional — helps us personalize your experience"
          >
            <div className="grid gap-5">
              <Field label="Any Prior Speaking Experience?">
                <input
                  className={fieldClass}
                  name="experience"
                  placeholder="e.g. IEEE International Conference on Quantum Technologies"
                />
              </Field>
              <Field label="Special Requests or Comments">
                <textarea
                  className={`${fieldClass} min-h-24 resize-y`}
                  name="comments"
                  placeholder="e.g. Availability for live virtual session, preferred dates, accessibility requirements..."
                />
              </Field>
            </div>
          </Section>

          <div className="py-2 text-center">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#1d6629] px-9 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1d6629]/15 transition hover:bg-[#185522] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6629]"
            >
              <Send className="size-4" aria-hidden="true" />
              Submit Application
            </button>
            <p className="mt-3 text-xs text-[#8b928b]">
              Our team will review your submission and respond within 5–7 business days.
            </p>
          </div>
        </form>

        <aside className="flex flex-col justify-between gap-4 rounded-2xl bg-[#173b1c] p-5 text-white sm:flex-row sm:items-center sm:px-7">
          <div>
            <h2 className="font-bold">Need Assistance?</h2>
            <p className="mt-1 text-sm text-white/65">
              Our team is happy to help with your application.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <a
              href={`mailto:${conf.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[#a6d58f] hover:bg-white/10"
            >
              <Mail className="size-4" aria-hidden="true" />
              {conf.email}
            </a>
            <a
              href={`tel:${conf.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[#a6d58f] hover:bg-white/10"
            >
              <Phone className="size-4" aria-hidden="true" />
              {conf.phone}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
