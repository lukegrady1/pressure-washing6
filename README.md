# Knockout Pro Wash

A boxing-themed (“knockout clean”) marketing website template for an exterior
cleaning / pressure-washing business, built with **Next.js (App Router) +
TypeScript + Tailwind CSS v4**.

![Knockout Pro Wash homepage hero](public/hero-preview.png)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

Other scripts:

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # ESLint
```

## Tech stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript** throughout — no `any`
- **Tailwind CSS v4** — brand tokens defined via `@theme` in `src/app/globals.css`
- **next/font** — Bebas Neue (display) + Poppins (body)

## Project structure

```
src/
  app/                  routes: / (home), /services, /about,
                        /service-areas, /reviews, /faqs, /contact
  components/           typed section + UI components
  lib/content.ts        all site copy & data (single source of truth)
public/images/          branded SVG placeholder imagery
```

## Customizing

- **Business details, services, reviews, FAQs, packages, service areas** all live
  in `src/lib/content.ts` — edit there to rebrand for a real client.
- **Colors, fonts, radii** are defined in the `@theme` block of
  `src/app/globals.css`.
- Replace the SVG placeholders in `public/images/` with real photography.
- The estimate form (`src/components/EstimateForm.tsx`) has no backend wired up;
  see the `// TODO` to connect a form service or API route.

## Deploy

Deploys cleanly to [Vercel](https://vercel.com/new) or any Node host. See the
[Next.js deployment docs](https://nextjs.org/docs/app/building-your-application/deploying).
