# Northvane website

Marketing site for Northvane, which has three practices: Growth, AI & Automation, and Custom Software.
Built with Next.js (App Router) and TypeScript, and deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `lib/content.ts`: all practice copy, offers, FAQs and industries (edit this file to change text)
- `app/`: pages (`/`, `/growth`, `/ai-automation`, `/software`, `/about`, `/privacy`), plus the sitemap and robots files; `/contact` redirects to the audit form on the home page
- `app/api/contact/route.ts`: the audit form endpoint (accepts form data or JSON)
- `components/Kit.tsx`: the nav, the closing footer and the phone action bar shared by every page
- `components/ContactForm.tsx`, `components/PracticePage.tsx`: the audit form and the practice page template
- `public/assets/`: the design system from the taste-skill kit (`system.css`, `system.js`, motion, layout, the picture-develops moment), the tool logos and the photographs

- Hairline (`@lucasmarkes/hairline`): animated isometric line figures that answer the pointer, themed to Cobalt by the `.nv-figure` rule in `app/layout.tsx`. Each practice page has one in its process section (Plot on Growth, Relay on AI & Automation, Branches on Custom software), and from 640px up the About page's two sections have one each (Format, Hub). They stay still until the pointer arrives. Its two skills, `hairline-create` and `hairline-adopt`, draw new figures.
- Design skills in `.claude/skills`: `design-taste-frontend` (taste-skill, which built the site), `hallmark`, `unslop`, `astryx-project`, `hairline-create` and `hairline-adopt`. unslop is by Damir Sokolovsky ([heydamir/unslop](https://github.com/heydamir/unslop)), licensed CC BY 4.0 (`.claude/skills/unslop/LICENSE`).
- Astryx (`@astryxdesign/core`, Meta's React design system): installed as tooling for future app-style pages such as a client portal or dashboards; not used by the marketing pages. Its agent guidance is the `astryx-project` skill (`.claude/skills`, `.agents/skills`, kept by `astryx.config.mjs`); run `npm run astryx -- --help`. `CLAUDE.md` says which design system covers which pages.

The design was dealt by the taste-skill: Host Grotesk on the Cobalt palette, a product hero (its visual the sample audit summary, below the headline), a centred nav, a dark closing footer and one moment (the notebook photograph develops as it comes on screen). Every photograph is a licensed stand-in from Wikimedia Commons until your own are shot.

- Interface skills from [interfaces.dev](https://interfaces.dev/) (Jakub Krehel's design-engineering magazine): its free skill pack [jakubkrehel/skills](https://github.com/jakubkrehel/skills), MIT (`.claude/skills/better-interface/LICENSE`), installed with `npx skills add jakubkrehel/skills`. `better-interface` reviews a screen across accessibility, layout, writing, type, colour, UI and motion; `interface-review` (user-invoked: `/interface-review`) reviews a change; the `better-*` skills hold each domain's rules. The magazine itself is paid and not part of the project.
- Home hero: laid out after [supahero.io](https://supahero.io/) (a gallery of SaaS hero sections, now part of screensdesign; screenshots only, nothing to install or copy). Its most common pattern: a large left-aligned headline, one short grey line and two buttons, with the product view wide below, running off the first screen. Here that view is a built sample of the audit summary (the deliverable after the free call), not a photograph; its three changes are labelled as a sample and carry no figures.
- Motion added with it: the sample card's three changes and its first step write in on load, about 120ms apart (CSS), and rows, questions and tool tiles below the first screen fade and rise 8px as their section comes into view, once, staggered (`public/assets/nv-reveal.js`). Both stop under reduced motion; without scripting nothing is hidden.
- Icons: [Phosphor](https://phosphoricons.com) (`@phosphor-icons/react`, MIT; its site is [phosphor-icons/homepage](https://github.com/phosphor-icons/homepage)) is the one UI icon set. Import from `@phosphor-icons/react/ssr` in server components. The nav uses `CaretDown`, and the phone menu button uses `List`, switching to `X` while the menu is open. The kit's animated button arrow (`Arrow` in `components/Kit.tsx`) and the real tool logos in `public/assets/icons` stay as they are.
- Design research: [Refero](https://refero.design/) (a library of real product screens and flows). Its skill, `refero-design` ([referodesign/refero_skill](https://github.com/referodesign/refero_skill), MIT, `.claude/skills/refero-design/LICENSE`), is installed with `npx skills add https://github.com/referodesign/refero_skill`. `.mcp.json` adds the Refero MCP server (`https://api.refero.design/mcp`). It needs a Refero Pro subscription: Claude Code asks to enable the server, and the first call opens a browser to sign in. Without Pro, the skill's craft rules still apply and its research steps are skipped.
- Navigation reference: [navbar.gallery](https://www.navbar.gallery/) (526 navbars from live sites; screenshots only, nothing to install or copy). The Services mega menu follows its most common pattern: one column per practice (its name, its first step, its services as links to the practice page) and a feature panel for the free audit call. On phones the columns stack in the menu sheet and the panel gives way to the sheet's own action.
- Motion audit: `npm run motion-audit` runs the audit from [Animate UI](https://animate-ui.com)'s CLI (`@animate-ui/cli`, MIT with the Commons Clause, run through npx, not installed). It lists everything that moves in `app`, `components` and the kit CSS: loops, long durations, hover scale, hover that would stick on touch screens, and which files have a reduced-motion path. These are facts to weigh, not failures. Its `animate` command needs a shadcn/ui project, so it does not apply here. The dealt picture-develops moment's long, one-time durations are deliberate, and the `.ly-spot`, `.ly-play` and `.card__link` flags are kit parts no page uses.
- CTA reference: [cta.gallery](https://www.cta.gallery/) (a curated gallery of call-to-action designs, no code or licence to reuse) is the reference for the site's calls to action. Its patterns in use here: a verb-first label naming what the buyer gets ("Book a free audit"), a headline above one short action, and a risk-reducer line beside the button and under the form button, built only from facts the page already states (free, 30 minutes, a written summary, a reply within one business day). No invented proof numbers.

## Environment variables

| Name | Purpose |
| --- | --- |
| `CONTACT_WEBHOOK_URL` | Optional. A Zapier, Make, n8n or HubSpot webhook that receives contact form submissions as JSON. Without it, submissions are written to the Vercel runtime logs. |
| `NEXT_PUBLIC_SITE_URL` | Optional. The canonical site URL once a custom domain is live, e.g. `https://northvane.com`. |

## Claude Code skill

`.claude/skills/design-taste-frontend` is the third-party [taste-skill](https://github.com/Leonxlnx/taste-skill), installed with `npx skills add Leonxlnx/taste-skill`.
It adds design guidance and a Stop hook that checks pages in headless Chrome.

## Deployment

The Vercel project `northvane` is connected to this repository. Every push to `main` deploys to production at https://northvane-mocha.vercel.app, and other branches get their own preview URLs.
