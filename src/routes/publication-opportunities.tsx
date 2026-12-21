import { createFileRoute } from "@tanstack/react-router";
import { Body, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";
import { conf } from "@/data/conference";

export const Route = createFileRoute("/publication-opportunities")({
  head: () => seo("Publication Opportunities", "Abstract book, proceedings, indexed journals, book chapters and monographs for ICDMBT-27 papers."),
  component: Publications,
});

function Publications() {
  return (
    <Page showConferenceUpdates={false} showUsefulLinks={false} showSubscription={false}>
      <Panel className="p-4">
        <Body>
          <h1>Publication Opportunities</h1>
          <p>All <strong>accepted papers</strong> will have multiple publication opportunities, ensuring <strong>maximum visibility and recognition.</strong> Whether you participate <strong>physically or virtually,</strong> you can explore the following publication avenues:</p>
          <h3>Conference Abstract Book</h3>
          <p>All successfully submitted and reviewed abstracts for the {conf.name} ({conf.short}) will be published in the Conference Abstract Book with a unique International Standard Book Number (ISBN).</p>
          <p>Virtual and in-person participants will receive a digital copy of the Abstract Book, ensuring global accessibility.</p>
          <h3>Conference Proceedings</h3>
          <p>Authors with accepted abstracts are encouraged to submit full papers for publication in the Conference Proceedings, which will be assigned a unique ISBN and DOI after a double-blind review process.</p>
          <p><strong>Key Benefits of Conference Proceedings Publication:</strong></p>
          <ul>
            <li>Indexed in Google Scholar for wider research visibility.</li>
            <li>Assigned a DOI (Digital Object Identifier) via Crossref for easy referencing.</li>
            <li>Accessible online for both physical and virtual participants.</li>
          </ul>
          <h3>Publication in international indexed journals</h3>
          <p>✔ Selected high-quality papers will be <strong>guided and assisted</strong> for publication in Scopus, Web of Science (WoS), DOAJ, and other internationally indexed journals.</p>
          <p><strong>✔ Virtual presenters have equal publication opportunities</strong> and receive direct editorial support via online mentoring sessions.</p>
          <p><strong>✔ Important Note:</strong> The decision to publish in an indexed journal depends on the journal editors. Peer review and revisions may be required before final acceptance.</p>
          <h3>Book Chapter Publication</h3>
          <p>Exceptional papers with our reputed publishing partners may be invited for publication as book chapters.</p>
          <p><strong>The book chapter publication will include:</strong></p>
          <ul>
            <li>Online ISBN &amp; DOI number (Crossref assigned)</li>
            <li>Expert editorial review process</li>
            <li>The book editor will review the paper</li>
            <li>Digital and print versions available – Virtual participants receive a free e-copy</li>
          </ul>
          <h3>Monograph Publication</h3>
          <p>✔ Participants have the option to submit a <strong>Monograph for publication,</strong> which will undergo a <strong>thorough peer review</strong> and be assigned a unique ISBN and DOI.</p>
          <p>✔ This option is <strong>highly recommended for virtual participants,</strong> as it allows them to <strong>publish their extended research without attending physically.</strong></p>
        </Body>
      </Panel>
    </Page>
  );
}
