# Hitesh Sai B — AI/ML Engineer Portfolio

Personal engineering portfolio for **Hitesh Sai B**, B.Tech Computer Science and Engineering (AI/ML) student at VIT Bhopal University (graduating 2027).

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4 (`Sora` + `JetBrains Mono` via `next/font/google`)
- **Animations**: Framer Motion (`prefers-reduced-motion` aware)
- **Icons**: Lucide React
- **Deployment**: Vercel

## Key Features & Routes

- **`/`** — Hero with floating terminal config card, stacked project case studies, 4-column engineering capabilities, About section, Experience & Credentials, and Contact section.
- **`/projects/[slug]`** — Statically generated, Suspense-streamed case-study pages for:
  - `policy-aware-sql-auditor` — Policy-Aware SQL Auditor
  - `smartpark` — SmartPark
  - `snakeai` — SnakeAI
  - `knee-osteoarthritis-classification` — Knee Osteoarthritis Classification
  - `sentinelops-ai` — SentinelOps-AI
- **`/resume`** — Printable, ATS-friendly resume view with print-to-PDF support.
- **`/opengraph-image`**, **`/robots.txt`**, **`/sitemap.xml`** — Dynamic OpenGraph social preview image, robots directives, dynamic sitemap, and JSON-LD `Person` schema for technical SEO.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Commands

```bash
npm run lint
npm run build
```

## Deployment (Vercel)

1. Push this repository to GitHub and import it in [Vercel](https://vercel.com).
2. Add the environment variable:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-production-domain.vercel.app
   ```
3. Deploy, then submit `https://your-production-domain.vercel.app/sitemap.xml` in Google Search Console for indexing.
