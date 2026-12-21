import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Dumbbell,
  GraduationCap,
  House,
  Monitor,
  Search,
  UserRound,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Page } from "@/components/site/Page";
import { GalleryFooter } from "@/routes/gallery";
import { seo } from "@/components/site/content";

export const Route = createFileRoute("/digital-library")({
  head: () =>
    seo(
      "Digital Library",
      "Search academic journals and proceedings in the SCOPE Academic Research Library.",
    ),
  component: DigitalLibrary,
});

const categories = [
  { label: "Education", icon: GraduationCap },
  { label: "Health", icon: Dumbbell },
  { label: "Business", icon: Monitor },
  { label: "Environment", icon: Building2 },
  { label: "Medicine", icon: House },
  { label: "Business", icon: UserRound },
];

const proceedingTopics = [
  "Business And Economics",
  "Education",
  "Engineering",
  "Engineering And Technology",
  "Health And Medicine",
  "Interdisciplinary",
  "Law",
  "Mathematics And Statistics",
  "Physical And Life Sciences",
  "Regional Studies",
  "Social Sciences And Humanities",
];

const sustainableDevelopmentGoals = [
  "No Poverty",
  "Zero Hunger",
  "Good Health and Well-Being",
  "Quality Education",
  "Gender Equality",
  "Clean Water and Sanitation",
  "Affordable and Clean Energy",
  "Decent Work and Economic Growth",
  "Industry, Innovation and Infrastructure",
  "Reduced Inequalities",
  "Sustainable Cities and Communities",
  "Responsible Consumption and Production",
  "Climate Action",
  "Life Below Water",
  "Life on Land",
  "Peace, Justice and Strong Institutions",
  "Partnerships for the Goals",
];

