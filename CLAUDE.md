# Northvane website

Two design systems live in this project. Pick by what the page is:

- **Marketing pages** (home, practice pages, about, privacy): the taste-skill kit in `public/assets`, through
  `components/Kit.tsx` and the `design-taste-frontend` skill. Keep these on the kit; do not move them to Astryx.
- **Hairline figures** (`@lucasmarkes/hairline/react`) sit on the practice pages only, one per page, styled by `.nv-figure`.
  Set `--hairline-plate` to the ground the figure sits on.
- **New app-style pages** (a client portal, dashboards, admin or reporting screens): Astryx
  (`@astryxdesign/core`, the `astryx-project` skill, `npx astryx ...`). Load Astryx's `reset.css` and `astryx.css`
  only in that part's own layout (for example `app/portal/layout.tsx`), never in `app/layout.tsx`, and theme it
  to the Cobalt palette (cobalt #2f4bff, graphite #14171c, stone #e9e6e1, white).
