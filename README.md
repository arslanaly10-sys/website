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
- `app/`: pages (`/`, `/growth`, `/ai-automation`, `/software`, `/about`, `/contact`), plus the sitemap and robots files
- `app/api/contact/route.ts`: the contact form endpoint
- `components/`: header, footer, the hero console illustration, the contact form and shared blocks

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
