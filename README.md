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

- Hairline (`@lucasmarkes/hairline`): animated isometric line figures that answer the pointer, themed to Cobalt by the `.nv-figure` rule in `app/layout.tsx`. Each practice page has one in its process section (Plot on Growth, Relay on AI & Automation, Branches on Custom software), and from 640px up its pricing (Drawer) and questions (Query) sections have one too, as do the About page's two sections (Format, Hub). Its two skills, `hairline-create` and `hairline-adopt`, draw new figures.
- Design skills in `.claude/skills`: `design-taste-frontend` (taste-skill, which built the site), `hallmark`, `unslop`, `astryx-project`, `hairline-create` and `hairline-adopt`. unslop is by Damir Sokolovsky ([heydamir/unslop](https://github.com/heydamir/unslop)), licensed CC BY 4.0 (`.claude/skills/unslop/LICENSE`).
- Astryx (`@astryxdesign/core`, Meta's React design system): installed as tooling for future app-style pages such as a client portal or dashboards; not used by the marketing pages. Its agent guidance is the `astryx-project` skill (`.claude/skills`, `.agents/skills`, kept by `astryx.config.mjs`); run `npm run astryx -- --help`. `CLAUDE.md` says which design system covers which pages.

The design was dealt by the taste-skill: Host Grotesk on the Cobalt palette, a split hero, a centred nav, a dark closing footer and one moment (the notebook photograph develops as it comes on screen). Every photograph is a licensed stand-in from Wikimedia Commons until your own are shot.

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
