# DESIGN.md — "Knockout" Pressure-Washing Site

**Purpose:** This is a build spec for Claude. Follow it to produce a marketing website that matches the look, feel, and structure of the Stallone's Pro Wash reference site (a boxing / championship–themed home-exterior cleaning company). Reproduce the *style system* exactly; swap in the client's own business name, copy, and photos. Do **not** copy the original's logo, text, or images verbatim — recreate equivalents.

**Stack:** Build with **Next.js (App Router) + TypeScript + Tailwind CSS** (see §1 for project structure).

The whole visual identity rests on one idea: **a boxing champion who delivers a "knockout" clean.** Every design choice (tall condensed type, deep teal + punchy red-orange, "scorecard / knockout / champ" language, before-after sliders) reinforces that theme. Keep that throughline in everything.

---

## 1. Tech stack & ground rules

**Stack: Next.js (App Router) + TypeScript + Tailwind CSS.** Scaffold with `npx create-next-app@latest --typescript --tailwind --app --eslint`.

- **Project structure:**
  - `app/page.tsx` — homepage, composed of section components.
  - `app/layout.tsx` — root layout: fonts, metadata, global header/footer.
  - `app/globals.css` — Tailwind directives + a few CSS variables/utilities.
  - `components/` — one file per section + reusable UI (`Button.tsx`, `ServiceCard.tsx`, `BeforeAfterSlider.tsx`, `BadgeMarquee.tsx`, `Header.tsx`, `Footer.tsx`, etc.). Each is a typed React component with a `Props` interface.
  - `lib/content.ts` — site copy/data (services, reviews, steps, service areas) as typed constants so content is easy to edit in one place.
  - `public/` — images and SVGs.
- **TypeScript everywhere.** No `any`. Define `interface` types for every component's props and for the content data shapes in `lib/content.ts`.
- **Styling is Tailwind utility classes**, driven by a custom theme in `tailwind.config.ts` (see §2). Avoid hand-written CSS except for keyframes (marquee), the before/after clip logic, and anything truly dynamic. Group repeated utility patterns with `@apply` in `globals.css` or small components rather than copy-pasting long class strings.
- **Server vs client components:** keep section components as Server Components by default. Add `"use client"` only where interactivity is needed — `Header` (mobile menu + scroll state), `BeforeAfterSlider` (drag), `BadgeMarquee` (pause-on-hover is CSS, so it can stay server), and any scroll-reveal wrapper.
- **Fonts via `next/font/google`** (Bebas Neue + Poppins) — see §3. This handles `display: swap` and self-hosting automatically; do not use `<link>` tags.
- **Images via `next/image`** for automatic lazy-loading, responsive `sizes`, and `webp`. Always set `alt`.
- **Mobile-first, fully responsive.** Use Tailwind breakpoints `md:` (768px) and `lg:` (1024px). The hero, card grids, and before/after sliders must all reflow cleanly on phones.
- **Smooth-scroll** for in-page anchor links (`scroll-smooth` on `<html>`). Sticky header.
- **Accessibility:** semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), alt text on every image, visible focus states (`focus-visible:` rings), color-contrast AA. Buttons and sliders must be keyboard-operable.
- **Performance:** `next/image` for all imagery, lazy-load below the fold, prefer `webp`. Keep client JS minimal.
- Deliver clean, typed, commented code.

---

## 2. Brand color system

