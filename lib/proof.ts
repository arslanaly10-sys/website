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
export const caseStudies: CaseStudy[] = [];
export const founder: Person | null = null;
export const team: { size?: string; locations?: string[] } | null = null;

export const hasProof = () => logos.length > 0 || testimonials.length > 0 || caseStudies.length > 0;
