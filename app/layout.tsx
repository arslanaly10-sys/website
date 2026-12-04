import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { site } from "@/lib/content";

/* Design system: tasteskill (.claude/skills/design-taste-frontend), its kit copied to public/assets.
   type service · site-kind other · palette: the client's Cobalt (start.mjs brand) · type: Host Grotesk
   deal: hero split, nav-centre, close-type, footer-dark, rhythm surface-pairs, buttons solid, mark: the client's N
   moment: picture-develops (#process) */

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Northvane: lead generation, AI automation and software for B2B teams", template: "%s | Northvane" },
  description:
    "One senior team runs your outbound, builds AI agents and automations, and ships custom software, for B2B companies in North America, Europe and the Gulf.",
  openGraph: { type: "website", siteName: "Northvane", locale: "en_US", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "service" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const palette = `:root {
  --p-bg: #ffffff; --p-surface: #e9e6e1; --p-ink: #14171c; --p-muted: #63656a;
  --p-accent: #2f4bff; --p-accent-ink: #ffffff; --p-action: #2f4bff; --p-action-ink: #ffffff;
  --p-inv-bg: #14171c; --p-inv-surface: #212429; --p-inv-ink: #ffffff; --p-inv-muted: #9c9ea0;
  --p-inv-accent: #2f4bff; --p-inv-accent-ink: #ffffff; --p-inv-action: #2f4bff; --p-inv-action-ink: #ffffff;
  --font-display: "Host Grotesk", system-ui, sans-serif;
  --font-text: "Host Grotesk", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.04em;
}`;

/* page CSS: only what sits inside a visual (the client's N mark, the developing photograph, the row notes) */
const pageCss = `
.nv-mark { width: 0.9em; height: 0.9em; margin-right: 0.3em; flex: none; color: var(--action); }
.footer__mark .nv-mark { color: currentColor; }
.rows .rows__name small { display: block; font-weight: 400; color: var(--muted); font-size: var(--t-small); margin-top: var(--s-1); }
.develop { margin: 0; border-radius: var(--r-lg); overflow: hidden; height: min(560px, var(--ly-fit, 560px)); }
.develop > img { display: block; width: 100%; height: 100%; object-fit: cover; }
@media (max-width: 1023px) { .develop { height: auto; aspect-ratio: 4 / 3; margin-top: var(--s-7); } }
/* phones: the tools mosaic in 3 compact columns, and the booking form without the call notes, so each section fits its screen */
@media (max-width: 639px) {
  #tools .ic-grid--cols-4 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  #tools .ic-cell { padding: 14px; gap: 10px; }
  #tools .ic-cell__name { font-size: var(--t-small, 14px); }
  #tools .ic-cell__meta { display: none; }
  #tools .ic-tile--wide { width: 100%; max-width: 100%; }
  #start .rows { display: none; }
}
/* small phones (320 to 379), the home page (its split hero): a shorter hero with the main action alone, a letterbox
   photo in services, and process, pricing and booking as an even two screens */
@media (max-width: 379px) {
  .hero--split .btn--secondary, .hero--split .ly-float { display: none; }
  .hero--split .hero__media { min-height: 160px; }
  #services .frame--split { --ratio: 56.25%; }
  main:has(> .hero--split) :is(#process, #pricing, #start) { --hm: 2; }
}
/* small phones, the practice pages (their statement hero): the heading in three lines at most, and services, process
   and booking, which run past a screen and a half, as an even two screens; pricing and questions grow to their
   content (questions with a tighter foot, so it fills what it grows to) */
@media (max-width: 379px) {
  .hero--statement h1 { font-size: 30px; }
  main:has(> .hero--statement) :is(#services, #process, #start) { --hm: 2; }
  main:has(> .hero--statement) #questions { --padb: 32px; }
}
@media (max-width: 339px) { .hero--statement h1 { font-size: 28px; } }
/* Hallmark floor: no sideways scroll at any width (34, also in system.css); field edges at 3:1 or more against the card (40) */
html, body { overflow-x: clip; }
.field :is(input, select, textarea) { border-color: var(--muted); }
/* Hairline figures on the practice pages, in the Cobalt palette: the plate is the section's own ground */
.nv-figure {
  --hairline-plate: var(--bg); --hairline-hi: var(--accent); --hairline-edge: var(--ink);
  --hairline-mid: var(--muted); --hairline-lo: color-mix(in oklab, var(--ink) 22%, var(--bg)); --hairline-stroke: 1;
  max-width: 440px; margin-top: var(--s-7);
}
/* the figures that give a short section its visual (the About rules): tablet and desktop only,
   where those sections would otherwise sit mostly empty; on a phone the section already fills its screen */
@media (max-width: 639px) { .nv-figure--wide { display: none; } }
/* the Services mega menu (navbar.gallery's common pattern): three practice columns of service links and a feature
   panel for the audit; on the phone sheet the columns stack and the panel gives way to the sheet's own action */
.menu-col a.menu-col__head { padding: 0 0 var(--s-3); border-bottom: 1px solid var(--line); margin-bottom: var(--s-2); }
.menu-col__list { list-style: none; margin: 0; padding: 0; display: grid; }
.menu-col__list a { display: block; padding: var(--s-1) 0; font-weight: 400; color: var(--muted); }
@media (hover: hover) { .menu-col__list a:hover { color: var(--ink); } }
.menu-feature { display: grid; align-content: start; gap: var(--s-3); padding: var(--s-5); border-radius: var(--r-md);
  background: var(--surface); font-size: var(--t-small); }
.menu-feature p { margin: 0; color: var(--muted); }
.menu-feature .menu-feature__title { color: var(--ink); font-size: var(--t-body); font-weight: 500; }
/* the 150ms intent delay is for the pointer: keyboard focus opens the panel at once, so a fast Tab never skips it */
@media (min-width: 1024px) { html .nav .nav__item:focus-within > .nav__menu { transition-delay: 0s !important; } }
@media (max-width: 1023px) {
  .menu-feature { display: none; }
  .nav.is-open .menu-col a.menu-col__head { border-bottom: 0; margin-bottom: 0; padding-bottom: var(--s-1); }
  .nav.is-open .menu-col__list { padding-bottom: var(--s-3); }
}
/* interface review: a control that takes focus scrolls clear of the fixed header (WCAG 2.4.11) */
main :is(a[href], button, summary, input, select, textarea) { scroll-margin-top: calc(var(--nav) + var(--s-4)); }
/* the home hero's visual: a sample of the audit summary, a white sheet on the stone ground (built, not a photograph) */
.nv-hero-doc { display: grid; place-items: center; padding: var(--s-7); }
.nv-doc { width: min(100%, 480px); background: var(--bg); color: var(--ink); border-radius: var(--r-md); padding: var(--s-6); border: 1px solid transparent;
  box-shadow: 0 1px 2px color-mix(in srgb, var(--p-shade) 6%, transparent), 0 12px 32px color-mix(in srgb, var(--p-shade) 8%, transparent);
  display: grid; gap: var(--s-5); font-size: var(--t-small); font-variant-numeric: tabular-nums; }
.nv-doc__top { display: flex; justify-content: space-between; align-items: center; gap: var(--s-4); color: var(--muted); }
.nv-doc__brand { display: inline-flex; align-items: center; color: var(--ink); font-weight: 500; }
.nv-doc__title { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight); font-size: clamp(22px, 1.9vw, 28px);
  line-height: 1.15; letter-spacing: var(--display-tracking); text-wrap: balance; }
.nv-doc__meta { margin: 0; display: flex; gap: var(--s-6); }
.nv-doc__meta div { display: grid; gap: 2px; }
.nv-doc__meta dt { color: var(--muted); }
.nv-doc__meta dd { margin: 0; }
.nv-doc__list { margin: 0; padding: 0; list-style: none; counter-reset: nv; border-top: 1px solid var(--line); }
.nv-doc__list li { counter-increment: nv; display: grid; grid-template-columns: 28px minmax(0, 1fr); column-gap: var(--s-2);
  padding: var(--s-4) 0; border-bottom: 1px solid var(--line); }
.nv-doc__list li::before { content: counter(nv); grid-row: span 2; color: var(--accent); font-weight: 500; }
.nv-doc__list b { font-weight: 500; font-size: var(--t-body); line-height: 1.4; }
.nv-doc__list span { color: var(--muted); margin-top: 2px; }
.nv-doc__foot { display: grid; gap: 2px; }
.nv-doc__foot span { color: var(--muted); }
.nv-doc__foot b { font-weight: 500; }
.nv-doc__meta dd { white-space: nowrap; }
/* below 1280 the media is shorter than the sheet: the sheet runs off its foot on purpose, a view that invites the scroll */
@media (max-width: 1279px) {
  .nv-hero-doc { padding: var(--s-6) var(--s-6) 0; place-items: start center; }
  .nv-doc { border-end-start-radius: 0; border-end-end-radius: 0; }
}
@media (min-width: 1024px) and (max-width: 1279px), (min-width: 1280px) and (max-height: 860px) { .nv-doc__meta { display: none; } }
@media (max-width: 639px) {
  .nv-hero-doc { padding: var(--s-5) var(--s-5) 0; }
  .nv-doc { padding: var(--s-5); gap: var(--s-4); }
  .nv-doc__brand { display: none; }
  .nv-doc__meta, .nv-doc__list span { display: none; }
  .nv-doc__list b { font-size: var(--t-small); }
}
/* the closing action at its own width with its risk-reducer beside it (cta.gallery); unslop polish: the price tag (the signature) sets the first step's
   length or terms large in pricing, where a stand-in photo or a drawn drawer stood (tablet and desktop) */
.nv-tag { margin: auto 0 0; padding-top: var(--s-8); display: grid; gap: var(--s-2); }
main > section > .wrap.grid:has(> * > .nv-tag) { align-content: stretch; }
:has(> .nv-tag) { align-self: stretch; display: flex; flex-direction: column; }   /* docked at the section's foot */
.nv-tag b { font-family: var(--font-display); font-weight: var(--display-weight); font-size: clamp(56px, 6.4vw, 104px);
  line-height: 1; letter-spacing: var(--display-tracking-xl); font-variant-numeric: tabular-nums; }
.nv-tag span { font-size: var(--t-small); color: var(--muted); }
@media (max-width: 639px) { .nv-tag, .faq > .faq__item.nv-wide { display: none; } }
.nv-cta { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-4) var(--s-6); }
.nv-cta p { margin: 0; color: var(--muted); font-size: var(--t-small); max-width: 32ch; }
@media (max-width: 639px) { .nv-cta > .btn--xl { flex: 1 1 100%; } }
@media (min-width: 640px) { .nv-cta > .btn--xl { flex: none; width: auto; min-width: 0; } }
.nv-toggle-close, .nav.is-open .nv-toggle-open { display: none; }   /* Phosphor List, X once the menu is open */
.nav.is-open .nv-toggle-close { display: block; }
.hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/moments/picture-develops/moment.css" />
        <style dangerouslySetInnerHTML={{ __html: palette + pageCss }} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
              "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
          }}
        />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/picture-develops/moment.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Script type="module" src="/assets/system.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/motion/motion.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/layout/layout.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
