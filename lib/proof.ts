/* Proof slots. Nothing here is ever invented: every entry is material the client has sent and may publish.
   While a list is empty its section is not rendered anywhere, the /case-studies page answers 404 and no
   link to it is shown. Add an entry and the section appears on both languages. */

export type Logo = { name: string; file: string };              // file in public/assets/clients/
export type Testimonial = { quote: { en: string; ar?: string }; name: string; role: { en: string; ar?: string }; company: string };
export type CaseStudy = {
  slug: string;
  client: string;
  practice: "growth" | "ai-automation" | "software";
  title: { en: string; ar?: string };
  summary: { en: string; ar?: string };
  results: { en: string; ar?: string }[];                          // real figures only, as the client stated them
};
export type Person = { name: string; role: { en: string; ar?: string }; story: { en: string; ar?: string }; photo?: string };

export const logos: Logo[] = [];
export const testimonials: Testimonial[] = [];
export const caseStudies: CaseStudy[] = [
  { slug: "eurofound-redesign", client: "Eurofound", practice: "software",
    title: { en: "Redesigning Eurofound's digital experience" },
    summary: { en: "A full redesign and reorganisation of the Eurofound website, run through UX design and product discovery, with a move to a new headless CMS." },
    results: [{ en: "A more intuitive site structure and navigation, with a refreshed visual identity" }] },
  { slug: "orizion", client: "Orizion", practice: "software",
    title: { en: "Democratising high-level coaching with a digital companion app" },
    summary: { en: "An MVP web app that turns an executive coaching method into a habit-tracking tool, with a new brand identity and design system." },
    results: [{ en: "A working MVP delivered on a tight timeline" }] },
  { slug: "moloco", client: "Moloco", practice: "growth",
    title: { en: "A website revamp that boosted performance" },
    summary: { en: "A growth and UX audit, followed by a full website redesign built in Webflow to improve user experience and conversion." },
    results: [{ en: "Early KPIs point to reduced loading times, fewer Core Web Vitals issues and growing organic traffic" }] },
  { slug: "advania", client: "Advania", practice: "software",
    title: { en: "Streamlining IT refurbishment with digital transformation" },
    summary: { en: "A Reproduction Process System for a Service Centre built to process one million devices a year, replacing manual take-back processes." },
    results: [{ en: "The reproduction process is digitised, with faster workflow and fewer manual errors" }] },
  { slug: "apptweak", client: "AppTweak", practice: "software",
    title: { en: "Cutting dashboard loading time by 80%" },
    summary: { en: "A refactor of the homepage dashboard, with a new insight from the client's data science team integrated into the frontend." },
    results: [{ en: "Dashboard loading time improved by 80%" }] },
  { slug: "aurora-analytica", client: "Aurora Analytica", practice: "software",
    title: { en: "A geo matrix decision engine for clinical trials" },
    summary: { en: "The first decision engine of the Aurora Suite, letting clinical trial users run scenarios on their own data." },
    results: [{ en: "A platform for RFI, RFP and scenario planning workflows" }] },
  { slug: "travelwifi", client: "Travel Wifi", practice: "software",
    title: { en: "Becoming a market leader through user experience" },
    summary: { en: "An e-commerce platform that combined three hotspot companies' products, from wifi hotspots to SIM cards, into one journey." },
    results: [{ en: "Became a market leader in travel wifi" }] },
  { slug: "vestaconnect", client: "VestaConnect", practice: "software",
    title: { en: "How VestaConnect grew from MVP to paid adoption" },
    summary: { en: "A cross-platform care platform for seniors, with a home screen plus web and mobile apps for families, caregivers and practitioners." },
    results: [{ en: "A complete ecosystem for daily schedules, reminders and secure access to key information" }] },
  { slug: "environmental-intellect", client: "Environmental Intellect", practice: "software",
    title: { en: "Ei clients save up to $200k in contractor costs" },
    summary: { en: "A website redesign and migration to Webflow for a refinery digitalisation company whose product combines 3D visualisation with integrated P&IDs and data." },
    results: [{ en: "Customers cut engineering contractor and scaffold planning costs, saving up to $200k" }] },
  { slug: "farmlink", client: "GrainFox", practice: "software",
    title: { en: "How GrainFox tripled app usage by improving its UI" },
    summary: { en: "An MVP for a farm wealth platform that helps producers decide when to sell crops and plan their cash flow, on iOS, Android and web." },
    results: [{ en: "Added Price Finder, ROI Calculator, Cash Flow Planner and Smart Advisor" }] },
  { slug: "swiss-side", client: "Swiss Side", practice: "software",
    title: { en: "Designing speed: elevating a digital experience" },
    summary: { en: "A UX audit and redesign of a cycling brand's B2C platform, with competitive benchmarking and a prioritised roadmap." },
    results: [{ en: "A modern, cohesive interface aligned with the brand" }] },
  { slug: "goodbarber-composer", client: "GoodBarber", practice: "software",
    title: { en: "Modernising the app-building experience through scalable architecture" },
    summary: { en: "A re-implementation of the Composer module of a no-code app platform, with a new widget framework built from the ground up." },
    results: [{ en: "More than 190 templates rewritten from the ground up" }] },
  { slug: "goodbarber-code-standardisation", client: "GoodBarber", practice: "software",
    title: { en: "Code standardisation and architectural documentation" },
    summary: { en: "An audit of a no-code platform's existing template logic, documented ahead of its next architecture version." },
    results: [{ en: "Pseudocode documentation for 195 templates across iOS, Android and web" }] },
  { slug: "eurofound", client: "Eurofound", practice: "software",
    title: { en: "A user-friendly interface for more than 280 initiatives in six weeks" },
    summary: { en: "A new front end for an EU agency's Economy Database, with article snippets and filtering tools on top of the existing data." },
    results: [{ en: "More than 280 initiatives delivered in six weeks" }] },
  { slug: "mucho", client: "Mucho", practice: "software",
    title: { en: "Prepping meals with a single tap, thanks to UX" },
    summary: { en: "A quick, simple iOS app for busy users, with recipe photos at the centre of the design." },
    results: [{ en: "Over 10,000 downloads" }] },
  { slug: "elsa", client: "ELSA", practice: "software",
    title: { en: "ELSA ranks in the top 10 AI tools after a new UI" },
    summary: { en: "A UI and visual-language refresh that moved a consumer pronunciation app's B2B product toward teachers and company leads." },
    results: [{ en: "Ranked in the top 10 AI tools, with 90% of users reporting better pronunciation (as the client reported)" }] },
];
export const founder: Person | null = null;
export const team: { size?: string; locations?: string[] } | null = null;

export const hasProof = () => logos.length > 0 || testimonials.length > 0 || caseStudies.length > 0;