const proceedings = [
  {
    title:
      "Advancing Patient-Centred Healthcare Through Clinical Innovation, Sustainable Practices, and AI-Enhanced Education",
    date: "15th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/7TThbCP1usVVIkGo1uoUTImjMKmXQWEFZrmIrxPN.png",
    href: "https://academicresearchlibrary.com/proceedings/1126",
    topics: ["Health And Medicine", "Education", "Engineering And Technology", "Interdisciplinary"],
  },
  {
    title:
      "Advancing Intelligent Innovation Through Secure Technology, Biotechnology, Predictive Analytics, and Healthcare Excellence",
    date: "14th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/LJiIXZg3eIy8rwTlMheRnyBueWvE6OOM3eqomUgl.png",
    href: "https://academicresearchlibrary.com/proceedings/1125",
    topics: [
      "Health And Medicine",
      "Engineering And Technology",
      "Physical And Life Sciences",
      "Interdisciplinary",
    ],
  },
  {
    title:
      "Building Resilient Communities Through Creativity, Education, Healthcare, Technology, and Innovation",
    date: "9th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/dnvcN0sxKB0QVZG2MSJGDi125Pt9FMXGqGJ5yoEB.png",
    href: "https://academicresearchlibrary.com/proceedings/1121",
    topics: ["Education", "Health And Medicine", "Engineering And Technology", "Interdisciplinary"],
  },
  {
    title:
      "Advancing Knowledge Through Innovation, Inclusion, Sustainability, and Transformative Solutions",
    date: "9th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/BZjfLqYigiJiKGq7IU9U7oLD0BQSNSUcPHTfuqA4.png",
    href: "https://academicresearchlibrary.com/proceedings/1120",
    topics: ["Interdisciplinary", "Social Sciences And Humanities"],
  },
  {
    title:
      "Promoting Sustainable Wellbeing Through Healthcare, Active Lifestyles, Circular Economy, and Energy Innovation",
    date: "8th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/kMTwrU9pzXTFA4Kj6H5g25vi3v9Y9COXQru4xjrT.png",
    href: "https://academicresearchlibrary.com/proceedings/1119",
    topics: ["Health And Medicine", "Business And Economics", "Engineering And Technology"],
  },
  {
    title:
      "Advancing Sustainable Technologies, Healthcare Innovation and Transformative Academic Research",
    date: "6th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/YZHB2jdyoUZuyD8GFWbReuKDDDeWsCd4g2yQVfMQ.png",
    href: "https://academicresearchlibrary.com/proceedings/1124",
    topics: ["Engineering", "Engineering And Technology", "Health And Medicine"],
  },
  {
    title:
      "Advancing Artificial Intelligence, Sustainable Engineering, Digital Transformation, Healthcare Innovation, and Inclusive Societal Development",
    date: "5th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/wu2BYlMYCWuji8SxZ4v4xHyhFmxumnRQN0RUw8KA.png",
    href: "https://academicresearchlibrary.com/proceedings/1123",
    topics: ["Engineering And Technology", "Education", "Health And Medicine", "Interdisciplinary"],
  },
  {
    title:
      "Advancing Autonomous Security, Cancer Innovation, Predictive Analytics, Sustainable Finance, and Integrated Health Research",
    date: "5th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/zciUgKmBBDmvXrAmnpE2cvggpzHouRCAcgLuA8Kx.png",
    href: "https://academicresearchlibrary.com/proceedings/1122",
    topics: [
      "Business And Economics",
      "Mathematics And Statistics",
      "Health And Medicine",
      "Physical And Life Sciences",
    ],
  },
  {
    title:
      "Promoting Sustainable Communities, Social Equity, Health Innovation, Legal Justice, and Cultural Inclusion",
    date: "4th Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/gF7CKXSjaOHzKuNZrg74ucHvF54WzBcnDmlVC3a7.png",
    href: "https://academicresearchlibrary.com/proceedings/1116",
    topics: ["Health And Medicine", "Law", "Social Sciences And Humanities", "Interdisciplinary"],
  },
  {
    title:
      "Advancing Public Health, Pharmaceutical Research, Materials Engineering, and Inclusive Educational Innovation",
    date: "3rd Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/6pNumlAK298mP6BNfZhu9WVh02EQxzgwcEz1TLgM.png",
    href: "https://academicresearchlibrary.com/proceedings/1115",
    topics: ["Health And Medicine", "Engineering", "Engineering And Technology", "Education"],
  },
  {
    title:
      "Advancing Educational Leadership, AI-Driven Learning, Climate Forecasting, Clinical Innovation, and Sustainable Healthcare Systems",
    date: "3rd Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/NA6zpn0931WGmQBwsgnW7rtZfxwFcoTd3khCPnCj.png",
    href: "https://academicresearchlibrary.com/proceedings/1114",
    topics: [
      "Education",
      "Engineering And Technology",
      "Health And Medicine",
      "Physical And Life Sciences",
    ],
  },
  {
    title:
      "Advancing Computational Innovation, AI Patent Governance, Sustainable Crop Protection, and Ethical Medical Education",
    date: "2nd Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/MehUsKJGPG2t8k2dH29Dy1EguM2lcfNo7gwBljBA.png",
    href: "https://academicresearchlibrary.com/proceedings/1112",
    topics: [
      "Engineering And Technology",
      "Business And Economics",
      "Health And Medicine",
      "Education",
    ],
  },
  {
    title:
      "Advancing Renewable Energy, Geophysical Resilience, Ethical Healthcare, Biodiversity Conservation, and AI-Enabled Inclusion",
    date: "2nd Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/AKIrEc8bJxyQxoWMeGf0UOhJTAZ6JBtQiNivO8EW.png",
    href: "https://academicresearchlibrary.com/proceedings/1113",
    topics: [
      "Engineering",
      "Engineering And Technology",
      "Health And Medicine",
      "Physical And Life Sciences",
    ],
  },
  {
    title:
      "Advancing Human Equity, Genetic Discovery, Women's Leadership, Digital Finance, and Sustainable Economic Innovation",
    date: "1st Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/vnBtDhr5H7WrSTV1Gpcotnx0wrx6GMjiltJmTCJ5.png",
    href: "https://academicresearchlibrary.com/proceedings/1108",
    topics: [
      "Business And Economics",
      "Physical And Life Sciences",
      "Social Sciences And Humanities",
    ],
  },
  {
    title:
      "Advancing Corporate Excellence, Sustainable Growth, Democratic Governance, Educational Justice, and Historical Scholarship",
    date: "1st Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/TzABdDMX91IILFKuT9Bl6YYRAh9PuMZLiWOv9LDy.png",
    href: "https://academicresearchlibrary.com/proceedings/1106",
    topics: ["Business And Economics", "Law", "Education", "Social Sciences And Humanities"],
  },
  {
    title:
      "Advancing Statistical Intelligence, Gender Equity, Global Health Research, and Cultural Film Exchange",
    date: "1st Dec 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/ASZWugvNJlFCDkxXp3EuGhofLWtdpO5yTnFk1Gy7.png",
    href: "https://academicresearchlibrary.com/proceedings/1107",
    topics: ["Mathematics And Statistics", "Health And Medicine", "Social Sciences And Humanities"],
  },
  {
    title:
      "Advancing Inclusive Education, Reproductive Health, Explainable AI, Intelligent Healthcare, and Digital Governance",
    date: "30th Nov 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/OXC5d8GptMNKPlUR29TMMFpuipLsWVbWC2c9xa3w.png",
    href: "https://academicresearchlibrary.com/proceedings/1105",
    topics: ["Education", "Health And Medicine", "Engineering And Technology", "Law"],
  },
  {
    title:
      "Advancing Inclusive Communication, Intelligent Analytics, Biomedical Innovation, Cultural Heritage, and Sustainable Economic Transformation",
    date: "30th Nov 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/YsBfe2BvLME3xJaH3eU8hcC41NBAeUQGsL53fhcC.png",
    href: "https://academicresearchlibrary.com/proceedings/1104",
    topics: [
      "Engineering And Technology",
      "Health And Medicine",
      "Social Sciences And Humanities",
      "Business And Economics",
    ],
  },
  {
    title: "Advancing Human Wellbeing and Sustainable Development through Responsible Innovation",
    date: "29th Nov 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/89Krr2PG3sETAE5SnwCRLvhIybTwkS0Qrv0qwA4g.png",
    href: "https://academicresearchlibrary.com/proceedings/1118",
    topics: ["Interdisciplinary", "Social Sciences And Humanities"],
  },
  {
    title: "Advancing Sustainable Innovation for Human Wellbeing and Societal Transformation",
    date: "28th Nov 2026",
    image:
      "https://academicresearchlibrary.com/storage/uploads/paxe6sJ6OnZONTtXQplajvuLFJgNkqKdpXc49JXc.png",
    href: "https://academicresearchlibrary.com/proceedings/1117",
    topics: ["Interdisciplinary", "Social Sciences And Humanities"],
  },
];

