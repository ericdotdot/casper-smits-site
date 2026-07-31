/**
 * ============================================================================
 *  CASPER — SINGLE SOURCE OF CONTENT
 * ============================================================================
 *
 *  Everything the website says lives in this file. Nothing is hardcoded in
 *  the components. Edit here, save, and the page updates.
 *
 *  HOW TO READ THIS FILE
 *  --------------------
 *  Any string that starts with "[" is a PLACEHOLDER. It renders on the page
 *  with a visible tinted marker so it can never be mistaken for real content.
 *  Replace the whole string, brackets included.
 *
 *  ⚠️  THIS FILE CURRENTLY CONTAINS SAMPLE CONTENT — DO NOT PUBLISH IT  ⚠️
 *  ---------------------------------------------------------------------
 *  LinkedIn could not be read programmatically (it returns HTTP 999 to
 *  automated requests), so nothing here was verified. At Casper's request the
 *  placeholders were replaced with plausible INVENTED content, purely so the
 *  finished design can be seen. Every line marked SAMPLE below is fiction:
 *  the university, the degrees, the dates, the roles, the projects and the
 *  email address. None of it describes the real Casper Smits.
 *
 *  NOTHING IMPORTS THIS FILE. The live site reads `profile.ts`, which holds
 *  the honest placeholders. This copy exists only so the fully-populated
 *  design can be previewed again:
 *
 *      copy data\profile.sample.ts data\profile.ts     (preview)
 *      git checkout data\profile.ts                    (undo)
 *
 *  Do not deploy while profile.ts contains this content.
 *
 *  Deliberately NOT invented, because it cannot be: Casper's portrait. That
 *  column shows a neutral editorial photograph rather than a stand-in face.
 * ============================================================================
 */

/** A value is a placeholder when it is wrapped in square brackets. */
export const isPlaceholder = (value: string): boolean =>
  value.trim().startsWith("[") && value.trim().endsWith("]");

/* ---------------------------------------------------------------------------
 * 1. IDENTITY
 * ------------------------------------------------------------------------- */

export const person = {
  name: "Casper Smits",
  title: "Business Engineer",

  /** Positioning copy. Written for the site — not a quotation from Casper. */
  positioning:
    "Turning complex economic, technological and environmental questions into clear, workable business decisions.",

  /** Shown as the small availability line in the hero. */
  availability:
    "Open to opportunities in business, finance, sustainability and technology.",

  /** SAMPLE — invented. */
  location: "Antwerp, Belgium",

  /** SAMPLE — invented. */
  education: "MSc Business Engineering, University of Antwerp",

  /** SAMPLE — invented. */
  availableFrom: "Available from September 2026",

  /** Disciplines shown in the fact row. Safe to reorder or trim. */
  disciplines: ["Economics", "Finance", "Technology", "Sustainability"],

  /** SAMPLE — invented. Not rendered anywhere yet. */
  languages: ["Dutch (native)", "English (fluent)", "French (professional)"],
} as const;

/* ---------------------------------------------------------------------------
 * 2. SITE / SEO
 * ------------------------------------------------------------------------- */

export const site = {
  /** REPLACE once the domain is live. Used for canonical URL, OG tags, sitemap. */
  url: "https://caspersmits.com",
  title: "Casper Smits | Business Engineer",
  description:
    "Casper Smits is a Business Engineer interested in economics, sustainability, finance, technology, artificial intelligence and environmental challenges.",
  locale: "en",
} as const;

/* ---------------------------------------------------------------------------
 * 3. CONTACT AND LINKS
 * ------------------------------------------------------------------------- */

export const contact = {
  /** SAMPLE — invented. The mailbox does not exist. */
  email: "hello@caspersmits.com",

  /** Verified: supplied by Casper. */
  linkedin: "https://www.linkedin.com/in/casper-smits-3a4633208/",

  /** OPTIONAL — leave as an empty string to show the location instead. */
  phone: "" as string,

  /** Left as a placeholder — there is no CV file in the repository. */
  cvUrl: "[Add CV file]",
} as const;

export type NavItem = { label: string; href: string };

