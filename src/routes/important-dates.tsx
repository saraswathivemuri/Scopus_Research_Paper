import { createFileRoute, Link } from "@tanstack/react-router";
import { Bar, DatesTable, greenBtn, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";

export const Route = createFileRoute("/important-dates")({
  head: () => seo("Important Dates", "Key deadlines for ICDMBT-27: early bird, paper submission, registration and conference dates."),
  component: ImportantDates,
});

function ImportantDates() {
  return (
    <Page showSubscription={false}>
      <Panel>
        <Bar as="h1">Important Dates</Bar>
        <DatesTable dates={[
          ["Early Bird Fee deadline", "6th December 2026"],
          ["Paper submission deadline", "16th December 2026"],
          ["Last date of registration", "21st December 2026"],
          ["Date of Conference", "5th - 6th January 2027"],
        ]} />
        <p className="py-4 text-center italic">All the submitted papers will get notification within 2 days of submission.</p>
        <p className="flex flex-wrap justify-center gap-2 pb-3">
          <Link to="/paper-submission" className={greenBtn}>Paper Submission</Link>
          <Link to="/registration" className={greenBtn}>Registration</Link>
          <Link to="/venue" className={greenBtn}>Venue</Link>
          <Link to="/contact" className={greenBtn}>Contact Us</Link>
        </p>
      </Panel>
    </Page>
  );
}
