# Northvane website

**What the site sells.** Northvane is one growth partner with one promise: "We fill your calendar with qualified buyers".
Outreach (`/growth`) leads, and Automation and Software support it. Every page has to make that order obvious, so keep new copy inside this frame.

**Content.** All copy lives in `lib/i18n/en.ts` and `lib/i18n/ar.ts`, typed by `lib/i18n/types.ts`. Change both languages together.
- The voice is a plain founder voice: short sentences, no hype words, no exclamation marks.
- Run the kit's copy-lint after copy changes.
- Never invent a number, testimonial, client logo or case study. Proof goes only in `lib/proof.ts`, and only when the owner gives it. Its slots render nothing while empty, and `/case-studies` returns a 404 until it has a study.
- The founder and team stay anonymous until the owner fills `founder` and `team` in `lib/proof.ts`.

**Pages are shared between languages.**
- `components/pages/*` take `t: Dict`.
- Routes live under `app/(en)/...` and `app/(ar)/ar/...`, with one root layout each, both rendering `components/RootShell.tsx`.
- A new page needs both route files, an entry in `allPaths` (`lib/site.ts`), metadata through `pageMeta` (`lib/meta.ts`), and an `alt` path for the language switch.
- Build links with `path()`, `practicePath()`, `servicePath()` and `ctaHref()` from `lib/site.ts`, never as hard-coded strings.
- The one main action is "Book a free audit call". It points at `CAL_LINK` once it is set, and at `/contact` until then.

**Arabic (RTL).**
- Use logical CSS properties (`margin-inline-start`, `inset-inline-end`).
- Arrows in Arabic use `Arrow rtl`, which is drawn pointing left.
- Emails and URLs get `dir="ltr"`.

**Design system.**
- **Marketing pages** use the taste-skill kit in `public/assets`, through `components/Kit.tsx`. The site's own CSS is `public/assets/site.css`, and the palette `<style>` sits in `RootShell.tsx`.
  - The look is dark premium: `data-tone="dark"`, ground #0b0d12, surface #151922, ink #eef1f6, muted #a3abbb, accent #8b97ff, button #4a62ff with white text.
  - Type is Geist and Geist Mono, with IBM Plex Sans Arabic for `lang="ar"`.
  - Keep these pages on the kit.
- **Deliberate departure from the kit.** Sections take their content's height (`height:auto !important; min-height:0 !important` at the top of `site.css`), not one section per screen. The layout checker's screen-height and neighbour findings are expected because of this.
- **Photographs** are licensed Unsplash stand-ins listed in `lib/photos.ts`, with alt text in both languages, served as webp at 500, 960 and 1600 wide from `public/assets/photos/{key}-{w}.webp`. Use `<Photo k=... />`, never a remote URL.
- **Hairline figures** (`@lucasmarkes/hairline/react`): one per practice page in its process section, and Format and Hub on About.
  - They stay still until the pointer arrives (no `play`) and are styled by `.nv-figure`.
  - `.nv-figure--wide` shows only from 640px up.
- **New app-style pages** (a client portal, dashboards) use Astryx (`@astryxdesign/core`, the `astryx-project` skill).
  - Load Astryx's CSS only in that part's own layout, never in `RootShell`.
  - Theme it to the dark palette above.

**Hero.** The home hero follows [supahero.io](https://supahero.io/)'s common pattern (reference only, nothing copied). It is a large left headline, a lead line whose middle phrase rotates, and the two actions. Below it sits the live flow figure (`figure.nv-flow`), labelled "Example".
- `public/assets/nv-hero.js` rotates the phrase every 2.8s and steps the flow every 1.4s. It sets `html.nv-flow-live` and does nothing under reduced motion, `data-motion="off"` or headless screenshots, so the still state shows every step done.
- An `sr-only` line gives screen readers every phrase.
- Below the hero, `public/assets/nv-reveal.js` lifts rows, cards and questions 8px into view once. It is the only thing that hides them, so content shows without scripting.

**Calls to action** follow [cta.gallery](https://www.cta.gallery/) patterns: one verb-first action, a headline above it, and a risk-reducer line beside it made only of stated facts.

**Navigation** follows [navbar.gallery](https://www.navbar.gallery/). The Services mega menu in `components/Kit.tsx` has one column per practice listing its services from the dictionary, so a new service appears there by itself. The language switch sits in the bar and in the phone sheet.

**Icons.**
- UI icons come from Phosphor (`@phosphor-icons/react`, `/ssr` in server components). Use Regular weight, `currentColor`, and `aria-hidden` beside a text label.
- Never mix in another UI icon set.
- Tool and product logos stay real logo files (`public/assets/icons`), and the kit's animated `Arrow` stays.

**Checks.**
- After a motion change, run `npm run motion-audit`. Hover that moves goes under `@media (hover: hover)`.
- Review interface changes with `/interface-review` (for a change) or `better-interface` (for a screen), beside the kit's own checks.
- Design research uses `refero-design` with the Refero MCP server. Take patterns only, never copy.

**Committing.** Before committing, run `git checkout -- .taste-skill/gate.json` (the gate rewrites it on every check).
