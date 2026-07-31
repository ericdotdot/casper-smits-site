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
 *  NOTHING IN THIS FILE IS INVENTED. LinkedIn could not be read
 *  programmatically (it returns HTTP 999 to automated requests), so every
 *  fact about education, employers, dates, projects and contact details is a
 *  placeholder waiting for Casper. Positioning and interest copy is written
 *  copy, not a quotation.
 *
 *  See CONTENT-GUIDE.md for a walkthrough and MISSING-INFORMATION.md for the
 *  checklist of what still has to be supplied.
 *
 *  `profile.sample.ts` sits next to this file. It holds INVENTED content —
 *  fake degrees, employers and projects — used once to preview the finished
 *  design. It is not imported by anything. Never publish it.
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

  /** REPLACE — used in the profile fact row. */
  location: "[Add current location, e.g. Eindhoven, the Netherlands]",

  /** REPLACE — used in the profile fact row and the timeline. */
  education: "[Add degree and university]",

  /** REPLACE — e.g. "Available from September 2026" or "Available immediately". */
  availableFrom: "[Add earliest start date]",

  /** Disciplines shown in the fact row. Safe to reorder or trim. */
  disciplines: ["Economics", "Finance", "Technology", "Sustainability"],

  /** REPLACE — languages, with honest levels. Delete the section if unsure. */
  languages: ["[Add language and level]", "[Add language and level]"],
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
  /** REPLACE — the site will not render a working mail link until this is real. */
  email: "[Add email address]",

  /** Verified: supplied by Casper. */
  linkedin: "https://www.linkedin.com/in/casper-smits-3a4633208/",

  /** OPTIONAL — leave as an empty string to show the location instead. */
  phone: "" as string,

  /** REPLACE — put the PDF in /public and point here, e.g. "/casper-smits-cv.pdf". */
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

export const timeline: TimelineEntry[] = [
  {
    kind: "education",
    role: "[Add degree, e.g. MSc Business Engineering]",
    organisation: "[Add university]",
    dates: "[Add start – end, e.g. 2023 – 2025]",
    description:
      "[Add two sentences. What did you specialise in, and what did you investigate in depth? Write what you examined and concluded, not a list of course names.]",
    themes: ["[Add theme]", "[Add theme]", "[Add theme]"],
  },
  {
    kind: "work",
    role: "[Add role or internship title]",
    organisation: "[Add employer]",
    dates: "[Add start – end]",
    description:
      "[Add two sentences. What were you responsible for, what did you deliver, and what did the work teach you? Rewrite it in your own words rather than copying LinkedIn.]",
    themes: ["[Add theme]", "[Add theme]"],
  },
  {
    kind: "education",
    role: "[Add degree, e.g. BSc]",
    organisation: "[Add university]",
    dates: "[Add start – end]",
    description:
      "[Add two sentences on the foundation this gave you and any subject you took further than the programme required.]",
    themes: ["[Add theme]", "[Add theme]"],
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

export const projects: Project[] = [
  {
    title: "[Add project title]",
    context:
      "[Where did this take place — a course, a thesis, an internship, your own initiative?]",
    question: "[What was the central question you set out to answer?]",
    role: "[What was your part — sole author, analyst in a team of four, project lead?]",
    approach:
      "[How did you go about it — which data, which method, which model, which people did you talk to?]",
    outcome:
      "[What came out of it, and what would you do differently? A learning is a legitimate result.]",
    fields: ["[Field]", "[Field]"],
    link: "",
    linkLabel: "Read the report",
  },
  {
    title: "[Add project title]",
    context: "[Context]",
    question: "[Central question]",
    role: "[Your role]",
    approach: "[Approach]",
    outcome: "[Result or learning]",
    fields: ["[Field]", "[Field]"],
    link: "",
    linkLabel: "Read the report",
  },
  {
    title: "[Add project title]",
    context: "[Context]",
    question: "[Central question]",
    role: "[Your role]",
    approach: "[Approach]",
    outcome: "[Result or learning]",
    fields: ["[Field]", "[Field]"],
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
