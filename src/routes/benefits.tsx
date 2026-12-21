import { createFileRoute } from "@tanstack/react-router";
import { Body, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";

export const Route = createFileRoute("/benefits")({
  head: () => seo("Benefits", "Benefits of attending the ICDMBT-27 international conference: knowledge sharing, publishing, awards and networking."),
  component: Benefits,
});

function Benefits() {
  return (
    <Page showSideExtras={false}>
      <Panel className="p-4">
        <Body>
          <h1>Benefits of Attending International Conferences</h1>
          <p>This is how you can benefit from international conferences:</p>
          <h3>A hub for Knowledge Sharing with Global Participants</h3>
          <p>The event will bring together renowned speakers, experts, and academicians from around the world. Participants will have the opportunity to discuss emerging trends, challenges, and future developments, gaining insights into global research advancements. Engaging with peers and industry leaders will provide valuable exposure and contribute to academic and professional growth.</p>
          <h3>Opportunity for Publishing your Work</h3>
          <p>Presenting research at this conference allows participants to receive expert feedback and improve the quality of their work. Accepted papers will have the opportunity to be published in indexed journals such as Scopus and Web of Science, as well as in conference proceedings with a unique ISBN and DOI. This exposure enhances academic credibility and provides a strong platform for future research.</p>
          <h3>A Platform to Showcase Research and Innovations</h3>
          <p>The conference offers a prestigious platform to present research findings, innovative ideas, and industry insights. Participants will receive constructive feedback from peers and leading professionals, helping them refine their work. Engaging in discussions and presentations will enhance academic recognition and contribute to the research community.</p>
          <h3>Awards and Recognitions</h3>
          <p>To acknowledge and encourage outstanding contributions, the conference will present awards in various categories:</p>
          <ul>
            <li><strong>Best Paper Award</strong> – Recognizing the most impactful research paper.</li>
            <li><strong>Best Paper Presentation Award</strong> – Awarded for outstanding presentation skills and clarity.</li>
            <li><strong>Best Poster Award</strong> – Honoring the most innovative and well-designed research poster.</li>
            <li><strong>Best Poster Presentation Award</strong> – Recognizing exceptional explanation and engagement in the poster session.</li>
            <li><strong>Young Researcher Award</strong> – Acknowledging significant contributions by early-career researchers.</li>
          </ul>
          <p>Award recipients will receive official certificates, enhancing their academic and professional profiles.</p>
          <h3>Building Meaningful Networks</h3>
          <p>The conference provides an opportunity to interact with researchers, scholars, and industry professionals from various countries. Participants can engage in panel discussions, collaborative sessions, and networking events to establish valuable connections that may lead to future research collaborations and career opportunities.</p>
          <h3>Professional Exposure and Career Advancement</h3>
          <p>Conferences are held in globally recognized academic and research hubs, offering participants an opportunity to experience new research environments. Engaging with experts and institutions from different regions provides exposure to diverse perspectives, helping participants explore new research directions, funding opportunities, and professional collaborations.</p>
        </Body>
      </Panel>
    </Page>
  );
}
