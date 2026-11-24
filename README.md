# Nexova Hub — Creative Digital Agency & Google Sheets CMS

A high-craft, luminous studio website for **Nexova Hub** built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, **Lenis**, **Anime.js v4**, and a **Google Sheets-backed Admin CMS (`/admin`)**.

## Features

- **Luminous White + Royal Violet Design System**: All colors, shadows, radii, and motion tokens centralized in `src/styles/tokens.css`.
- **Self-Hosted Premium Typography**: Offline **Clash Display** and **Satoshi** `.woff2` fonts via `next/font/local`.
- **Animated Official Logo & Showreel**: Fast-start web loop (`public/media/nexova-logo-loop.mp4`) in Preloader & Hero Showcase + 1080p master in Showreel + Anime.js v4 vector mark in Navbar/Footer.
- **Google Sheets Database + Protected Admin Panel (`/admin`)**: Manage site settings, services, portfolio projects, process steps, packages, testimonials, and incoming contact form inquiries directly from `/admin` or Google Sheets.
- **SEO & Accessibility Ready**: Semantic HTML, WCAG AA contrast, `prefers-reduced-motion` support, Open Graph metadata, JSON-LD (`ProfessionalService`), `sitemap.xml`, and `robots.txt`.

## Local Development

```bash
npm install
npm run dev
```

- Public Website: `http://localhost:3000`
- Admin Panel: `http://localhost:3000/admin`

## Deploying to Vercel

1. Import this repository (`Shakhwat-93/nexovagnecy`) into [Vercel](https://vercel.com/new).
2. Add the following Environment Variables in **Vercel Project Settings → Environment Variables**:

| Variable | Description |
| :--- | :--- |
| `ADMIN_PASSWORD` | Password for `/admin` login |
| `ADMIN_SESSION_SECRET` | Random 32+ character secret for signing session cookies |
| `GOOGLE_SHEETS_ID` | `1ssC1FxiTMG-Osd7Jy0Uvia6uzmVA8ewy-oWI7cNyYOg` |
| `GOOGLE_APPS_SCRIPT_URL` | Deployed Web App URL from `scripts/google-apps-script/Code.gs` |
| `GOOGLE_APPS_SCRIPT_SECRET` | Matching secret token from `Code.gs` |
| `NEXT_PUBLIC_SITE_URL` | Your production domain (e.g. `https://nexova.vercel.app`) |

3. Click **Deploy** — Next.js App Router builds automatically with zero extra configuration.
