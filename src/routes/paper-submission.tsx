import { createFileRoute } from "@tanstack/react-router";
import { Bar, Panel, seo } from "@/components/site/content";
import { DemoForm, Field, inputCls, Select } from "@/components/site/form";
import { Page } from "@/components/site/Page";
import { conf, countries, dialCodes } from "@/data/conference";

export const Route = createFileRoute("/paper-submission")({
  head: () => seo("Paper Submission", "Submit your abstract or full paper to ICDMBT-27, Rio De Janeiro, Brazil."),
  component: PaperSubmission,
});

function PaperSubmission() {
  return (
    <Page showConferenceUpdates={false} showUsefulLinks={false} showSubscription={false}>
      <Panel>
        <Bar as="h1">Article Submission</Bar>
        <DemoForm success="Your paper has been submitted successfully. You will be notified within 2 days." className="grid gap-x-4 gap-y-3 px-1 pb-3 sm:grid-cols-2">
          <Field label="Conference Name" required className="sm:col-span-2"><input readOnly defaultValue={`${conf.name} (${conf.short})`} /></Field>
          <Field label="Conference City" required><input readOnly defaultValue={conf.city} /></Field>
          <Field label="Date of conference"><input readOnly defaultValue={conf.dates} /></Field>
          <Field label="Conference Country" required className="sm:col-span-2"><input readOnly defaultValue={conf.country} /></Field>
          <Field label="Submission Type" required><Select options={["Abstract", "Full Paper", "Poster"]} /></Field>
          <Field label="Email" required><input type="email" autoComplete="email" /></Field>
          <Field label="Country" required className="sm:col-span-2"><Select options={countries} placeholder="Select Country" /></Field>
          <Field label="Author Name" required className="sm:col-span-2"><input autoComplete="name" /></Field>
          <Field label="How many Co Authors are Participants" required hint="(Maximum allowed 5 Participants)" className="sm:col-span-2">
            <input type="number" min={0} max={5} placeholder="Enter number" />
          </Field>
          <Field label="Co Author Name" className="sm:col-span-2"><input /></Field>
          <fieldset>
            <legend className="mb-1 text-xs font-bold">Phone Number(Country Code/Number)</legend>
            <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-2">
              <Select options={dialCodes} placeholder="Select" aria-label="Phone country code" className={inputCls} />
              <input type="tel" aria-label="Phone number" className={inputCls} />
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-1 text-xs font-bold">Whatsapp/Viber Number(Country Code/Number)</legend>
            <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-2">
              <Select options={dialCodes} placeholder="Select" aria-label="WhatsApp country code" className={inputCls} />
              <input type="tel" aria-label="WhatsApp number" className={inputCls} />
            </div>
          </fieldset>
          <Field label="Paper Title" required><input /></Field>
          <Field label="College/University/Institution/" required><input /></Field>
          <Field label="Designation" required><input /></Field>
          <Field label="Department" required><input /></Field>
          <Field label="Mode of Presentation" required><Select options={["Physical (Oral)", "Physical (Poster)", "Virtual (Live)", "Virtual (Pre-recorded video)"]} /></Field>
          <Field label="Journal Publication" required><Select options={["Yes", "No"]} /></Field>
          <Field label="Message" className="sm:col-span-2"><textarea rows={3} /></Field>
          <Field label="File Upload" required className="sm:col-span-2"><input type="file" accept=".doc,.docx,.pdf" /></Field>
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-sm bg-primary px-3 py-2 text-[13px] italic text-primary-foreground hover:bg-brand-bright">Submit Your Paper</button>
          </div>
        </DemoForm>
      </Panel>
    </Page>
  );
}
