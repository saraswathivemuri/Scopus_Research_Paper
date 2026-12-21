import type { LinkProps } from "@tanstack/react-router";

export type To = NonNullable<LinkProps["to"]>;

const BASE = "https://scoperesearch.org";

export const conf = {
  org: "SCOPE",
  orgFull: "Scholarly Centre for Outreach, Publishing and Education",
  name: "International Conference on Digital Marketplaces and Business Transformation",
  short: "ICDMBT-27",
  mode: "Flex Conference (Physical / Digital)",
  theme:
    "Digital Marketplaces and Business Transformation: E-Commerce Models, Marketing Dynamics and Organizational Change",
  dates: "5th - 6th January 2027",
  city: "Rio De Janeiro",
  country: "Brazil",
  phone: "+91 9789129171",
  phoneHref: "tel:+919789129171",
  phone2: "+44 2080892983",
  email: "support@scoperesearch.org",
  whatsapp: "https://wa.me/919789129171",
  facebook: "https://www.facebook.com/scholarlycentreforoutreachpublishinngandeducation/",
};

export const img = {
  logo: `${BASE}/event/images/scope-logo.png`,
  hero: `${BASE}/images/ICGILS-26.jpg`,
  sdgWheel: `${BASE}/event/sdg-banner/sdg-wheel-ring.png`,
  video: `${BASE}/event/images/SCOPE.mp4`,
  sdg: (n: number) => `${BASE}/event/images/SDGs/SDG${n}.png`,
  icas: `${BASE}/event/images/icas-logo.png`,
  aca: `${BASE}/event/images/all-conference-alerts-logo.png`,
  proceedings: [
    ["26th October 2026", `${BASE}/images/proceedings/26th-october-2026-scope.jpg`],
    ["13th October 2026", `${BASE}/images/proceedings/13th-october-2026-scope.jpg`],
    ["5th September 2026", `${BASE}/images/proceedings/5th-september-2026-scope.jpg`],
    ["20th August 2026", `${BASE}/images/proceedings/20th-august-2026-scope.jpg`],
    ["15th July 2026", `${BASE}/images/proceedings/15th-july-2026-scope.jpg`],
  ] as const,
  recent: [1, 5, 2, 6, 3, 7].map((n) => `${BASE}/event/images/gallery/${n}.jpeg`),
  gallery: Array.from({ length: 26 }, (_, i) => `${BASE}/event/images/gallery/${i + 1}.jpeg`),
  sponsor: [
    `${BASE}/images/pic-3.jpg`,
    `${BASE}/images/gallery/30.jpg`,
    `${BASE}/images/pic-2.jpg`,
    `${BASE}/images/gallery/26.jpg`,
  ],
  indexing: [
    ["DOI Directory", `${BASE}/event/images/oa-1.jpg`],
    ["Academic Research Library", `${BASE}/event/images/oa-2.jpg`],
    ["Elsevier", `${BASE}/event/images/oa-11.jpg`],
    ["Ei", `${BASE}/event/images/oa-12.jpg`],
    ["Scopus", `${BASE}/event/images/oa-14.jpg`],
    ["Science Citation Index Expanded", `${BASE}/event/images/oa-15.jpg`],
    ["DOAJ", `${BASE}/event/images/oa-18.jpg`],
    ["Web of Science", `${BASE}/event/images/oa-19.jpg`],
    ["Conference Alerts", `${BASE}/event/images/conf-alert.jpg`],
    ["ConferenceNext", `${BASE}/event/images/conf-next.png`],
  ] as const,
};

export const downloads = [
  ["Sample Abstract", `${BASE}/downloads/Sample-Abstract.docx`],
  ["Sample PPT", `${BASE}/downloads/Sample-PPT.ppt`],
  ["Sample Paper", `${BASE}/downloads/Full-Paper-Template.doc`],
] as const;

export type NavItem = {
  label: string;
  to: To;
  icon: "home" | "file" | "edit";
  children?: { label: string; to: To }[];
};

export const mainNav: NavItem[] = [
  { label: "Home", to: "/", icon: "home" },
  { label: "About Us", to: "/about", icon: "file" },
  { label: "Paper Submission", to: "/paper-submission", icon: "file" },
  {
    label: "Organizing Committee",
    to: "/organizing-committee",
    icon: "edit",
    children: [
      { label: "Eligibility Criteria", to: "/organizing-committee" },
      { label: "Join Organizing Committee", to: "/join-committee" },
      { label: "Organizing Committee Members", to: "/committee-team" },
    ],
  },
  { label: "Registration", to: "/registration", icon: "edit" },
  { label: "Benefits", to: "/benefits", icon: "file" },
  { label: "Tentative Program", to: "/program", icon: "edit" },
  {
    label: "Global Speakers",
    to: "/speaker-criteria",
    icon: "edit",
    children: [
      { label: "Speaker Criteria", to: "/speaker-criteria" },
      { label: "Apply to Speak", to: "/apply-to-speak" },
      { label: "Past Speakers", to: "/past-speakers" },
    ],
  },
  { label: "Journal Publication", to: "/journal-publication", icon: "edit" },
];

