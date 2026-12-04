import Script from "next/script";
import type { Locale } from "@/lib/i18n/types";

/* Design system: tasteskill (.claude/skills/design-taste-frontend), its kit copied to public/assets.
   type service · site-kind other · look: dark premium (the owner's choice), Cobalt kept as the accent
   type: Geist (Latin), IBM Plex Sans Arabic (Arabic) · buttons solid · mark: the client's N
   hero: product (headline first, the live flow below, after supahero.io) · moment: picture-develops (#how) */

const palette = `:root {
  --p-bg: #0b0d12; --p-surface: #151922; --p-ink: #eef1f6; --p-muted: #a3abbb; --p-shade: #000000; --p-error: #ff6b5e;
  --p-accent: #8b97ff; --p-accent-ink: #0b0d12; --p-action: #4a62ff; --p-action-ink: #ffffff;
  --p-inv-bg: #06070a; --p-inv-surface: #10131a; --p-inv-ink: #eef1f6; --p-inv-muted: #a3abbb;
  --p-inv-accent: #8b97ff; --p-inv-accent-ink: #0b0d12; --p-inv-action: #4a62ff; --p-inv-action-ink: #ffffff;
  --nv-glow: #2f4bff;
  --font-display: "Geist", system-ui, sans-serif;
  --font-text: "Geist", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
  --display-weight: 600;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  color-scheme: dark;
}
html[lang="ar"] {
  --font-display: "IBM Plex Sans Arabic", "Geist", system-ui, sans-serif;
  --font-text: "IBM Plex Sans Arabic", "Geist", system-ui, sans-serif;
  --display-tracking: 0; --display-tracking-xl: 0;
}`;

const fonts =
  "https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap";

export default function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-type="service"
      data-radius="soft"
      data-buttons="solid"
      data-motion=""
      data-tone="dark"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={fonts} rel="stylesheet" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/moments/picture-develops/moment.css" />
        <link rel="stylesheet" href="/assets/site.css" />
        <style dangerouslySetInnerHTML={{ __html: palette }} />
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
        <Script type="module" src="/assets/nv-reveal.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/nv-hero.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