Define these in `tailwind.config.ts` under `theme.extend` so they're available as utility classes (`bg-teal-700`, `text-teal-700`, `bg-red-500`, etc.). These are the exact values pulled from the reference.

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        teal: {
          900: "#01333b", // darkest teal — logo marks, deep backgrounds
          700: "#1a4c54", // PRIMARY brand color — body text, buttons, dark sections
          100: "#c5d1c9", // pale sage — soft backgrounds, dividers
        },
        brand: {
          red:   "#e0533d", // PRIMARY accent — highlights, eyebrows, slider handle
          red2:  "#ed4531", // hotter red — icons, hover states
          brick: "#cf5c45", // muted brick — secondary accent
        },
        paper: "#f4f4f4", // off-white page / card background
        muted: "#69727d", // muted body copy on light bg
        ink:   "#33373d", // near-black for fine print
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"], // Bebas Neue
        body: ["var(--font-poppins)", "sans-serif"],  // Poppins
      },
      borderRadius: {
        pill: "100px",
        card: "16px",
      },
      maxWidth: { site: "1200px" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: { marquee: "marquee 30s linear infinite" },
    },
  },
  plugins: [],
};
export default config;
```

The `--font-bebas` / `--font-poppins` CSS variables are produced by `next/font` in `layout.tsx` (see §3). Default body text color is set globally in `globals.css` (`body { @apply text-teal-700 bg-white font-body; }`).

**Usage rules**
- Default page background is white; long-form body text is **teal-700 (`#1a4c54`)**, *not* black. This is what gives the site its calm, premium feel.
- "Hero" and emphasis sections use a **dark teal background** (`--teal-700` or `--teal-900`) with white text.
- Red-orange is the **accent only** — eyebrow labels, the before/after slider handle, icon fills, small underlines, hover. Never large fields of red.
- Pale sage (`--teal-100`) is for gentle alternating section backgrounds so white sections don't run together.

---

## 3. Typography

Load from Google Fonts. Three families, each with a strict job:

| Role | Font | Notes |
|---|---|---|
| **Display / headings** | **Bebas Neue** | Tall, condensed, all-caps athletic feel. Used for H1–H3, buttons, big stats, eyebrows. THIS font carries the brand. |
| **Body / UI** | **Poppins** | Geometric sans. Paragraphs, nav, labels, captions. Weights 300–700. |
| **Long-form fallback** | **Noto Sans** / Open Sans | Optional, for dense paragraph blocks (reviews, FAQ). Poppins is fine if you'd rather use two fonts only. |

Load with `next/font/google` in `app/layout.tsx` and expose them as CSS variables that the Tailwind theme references:

```ts
// app/layout.tsx
import { Bebas_Neue, Poppins } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" });
const poppins = Poppins({ weight: ["300","400","500","600","700"], subsets: ["latin"], variable: "--font-poppins", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebas.variable} ${poppins.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
```

Then use `font-display` (Bebas) and `font-body` (Poppins) utilities from the theme. Apply `font-body` as the body default in `globals.css`.

**Type scale (desktop)** — Bebas Neue is naturally condensed, so headings can be *huge*:

| Element | Font | Size | Weight | Line-height | Transform | Color |
|---|---|---|---|---|---|---|
| H1 (hero) | Bebas Neue | `clamp(48px, 7vw, 65px)` | 500 | 1.14 | none | white on teal |
| H2 (section super-headline) | Bebas Neue | `clamp(44px, 9vw, 97px)` | 500 | 1.0 | none | white or teal-700 |
| H3 (card titles) | Bebas Neue | `clamp(24px, 3vw, 34px)` | 500 | 1.1 | none | teal-700 |
| Eyebrow / kicker | Poppins | 14px | 600 | 1 | UPPERCASE, letter-spacing .12em | red-500 |
| Body | Poppins | 16–18px | 400 | 1.65 | none | teal-700 / gray-500 |
| Button label | Bebas Neue | 18px | 700 | 1 | none | white |
| Fine print / footer | Poppins | 13px | 400 | 1.5 | none | gray-500 |

Note: Bebas Neue has only one weight; the "500/700" above is nominal — it renders the same. Pair it with letter-spacing `0.01em` on large headings so it doesn't feel cramped.

In Tailwind these map to arbitrary-value utilities, e.g. hero H1: `font-display text-white text-[clamp(48px,7vw,65px)] leading-[1.14] tracking-[0.01em]`; eyebrow: `font-body font-semibold text-[14px] uppercase tracking-[0.12em] text-brand-red`.

**Signature heading treatment:** In big H2s, color ONE key word in `brand-red` while the rest stays white/teal — e.g. "Jacksonville Has a **Champion** Exterior Cleaner." Wrap the punch word in `<span className="text-brand-red">`.

---

## 4. Core components

