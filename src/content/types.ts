/**
 * Content model for the Home page.
 *
 * Every string, image and link the page shows lives here, not in the components.
 * Today it is filled from local files (./home.en.ts, ./home.pt.ts). When the CMS
 * arrives, only `getHomeContent()` in ./index.ts changes: it will fetch these same
 * shapes from the CMS API, and no component needs to be touched.
 */

export type Locale = "en" | "pt";

export interface Image {
  src: string;
  alt: string;
}

export interface Link {
  label: string;
  href: string;
}

export type CaseTheme = "pink" | "yellow" | "snow";

export interface CaseSummary {
  slug: string;
  client: string;
  title: string;
  tags: string[];
  cover: Image;
  theme: CaseTheme;
  href: string;
  /** Confidential case: opens only with a password (see scripts/lockedCases.ts). */
  locked?: boolean;
  /** Kept in the content but left off the site (e.g. placeholder cases). */
  hidden?: boolean;
}

export interface Job {
  company: string;
  role?: string;
  period: string;
  /** Short summary (max. 3 lines) shown on hover; always visible on mobile. */
  summary?: string;
}

export interface Interest {
  image: Image;
  /** Text that spins around the cursor when hovering the photo */
  badge: string;
  emoji: string;
}

/* ---------- Case study (project page) ---------- */

/** A media slot. An empty `src` renders a styled placeholder until the CMS sends the real image. */
export interface CaseImage extends Image {
  caption?: string;
}

export type CaseBlock =
  | { type: "text"; heading: string; body: string[] }
  | { type: "image"; size: "full" | "wide"; image: CaseImage }
  | { type: "gallery"; images: [CaseImage, CaseImage] }
  | { type: "list"; heading: string; items: string[] }
  /** A full-page screen that scrolls inside a browser frame while the case scrolls. `height` is the image height at 1440 wide. */
  | { type: "scroll"; image: CaseImage; height: number; url?: string }
  /** Mobile screens (375 wide) scrolling inside phone frames, side by side. `height` is each image height at 375 wide. */
  | { type: "phones"; caption?: string; items: { image: CaseImage; height: number }[] };

export interface CaseStudy {
  slug: string;
  client: string;
  year: string;
  title: string;
  intro: string;
  scope: string[];
  cover: Image;
  theme: CaseTheme;
  blocks: CaseBlock[];
}

/** Password gate of a confidential case. */
export interface AccessLabels {
  cursor: string;
  badge: string;
  eyebrow: string;
  title: string;
  body: string;
  tabPassword: string;
  tabRequest: string;
  password: string;
  showPassword: string;
  hidePassword: string;
  open: string;
  opening: string;
  wrong: string;
  requestBody: string;
  name: string;
  email: string;
  company: string;
  send: string;
  sending: string;
  sentTitle: string;
  sentBody: string;
  sendError: string;
  invalidEmail: string;
  close: string;
}

/** Labels used by the project page (not tied to a single case). */
export interface CasePageLabels {
  back: string;
  year: string;
  scope: string;
  scrollBadge: string;
  related: string[];
  relatedBadge: string;
  backHome: string;
  imagePlaceholder: string;
}

export interface HomeContent {
  locale: Locale;
  meta: { title: string; description: string };
  nav: {
    projects: string;
    experience: string;
    contact: string;
    switchLanguage: string;
    menu: string;
    close: string;
  };
  socials: { linkedin: string; behance: string; dribbble: string };
  hero: {
    name: string;
    photo: Image;
    workingAt: string;
    company: string;
    resumeHint: string;
    headline: string[];
    intro: string[];
    keepGoing: string;
    like: string;
    liked: string;
  };
  cases: {
    title: string[];
    subtitle: string;
    viewCase: string;
    items: CaseSummary[];
    scrollBadge: string;
  };
  experience: {
    title: string;
    jobs: Job[];
    resume: Link;
  };
  interests: {
    title: string;
    subtitle: string;
    items: Interest[];
  };
  skills: string[];
  casePage: CasePageLabels;
  access: AccessLabels;
  contact: {
    title: string[];
    /** The masked word, e.g. "f***" */
    masked: string;
    /** Optional word the mask turns into on hover, e.g. "incrível" */
    unmasked?: string;
    /** Line after the masked word */
    titleEnd: string;
    avatar: Image;
    email: string;
    copy: string;
    copied: string;
    phone: string;
    whatsapp: string;
    location: string;
    backToTop: string;
    rights: string;
  };
}
