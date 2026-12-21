import { createFileRoute } from "@tanstack/react-router";
import { Body, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";

export const Route = createFileRoute("/virtual-guidelines")({
  head: () => seo("Virtual Guidelines", "Guidelines and best practices for presenting virtually at ICDMBT-27."),
  component: VirtualGuidelines,
});

function VirtualGuidelines() {
  return (
    <Page showConferenceUpdates={false} showUsefulLinks={false} showSubscription={false}>
      <Panel className="p-4">
        <Body>
          <h1>Virtual Guidelines</h1>
          <p>With the increasing adoption of virtual platforms, SCOPE offers a seamless and interactive experience for virtual participants. This option allows attendees to present their research, engage in discussions, and complete publication formalities without the need for physical presence.</p>
          <p><strong>All virtual participants will receive the same academic benefits as in-person attendees, including:</strong></p>
          <ul>
            <li>Conference Proceedings with DOI and ISBN – Ensuring official recognition and accessibility.</li>
            <li>Certificate of Participation – Validating their contribution to the conference.</li>
            <li>Eligibility for Indexed Publications – Papers will be considered for publication in Scopus, Web of Science, and other reputed journals.</li>
            <li>Networking and Discussion Opportunities – Virtual attendees can engage with peers, researchers, and experts through interactive sessions.</li>
          </ul>
          <p>To participate virtually, submit your <strong>abstract or full paper</strong> through the <strong>online submission form.</strong> Upon acceptance, complete the <strong>registration process</strong> and receive all necessary details via email. This ensures a smooth and structured experience for all virtual presenters.</p>
          <h2>Virtual Presentation Setup and Best Practices</h2>
          <p>To ensure a successful virtual presentation, follow these guidelines:</p>
          <p><strong>Before the Conference:</strong></p>
          <ul>
            <li>Prepare all presentation materials at least 15 minutes before your scheduled session.</li>
            <li>Ensure your video and microphone are working correctly.</li>
            <li>Check for a stable and high-speed internet connection to avoid disruptions.</li>
            <li>Test your slides and overall presentation flow to ensure smooth delivery.</li>
          </ul>
          <p><strong>During the Presentation:</strong></p>
          <ul>
            <li>Choose a quiet and professional environment to minimize distractions.</li>
            <li>Speak clearly and engage with the audience to maintain attention.</li>
            <li>Keep your presentation within the allocated time limit.</li>
            <li>Be prepared for Q&amp;A sessions and discussions.</li>
          </ul>
          <p><strong>Post-Presentation:</strong></p>
          <ul>
            <li>Stay online for discussions and networking opportunities.</li>
            <li>Follow up with attendees and panelists for feedback and collaboration.</li>
          </ul>
          <p>The virtual format ensures <strong>flexibility, accessibility, and equal academic recognition,</strong> making it an excellent choice for researchers who cannot travel but still want to contribute to and benefit from the conference.</p>
        </Body>
      </Panel>
    </Page>
  );
}