export const navigation: NavItem[] = [
  { label: "Profile", href: "#profile" },
  { label: "Interests", href: "#interests" },
  { label: "Experience", href: "#experience" },
  { label: "Perspective", href: "#perspective" },
  { label: "Contact", href: "#contact" },
];

/* ---------------------------------------------------------------------------
 * 4. HERO
 * ------------------------------------------------------------------------- */

export const hero = {
  /** The heading is split so the accent clause can be set in the serif italic. */
  headingLead: "Business, technology and sustainability belong in the",
  headingAccent: "same conversation.",
  lede: "I'm Casper Smits, a Business Engineer interested in the economic, financial and technological decisions that shape a more sustainable future.",
  primaryCta: { label: "View my profile", href: "#profile" },
  secondaryCta: { label: "Contact me", href: "#contact" },
} as const;

/* ---------------------------------------------------------------------------
 * 5. PROFILE
 * ------------------------------------------------------------------------- */

export const profile = {
  headingLead: "Connecting analysis with",
  headingAccent: "action.",
  paragraphs: [
    "I'm drawn to problems that don't sit inside one department. How to price a risk, where to put capital, which technology is worth adopting, what a regulation will actually cost a business — these questions depend on economics, finance, engineering and environmental limits at the same time, and they get answered badly when only one of those is in the room.",
    "My method is to take a system apart before judging it. Understand who is deciding and what they are rewarded for, find the few numbers that actually move the outcome, test what changes when the assumptions change, then say plainly what should be done and what would make me wrong.",
    "I'm early in my career and comfortable saying so. What I offer is structured thinking, a habit of reading across disciplines rather than within one, and the patience to learn how a business really works before proposing how to change it.",
  ],
} as const;

/* ---------------------------------------------------------------------------
 * 6. AREAS OF INTEREST
 *
 * `connects` holds the ids of the other fields this one overlaps with. The
 * page uses it to draw the cross-references — it is the structural idea of
 * the section, so keep each list to two or three entries.
 * ------------------------------------------------------------------------- */

export type Interest = {
  id: string;
  name: string;
  description: string;
  connects: string[];
};

export const interests: Interest[] = [
  {
    id: "economics",
    name: "Economics",
    description:
      "How markets, incentives and public policy influence business and society.",
    connects: ["finance", "environment", "sustainability"],
  },
  {
    id: "sustainability",
    name: "Sustainability",
    description:
      "How organisations can combine environmental responsibility with operational and economic viability.",
    connects: ["economics", "finance", "environment"],
  },
  {
    id: "finance",
    name: "Finance",
    description:
      "How capital, risk and investment decisions can support resilient long-term growth.",
    connects: ["economics", "sustainability", "technology"],
  },
  {
    id: "technology",
    name: "Technology",
    description:
      "How emerging technologies change organisations, industries and competitive advantage.",
    connects: ["ai", "finance", "sustainability"],
  },
  {
    id: "ai",
    name: "Artificial intelligence",
    description:
      "How AI can improve research, analysis, decision-making and productivity without removing human accountability.",
    connects: ["technology", "economics"],
  },
  {
    id: "environment",
    name: "Environment",
    description:
      "How businesses can respond intelligently to climate, energy and resource constraints.",
    connects: ["sustainability", "economics", "technology"],
  },
];

export const interestsIntro =
  "Six subjects I keep returning to. The overlaps between them are usually where the interesting problems are, so each one is listed with the fields it runs into.";

/* ---------------------------------------------------------------------------
 * 7. EXPERIENCE AND EDUCATION
 *
 * REPLACE ALL OF THIS. Every entry below is a placeholder shell.
 * Order: most recent first. Set `kind` to "education" or "work" — it is used
 * for the small typed label, which is genuine information rather than
 * decoration. Delete entries you don't need, duplicate the shape to add more.
 * ------------------------------------------------------------------------- */

export type TimelineEntry = {
  kind: "education" | "work";
  role: string;
  organisation: string;
  dates: string;
  description: string;
  themes: string[];
};

/* SAMPLE — every entry below is invented. Employers are described by what they
   do rather than named, so that no real organisation is associated with a role
   that never happened. Replace all of it. */
