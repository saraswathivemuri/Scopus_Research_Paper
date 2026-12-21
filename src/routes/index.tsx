import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Download, Info, Play, Star } from "lucide-react";
import { AwardCard, SpeakerCard } from "@/components/site/cards";
import { Bar, Body, DatesTable, Panel, seo } from "@/components/site/content";
import { IndexLogos, Page } from "@/components/site/Page";
import { Scroller } from "@/components/site/Scroller";
import { alignedSdgs, conf, downloads, img, library, peerReview } from "@/data/conference";
import { awards, highlights, pastSpeakers, testimonials, tracks, universities, voices } from "@/data/people";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Events",
      "International Conference on Digital Marketplaces and Business Transformation (ICDMBT-27), 5th-6th January 2027, Rio De Janeiro, Brazil – physical and virtual.",
    ),
  component: Index,
});

const btn = "inline-flex items-center gap-2 rounded bg-brand-bright px-4 py-2 text-[13px] text-primary-foreground shadow-card hover:bg-primary";

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-8 text-center text-2xl font-bold text-ink [&_em]:not-italic [&_em]:text-primary">{children}</h2>;
}

function Index() {
  return (
    <Page home after={<HomeSections />}>
      <Panel className="space-y-2">
        <div className="mx-auto my-3 max-w-3xl rounded-xl border-2 border-brand-soft bg-background p-1 shadow-lift">
          <video src={img.video} controls muted playsInline preload="metadata" className="aspect-video w-full rounded-lg bg-background" />
        </div>

        <Bar>About the conference</Bar>
        <Body>
          <p>
            The {conf.orgFull} proudly presents the <strong>{conf.name} ({conf.short})</strong>, scheduled to take place on{" "}
            <strong>5th January-6th January 2027</strong> at <strong>{conf.city}, {conf.country}</strong>, with options for both
            physical and virtual participation.
          </p>
          <p>
            This conference offers a global platform for academicians, researchers, and industry professionals to present their
            research, exchange ideas, and discuss innovative marketing strategies. Whether you attend physically at the venue or
            virtually from anywhere in the world, you will have equal opportunities to engage, share your insights, and build
            valuable connections.
          </p>
        </Body>
      </Panel>

      <Panel className="mt-2">
        <div className="mx-auto my-2 max-w-3xl">
          <Link to="/paper-submission" className="block rounded-lg bg-navy p-5 text-primary-foreground shadow-lift sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
            <span className="block min-w-0">
              <span className="inline-block rounded-sm bg-gold px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-ink">Q1-Ranked · Scopus-Indexed</span>
              <span className="mt-3 block text-xl font-bold sm:text-2xl">Broaden the Reach of Your Research</span>
              <span className="mt-2 block text-sm">
                Submit your manuscript for consideration in <strong>LIB</strong>, a Q1-ranked journal indexed in Scopus.
              </span>
              <span className="mt-3 flex flex-wrap gap-2 text-[10px]">
                {["Letters in Biomathematics (LIB)", "Q1-Ranked", "Scopus-Indexed", "ISSN: 2373-7867"].map((t) => (
                  <span key={t} className="rounded-full border border-primary-foreground/40 px-2.5 py-1 font-bold">{t}</span>
                ))}
              </span>
            </span>
            <span className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-full bg-bar-orange px-5 py-2.5 text-[13px] font-bold sm:mt-0">
              <Play className="size-3 fill-current" /> Submit Manuscript
            </span>
          </Link>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            Journal consideration and publication are subject to subject-scope alignment, editorial review, peer review and applicable journal policies.
          </p>
        </div>
      </Panel>

      <Panel className="mt-2">
        <Bar tone="orange">Join the largest academia-focused event</Bar>
        <Body>
          <p>From innovations and real-world applications to future trends, this conference brings together the best minds to discuss, debate, and shape the future of the field.</p>
          <p>
            To bridge the gap between theory and practice, <strong>{conf.short}</strong> provides a global platform where
            academicians, industry experts, and young researchers can share their knowledge and insights. Whether attending
            physically at our prestigious venue in <strong>{conf.city}</strong> or virtually from anywhere in the world, you gain
            access to world-class discussions and networking opportunities.
          </p>
        </Body>
      </Panel>

      <Panel className="mt-2">
        <Bar tone="orange">Leverage the Chance to Explore Speaking Opportunities</Bar>
        <Body>
          <p>
            Use this golden opportunity to express your ideas at this international conference on <strong>{conf.short}</strong>.
            Additionally, you can use this global platform to present your research either verbally, through a presentation, or virtually.
          </p>
          <p>
            This is an opportunity to express your research, ideas, and visions in the presence of notable personalities and peers
            which is a massive change in anyone's career. You can get peer reviews, grants, and help with research publications.
            Furthermore, this speaking opportunity can be a turning point in your professional growth.
          </p>
          <p><strong>Some of the benefits of presenting research at this event are:</strong></p>
          <ul>
            <li>A chance to present your scholarly work among accomplished academic communities and gain recognition.</li>
            <li>An opportunity to engage with fellow academicians and professionals to discuss the topic, professional journeys, and current issues</li>
            <li>This presentation and engagement will help the world and shape the future of the field.</li>
          </ul>
        </Body>
      </Panel>

      <Panel className="mt-2">
        <Bar tone="orange">Why Present at {conf.short}</Bar>
        <Body>
          <p><strong>✔ Global Visibility:</strong> Showcase your research to an international audience, increasing your academic and professional reach.</p>
          <p><strong>✔ Flexible Presentation Options:</strong> Present your work on-site at the venue or virtually through our advanced digital platform with equal recognition.</p>
          <p><strong>✔ Career Advancement:</strong> Speaking at an international conference enhances your credibility, opening doors for grants, collaborations, and industry connections.</p>
          <p><strong>✔ Virtual Benefits:</strong> Access recorded sessions, exclusive virtual Q&amp;A sessions, and networking lounges to engage with fellow researchers beyond the live event.</p>
          <p>Whether presenting physically or virtually, this is your golden chance to contribute to the academic community, make meaningful connections, and shape the future of marketing techniques.</p>
        </Body>
      </Panel>

      <Panel className="mt-2">
        <Bar>Important Dates</Bar>
        <DatesTable />
      </Panel>

      <Panel className="mt-2 pb-6">
        <Bar>Downloads</Bar>
        <ul className="grid grid-cols-2 gap-3 px-2 sm:grid-cols-4">
          <li>
            <Link to="/call-for-papers" className="inline-flex items-center gap-1.5 rounded border border-teal bg-background px-2.5 py-1 text-xs font-bold text-teal shadow-card">
              Conference Flyer <Download className="size-3" />
            </Link>
          </li>
          {downloads.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="inline-flex items-center gap-1.5 rounded border border-teal bg-background px-2.5 py-1 text-xs font-bold text-teal shadow-card">
                {label} <Download className="size-3" />
              </a>
            </li>
          ))}
        </ul>
      </Panel>
    </Page>
  );
}

