/* The shape every language file fills (lib/i18n/en.ts, lib/i18n/ar.ts). Pages read only from a Dict, so the
   English and Arabic sites are the same pages with different words. */

export type Locale = "en" | "ar";
export type Pair = [title: string, body: string];
export type QA = [question: string, answer: string];
export type Offer = [name: string, length: string, pricing: string, body: string];

export type PracticeSlug = "growth" | "ai-automation" | "software";
export type ServiceSlug =
  | "cold-email" | "linkedin-outreach" | "appointment-setting"
  | "ai-agents" | "workflow-automation" | "crm-automation"
  | "mvp-development" | "web-platforms" | "mobile-apps";

export type Practice = {
  slug: PracticeSlug;
  label: string;          // nav and footer name: Outreach, Automation, Software
  promise: string;        // the card heading on the home page: Get booked meetings
  blurb: string;          // one or two sentences under it
  title: string;          // <title>
  description: string;    // meta description
  heading: string;        // the page's h1
  lede: string;
  facts: Pair[];          // the hero's four facts (label, value)
  services: ServiceSlug[];
  offers: Offer[];
  steps: Pair[];
  faq: QA[];
};

export type Service = {
  slug: ServiceSlug;
  practice: PracticeSlug;
  name: string;           // menu and card name
  short: string;          // one line under the name
  title: string;
  description: string;
  heading: string;
  lede: string;
  photo: PhotoKey;
  facts: Pair[];
  deliverables: Pair[];
  steps: Pair[];
  fit: string[];
  faq: QA[];
};

export type PhotoKey =
  | "meeting" | "deal" | "strategy" | "team" | "dashboard" | "circuit" | "servers"
  | "code" | "phone" | "laptop-phone" | "office" | "dubai" | "pairing" | "analytics";

export type Dict = {
  locale: Locale;
  dir: "ltr" | "rtl";
  ui: {
    skip: string;
    services: string;
    how: string;
    pricing: string;
    about: string;
    contact: string;
    caseStudies: string;
    menu: string;
    cta: string;              // the one main action
    ctaHint: string;          // the risk-reducer beside it
    switchLabel: string;      // the other language's name, in that language
    switchAria: string;
    startsWith: string;       // "Starts with the"
    mostStart: string;        // badge on the outreach card
    seeService: string;
    allServices: string;
    learnMore: string;
    related: string;
    questions: string;
    example: string;
    company: string;
    privacy: string;
    credits: string;
    creditsBody: string;
    closingH: string;
    closingP: string;
    quick: string;
    back: string;
  };
  meta: { title: string; description: string; siteName: string };
  home: {
    h1: string;
    leadBefore: string;
    rotating: string[];
    leadAfter: string;
    secondary: string;
    flowTitle: string;
    flow: Pair[];
    servicesH: string;
    servicesP: string;
    howH: string;
    howP: string;
    how: Pair[];
    whoH: string;
    whoP: string;
    industriesH: string;
    industries: Pair[];
    marketsH: string;
    markets: Pair[];
    toolsH: string;
    toolsP: string;
    tools: [file: string, name: string, use: string, shape?: string][];
    proofH: string;
    proofP: string;
    pricingH: string;
    pricingP: string;
    pricingTag: [string, string];
    ongoing: Pair;
    faqH: string;
    faqP: string;
    faq: QA[];
  };
  practicePage: {
    servicesH: (label: string) => string;
    servicesP: string;
    howH: string;
    howP: string;
    pricingH: string;
    pricingP: string;
    faqP: string;
  };
  servicePage: {
    getH: string;
    getP: string;
    howH: string;
    fitH: string;
    fitP: string;
  };
  practices: Practice[];
  services: Service[];
  about: {
    title: string;
    description: string;
    h1: string;
    lede: string;
    facts: Pair[];
    rulesH: string;
    rulesP: string;
    rules: Pair[];
    whyH: string;
    whyP: string;
    why: Pair[];
    founderH: string;
    teamH: string;
  };
  contact: {
    title: string;
    description: string;
    h1: string;
    lede: string;
    nextH: string;
    next: Pair[];
  };
  form: {
    name: string; nameErr: string;
    email: string; emailErr: string;
    company: string;
    interest: string; interests: string[];
    message: string;
    honeypot: string;
    sent: string;
    hint: string;
  };
  request: Record<"sent" | "fields" | "failed", { h: string; p: string; link: [string, string] }> & { title: string };
  privacy: { title: string; description: string; h1: string; p: string; items: Pair[] };
  cases: { title: string; description: string; h1: string; lede: string; logosH: string; quotesH: string };
  notFound: { h: string; p: string; link: string };
};
