import { createFileRoute, Link } from "@tanstack/react-router";
import { Body, Panel, seo } from "@/components/site/content";
import { Page } from "@/components/site/Page";
import { conf, downloads } from "@/data/conference";

export const Route = createFileRoute("/author-guidelines")({
  head: () => seo("Author Guidelines", "Abstract, full paper, poster and academic ethics guidelines for ICDMBT-27 authors."),
  component: Guidelines,
});

function Guidelines() {
  return (
    <Page showConferenceUpdates={false} showUsefulLinks={false} showSubscription={false}>
      <Panel className="p-4">
        <Body>
          <h1>Author Guidelines</h1>
          <p>Authors are kindly requested to thoroughly read the guidelines regarding format and other important abstract /full paper submission issues.</p>
          <h3>Abstract Format</h3>
          <p>We welcome you to register and submit your abstract to the {conf.orgFull} <strong>{conf.name} ({conf.short})</strong>. First of all, send your abstract to the organizing Scientific Committee, and if your abstract is approved, you will be requested to submit the full paper. Your full paper will be eligible for reputed publication opportunities, or your abstract will be published in the proceedings.</p>
          <p><a href={downloads[0][1]}>Download the abstract format here</a> for all the details.</p>
          <h3>Guidelines for Full Paper</h3>
          <p>We accept full papers featuring high-quality, unpublished, and original work. The conceptual, productive, practical, and academic work conclusions must be authentic and genuine. Also, ensure that the submission of any paper is not considered in any other platforms.</p>
          <p><strong>Highlights of our Reviewing Process</strong></p>
          <ul>
            <li>All the papers are subjected to unbiased peer review, which is expected to meet the scientific standards of originality and academic excellency.</li>
            <li>The submitting author must ensure that all the co-authors know about the submission of the full paper.</li>
            <li>The publishers are not legally responsible for any issue concerning compensation.</li>
          </ul>
          <p><strong>Language</strong></p>
          <ul>
            <li>The paper must be written in English; it can be American or British English but not a mixture of both.</li>
            <li>The paper must have straightforward and correct grammar. Authors can take the help of editing apps or other services to avoid such issues.</li>
          </ul>
          <p><strong>Important Paper Details</strong></p>
          <p>
            <strong>Length of full paper:</strong> 12 pages, including references, tables/ charts, and keywords<br />
            <strong>Abstract length:</strong> 200 to 250 words<br />
            <strong>Keywords in the paper:</strong> 3 to 5<br />
            <strong>Format:</strong> MS Word-compatible file<br />
            <strong>Font and formatting details:</strong> 12-point Times New Roman with single-spaced pages. The margins must be Normal (Top:2.54 cm, Bottom: 2.54 cm; Left: 3.18cm, Right: 3.18cm)<br />
            <strong>Page number:</strong> Centered at the bottom<br />
            <strong>Layout:</strong> Once column portrait
          </p>
          <p><strong>Paper Structure</strong></p>
          <ul>
            <li>Purpose/Objectives</li><li>Methodology/Approach</li><li>Findings/Results</li><li>Conclusion/Implications/Recommendations</li>
            <li>Acknowledgments ( as per requirements)</li><li>References</li><li>Appendices (as per requirements)</li>
          </ul>
          <h3>Academic Ethics</h3>
          <p>All the submitted articles must have original and unpublished findings. Any act of plagiarism is not tolerated and will lead to the cancellation of the paper submission. Moreover, you must know how to paraphrase and cite findings to avoid plagiarism. Following academic ethics is crucial, and plagiarism checks will be initiated before the review.</p>
          <h3>Submission Method</h3>
          <p>To submit your paper, kindly follow the <Link to="/paper-submission">online submission link</Link>. If you have a query, you can contact {conf.email}</p>
          <p><strong>Evaluation Process</strong></p>
          <ul>
            <li>Double-blind peer reviews are performed on all the papers. The main points of consideration are relevance, format, analysis method, ethical conduct, language standard, innovation, references, theory, result display, proficiency, structure, etc.</li>
            <li>The accepted papers will be published in the Conference Online Proceedings.</li>
          </ul>
          <p><strong>Instructions for the oral presentation</strong></p>
          <p>We offer an oral presentation for 15 minutes. You can request for necessary equipment for delivering the presentation. We ask you to arrive early at the venue to ask for necessary arrangements and other things.</p>
          <h3>Poster Format</h3>
          <p>Check out the guidelines for poster format:</p>
          <ul>
            <li>Create easy-to-read and straightforward posters. It can include visuals like graphs, images, etc.</li>
            <li>The top of the poster must have the authors’ names and affiliations.</li>
            <li>The poster must be A1 international paper size, including all the headings.</li>
            <li>Ensure that the poster is not made up of thick material that can’t be pushed to the board.</li>
            <li>All the posters must be based on the submitted abstract.</li>
          </ul>
        </Body>
      </Panel>
    </Page>
  );
}
