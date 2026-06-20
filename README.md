# Norma's Cafe — Premium Website Rebuild

Modern restaurant brand website for **Norma's Cafe**, a Dallas institution serving Texas comfort food since 1956.

Built from the comprehensive site audit and redesign strategy — Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Stack

- **Next.js 16** (App Router, static generation)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (scroll animations, reduced-motion support)
- **Radix UI** primitives (buttons via CVA)

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Homepage — hero, signatures, story, locations, catering, community, merch, reviews, newsletter |
| `/about` | Heritage & values |
| `/menu` | Breakfast + lunch/dinner tabs |
| `/locations` | All 7 locations + map |
| `/locations/[slug]` | Individual location pages (SSG) |
| `/catering` | HoneyCart link + inquiry form |
| `/gift-cards` | Per-location SpotOn eGift links |
| `/shop` | Merchandise hub |
| `/community` | Tip-A-Cop, Community Partner Award |
| `/events` | CFS Day, anniversary, charity events |
| `/press` | Awards & media |
| `/gallery` | Photo grid |
| `/careers` | Job application form |
| `/contact` | Contact form |
| `/rewards` | Norma's Table Club (newsletter) |
| `/faq` | FAQ with JSON-LD schema |

## External Integrations

- **Order Online:** SpotOn OLO (`order.online`)
- **Catering:** HoneyCart
- **Gift Cards:** SpotOn eGift (per location)
- **Merchandise:** moq1.com
- **Reviews:** Spillover reviews portal

## Project Structure

```
src/
├── app/              # Next.js routes
├── components/
│   ├── layout/       # Header, footer, mobile order bar
│   ├── sections/     # Homepage sections
│   ├── pages/        # Page-specific client components
│   ├── motion/       # Animation wrappers
│   ├── seo/          # JSON-LD schema
│   └── ui/           # Button, section heading, page hero
└── lib/
    ├── data/         # Menu, locations, site config, content
    └── utils.ts
```

## Next Steps

- [ ] Connect forms to backend (Resend, HubSpot, or Spillover API)
- [ ] Replace Unsplash placeholders with brand photography
- [ ] Add Sanity/Payload CMS for menu & events
- [ ] Integrate SpotOn ordering widget (embedded vs. redirect)
- [ ] Add GSAP ScrollTrigger for stat counters
- [ ] React Three Fiber Mile-High Pie showcase
- [ ] Instagram feed API
- [ ] 301 redirects from legacy Spillover URLs

## Build

```bash
npm run build
npm start
```