### 4.1 Buttons — `components/Button.tsx`
Primary CTA is a **pill**. Build a typed component with `variant` and `href` props:
```tsx
type ButtonProps = {
  href: string;
  variant?: "primary" | "accent" | "ghost";
  children: React.ReactNode;
};

const base =
  "inline-flex items-center gap-2 font-display font-bold text-[18px] tracking-[0.02em] " +
  "px-5 py-3 rounded-pill transition-transform transition-colors duration-150 " +
  "hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red";

const variants = {
  primary: "bg-teal-700 text-paper hover:bg-teal-900",
  accent:  "bg-brand-red text-paper hover:bg-brand-red2",
  ghost:   "bg-transparent text-teal-700 ring-2 ring-inset ring-teal-700",
};

export default function Button({ href, variant = "primary", children }: ButtonProps) {
  return <a href={href} className={`${base} ${variants[variant]}`}>{children}</a>;
}
```
Most CTAs read **"Get your free estimate"** and link to the contact section. A small circular arrow icon inside the pill (right side) is a nice touch.

### 4.2 Service cards — `components/ServiceCard.tsx`
Image-topped cards with rounded corners. On hover (desktop) the card lifts and reveals a short description; on mobile the description shows by default. Typed props, `next/image` for the photo:
```tsx
type ServiceCardProps = { title: string; blurb: string; href: string; img: string; alt: string };
```
Wrapper classes: `group rounded-card overflow-hidden bg-white shadow-[0_6px_24px_rgba(1,51,59,0.08)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_14px_40px_rgba(1,51,59,0.16)]`. Image: `next/image` with `className="w-full aspect-[3/2] object-cover"`. Reveal the blurb on `md:` with `max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all`, but keep it visible by default below `md`.

### 4.3 Before / After slider ★ (signature element) — `components/BeforeAfterSlider.tsx`
Mark `"use client"`. A draggable image comparison slider appears at least twice (results, service area). Two stacked images, a vertical divider with a round grab-handle in **brand-red**, drag left/right to wipe between "before" (dirty) and "after" (clean).

Implementation: `useState<number>` for the divider percentage; two `next/image` layers absolutely positioned; clip the top image with inline `style={{ clipPath: \`inset(0 ${100 - pos}% 0 0)\` }}`; a handle `<button>` updates `pos` on pointer move (`onPointerDown/Move/Up`) and on `ArrowLeft`/`ArrowRight` keydown for accessibility. Default `pos = 50`. Label the two sides "BEFORE" / "AFTER" in small `font-display` tags. Keep all drag math typed (`number`), no `any`.

### 4.4 Scrolling badge marquee
A horizontal auto-scrolling strip of trust badges in two lines, repeated seamlessly (CSS `@keyframes` translateX, duplicated content for the loop). Badge phrases: **5.0 Star Reviews · Warranty Backed · Family Owned · Pro-Grade Products · Fast Written Quotes · Licensed & Insured.** Separate items with a small star or diamond glyph. Pause on hover.

### 4.5 Stat / icon blocks
Round icon (or single big letter) above a short bold title and one-line description. Used for the values section and the process steps.

---

## 5. Page structure (sections, in order)

Build the homepage (`app/page.tsx`) by composing one component per section from `components/`. Each section is a full-width `<section>` with an inner container capped at `max-w-site mx-auto px-6`, with generous vertical padding (`py-[clamp(64px,10vw,120px)]`). Pull all copy/data from `lib/content.ts` so nothing is hard-coded inside JSX.

### 5.1 Sticky header / nav
- Left: logo (use a simple wordmark in Bebas Neue + a small boxing-glove or shield mark if you generate one).
- Center/right: nav — **Services & Packages** (dropdown: Pressure Washing, House Washing, Paver Sealing, Packages), **About**, **Service Areas** (dropdown of cities), **FAQs**.
- Far right: a phone number (click-to-call `tel:` link) and a pill **"Get your free estimate"** button.
- Mobile: hamburger → full-screen overlay menu, teal background, white Bebas Neue links, phone CTA pinned at bottom.
- Header is transparent over the hero, then gains a solid white background + subtle shadow on scroll.