function HomeSections() {
  return (
    <>
      <section className="mx-auto max-w-[1000px] px-4 py-10 text-center">
        <Heading>Publication Library</Heading>
        <ul className="flex flex-wrap justify-center gap-4">
          {img.proceedings.map(([date, src]) => (
            <li key={date} className="rounded border border-border bg-background p-2 shadow-card">
              <a href="https://academicresearchlibrary.com/conference-proceedings" target="_blank" rel="noreferrer">
                <img src={src} alt={`SCOPE Proceedings - ${date}`} width={150} height={200} loading="lazy" className="h-48 w-36 object-cover" />
              </a>
            </li>
          ))}
        </ul>
        <a href="https://academicresearchlibrary.com/conference-proceedings" target="_blank" rel="noreferrer" className={`${btn} mt-6`}>
          View More Publications <ArrowRight className="size-3.5" />
        </a>
      </section>

      <section className="mx-auto max-w-[1250px] px-4 py-8">
        <h2 className="mb-5 text-center text-3xl font-bold text-ink">
          Conference Session <span className="text-primary underline decoration-brand-soft underline-offset-4">Tracks</span>
        </h2>
        <div className="grid gap-8 rounded-3xl border border-border bg-background p-5 shadow-card sm:p-10 lg:grid-cols-2">
          <div className="space-y-4 text-sm">
            <p>
              This <strong className="text-primary">ICDMBT</strong> a diverse range of session tracks designed to cover key research
              areas, emerging trends, and interdisciplinary innovations within the field of{" "}
              <strong className="text-primary">E-commerce, Business, Marketing</strong>
            </p>
            <p>These sessions provide a platform for researchers, academicians, industry professionals, and practitioners to present their work, exchange ideas, and explore advancements shaping the future of the domain.</p>
            <p>Aligned with global sustainability goals, the conference also promotes responsible research, ethical practices, and knowledge-driven development.</p>
            <div className="rounded-lg border border-border bg-brand-tint p-4">
              <h3 className="mb-3 text-sm font-bold">Aligned SDGs</h3>
              <ul className="space-y-2.5">
                {alignedSdgs.map(([n, name]) => (
                  <li key={n} className="flex w-fit items-center gap-2 rounded-lg bg-background py-1.5 pl-1.5 pr-3 text-[13px] shadow-xs">
                    <img src={img.sdg(n)} alt={`SDG ${n}`} width={32} height={32} loading="lazy" className="size-8 rounded-sm" /> {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-3 self-end">
            {tracks.slice(0, 5).map((t) => (
              <Link key={t.no} to="/session-tracks" className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-lg border border-border bg-brand-tint px-4 py-4 text-sm font-bold hover:border-primary">
                <span className="text-lg text-brand-bright">{t.no}</span>
                <span className="text-ink">{t.title}</span>
                <ChevronRight className="size-4 text-brand-soft" />
              </Link>
            ))}
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg bg-primary px-4 py-3 text-xs text-primary-foreground shadow-lift">
              <span className="inline-flex items-center gap-2"><Info className="size-4 shrink-0" /> View complete session tracks and SDG details.</span>
              <Link to="/session-tracks" className="rounded bg-background px-3 py-1.5 font-bold text-ink">View Topics</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1220px] px-4 py-10 text-center">
        <span className="inline-block rounded bg-secondary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">SCOPE Research Library</span>
        <p className="mt-3 text-[13px] text-muted-foreground">Recent research published in the SCOPE Research Library from conferences in this subject area.</p>
        <ul className="mt-6 grid gap-5 text-left md:grid-cols-3">
          {library.map(([title, author, date]) => (
            <li key={title} className="overflow-hidden rounded-lg border border-border bg-background shadow-card">
              <div className="dark-gradient flex min-h-56 flex-col justify-between p-5 text-primary-foreground">
                <h3 className="line-clamp-4 text-lg font-bold leading-snug">{title}</h3>
                <p className="mt-6 text-xs"><strong className="block">{author}</strong>Published {date}</p>
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 text-[11px] text-muted-foreground">
                SCOPE Research Library
                <a href="https://academicresearchlibrary.com/" target="_blank" rel="noreferrer" className="rounded bg-primary px-3 py-1.5 font-bold text-primary-foreground">View Article →</a>
              </div>
            </li>
          ))}
        </ul>
        <a href="https://academicresearchlibrary.com/" target="_blank" rel="noreferrer" className="mt-6 inline-block rounded border-2 border-primary px-5 py-2 text-[13px] font-bold text-primary hover:bg-secondary">
          View More →
        </a>
      </section>

      <section className="bg-muted py-12">
        <div className="mx-auto max-w-[1220px] px-4 text-center">
          <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-primary">Our Esteemed Past Keynote Speakers</h2>
          <ul className="grid gap-5 text-left md:grid-cols-3">
            {pastSpeakers.slice(0, 3).map((s) => <li key={s.name}><SpeakerCard s={s} /></li>)}
          </ul>
          <Link to="/past-speakers" className={`${btn} mt-6`}>View All Past Speakers</Link>

          <h2 className="mb-8 mt-16 text-2xl font-bold uppercase tracking-wide text-primary">Notable Achievements</h2>
          <ul className="grid gap-5 text-left md:grid-cols-2">
            {awards.slice(0, 2).map((a) => <li key={a.conf}><AwardCard a={a} /></li>)}
          </ul>
          <Link to="/best-paper-awards" className="mt-8 inline-block rounded bg-brand-dark px-5 py-2.5 text-[13px] font-bold text-primary-foreground hover:bg-primary">
            View All Recent Awardees
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1220px] px-4 py-12">
        <Heading>Highlights of the Conference</Heading>
        <Scroller label="conference highlights" tone="alert">
          {highlights.map((h) => (
            <figure key={h.img} className="w-56 shrink-0 snap-start sm:w-60">
              <img src={h.img} alt="" width={240} height={180} loading="lazy" className="aspect-4/3 w-full rounded-md object-cover" />
              <figcaption className="mt-2 text-[13px] leading-snug">{h.title}</figcaption>
            </figure>
          ))}
        </Scroller>

        <Heading><span className="mt-12 block">Peer Review Cycle</span></Heading>
        <ol className="grid gap-4 md:grid-flow-col md:grid-cols-2 md:grid-rows-6">
          {peerReview.map(([t, d]) => (
            <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border border-l-4 border-l-primary bg-background px-4 py-3 shadow-card">
              <span className="inline-flex size-10 items-center justify-center rounded-full border-2 border-primary text-xl font-bold text-primary">✓</span>
              <span>
                <strong className="block font-serif text-sm text-primary">{t}</strong>
                <span className="text-[13px]">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-muted px-3 py-10">
        <Heading>Testimonials</Heading>
        <div className="mx-auto max-w-[1900px]">
          <Scroller label="testimonials">
            {testimonials.map((t) => (
              <figure key={t.name} className="w-[85%] shrink-0 snap-center pt-8 sm:w-[46%] lg:w-[32%]">
                <div className="relative h-full rounded-lg border border-border bg-background px-5 pb-5 pt-12 text-center shadow-card">
                  <img src={t.img} alt="" width={80} height={80} loading="lazy" className="absolute -top-8 left-1/2 size-20 -translate-x-1/2 rounded-full border-4 border-brand-tint bg-background object-cover" />
                  <figcaption className="text-[13px] font-bold uppercase text-ink">{t.name}</figcaption>
                  <blockquote className="mt-2 text-[13px] leading-relaxed">{t.quote}</blockquote>
                  <p className="mt-2 text-[10px] font-bold uppercase text-primary">{t.org}</p>
                  <p className="text-xs">{t.country}</p>
                </div>
              </figure>
            ))}
          </Scroller>
        </div>
      </section>

      <section className="bg-linear-to-b from-background to-brand-tint px-3 py-12">
        <h2 className="mb-8 text-center text-3xl font-bold text-navy">Voices of <span className="text-primary">Global Speakers</span></h2>
        <div className="mx-auto max-w-[1250px]">
          <Scroller label="speaker voices" tone="navy">
            {voices.map((v) => (
              <figure key={v.name + v.quote.slice(0, 12)} className="flex w-[85%] shrink-0 snap-center flex-col rounded-2xl border border-brand-soft bg-background p-5 sm:w-[46%] lg:w-[32%]">
                <p className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-3 fill-current" />)}
                </p>
                <blockquote className="mt-3 grow border-b border-border pb-5 pl-6 text-[13px] italic leading-relaxed text-muted-foreground before:absolute before:-ml-6 before:font-serif before:text-3xl before:leading-none before:text-brand-soft before:content-['“']">
                  {v.quote}
                </blockquote>
                <figcaption className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                  <img src={v.img} alt="" width={48} height={48} loading="lazy" className="size-12 rounded-full border-2 border-primary object-cover" />
                  <span className="text-xs text-muted-foreground">
                    <strong className="block text-[13px] text-primary">{v.name}</strong>
                    {v.org}
                    <strong className="block text-[11px] text-teal">{v.country}</strong>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Scroller>
        </div>
      </section>

      <section className="mx-auto max-w-[1880px] px-4 pb-6 text-center">
        <h2 className="mb-6 text-xl font-bold text-ink">Recent Highlight</h2>
        <ul className="flex flex-wrap justify-center gap-2">
          {img.recent.map((src) => (
            <li key={src} className="w-[calc(50%-0.25rem)] sm:w-[calc(33.333%-0.4rem)] lg:w-[calc(20%-0.5rem)]">
              <img src={src} alt="Conference participants" width={350} height={230} loading="lazy" className="aspect-3/2 w-full object-cover" />
            </li>
          ))}
        </ul>
        <Link to="/gallery" className={`${btn} mt-4`}>
          View More Gallery <ArrowRight className="size-3.5" />
        </Link>
      </section>

      <IndexLogos count={10} />

      <section className="contain-layout mx-auto max-w-[1220px] px-4 pb-12 text-center">
        <h2 className="mb-5 text-2xl text-ink">Universities Whose Researchers Have Contributed</h2>
        <ul className="no-scrollbar flex gap-3 overflow-x-auto pb-2 lg:justify-center">
          {universities.map((u) => (
            <li key={u.img} className="shrink-0 rounded border border-border bg-background p-2 shadow-xs">
              <img src={u.img} alt={u.name} width={120} height={80} loading="lazy" className="h-20 w-28 object-contain" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
