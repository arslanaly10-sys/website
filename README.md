# Northvane website

Marketing site for Northvane, a small B2B growth partner. Its one promise is "We fill your calendar with qualified
buyers". Outreach comes first, and two supporting practices sit beside it: Automation and Software. There are three
services in each practice, so nine in all. The site is in English and Arabic.
Built with Next.js (App Router) and TypeScript, and deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Where things live

| To change | Edit |
| --- | --- |
| Any English text | `lib/i18n/en.ts` |
| Any Arabic text | `lib/i18n/ar.ts` (the same shape, checked by `lib/i18n/types.ts`) |
| The booking link behind every "Book a free audit call" button | `CAL_LINK` in `lib/site.ts` (now `null`, so the buttons open `/contact`) |
| Client logos, case studies, testimonials, founder and team | `lib/proof.ts` (empty now; every slot stays hidden until it holds something real) |
| Photographs and their alt text | `lib/photos.ts` and `public/assets/photos/` |
| Colours, fonts and the head of every page | `components/RootShell.tsx` |
| Page CSS (hero, cards, photos, RTL) | `public/assets/site.css` |

## Pages

Every page has an English and an Arabic copy. The Arabic copies sit under `/ar`.

- `/`: the home page. It has the hero, the three practices, how it works, who it is for, the tools, the proof slot, pricing and questions.
- `/growth`, `/ai-automation`, `/software`: one page per practice.
- `/services/<slug>`: one page per service, nine in all. `/services` on its own redirects to the home page's services section.
- `/about`, `/contact` (the audit request form), `/privacy`, `/request` (the page shown after the form is sent).
- `/case-studies`: returns a 404 until `lib/proof.ts` holds a case study. The nav and footer link to it only once it has one.

### Code layout

- **Root layouts.** There are two, one per language: `app/(en)/layout.tsx` and `app/(ar)/layout.tsx`. Both render `components/RootShell.tsx`, which sets `lang`, `dir` and the fonts.
- **Unknown paths.** `app/global-not-found.tsx` handles them.
- **Page bodies.** The page components in `components/pages/` take the language's dictionary, so the two languages share one template.
- **Contact form endpoint.** `app/api/contact/route.ts` accepts form data or JSON. It redirects to `/request` or `/ar/request`, and its error messages are in the form's language.
- **Sitemap.** `app/sitemap.ts` lists every page with its hreflang alternate.

## Design

- **Look.** Dark and premium, made with the taste-skill kit in `public/assets` (`system.css`, `system.js`, motion, layout).
  - The palette: ground #0b0d12, surface #151922, ink #eef1f6, muted #a3abbb, accent #8b97ff, and buttons in #4a62ff with white text (4.69:1 contrast).
  - Type is Geist, with Geist Mono for small meta text and IBM Plex Sans Arabic on Arabic pages.
- **Home hero.** It is laid out after [supahero.io](https://supahero.io/), as a reference only: nothing was copied.
  - It has a large left-aligned headline, then one line whose phrase rotates (automate the follow-up, keep your CRM clean, build the tools you're missing).
  - Below that sits a live flow, labelled "Example": reply → qualified → booked → follow-up sent.
  - Both are driven by `public/assets/nv-hero.js`.
  - Under reduced motion, with `data-motion="off"` or without scripting, the phrase and the flow stay still and fully shown. Screen readers get every phrase in one line.
- **Motion below the hero.** Rows, cards and questions rise 8px into view once (`public/assets/nv-reveal.js`).
- **Section height.** Sections are as tall as their content. This is a deliberate change from the kit's one-section-per-screen rule, set at the top of `site.css`.
- **Hairline figures** (`@lucasmarkes/hairline`). There is one per practice page (Plot, Relay, Branches) and two on About (Format, Hub). They stay still until the pointer arrives.
- **Icons.** Interface icons are [Phosphor](https://phosphoricons.com) (`@phosphor-icons/react/ssr`). Tool logos are real logo files in `public/assets/icons`.
- **Photographs.** They are licensed stand-ins from [Unsplash](https://unsplash.com) (Unsplash License: free for commercial use, no attribution required, credited in the footer anyway).
  - Each is stored as webp at 500, 960 and 1600 wide.
  - Swap in your own by replacing the files under the same names, or add a key to `lib/photos.ts`.
- **Arabic.** The Arabic copy was written alongside the English and published without a native-speaker review; have one read it.

### References (patterns only, nothing copied)

- [cta.gallery](https://www.cta.gallery/) for the calls to action.
- [navbar.gallery](https://www.navbar.gallery/) for the Services mega menu, which has one column per practice listing its three service pages.
- [supahero.io](https://supahero.io/) for the hero.

## Tooling

- **Design skills** in `.claude/skills`:
  - `design-taste-frontend` ([taste-skill](https://github.com/Leonxlnx/taste-skill)): adds a Stop hook that checks pages in headless Chrome.
  - `hallmark`
  - `unslop`: by Damir Sokolovsky, CC BY 4.0.
  - `refero-design`: MIT, with the Refero MCP server in `.mcp.json`, which needs Refero Pro.
  - `hairline-create` and `hairline-adopt`.
  - The [interfaces.dev](https://interfaces.dev/) pack (`better-*`, `interface-review`): MIT.
  - `astryx-project`: Astryx is installed for future app-style pages only and is not used by the marketing pages.
- **Motion audit.** `npm run motion-audit` runs [Animate UI](https://animate-ui.com)'s audit over the site's own motion files.

## Environment variables

| Name | Purpose |
| --- | --- |
| `CONTACT_WEBHOOK_URL` | Optional. A Zapier, Make, n8n or HubSpot webhook that receives contact form submissions as JSON, including `locale`. Without it, submissions are written to the Vercel runtime logs. |
| `NEXT_PUBLIC_SITE_URL` | Optional. The canonical site URL once a custom domain is live, e.g. `https://northvane.com`. |

## Deployment

The Vercel project `northvane` is connected to this repository. Every push to `main` deploys to production at
https://northvane-mocha.vercel.app, and other branches get their own preview URLs.
