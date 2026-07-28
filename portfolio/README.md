# Mahesh Madar — Portfolio

A production-ready personal portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS,
and Framer Motion. All content is sourced directly from `Mahesh_Madar_Resume.pdf` and the LinkedIn
export — nothing is invented — and lives in one place: `src/data/profile.ts`.

## Design concept

The visual language borrows from Mahesh's own work — cloud dashboards, sensor readouts, and the
deepfake-verification platform — rather than a generic template:

- **Palette:** near-black void (`#080B10`) with two signal accents, amber (`#FFB454`, alerts/primary)
  and cyan (`#5CC8FF`, data/secondary), echoing an IoT sensor console.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (labels, stats, data — the
  "readout" voice used for the hero's live status strip, section eyebrows, and stat counters).
- **Signature element:** the hero behaves like a system status readout — a scanning line, a blinking
  "online" indicator, and a rotating title ticker — plus a reticle-style custom cursor that nods to
  the "verification/detection" theme of the deepfake project.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

No environment variables are required — the contact form uses a validated `mailto:` handoff, so
there is nothing to configure before running locally or deploying.

## Project structure

```
src/
  app/
    layout.tsx        Root layout: fonts, SEO metadata, JSON-LD structured data
    page.tsx           Assembles every section
    globals.css         Design tokens, glass/grid utilities, reduced-motion handling
    robots.ts / sitemap.ts
  components/
    sections/           hero, about, skills, experience, projects, education,
                         certifications (+ achievements), contact
    navbar.tsx, footer.tsx, loader.tsx, custom-cursor.tsx, scroll-widgets.tsx,
    command-palette.tsx, particle-field.tsx, theme-provider.tsx, reveal.tsx
  data/
    profile.ts          Single source of truth — all resume/LinkedIn content
public/
  Mahesh_Madar_Resume.pdf   Served for the Download Resume buttons
  manifest.webmanifest      PWA manifest
```

## Features implemented

- Animated hero with rotating role ticker, live stats, scanline, particle network background
- Glassmorphism cards, gradient text, grid backdrop, floating tech chips
- Scroll-triggered reveals and staggered animations throughout (Framer Motion)
- Sticky navbar with scroll-spy active state + mobile menu
- ⌘K / Ctrl+K command palette for quick navigation and actions
- Custom reticle cursor on desktop (auto-disabled on touch devices)
- Scroll progress bar + scroll-to-top button
- Dark/light theme toggle with `localStorage` persistence
- Skills and Projects sections with live search + category/tech filters
- Project detail modal with features, tech badges, and repo link
- Animated experience and education timelines
- Contact form with inline validation, success animation, and `mailto:` handoff, plus an embedded
  map and direct email/phone/social links
- SEO: metadata, Open Graph/Twitter cards, JSON-LD Person schema, `robots.ts`, `sitemap.ts`
- PWA manifest, reduced-motion support, keyboard-focus-visible styling, semantic landmarks

## Updating content

Edit `src/data/profile.ts` only — every section reads from it, so a single edit (e.g. a new
project or certification) propagates everywhere automatically.

To swap the resume file, replace `public/Mahesh_Madar_Resume.pdf` and keep the same filename, or
update `personal.resumeFile` in `profile.ts`.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables needed.
4. Click **Deploy** — it builds and deploys with zero additional configuration.

Or, via the CLI:

```bash
npm i -g vercel
vercel
```

## Notes

- `next/font/google` fetches Space Grotesk, Inter, and JetBrains Mono at build time, which requires
  outbound network access to `fonts.googleapis.com` (available on Vercel and any normal dev machine).
- The map embed and social links use the contact details already present in the source PDFs; no
  external API keys are required.
- Icons referenced in `manifest.webmanifest` (`icon-192.png`, `icon-512.png`) are placeholders —
  drop in real PNG icons at those paths for full PWA install-icon support.