### 5.2 Hero
- **Dark teal full-bleed background** (`--teal-900`) — ideally a darkened photo of a clean home exterior or a subtle texture, with a teal overlay so white text pops.
- Centered logo mark, then **H1 "Want Knockout Results?"** style headline, a script/secondary line ("Choose a champ."), a one-line trust note ("Over 250 Five-Star Reviews on Google"), and the primary pill CTA.
- Optional: faint boxing-ring rope or scoreboard motif as a graphic accent. Keep it tasteful, not literal.

### 5.3 Services teaser (3 quick tiles)
Three icon tiles right under the hero — **Pressure Washing / Paver Sealing / House Washing** — each with a simple line icon and the service name. Acts as a fast jump menu.

### 5.4 Badge marquee
The scrolling trust strip from §4.4, on a pale sage or white band.

### 5.5 "Everything Outside Your Home — Handled"
- Big H2 + a one-paragraph positioning statement ("[Client] is [city]'s premier family-owned exterior cleaning specialist — the company that treats your home like their own.").
- Below it, a **grid of service cards** (§4.2): Pressure Washing, House Washing, Paver Sealing, Commercial Services. 2-up on tablet, 4-up… no — use 2×2 or a 3-up + feature layout. Each card: photo, title, 1–2 sentence description, link to that service.

### 5.6 Mid-page CTA band
Full-width **teal band** with a "call or text" graphic/number on the left and a pill CTA on the right. High contrast, white text.

### 5.7 Results — before/after
"The Scorecard" styled header graphic, then one or two **before/after sliders** (§4.3) showing dramatic cleaning results.

### 5.8 Reviews
- "Our Reviews" eyebrow + 3 testimonial cards in a row (carousel on mobile).
- Each: a 5-star graphic, the quote (Poppins, italic optional), reviewer **name** (Bebas Neue or Poppins-600), and a small role line ("[City] Resident").
- Use real-sounding but fictional names if the client has none yet; leave clearly-marked placeholders.

### 5.9 Family-owned / brand story
- Eyebrow, big H2 ("Family Owned — Champ Treatment, Every Time"), a warm paragraph about the founder teaching the next generation hard work and treating people right.
- A real photo slot for the family/team. A circular "Family Owned • Family Operated • Family Values" radial badge graphic as an accent.

### 5.10 "The Champ Difference" — values (C.H.A.M.P. acronym)
Five icon/letter blocks (§4.5) spelling **CHAMP**:
- **C — Customers First:** Your satisfaction drives every decision.
- **H — Honest Reliability:** We show up, do what we say, and keep you informed.
- **A — Added Value:** We go beyond the clean — prep, protection, walkthrough included.
- **M — Mindful Workmanship:** We treat your property like our own.
- **P — Professional Service:** Licensed, insured, and trained for every surface.

Each is a big red/teal letter (Bebas Neue) over a short title and one sentence.

### 5.11 Process — 4 steps
A "Knock Out Dirt" header strip, then a numbered horizontal stepper (vertical on mobile):
1. **Get Free Estimate** — fast in-person estimate to evaluate the property.
2. **We Schedule Around You** — confirm appointment, send reminders, show up on time.
3. **We Go to Work** — trained, insured techs with the right gear and detergents; kept in the loop.
4. **Enjoy the Results** — pay online or in person (cards, Venmo, Zelle); work is guaranteed.

Connect steps with a dashed line or arrow. Number badges in red-500.

### 5.12 Service area
- Eyebrow "— Where we work", H2 ("Proudly Serving [Region]"), a "Based in [neighborhood]" line and short paragraph.
- A **before/after slider** plus a **two-column list of city/neighborhood names** (bulleted, teal text). Optionally a simple map graphic.

### 5.13 Final CTA
Big dark-teal closing band: eyebrow ("— Stop settling for average"), H2 with a red accent word ("[City] Has a **Champion** Exterior Cleaner"), one persuasive line, primary pill CTA + phone number.