const expandedProceedings = [
  ...proceedings.slice(0, 2),
  proceedings[3],
  proceedings[2],
  ...proceedings.slice(4),
];

const trendingArticles = [
  {
    title:
      "Evaluating the Decarbonization Potential of Renewable Energy Integration in Medical Device Manufacturing: A Case Study in Cikarang, Indonesia",
    author: "Yayat Nurhidayat",
    proceedings:
      "Advancing Patient-Centred Healthcare Through Clinical Innovation, Sustainable Practices, and AI-Enhanced Education",
    accent: "#009b88",
  },
  {
    title:
      "An Empirical Analysis of Sustainability Disclosures in European Hospitals: Implications for Sustainable Patient Care",
    author: "Sepetis Anastasios",
    proceedings:
      "Advancing Patient-Centred Healthcare Through Clinical Innovation, Sustainable Practices, and AI-Enhanced Education",
    accent: "#0872a5",
  },
  {
    title:
      "Acute Femoral Shortening and Intramedullary Nailing for a Pathological Femoral Shaft Fracture in an Adult with Osteogenesis Imperfecta: A Case Report",
    author: "Noor Aini Fariha binti Othman",
    proceedings:
      "Advancing Patient-Centred Healthcare Through Clinical Innovation, Sustainable Practices, and AI-Enhanced Education",
    accent: "#e9203d",
  },
  {
    title:
      "Unmasking the Hidden Actor: A Critical Discourse Analysis of AI-Human Interaction and Power Dynamics in Asynchronous Learning",
    author: "Suryani Binte Atan",
    proceedings:
      "Advancing Intelligent Innovation Through Secure Technology, Biotechnology, Predictive Analytics, and Healthcare Excellence",
    accent: "#ff9b20",
  },
];

const words = ["Learn", "Share"];

