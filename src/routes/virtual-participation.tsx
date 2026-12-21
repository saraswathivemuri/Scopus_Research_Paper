import { createFileRoute } from "@tanstack/react-router";
import { Body, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";

export const Route = createFileRoute("/virtual-participation")({
  head: () => seo("Virtual Participation", "Why virtual participation at ICDMBT-27 offers global access, flexibility and equal recognition."),
  component: VirtualParticipation,
});

const why = [
  ["Global Access and Flexibility", "Virtual attendees can participate from anywhere, eliminating the need for travel. This provides access to world-class discussions, keynote sessions, and networking opportunities without geographical constraints."],
  ["Seamless Interaction and Networking", "The conference’s virtual platform facilitates direct engagement with researchers, industry experts, and speakers. Features such as interactive Q&A, breakout sessions, and live discussions ensure an engaging and productive experience."],
  ["Flexible Presentation Options", "Virtual participants have the option to present their research through live sessions or pre-recorded video presentations. This allows for a convenient and effective way to share findings while maintaining engagement with the audience."],
  ["Equal Publication and Award Opportunities", "All virtual presenters are eligible for publication in indexed journals and conference proceedings, ensuring equal academic recognition. Additionally, virtual participants are considered for all conference awards, providing an opportunity to gain recognition without the need for physical presence."],
  ["Access to Session Recordings", "Virtual attendees will receive access to recorded conference sessions, allowing them to revisit key discussions and presentations at their convenience. This feature enhances learning opportunities beyond the live event."],
  ["Cost-Effective and Time-Efficient", "By choosing virtual participation, attendees can avoid travel and accommodation expenses while still gaining the full benefits of the conference. This makes virtual participation a highly efficient and cost-effective option."],
] as const;
const fee = [
  ["Advanced Virtual Infrastructure", "The conference platform ensures high-quality live streaming, interactive features, and seamless engagement, which requires significant investment in technology and support."],
  ["Extended Digital Access", "Virtual attendees receive access to recorded sessions, discussion forums, and additional post-event resources, providing long-term learning opportunities."],
  ["Exclusive Online Benefits", "Virtual participants receive dedicated support for publication assistance, networking sessions, and research collaborations."],
  ["Equal Recognition and Awards", "Virtual presenters enjoy the same benefits as in-person attendees, including eligibility for prestigious awards and indexed publication opportunities."],
] as const;

function VirtualParticipation() {
  return (
    <Page showConferenceUpdates={false} showUsefulLinks={false} showSubscription={false}>
      <Panel className="p-4">
        <Body>
          <h1>Virtual Participation</h1>
          <h3><strong>Why Virtual Participation is the Best Option?</strong></h3>
          {why.map(([t, d]) => <p key={t}><strong>✔ {t}</strong><br />{d}</p>)}
          <h3><strong>Why is the Virtual Conference Fee Higher than In-Person Participation?</strong></h3>
          <ul>{fee.map(([t, d]) => <li key={t}><strong>{t}</strong> – {d}</li>)}</ul>
          <p>The enhanced virtual experience offers greater flexibility, extended learning opportunities, and full academic recognition, making it a preferred choice for researchers and professionals worldwide.</p>
        </Body>
      </Panel>
    </Page>
  );
}