### 5.14 Footer
Dark teal (`--teal-900`) footer, white/sage text, multi-column:
- Col 1: white logo + one-line description + an "Get an estimate" link.
- Col 2: **Service Areas** list.
- Col 3: **Services** list + Blog, Terms, Privacy.
- Col 4: **Contact** — address, click-to-call phone, email, and social icons (Facebook, LinkedIn, Instagram).
- Bottom bar: © year + business name + "Web design by [credit]".
- A small floating/sticky **"Get a Free Estimate"** button or phone bubble in the corner on mobile is on-brand.

---

## 6. Motion & interaction

- **Scroll-reveal:** sections fade up ~16px as they enter the viewport. Implement once as a small client component `components/Reveal.tsx` (`"use client"`) that wraps children, uses a typed `IntersectionObserver` in `useEffect`, and toggles a `translate-y-4 opacity-0` → `translate-y-0 opacity-100 transition-all duration-500 ease-out` class. Reuse it around each section. Subtle; never bouncy.
- **Hover:** cards lift, buttons darken + rise 2px, links get a red underline wipe (Tailwind `group`/`hover:` utilities).
- **Marquee** auto-scrolls continuously (the `animate-marquee` keyframe from the theme), pauses on hover (`hover:[animation-play-state:paused]`).
- **Before/after sliders** drag with pointer + touch + keyboard.
- Respect `prefers-reduced-motion`: gate the Reveal observer and use Tailwind's `motion-reduce:` variants to disable reveals, marquee, and parallax.
- Keep everything calm and confident — this is a premium local-service brand, not a flashy startup. No neon glows, no excessive parallax.

---

## 7. Imagery & iconography direction

- **Photography:** bright, real, before/after exterior-cleaning shots — driveways, pavers, house siding, pool cages. Warm daylight. If generating placeholders, use clean suburban home exteriors.
- **Icons:** simple two-tone line icons in teal with occasional red fill. Service icons (pressure-washer wand, house, paver grid, building).
- **Brand motif:** boxing/championship — a glove, belt, scorecard, or star can appear as small accents, but keep it classy. Don't cartoon it up.
- **Logos/graphics:** white logo variant for dark sections, dark for light. SVG preferred.
- All decorative graphics should use the brand palette only.

---

## 8. Copy voice

Confident, friendly, a little playful with the boxing metaphor. Short punchy lines. Examples of on-brand phrasing to echo (rewrite, don't copy): "knockout clean," "choose a champ," "championship-level service," "no pressure, just results," "we treat your home like our own." Always lead CTAs with the free estimate. Emphasize: family-owned, licensed & insured, written warranty, fast quotes, 5-star reviews.

---

## 9. Deliverable checklist

Before calling it done, verify:

- [ ] Next.js (App Router) + TypeScript + Tailwind scaffolded; `npm run build` and `tsc --noEmit` pass with no errors and no `any`.
- [ ] Palette + radii + fonts defined in `tailwind.config.ts`; teal-700 is the body text color, not black.
- [ ] Bebas Neue + Poppins loaded via `next/font/google` (not `<link>`); `font-display`/`font-body` utilities wired through CSS variables.
- [ ] Sections split into typed components under `components/`; copy/data centralized in `lib/content.ts`; `"use client"` only where interactivity requires it.
- [ ] All imagery uses `next/image` with alt text.
- [ ] Sticky header, transparent-over-hero → solid-on-scroll, working mobile hamburger.
- [ ] Hero with dark-teal background, big condensed headline, accent word in red, pill CTA.
- [ ] At least one working **before/after slider** (pointer + touch + keyboard).
- [ ] Auto-scrolling **badge marquee** that loops seamlessly and pauses on hover.
- [ ] Service cards with hover-reveal descriptions (visible by default on mobile).
- [ ] CHAMP values section, 4-step process, reviews, family story, service-area list.
- [ ] Two dark-teal CTA bands (mid + final), each with phone + estimate CTA.
- [ ] Footer with 4 columns, social icons, click-to-call/email, copyright.
- [ ] Fully responsive at 768/1024; no horizontal scroll on phones.
- [ ] Scroll-reveal animations with `prefers-reduced-motion` fallback.
- [ ] All images lazy-loaded with alt text; AA contrast; keyboard-navigable.

Build it section by section, test responsiveness as you go, and keep the championship throughline consistent from the hero to the footer.