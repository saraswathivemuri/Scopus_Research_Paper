import { createFileRoute, Link } from "@tanstack/react-router";
import { Monitor } from "lucide-react";
import { useState } from "react";
import { Bar, Body, Checks, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";

export const Route = createFileRoute("/registration")({
  head: () => seo("Registration", "Registration categories and fees for physical and virtual participation at ICDMBT-27."),
  component: Registration,
});

const physical = [
  ["Author Presentation", 415, 432],
  ["Author Presentation with Scopus Publication", 665, 690],
  ["Author Presentation with Q2/Q3 Scopus Publication", 1279, 1354],
  ["Listener / Attendee", 238, 254],
] as const;
const virtual = [
  ["Virtual Keynote Speaker Registration", 230, 260],
  ["Pre-recorded Video Submission", 140, 160],
  ["Online Presentation", 245, 271],
  ["Online Presentation with Scopus Publication", 551, 585],
  ["Online Presentation with Q2/Q3 Scopus Publication", 1144, 1204],
  ["Online Listener", 148, 167],
] as const;

function Registration() {
  const [choice, setChoice] = useState("");
  const [note, setNote] = useState(false);
  const row = ([name, early, std]: readonly [string, number, number]) => (
    <tr key={name} className="odd:bg-background even:bg-brand-tint">
      <th scope="row" className="px-2 py-2.5 text-left font-normal">{name}</th>
      <td className="px-2 py-2.5 text-muted-foreground"><s>USD {early}</s></td>
      <td className="px-2 py-2.5">
        <label className="inline-flex items-center gap-2 font-bold">
          <input type="radio" name="fee" checked={choice === name} onChange={() => { setChoice(name); setNote(false); }} className="accent-primary" /> USD {std}
        </label>
      </td>
    </tr>
  );
  return (
    <Page showConferenceUpdates={false} showUsefulLinks={false} showSubscription={false}>
      <Panel>
        <Bar as="h1">REGISTRATION</Bar>
        <Body>
          <p>All participants must complete their registration and fee payment to confirm their participation. Multiple payment options are available for a smooth process. At least one author per accepted paper/poster must register for it to be included in the conference proceedings.</p>
          <p><strong>Participants can choose to attend physically at the venue or virtually, but virtual participation offers exclusive benefits, including:</strong></p>
          <Checks items={[
            "Global Accessibility – No travel, visa, or accommodation expenses",
            "Extended Session Access – Watch recorded sessions on demand",
            "Exclusive Virtual Networking – Connect with experts through live Q&A and discussion forums",
            "Higher Research Visibility – Virtual presentations are accessible to a broader global audience",
          ]} />
          <p>Given these additional advantages, the virtual participation fee is higher than the physical fee to reflect the extended access, convenience, and networking opportunities offered in the virtual format.</p>
          <h3>Registration Fee Details</h3>
          <p>Go through the following fee details for fees and complete the registration before the <Link to="/important-dates">deadline</Link></p>
          <p className="border-l-4 border-ink bg-background px-3 py-3">Early Bird closed on 6 December 2026.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-xs">
              <thead>
                <tr className="bg-brand-bright text-left text-primary-foreground">
                  <th scope="col" className="px-2 py-2 align-bottom">CATEGORY</th>
                  <th scope="col" className="px-2 py-2">Early Bird Fee<br />6th December 2026</th>
                  <th scope="col" className="px-2 py-2">Standard Participation<br />21st December 2026</th>
                </tr>
              </thead>
              <tbody>
                {physical.map(row)}
                <tr className="bg-primary text-primary-foreground">
                  <th scope="colgroup" colSpan={3} className="px-3 py-2.5 text-left tracking-wider">
                    <span className="inline-flex items-center gap-2"><Monitor className="size-3.5" /> VIRTUAL OPTIONS</span>
                  </th>
                </tr>
                {virtual.map(row)}
              </tbody>
            </table>
          </div>
          <p className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setNote(true)} className="rounded-sm bg-teal px-3 py-1.5 text-xs text-primary-foreground">Proceed to Payment</button>
            <button type="button" onClick={() => { setChoice(""); setNote(false); }} className="rounded-sm bg-teal px-3 py-1.5 text-xs text-primary-foreground">Reset</button>
          </p>
          {note && (
            <p role="status" className="bg-background px-3 py-2 font-bold text-primary">
              {choice ? `Selected: ${choice}. Online payment will open here once it is connected.` : "Please select a registration category first."}
            </p>
          )}
          <p><strong>Step 1 - Registration Fee</strong><br />At least one author per accepted paper/poster must be registered for it to be included in the conference and scheduled for presentation.</p>
          <p><strong>Step 2 - Camera Ready Paper submission</strong><br />Submit the final version of your paper as per the provided guidelines before the deadline.</p>
          <h3>Important Note</h3>
          <ul>
            <li>Only registrations completed before the deadline will be accepted.</li>
            <li>Accommodation, airport transfers, and local transportation are NOT included in the registration fees.</li>
            <li>For virtual participants, all necessary access details will be shared before the event.</li>
          </ul>
        </Body>
      </Panel>
    </Page>
  );
}