export const timeline: TimelineEntry[] = [
  {
    kind: "education",
    role: "MSc Business Engineering",
    organisation: "University of Antwerp",
    dates: "2023 – 2025",
    description:
      "Specialised in the economics of energy and the finance of long-lived assets, with electives in data analysis and technology strategy. My thesis asked what a delayed grid connection actually costs an industrial site that has already committed to electrifying.",
    themes: ["Energy economics", "Corporate finance", "Technology strategy"],
  },
  {
    kind: "work",
    role: "Sustainability analyst, internship",
    organisation: "Regional electricity network operator",
    dates: "February – July 2024",
    description:
      "Supported the team preparing the annual sustainability disclosure, mainly by tracing reported figures back to the systems that produce them. The useful lesson was how much of a reporting problem is really a data-ownership problem inside the organisation.",
    themes: ["ESG reporting", "Data quality", "Regulation"],
  },
  {
    kind: "education",
    role: "BSc Business Engineering",
    organisation: "University of Antwerp",
    dates: "2020 – 2023",
    description:
      "A foundation in economics, statistics, accounting and operations, taught alongside enough engineering to read a technical constraint rather than take it on trust. I took the optional econometrics track further than the programme required.",
    themes: ["Microeconomics", "Econometrics", "Operations"],
  },
];

/* ---------------------------------------------------------------------------
 * 8. SELECTED WORK
 *
 * REPLACE ALL OF THIS, or set `projects` to an empty array [] to hide the
 * whole section until real work is ready. Nothing invented is published here.
 * ------------------------------------------------------------------------- */

export type Project = {
  title: string;
  context: string;
  question: string;
  role: string;
  approach: string;
  outcome: string;
  fields: string[];
  /** OPTIONAL — a link to a report, repository or write-up. "" hides the link. */
  link: string;
  linkLabel: string;
};

/* SAMPLE — all three projects are invented, including every figure in them.
   Replace them with real work, or set this to [] to hide the section. */
export const projects: Project[] = [
  {
    title: "The cost of waiting for a grid connection",
    context: "Master's thesis, 2025",
    question:
      "What does a two-year delay in grid connection actually cost an industrial site that has already decided to electrify its process heat?",
    role: "Sole author, supervised by the energy economics group",
    approach:
      "Built a discounted cash-flow model of a representative site, then varied connection date, gas and power prices, and the carbon price together rather than one at a time — the interactions turned out to matter more than any single input.",
    outcome:
      "The delay was expensive, but not for the reason I expected: most of the loss came from having to keep a written-off gas installation in service, not from the electricity price. If I repeated it I would model the maintenance side properly instead of treating it as a constant.",
    fields: ["Energy economics", "Financial modelling"],
    link: "",
    linkLabel: "Read the report",
  },
  {
    title: "Where a sustainability report stops being useful",
    context: "Course project, team of four, 2024",
    question:
      "Which parts of a mid-cap sustainability report actually change how an analyst values the company?",
    role: "Analyst — I handled the disclosure comparison and wrote the findings",
    approach:
      "Read the reports of a dozen listed mid-caps side by side, tagged every quantitative claim by whether it could be traced to a stated method, and interviewed two analysts about what they read first.",
    outcome:
      "Almost everything that changed a view was a number with a method attached; narrative sections were skipped entirely. The interesting finding was how rarely the two halves of a report agreed with each other.",
    fields: ["Sustainability assessment", "Capital markets"],
    link: "",
    linkLabel: "Read the report",
  },
  {
    title: "A language model as a research assistant, not an author",
    context: "Personal project, ongoing",
    question:
      "Can a language model speed up screening a literature set without introducing errors a reader would not catch?",
    role: "Own initiative",
    approach:
      "Screened a set of papers twice — once by hand, once with a model asked only to extract stated method and sample size — then compared the two passes and looked at every disagreement.",
    outcome:
      "It was reliably faster at extraction and unreliable at judgement, which is roughly where I would now draw the line. The errors it made were fluent enough that a spot check would have missed them, so the checking has to be systematic or it is not checking.",
    fields: ["Artificial intelligence", "Research method"],
    link: "",
    linkLabel: "Read the report",
  },
];

/** Suggested categories, shown to Casper in the guide — not on the page. */
export const projectCategoryIdeas = [
  "economic analysis",
  "sustainability assessment",
  "financial modelling",
  "technology strategy",
  "AI-related research",
  "environmental business cases",
];

