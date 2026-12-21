import { createFileRoute } from "@tanstack/react-router";
import { GalleryBanner, GalleryFooter } from "@/routes/gallery";
import { Page } from "@/components/site/Page";
import { seo } from "@/components/site/content";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "About SCOPE",
      "Learn about SCOPE's mission, vision, global research community, and commitment to academic collaboration.",
    ),
  component: About,
});

const collagePositions = [
  "col-span-2 row-span-2",
  "col-span-2 row-span-1",
  "col-span-2 row-span-1",
  "col-span-2 row-span-1",
  "col-span-2 row-span-1",
];

const aboutPhotos = [
  {
    src: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1400&q=85",
    alt: "Conference audience attending a presentation",
  },
  {
    src: "https://images.unsplash.com/photo-1561489396-888724a1543d?auto=format&fit=crop&w=1400&q=85",
    alt: "Panelists sharing ideas at a conference",
  },
  {
    src: "https://images.unsplash.com/photo-1559223607-a43c990c692c?auto=format&fit=crop&w=1400&q=85",
    alt: "Participants listening to a professional conference session",
  },
  {
    src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1400&q=85",
    alt: "Speaker presenting to a group of attendees",
  },
  {
    src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=85",
    alt: "Microphone prepared for a speaker",
  },
  {
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    alt: "Colleagues collaborating on a project",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
    alt: "Facilitator guiding a collaborative workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85",
    alt: "Researchers discussing ideas around a laptop",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
    alt: "Small group working together on a project",
  },
  {
    src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85",
    alt: "Research team collaborating around a table",
  },
  {
    src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=85",
    alt: "Conference presentation displayed in an auditorium",
  },
] as const;

function EventPhotoCollage({ startIndex = 0 }: { startIndex?: number }) {
  return (
    <div className="grid min-h-[170px] grid-cols-4 grid-rows-3 gap-2 sm:min-h-[200px] lg:min-h-[230px]">
      {collagePositions.map((position, index) => {
        const photo = aboutPhotos[startIndex + index];
        return (
          <div
            key={photo.src}
            className={`overflow-hidden rounded-lg border-4 border-[#168344] bg-[#e7f2e9] ${position}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}

function SectionHeading({ children }: { children: string }) {
  return (
    <>
      <h2 className="text-xl font-bold leading-snug text-[#202b3a] sm:text-2xl">{children}</h2>
      <span
        aria-hidden="true"
        className="mt-3 block h-1 w-20 bg-gradient-to-r from-[#75b83d] to-[#006c3b]"
      />
    </>
  );
}

function About() {
  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <GalleryBanner />
      <main className="text-[13px] leading-[1.75] text-[#536170]">
        <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-10">
            <EventPhotoCollage />
            <article>
              <SectionHeading>
                ABOUT SCHOLARLY CENTRE FOR OUTREACH, PUBLISHING AND EDUCATION
              </SectionHeading>
              <p className="mt-5">
                The Scholarly Centre for Outreach, Publishing and Education (SCOPE) is a global
                network of researchers, innovators, and academicians committed to advancing
                knowledge across all disciplines. Our conferences are conducted through a flexible
                participation model, allowing attendees to join physically at conference venues or
                through real-time digital sessions, ensuring seamless engagement for scholars
                worldwide.
              </p>
              <p className="mt-5">
                SCOPE aligns its initiatives with key Sustainable Development Goals (SDGs),
                including SDG 4 (Quality Education), SDG 9 (Industry, Innovation &amp;
                Infrastructure), and SDG 17 (Partnerships for the Goals), ensuring that each
                collaborative effort, research presentation, and discussion contributes to advancing
                education, innovation, and global partnerships for sustainable development.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-[#f7f8f7] px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1.7fr_0.7fr] lg:gap-12">
            <div className="space-y-8">
              <article>
                <SectionHeading>OUR MISSION</SectionHeading>
                <p className="mt-4">
                  To provide a hybrid global platform for presenting research, exchanging ideas, and
                  fostering collaborations that drive impactful scientific discoveries.
                </p>
              </article>
              <article>
                <SectionHeading>OUR VISION</SectionHeading>
                <p className="mt-4">
                  To create a world where research collaboration, both in-person and virtual,
                  expands the boundaries of knowledge, fosters innovation, and delivers solutions
                  that benefit society globally.
                </p>
              </article>
            </div>
            <EventPhotoCollage startIndex={5} />
          </div>
        </section>

        <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div className="overflow-hidden rounded-lg">
              <img
                src={aboutPhotos[10].src}
                alt={aboutPhotos[10].alt}
                loading="lazy"
                className="aspect-[4/3] max-h-[230px] w-full object-cover sm:max-h-[260px] lg:max-h-[300px]"
              />
            </div>
            <article>
              <SectionHeading>Why SCOPE?</SectionHeading>
              <ul className="mt-5 space-y-3">
                <li>
                  <strong className="text-[#273747]">Inclusive Platform.</strong> Welcoming
                  researchers, innovators, and professionals from all disciplines and regions.
                </li>
                <li>
                  <strong className="text-[#273747]">Networking &amp; Collaboration.</strong>{" "}
                  Creating opportunities for meaningful partnerships, joint research, and knowledge
                  sharing.
                </li>
                <li>
                  <strong className="text-[#273747]">Thought Leadership.</strong> Promoting
                  innovative ideas and leading research initiatives that shape global scientific
                  progress.
                </li>
              </ul>
              <p className="mt-6">
                At SCOPE, we are committed to creating new platforms and opportunities that empower
                individuals and organizations to thrive in today’s ever-changing world. Join us and
                take a step toward a brighter, more innovative future.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-[#f7f8f7] px-5 py-10 sm:px-8 sm:py-12">
          <article className="mx-auto max-w-[1320px]">
            <SectionHeading>Legal Entity &amp; Operations</SectionHeading>
            <p className="mt-5">
              The Scholarly Centre for Outreach, Publishing and Education (SCOPE) is an academic
              brand operated and managed by AERP CONFERENCES FZCO. AERP CONFERENCES FZCO is the
              parent organization and registered legal entity responsible for managing this website,
              organizing conferences, and collecting and processing conference registration payments
              made through this website.
            </p>
          </article>
        </section>
      </main>
    </Page>
  );
}
