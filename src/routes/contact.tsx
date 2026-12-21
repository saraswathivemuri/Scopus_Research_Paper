import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { Bar, Panel, seo } from "@/components/site/content";
import { DemoForm, Field, inputCls, Select } from "@/components/site/form";
import { Page } from "@/components/site/Page";
import { dialCodes } from "@/data/conference";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us", "Get in touch with the SCOPE team about conferences, paper submissions and academic services."),
  component: Contact,
});

function Contact() {
  return (
    <Page showConferenceUpdates={false} showUsefulLinks={false}>
      <Panel>
        <Bar>Get In Touch</Bar>
        <div className="mx-auto my-3 max-w-xl overflow-hidden rounded-xl bg-background shadow-card">
          <div className="bg-primary p-5 text-primary-foreground">
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary-foreground/20"><Mail className="size-4" /></span>
            <h1 className="mt-3 text-lg">Contact Us</h1>
            <p className="mt-1 text-xs">Our team is available to help with your queries regarding conferences, paper submissions, and other academic services. Get in touch today!</p>
          </div>
          <DemoForm success="Thank you! Your message has been sent. Our team will get back to you shortly." className="grid gap-3 p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Personal Details</p>
            <Field label="Full Name" required><input placeholder="Enter your full name" autoComplete="name" /></Field>
            <Field label="Email Address" required><input type="email" placeholder="you@example.com" autoComplete="email" /></Field>
            <fieldset>
              <legend className="mb-1 text-xs font-bold">Phone Number</legend>
              <div className="grid grid-cols-[100px_minmax(0,1fr)] gap-2">
                <Select options={dialCodes} placeholder="Code" aria-label="Country code" className={inputCls} />
                <input type="tel" placeholder="Phone number" aria-label="Phone number" className={inputCls} />
              </div>
            </fieldset>
            <p className="pt-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Conference Details</p>
            <Field label="Participation Category"><Select options={["Presenter", "Listener", "Keynote Speaker", "Virtual Presenter", "Sponsor"]} /></Field>
            <Field label="Topic of Interest"><input placeholder="Enter Your Research Field" /></Field>
            <Field label="Conference Location"><input placeholder="Enter Your Preferred Conference Location" /></Field>
            <button type="submit" className="mt-2 rounded bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-brand-bright">Send Message</button>
          </DemoForm>
        </div>
      </Panel>
    </Page>
  );
}
