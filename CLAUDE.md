# Northvane website

Two design systems live in this project. Pick by what the page is:

- **Marketing pages** (home, practice pages, about, privacy): the taste-skill kit in `public/assets`, through
  `components/Kit.tsx` and the `design-taste-frontend` skill. Keep these on the kit; do not move them to Astryx.
- **Hairline figures** (`@lucasmarkes/hairline/react`): one per practice page, in its process section, and the two About
  sections (Format, Hub). Still until the pointer arrives (no `play`). Styled by `.nv-figure`; `.nv-figure--wide` shows
  only from 640px up. The plate takes the section's own ground (`var(--bg)`). Not in pricing or questions (unslop pass).
- **New app-style pages** (a client portal, dashboards, admin or reporting screens): Astryx
  (`@astryxdesign/core`, the `astryx-project` skill, `npx astryx ...`). Load Astryx's `reset.css` and `astryx.css`
  only in that part's own layout (for example `app/portal/layout.tsx`), never in `app/layout.tsx`, and theme it
  to the Cobalt palette (cobalt #2f4bff, graphite #14171c, stone #e9e6e1, white).

Calls to action follow [cta.gallery](https://www.cta.gallery/) patterns (reference only, nothing copied): one verb-first
main action (`MAIN_ACTION`, "Book a free audit") on every page, a headline above it, and a short risk-reducer line beside it
(`.nv-cta` in the closing band, the hint under the form button) made only of stated facts; never an invented number.

The home hero follows [supahero.io](https://supahero.io/)'s most common pattern (reference only, nothing copied): a large
left-aligned headline (weight 600, two lines), one short grey line and the two actions, then the product view wide below
(`.nv-hero` on the kit's `hero--product`). That view is a built sample audit summary (`.nv-doc` in `app/layout.tsx`),
labelled as a sample; keep its examples free of figures. Its three changes and first step write in on load, about 120ms
apart (CSS only); rows, questions and tool tiles below the first screen rise 8px into view once (`public/assets/nv-reveal.js`,
which alone hides them, so content shows without scripting). Both stop under reduced motion and `data-motion="off"`. Review interface changes with the interfaces.dev skills: `/interface-review` for a change,
`better-interface` for a screen; they sit beside the kit's own checks (layout check.mjs, copy-lint), not in place of them.

UI icons come from Phosphor (`@phosphor-icons/react`, `/ssr` in server components), Regular weight unless a control needs
Bold at 12px, `currentColor`, `aria-hidden` beside a text label. Never mix in another UI icon set. Tool and product logos
stay real logo files (`public/assets/icons`), and the kit's animated `Arrow` stays.

Design research for new sections or app screens: the `refero-design` skill with the Refero MCP server (`.mcp.json`, needs
the owner's Refero Pro sign-in). Study references for patterns only; never copy another product's screens, copy or brand.
The house rules above (the kit, the Cobalt palette, Phosphor icons) still decide the build.

Navigation follows [navbar.gallery](https://www.navbar.gallery/) patterns (reference only): the Services mega menu in
`components/Kit.tsx` lists every practice's services from `lib/content.ts`, so a new service appears there by itself.
Keyboard focus opens it at once; the menu button and the phone sheet's caret are Phosphor icons (`data-own-icons`
stops system.js from drawing its own).

After a motion change, run `npm run motion-audit` (Animate UI's audit). Hover that moves goes under `@media (hover: hover)`;
keyboard focus keeps its own unguarded rule. Do not run `animate-ui animate`: it needs shadcn/ui, which this site does not use.