function DigitalLibrary() {
  const [typedWord, setTypedWord] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [query, setQuery] = useState("");
  const [showAllProceedings, setShowAllProceedings] = useState(false);
  const [topicQuery, setTopicQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const filteredTopics = proceedingTopics.filter((topic) =>
    topic.toLowerCase().includes(topicQuery.trim().toLowerCase()),
  );
  const filteredProceedings = expandedProceedings.filter(
    (proceeding) => !selectedTopic || proceeding.topics.includes(selectedTopic),
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedWord("Learn");
      return;
    }

    const word = words[wordIndex];
    const wordComplete = typedWord === word;
    const wordEmpty = typedWord.length === 0;
    const delay =
      wordComplete && !deleting ? 1000 : wordEmpty && deleting ? 350 : deleting ? 75 : 145;

    const timer = window.setTimeout(() => {
      if (wordComplete && !deleting) {
        setDeleting(true);
      } else if (wordEmpty && deleting) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else {
        setTypedWord(deleting ? typedWord.slice(0, -1) : word.slice(0, typedWord.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, typedWord, wordIndex, words]);

  function searchScholar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    window.open(
      `https://scholar.google.com/scholar?q=${encodeURIComponent(trimmedQuery)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <Page variant="plain" footer={<GalleryFooter />}>
      <main>
        <section className="relative isolate flex min-h-[530px] items-center justify-center overflow-hidden px-4 py-12 text-white sm:px-8">
          <img
            src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=2200&q=85"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 size-full object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-[#071119]/75" />

          <div className="w-full max-w-[1060px] text-center">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Academic Research Library{" "}
              <span className="inline-block min-w-[2.4em] text-[#ff3038]" aria-hidden="true">
                {typedWord}
                <span className="ml-0.5 inline-block h-[0.85em] border-l-2 border-[#ff3038] align-[-0.06em] motion-reduce:animate-none animate-pulse" />
              </span>
              <span className="sr-only">Learn and Share</span>
            </h1>
            <p className="mt-5 text-lg text-white/90 sm:text-[22px]">
              Find some of the best Journals and Proceedings.
            </p>

            <form
              onSubmit={searchScholar}
              className="mx-auto mt-5 flex max-w-[885px] items-center rounded-full border-[5px] border-white bg-white p-1 shadow-lg"
            >
              <label className="sr-only" htmlFor="library-search">
                Search topics and subtopics
              </label>
              <input
                id="library-search"
                name="q"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by topics, subtopics"
                className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-3 text-left text-base text-[#303744] outline-hidden placeholder:text-[#89909a] sm:text-xl"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-gradient-to-r from-[#0bb46b] to-[#a67b00] px-8 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 sm:min-w-[180px] sm:text-xl"
              >
                Search
              </button>
            </form>

            <p className="mt-7 text-lg font-medium sm:text-[22px]">Or Browse Popular Categories</p>
            <div className="mx-auto mt-7 grid max-w-[1200px] grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
              {categories.map(({ label, icon: Icon }, index) => (
                <button
                  key={`${label}-${index}`}
                  type="button"
                  onClick={() => setQuery(label)}
                  className="flex min-h-[116px] flex-col items-center justify-center gap-3 rounded-lg border border-white/10 bg-white/25 px-3 py-4 text-white shadow-[0_8px_24px_rgba(0,0,0,.15)] backdrop-blur-sm transition-colors hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Icon className="size-8 stroke-[1.4]" aria-hidden="true" />
                  <span className="text-base font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-10 sm:px-8 sm:py-12">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="text-center text-2xl font-bold tracking-tight text-[#111827] sm:text-[28px]">
              Browse by SDGs
            </h2>
            <p className="mt-3 text-left text-sm leading-6 text-[#1f2937] sm:text-base sm:leading-7">
              Welcome to the Academic Research Library – your gateway to a vast collection of
              scholarly proceedings across diverse fields. We meticulously maintain and update our
              library daily, ensuring researchers, academicians, and students have access to the
              latest research insights and conference outcomes. Explore, discover, and stay ahead
              with cutting-edge knowledge curated for academic excellence.
            </p>

            <div className="mx-auto mt-6 grid max-w-[1100px] grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {sustainableDevelopmentGoals.map((goal, index) => {
                const goalNumber = index + 1;
                const goalNumberLabel = String(goalNumber).padStart(2, "0");

                return (
                  <a
                    key={goal}
                    href={`https://sdgs.un.org/goals/${goalNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Sustainable Development Goal ${goalNumber}: ${goal}`}
                    className="group w-full max-w-[170px] overflow-hidden rounded-lg transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17652b]"
                  >
                    <img
                      src={`https://sdgs.un.org/sites/default/files/goals/E_SDG_Icons-${goalNumberLabel}.jpg`}
                      alt={`Goal ${goalNumber}: ${goal}`}
                      width={466}
                      height={466}
                      loading="lazy"
                      className="block aspect-square w-full object-contain shadow-sm transition-shadow group-hover:shadow-lg"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className={`px-4 py-10 sm:px-6 sm:py-12 ${
            showAllProceedings ? "bg-[#f8f9fa]" : "bg-white"
          }`}
        >
          <div
            className={`mx-auto ${
              showAllProceedings
                ? "max-w-[1420px] lg:grid lg:grid-cols-[366px_minmax(0,1fr)] lg:gap-2"
                : "max-w-[1400px]"
            }`}
          >
            {showAllProceedings && (
              <aside className="mb-6 bg-white shadow-md lg:mb-0">
                <h2 className="border-l-[3px] border-[#ff3038] bg-gradient-to-r from-[#08a66a] to-[#052b32] px-6 py-2.5 text-xl font-bold text-white">
                  Search By Topics
                </h2>
                <div className="p-3">
                  <label className="sr-only" htmlFor="proceedings-topic-search">
                    Search proceedings by topic
                  </label>
                  <div className="relative">
                    <Search
                      aria-hidden="true"
                      className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-[#111827]"
                    />
                    <input
                      id="proceedings-topic-search"
                      type="search"
                      value={topicQuery}
                      onChange={(event) => setTopicQuery(event.target.value)}
                      placeholder="Search Topic"
                      className="w-full rounded bg-[#ecf1f5] py-3 pl-9 pr-3 text-base text-[#111827] outline-hidden placeholder:text-[#667085] focus-visible:ring-2 focus-visible:ring-[#08a66a]"
                    />
                  </div>
                  {selectedTopic && (
                    <button
                      type="button"
                      onClick={() => setSelectedTopic("")}
                      className="mt-2 text-sm font-medium text-[#087f55] underline underline-offset-2"
                    >
                      Clear topic filter
                    </button>
                  )}
                  <ul className="mt-2 max-h-[290px] space-y-0 overflow-y-auto px-1">
                    {filteredTopics.map((topic) => (
                      <li key={topic} className="py-1.5 text-base text-[#111827]">
                        <label className="flex cursor-pointer items-center gap-3">
                          <input
                            type="radio"
                            name="proceedings-topic"
                            value={topic}
                            checked={selectedTopic === topic}
                            onChange={() => setSelectedTopic(topic)}
                            className="size-6 shrink-0 appearance-none bg-[#ecf1f5] checked:bg-[#08a66a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087f55]"
                          />
                          <span>{topic}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                  {filteredTopics.length === 0 && (
                    <p className="px-1 py-2 text-sm text-[#475467]">No topics found.</p>
                  )}
                </div>
              </aside>
            )}
            {!showAllProceedings && (
              <h2 className="text-center text-2xl font-bold tracking-tight text-[#111827] sm:text-[28px]">
                Recent Proceedings
              </h2>
            )}
            <div
              className={`${showAllProceedings ? "mt-0" : "mt-8"} grid grid-cols-2 gap-4 sm:grid-cols-3 ${
                showAllProceedings ? "xl:grid-cols-4" : "lg:grid-cols-5 lg:gap-6"
              }`}
            >
              {(showAllProceedings ? filteredProceedings : proceedings.slice(0, 10)).map(
                (proceeding) => (
                  <a
                    key={proceeding.href}
                    href={proceeding.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group min-w-0 overflow-hidden bg-white p-2 shadow-md transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17652b]"
                  >
                    <img
                      src={proceeding.image}
                      alt={`${proceeding.title} proceedings cover`}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-contain"
                    />
                    <h3 className="mt-3 line-clamp-2 text-[15px] font-medium leading-5 text-[#111827]">
                      {proceeding.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#111827]">{proceeding.date}</p>
                  </a>
                ),
              )}
            </div>
            {showAllProceedings && filteredProceedings.length === 0 && (
              <p className="mt-8 text-center text-[#475467]">No proceedings match this topic.</p>
            )}
            {!showAllProceedings && proceedings.length > 10 && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllProceedings(true)}
                  className="rounded-md bg-[#ff3038] px-5 py-3 text-lg font-semibold text-white transition-colors hover:bg-[#e5262e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3038]"
                >
                  View More Proceedings
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="bg-white px-5 py-12 sm:px-8 sm:py-14">
          <div className="mx-auto max-w-[1400px]">
            <h2 className="mb-8 text-center text-3xl font-bold tracking-tight text-[#111827] sm:mb-9 sm:text-[34px]">
              Trending Research Article
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
              {trendingArticles.map((article) => (
                <article
                  key={article.title}
                  className="min-h-[360px] rounded-[16px] border border-[#a3a3a3] border-b-[5px] bg-white p-3 shadow-sm"
                  style={{ borderBottomColor: article.accent }}
                >
                  <div
                    className="rounded-lg px-3 py-2 text-base font-bold text-white"
                    style={{ backgroundColor: article.accent }}
                  >
                    Article
                  </div>
                  <h3 className="mt-3 text-[15px] leading-6 text-[#111827]">{article.title}</h3>
                  <hr className="my-3 border-[#a3a3a3]" />
                  <p className="text-base font-semibold italic leading-5 text-[#111827]">
                    Author : {article.author}
                  </p>
                  <p className="mt-2 text-sm leading-[1.4rem] text-[#111827]">
                    {article.proceedings}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Page>
  );
}