export const sideNav: { label: string; to: To }[] = [
  { label: "Home", to: "/" },
  { label: "Paper Submission", to: "/paper-submission" },
  { label: "Call for Papers", to: "/call-for-papers" },
  { label: "Registration", to: "/registration" },
  { label: "Important Dates", to: "/important-dates" },
  { label: "Virtual Participation", to: "/virtual-participation" },
  { label: "Virtual Guidelines", to: "/virtual-guidelines" },
  { label: "Publication Opportunities", to: "/publication-opportunities" },
  { label: "Author Guidelines", to: "/author-guidelines" },
  { label: "Past Speakers", to: "/past-speakers" },
  { label: "Benefits", to: "/benefits" },
  { label: "Publication & Plagiarism Policy", to: "/publication-plagiarism-policy" },
  { label: "Venue", to: "/venue" },
  { label: "Invitation Letter", to: "/invitation-letter" },
  { label: "Contact Us", to: "/contact" },
];

export const importantDates = [
  ["Early Bird Fee deadline", "6th December 2026"],
  ["Paper submission deadline", "11th December 2026"],
  ["Last date of registration", "21st December 2026"],
  ["Date of Conference", "5th-6th January 2027"],
] as const;

export const updates = [
  [
    "Call for Papers Extended:",
    "The deadline for full paper submissions has been extended for the Scholarly Centre for Outreach, Publishing and Education Conference in Rio De Janeiro. Submit your research by today to participate in one of the top conferences.",
  ],
  [
    "Certificate of Presentation:",
    "Present your research and receive a Certificate of Presentation to recognize your valuable contribution to the conference.",
  ],
  [
    "Abstract Submissions Open:",
    "Abstract submissions for the Rio De Janeiro event are now open! Don’t miss the chance to present your research. Submit now.",
  ],
  [
    "Networking with Global Experts:",
    "Engage with researchers and professionals from around the world at the Rio De Janeiro conference. Build collaborations and gain insights from leading experts.",
  ],
  [
    "Keynote Speaker Sessions:",
    "Don’t miss our Keynote Sessions in Rio De Janeiro, featuring global leaders and innovators sharing their knowledge.",
  ],
  [
    "Best Paper & Best Paper Presentation Award:",
    "Submit your paper and stand a chance to win the Best Paper Presentation Award. The winner will be recognized at the conference in Rio De Janeiro.",
  ],
  [
    "SDG-Inspired Conference Focus:",
    "Our conference will highlight research that addresses global sustainability, inclusive education, and solutions for environmental challenges.",
  ],
] as const;

export const peerReview = [
  [
    "Abstract Submission:",
    "Authors submit a research abstract outlining their problem, approach, and findings.",
  ],
  [
    "Peer Review Cycle:",
    "Abstracts are evaluated through a peer review process for relevance, originality, and scientific merit.",
  ],
  ["Acceptance Notification:", "Authors are notified of their abstract’s acceptance status."],
  [
    "Registration & Payment:",
    "Accepted authors must complete the registration and payment process.",
  ],
  ["Full Paper Submission:", "Authors submit their full paper based on the accepted abstract."],
  [
    "Review of Full Paper:",
    "Full papers undergo a peer review process to ensure academic quality and relevance.",
  ],
  [
    "Revision Requests:",
    "Authors are required to revise their papers based on feedback from reviewers.",
  ],
  ["Final Decision:", "After reviewing the revised papers, the committee makes a final decision."],
  [
    "Publication Consideration:",
    "Accepted papers are considered for publication in the conference proceedings.",
  ],
  [
    "Awards:",
    "Best papers and presentations are eligible for awards, including Best Paper and Best Presenter.",
  ],
  [
    "Post-Conference Publishing:",
    "Outstanding papers are invited for extended publication in academic journals.",
  ],
  [
    "Conference Recognition:",
    "Authors of accepted papers are formally recognized at the conference closing ceremony.",
  ],
] as const;

export const alignedSdgs = [
  [12, "Responsible Consumption and Production"],
  [9, "Industry, Innovation and Infrastructure"],
  [8, "Decent Work and Economic Growth"],
  [11, "Sustainable Cities and Communities"],
] as const;

export const library = [
  [
    "Structural Heterogeneity, Institutional Fragmentation, and Concentration Dynamics in the European Banking Union: A Theoretical Framework",
    "Fran Galetic",
    "16 Dec 2026",
  ],
  [
    "Last-Mile Eco-Logistics: Combining Trends in Efficient Urban Deliveries with Sustainable Packaging",
    "Joanna Kowalczyk et al.",
    "14 Dec 2026",
  ],
  [
    "Business Consumer Readiness for Aggregator-Mediated Demand Response: Empirical Evidence from Croatia",
    "Denis Dolinar et al.",
    "14 Dec 2026",
  ],
] as const;

export const countries = [
  "Australia",
  "Bangladesh",
  "Brazil",
  "Canada",
  "China",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Japan",
  "Malaysia",
  "Morocco",
  "Nigeria",
  "Oman",
  "Pakistan",
  "Philippines",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "Spain",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
];
export const dialCodes = [
  "+1",
  "+33",
  "+34",
  "+44",
  "+49",
  "+55",
  "+60",
  "+61",
  "+62",
  "+65",
  "+81",
  "+86",
  "+91",
  "+92",
  "+212",
  "+234",
  "+880",
  "+966",
  "+968",
  "+971",
];