/* ---------------------------------------------------------------------------
 * 9. PERSPECTIVE
 * ------------------------------------------------------------------------- */

export const perspective = {
  headingLead: "A broader view of",
  headingAccent: "business.",
  statement:
    "The most important business questions rarely belong to one discipline. Economic decisions affect society and the environment. Technology changes what is possible, while finance determines what can be implemented. I am most interested in roles where these perspectives have to be considered together.",
  principles: [
    {
      title: "Analyse the complete system.",
      body: "A number is only as good as the boundary drawn around it. I'd rather widen the frame first and narrow it deliberately than optimise the wrong part well.",
    },
    {
      title: "Make complexity understandable.",
      body: "Analysis that a decision-maker cannot follow has not finished its job. Clear writing and an honest account of uncertainty are part of the work, not a wrapper around it.",
    },
    {
      title: "Build solutions that remain valuable over time.",
      body: "Regulation, capital costs and technology all move. A decision worth making should still look reasonable when at least one of those assumptions turns out differently.",
    },
  ],
} as const;

/* ---------------------------------------------------------------------------
 * 10. WHERE I HOPE TO CONTRIBUTE
 * ------------------------------------------------------------------------- */

export const looking = {
  headingLead: "Where I hope to",
  headingAccent: "contribute.",
  statement:
    "I am looking for an environment where analytical depth, curiosity and interdisciplinary thinking are valued. I am particularly interested in roles that connect business decisions with technology, finance or sustainability.",
  areas: [
    "Business analysis",
    "Strategy",
    "Sustainable finance",
    "ESG and sustainability",
    "Economic research",
    "Technology and innovation",
    "AI-enabled business transformation",
    "Energy and environmental strategy",
    "Consulting",
    "Corporate development",
    "Impact-oriented organisations",
  ],
  note: "This describes a direction rather than a boundary. If your work sits next to this list, it is probably still worth a conversation.",
} as const;

/* ---------------------------------------------------------------------------
 * 11. CONTACT SECTION
 * ------------------------------------------------------------------------- */

export const contactSection = {
  headingLead: "Let's discuss what comes",
  headingAccent: "next.",
  lede: "I'm open to conversations about roles, projects and organisations working on meaningful economic, technological or environmental challenges.",
} as const;

/* ---------------------------------------------------------------------------
 * 12. CURRENT THINKING (optional)
 *
 * Hidden until there is something real to publish. Set enabled to true and
 * add entries — never placeholder articles.
 * ------------------------------------------------------------------------- */

export type Insight = { title: string; summary: string; date: string; href: string };

export const insights = {
  enabled: false,
  headingLead: "Current",
  headingAccent: "thinking.",
  intro:
    "Short notes on sustainable finance, environmental economics, responsible AI and technological change.",
  entries: [] as Insight[],
};

/* ---------------------------------------------------------------------------
 * 13. IMAGERY
 *
 * Photographs are stored in /public/images and imported in data/images.ts.
 * The text below travels with them: alternative text is required, the caption
 * is shown on the page, and the credit records where the file came from.
 * ------------------------------------------------------------------------- */

export const imagery = {
  hero: {
    alt: "A gravel road crossing open upland at dusk, leading towards a ridge lined with wind turbines.",
    caption: "Infrastructure and landscape, sharing the same ground.",
    credit: "Photograph via Pexels — pexels.com/photo/18829033/",
  },
  profile: {
    alt: "A forested hillside under low cloud, the treeline dissolving into mist.",
    caption: "Portrait to follow.",
    credit: "Photograph via Pexels — pexels.com/photo/17213543/",
  },
  perspective: {
    alt: "Aerial view of a wooded valley at sunrise, with low mist drifting over cultivated land at its edge.",
    caption: "Where an economy meets the system it depends on.",
    credit: "Photograph via Pexels — pexels.com/photo/37969396/",
  },
  /**
   * Casper's own portrait. Leave `src` empty and the page shows a marked
   * placeholder instead of a stand-in face — no invented likeness.
   * To add one: put the file in /public/images and set the path below,
   * then follow the note in components/Profile.tsx.
   */
  portrait: {
    src: "",
    alt: "Portrait of Casper Smits.",
  },
} as const;
