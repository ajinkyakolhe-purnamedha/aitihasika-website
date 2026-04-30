# AItihasika Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a tight 5-section investor/partner landing page for AItihasika at `aitihasika.com`, hinting at the AI-EdTech work without becoming a pitch deck.

**Architecture:** Next.js 15 App Router static-friendly marketing page. Five composed React components (Hero, WhyNow, ProductGlimpse, Founders, Connect) + Nav + UI primitives, all driven by a single `content/landing.ts` copy file and theme tokens defined in CSS via Tailwind v4's `@theme` directive. No DB, no auth, no API routes.

**Tech Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · `next/font/google` (Fraunces, Inter, Noto Serif Devanagari) · Vercel.

**Spec:** `docs/superpowers/specs/2026-04-27-aitihasika-website-design.md`

**Working directory for all commands:** `/Users/ajinkyak/Desktop/2026__lifeOS/2_COMPANY/3_CONTENT_marketing/4_WEBSITES/3_aitihasika.com`

**Verification model.** This is a static marketing page with no business logic, so traditional unit-test TDD doesn't apply. Each task uses *smoke verification* — `pnpm dev` smoke (page renders, no console errors), `pnpm build` smoke (production build succeeds), and visual eyeball at the final composition. Lighthouse + responsive audit live in Task 11.

---

## File Structure

```
3_aitihasika.com/
├── app/
│   ├── layout.tsx                  # html shell, fonts, metadata
│   ├── page.tsx                    # composes Nav + 5 sections
│   ├── globals.css                 # tailwind + @theme tokens + paper-grain
│   └── opengraph-image.tsx         # generated OG image
├── components/
│   ├── Nav.tsx                     # wordmark + Connect anchor
│   ├── Hero.tsx                    # §1
│   ├── WhyNow.tsx                  # §2
│   ├── ProductGlimpse.tsx          # §3
│   ├── Founders.tsx                # §4
│   ├── Connect.tsx                 # §5
│   ├── Divider.tsx                 # rule + ornament
│   └── ui/Button.tsx               # primary + ghost
├── content/
│   └── landing.ts                  # all copy as typed constants
├── public/
│   ├── art/                        # processed scene image(s)
│   └── favicon.ico                 # default Next favicon for now
├── docs/superpowers/
│   ├── specs/2026-04-27-aitihasika-website-design.md
│   └── plans/2026-04-27-aitihasika-website.md   # this file
├── tailwind.config.ts              # not used in v4; we go CSS-first
├── next.config.ts
├── tsconfig.json
├── package.json
├── README.md
└── PROJECT_SUMMARY.md
```

Each component file owns one section. `content/landing.ts` is the single source of truth for copy. Theme tokens live in `globals.css` via `@theme`. No prop drilling beyond a single `copy` import per component.

---

## Task 0: Bootstrap the Next.js project

**Files:**
- Create: entire project skeleton via `create-next-app`

- [ ] **Step 1: Confirm working directory is empty**

```bash
cd /Users/ajinkyak/Desktop/2026__lifeOS/2_COMPANY/3_CONTENT_marketing/4_WEBSITES/3_aitihasika.com
ls -A
```

Expected: only `docs/` (containing the spec and this plan). Nothing else.

- [ ] **Step 2: Move the docs folder out of the way temporarily so create-next-app doesn't refuse**

`create-next-app` errors on a non-empty directory.

```bash
cd /Users/ajinkyak/Desktop/2026__lifeOS/2_COMPANY/3_CONTENT_marketing/4_WEBSITES/3_aitihasika.com
mv docs ../docs_aitihasika_tmp
ls -A
```

Expected: empty.

- [ ] **Step 3: Run create-next-app**

```bash
cd /Users/ajinkyak/Desktop/2026__lifeOS/2_COMPANY/3_CONTENT_marketing/4_WEBSITES/3_aitihasika.com
pnpm create next-app@latest . --typescript --tailwind --app --eslint --no-src-dir --import-alias "@/*" --use-pnpm
```

Expected: Next.js 15+ scaffolded; package.json created; git initialized with an initial commit.

- [ ] **Step 4: Restore the docs folder**

```bash
mv ../docs_aitihasika_tmp docs
ls docs/superpowers/specs/
```

Expected: `2026-04-27-aitihasika-website-design.md` listed.

- [ ] **Step 5: Smoke-verify the dev server**

```bash
pnpm dev
```

Open `http://localhost:3000`. Expected: default Next.js welcome page, no errors in console. Then stop the server (Ctrl+C).

- [ ] **Step 6: Smoke-verify the production build**

```bash
pnpm build
```

Expected: build completes; `.next/` populated; no TypeScript or lint errors.

- [ ] **Step 7: Commit**

```bash
git add docs
git commit -m "chore: restore design spec + plan into project"
```

---

## Task 1: Configure fonts and theme tokens

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `app/page.tsx` (smoke test only — reverted in Task 10)

- [ ] **Step 1: Add fonts to `app/layout.tsx`**

Replace the file contents:

```typescript
import type { Metadata } from "next";
import { Fraunces, Inter, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AItihasika — Step into history. Talk to it. Learn from it.",
  description:
    "AI mentors and immersive scenes, built for UPSC aspirants. EdTech 3.0 — replacing passive video lectures with adventure-first learning.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${devanagari.variable}`}
    >
      <body className="bg-parchment text-ink font-body antialiased">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Replace `app/globals.css` with theme tokens**

Replace the file contents:

```css
@import "tailwindcss";

@theme {
  /* Surfaces */
  --color-parchment: #F4ECD8;
  --color-parchment-2: #F0E5CC;
  --color-sand: #E8DBBE;
  --color-cream: #FFF8E7;

  /* Ink */
  --color-ink: #2C1810;
  --color-body: #3D2817;
  --color-muted: #5C4033;
  --color-whisper: #8B7355;

  /* Accent */
  --color-terracotta: #A0522D;
  --color-umber: #5C3317;
  --color-indigo: #2D3E5C;
  --color-rule: #d4c5a3;

  /* Type */
  --font-display: var(--font-fraunces), Georgia, "Iowan Old Style", serif;
  --font-body: var(--font-inter), -apple-system, "Helvetica Neue", sans-serif;
  --font-devanagari: var(--font-devanagari), Georgia, serif;
}

/* Paper grain — single SVG noise overlay, fixed background */
body {
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.17  0 0 0 0 0.09  0 0 0 0 0.06  0 0 0 0.03 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  background-repeat: repeat;
}

/* Selection color matches accent */
::selection {
  background: #A0522D;
  color: #FFF8E7;
}

/* Smooth scroll for anchor links */
html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 3: Smoke-test the theme by editing `app/page.tsx`**

Replace the file contents temporarily:

```tsx
export default function Page() {
  return (
    <main className="mx-auto max-w-[1100px] px-6 py-24">
      <div
        className="font-devanagari text-terracotta italic"
        style={{ fontSize: 14, letterSpacing: "0.04em" }}
      >
        ऐतिहासिक · AItihasika
      </div>
      <h1 className="font-display text-ink mt-4 text-5xl font-semibold leading-[1.12] tracking-[-0.015em]">
        Step into history.
      </h1>
      <p className="font-body text-body mt-4 max-w-prose text-base leading-relaxed">
        Theme smoke test. If you see Devanagari in terracotta, a serif headline
        in dark ink, and a parchment background, the theme is wired.
      </p>
      <div className="mt-6 inline-block bg-terracotta px-5 py-2 text-cream text-xs font-semibold uppercase tracking-[0.1em]">
        Primary button
      </div>
    </main>
  );
}
```

- [ ] **Step 4: Run dev server, eyeball the page**

```bash
pnpm dev
```

Expected at `http://localhost:3000`:
- Cream/parchment background with subtle paper grain
- Devanagari `ऐतिहासिक · AItihasika` in terracotta italic
- "Step into history." in serif (Fraunces) dark ink
- Body text in Inter
- A terracotta button block

If anything looks wrong, stop and inspect (most likely: a `--color-*` typo, or `font-display`/`font-body` not resolving). Stop the server.

- [ ] **Step 5: Verify production build still passes**

```bash
pnpm build
```

Expected: build completes with no errors.

- [ ] **Step 6: Commit**

```bash
git add app/layout.tsx app/globals.css app/page.tsx
git commit -m "feat: configure fonts + theme tokens (parchment/terracotta palette)"
```

---

## Task 2: Author the copy file

**Files:**
- Create: `content/landing.ts`

- [ ] **Step 1: Create `content/landing.ts`**

```typescript
// Single source of truth for landing-page copy.
// Edit copy here — never inline strings in components.

export const PLACEHOLDER = {
  calendly: "#calendly-placeholder",
  email: "ajinkya@aitihasika.com",
};

export const nav = {
  brand: "aitihasika",
  connectLabel: "Connect",
  connectAnchor: "#connect",
};

export const hero = {
  kicker: "ऐतिहासिक · AItihasika",
  headlineLine1: "Step into history.",
  headlineLine2a: "Talk to it.",
  headlineLine2b: "Learn from it.",
  subhead:
    "AI mentors and immersive scenes, built for UPSC aspirants. EdTech 3.0 — replacing passive video lectures with adventure-first learning.",
  primaryCta: { label: "Talk to a founder", href: PLACEHOLDER.calendly },
  secondaryCta: { label: "or — read the bet ↓", href: "#why-now" },
};

export const whyNow = {
  sectionLabel: "§2 · Why this, why now",
  heading: "Two market corrections collided. We're built for the gap they left.",
  cards: [
    {
      kicker: "Post-hype AI",
      body:
        "Foundational models commoditize. The next decade rewards applied AI in deep verticals — not generic chatbots.",
    },
    {
      kicker: "Post-hype EdTech",
      body:
        "EdTech 2.0 collapsed because it sold logistics, not learning. The vacuum is wide open for a product built on outcomes.",
    },
  ],
  closer:
    "AItihasika is built for this moment — applied AI, deep vertical, UPSC History first.",
};

export const productGlimpse = {
  sectionLabel: "§3 · What it feels like",
  heading: "A glimpse, not a brochure. UPSC History as a place you walk into.",
  scene: {
    image: "/art/pataliputra-scene.webp",
    alt: "An ancient Indian gate scene rendered in warm sunset light.",
    caption:
      "You are at the gate of Pataliputra. The trader sees your robes and asks what you bring.",
  },
  dialogue: [
    {
      speaker: "Chanakya",
      isAi: true,
      text: "Tell me — why did Ashoka stop where Alexander could not?",
    },
    {
      speaker: "You",
      isAi: false,
      text: "Kalinga changed him.",
    },
    {
      speaker: "Chanakya",
      isAi: true,
      text: "And what changed in Kalinga that did not change in Persia?",
    },
  ],
  dialogueCaption: "AI mentor, fine-tuned on UPSC History.",
};

export const founders = {
  sectionLabel: "§4 · Who's building it",
  heading: "Two founders rebuilding history education for India.",
  list: [
    {
      name: "Ajinkya Kolhe",
      role: "CEO · Product · AI",
      bio: "15 years in industry, 5 of them as an AI/ML trainer at Google Cloud teaching hundreds of thousands of learners. 2× TEDx speaker. Currently preparing for UPSC 2026/27 — the user we're building for.",
    },
    {
      name: "Shreya Bhattacharya",
      role: "Art · Experience",
      bio: "Artist and designer. Builds the visual worlds — Harappa, Pataliputra, Vijayanagara — that turn UPSC chapters into places you can walk into.",
    },
  ],
};

export const connect = {
  sectionLabel: "§5 · Get in touch",
  heading: "If this resonates, we'd love to talk.",
  subhead:
    "Raising ₹5Cr seed. Open to advisors, partners, and coaching-institute conversations.",
  primaryCta: { label: "Book a call", href: PLACEHOLDER.calendly },
  ghostCta: { label: PLACEHOLDER.email, href: `mailto:${PLACEHOLDER.email}` },
  footer: "aitihasika · est. 2026 · made in india",
};
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
pnpm build
```

Expected: build completes. No errors.

- [ ] **Step 3: Commit**

```bash
git add content/landing.ts
git commit -m "feat: add landing copy as typed constants"
```

---

## Task 3: Build UI primitives — Button + Divider

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/Divider.tsx`

- [ ] **Step 1: Create `components/ui/Button.tsx`**

```tsx
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

const base =
  "inline-flex items-center justify-center px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] rounded-[2px] transition-opacity duration-[80ms] hover:opacity-90 font-body";

const variants: Record<Variant, string> = {
  primary: "bg-terracotta text-cream",
  ghost: "border border-terracotta text-terracotta bg-transparent",
};

export function Button({ href, children, variant = "primary", ...rest }: Props) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const className = `${base} ${variants[variant]}`;

  if (isExternal) {
    return (
      <a href={href} className={className} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}
```

- [ ] **Step 2: Create `components/Divider.tsx`**

```tsx
export function Divider() {
  return (
    <div className="mx-auto flex max-w-[1100px] items-center gap-3.5 px-6 py-12">
      <div className="h-px flex-1 bg-rule" />
      <div
        className="font-display text-terracotta"
        style={{ fontSize: 14, letterSpacing: "0.3em" }}
        aria-hidden
      >
        ❋
      </div>
      <div className="h-px flex-1 bg-rule" />
    </div>
  );
}
```

- [ ] **Step 3: Smoke-test by replacing `app/page.tsx`**

```tsx
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/Divider";

export default function Page() {
  return (
    <main className="mx-auto max-w-[1100px] px-6 py-24">
      <h1 className="font-display text-ink text-3xl font-semibold">
        Primitives smoke test
      </h1>
      <div className="mt-6 flex gap-3">
        <Button href="#connect" variant="primary">
          Primary
        </Button>
        <Button href="mailto:test@example.com" variant="ghost">
          Ghost
        </Button>
      </div>
      <Divider />
      <p className="font-body text-body">Below the divider.</p>
    </main>
  );
}
```

- [ ] **Step 4: Run dev server, eyeball**

```bash
pnpm dev
```

Expected at `http://localhost:3000`:
- Two buttons side by side: solid terracotta primary, outline ghost.
- Divider with two thin rules and a centered terracotta `❋`.
- Hover on buttons fades opacity slightly (no bounce, no scale).
- Stop the server.

- [ ] **Step 5: Commit**

```bash
git add components/ui/Button.tsx components/Divider.tsx app/page.tsx
git commit -m "feat: add Button + Divider primitives"
```

---

## Task 4: Build Nav

**Files:**
- Create: `components/Nav.tsx`

- [ ] **Step 1: Create `components/Nav.tsx`**

```tsx
import { nav } from "@/content/landing";

export function Nav() {
  return (
    <nav className="sticky top-0 z-10 hidden border-b border-rule bg-parchment/80 backdrop-blur md:block">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-display text-ink text-lg font-semibold tracking-[-0.01em]"
        >
          {nav.brand}
        </a>
        <a
          href={nav.connectAnchor}
          className="font-body text-muted hover:text-terracotta text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-[80ms]"
        >
          {nav.connectLabel}
        </a>
      </div>
    </nav>
  );
}
```

(Note: nav is desktop-only. On mobile it collapses to nothing — the page is short enough that the §5 anchor at the bottom is reachable by scroll.)

- [ ] **Step 2: Smoke-test by editing `app/page.tsx`**

```tsx
import { Nav } from "@/components/Nav";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top" className="mx-auto max-w-[1100px] px-6 py-24">
        <h1 className="font-display text-ink text-4xl">Nav smoke test</h1>
        <p className="text-body mt-4">Resize the window — nav hides under 768px.</p>
        <div style={{ height: 1200 }} />
        <p id="connect" className="text-terracotta">Connect anchor target.</p>
      </main>
    </>
  );
}
```

- [ ] **Step 3: Eyeball at desktop + mobile widths**

```bash
pnpm dev
```

Expected:
- Desktop (≥768px): sticky nav at top with `aitihasika` left, `Connect` right. Stays on top when scrolling. Click `Connect` scrolls to anchor.
- Mobile (<768px): no nav visible.
- Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/Nav.tsx app/page.tsx
git commit -m "feat: add desktop sticky nav with wordmark + Connect anchor"
```

---

## Task 5: Build Hero (§1)

**Files:**
- Create: `components/Hero.tsx`

- [ ] **Step 1: Create `components/Hero.tsx`**

```tsx
import { hero } from "@/content/landing";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      id="top"
      className="border-l-[3px] border-terracotta bg-parchment"
    >
      <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-32">
        <div
          className="font-devanagari text-terracotta italic"
          style={{ fontSize: 14, letterSpacing: "0.04em" }}
        >
          {hero.kicker}
        </div>

        <h1 className="font-display text-ink mt-5 text-[40px] font-semibold leading-[1.12] tracking-[-0.015em] md:text-[56px]">
          {hero.headlineLine1}
          <br />
          <span className="italic text-terracotta font-medium">
            {hero.headlineLine2a} {hero.headlineLine2b}
          </span>
        </h1>

        <p className="font-body text-body mt-6 max-w-[600px] text-[15px] leading-[1.6] md:text-base">
          {hero.subhead}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href={hero.primaryCta.href} variant="primary">
            {hero.primaryCta.label}
          </Button>
          <a
            href={hero.secondaryCta.href}
            className="font-body text-whisper text-xs tracking-[0.05em] hover:text-terracotta transition-colors duration-[80ms]"
          >
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Smoke-test by editing `app/page.tsx`**

```tsx
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
    </>
  );
}
```

- [ ] **Step 3: Eyeball at desktop and mobile**

```bash
pnpm dev
```

Expected:
- Devanagari kicker at top in italic terracotta.
- "Step into history." in dark serif, then "Talk to it. Learn from it." in italic terracotta on the next line.
- Subhead in Inter body color, max ~600px wide.
- Primary button + secondary scroll cue inline.
- Left edge has a 3px terracotta border.
- Mobile: text scales down (40px headline), padding reduces.
- Stop the server.

- [ ] **Step 4: Commit**

```bash
git add components/Hero.tsx app/page.tsx
git commit -m "feat: add Hero (§1)"
```

---

## Task 6: Build WhyNow (§2)

**Files:**
- Create: `components/WhyNow.tsx`

- [ ] **Step 1: Create `components/WhyNow.tsx`**

```tsx
import { whyNow } from "@/content/landing";

export function WhyNow() {
  return (
    <section id="why-now" className="bg-parchment-2">
      <div className="mx-auto max-w-[1100px] px-6 py-20 md:py-28">
        <div className="font-body text-whisper text-[11px] font-semibold uppercase tracking-[0.2em]">
          {whyNow.sectionLabel}
        </div>
        <h2 className="font-display text-ink mt-3 max-w-[640px] text-2xl font-semibold leading-[1.3] md:text-[28px]">
          {whyNow.heading}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {whyNow.cards.map((card) => (
            <div
              key={card.kicker}
              className="border-l-2 border-terracotta bg-parchment p-6"
            >
              <div className="font-body text-terracotta text-[11px] font-semibold uppercase tracking-[0.15em]">
                {card.kicker}
              </div>
              <p className="font-body text-body mt-2 text-[14px] leading-[1.6]">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        <p className="font-body text-muted mt-10 max-w-[640px] text-[15px] italic leading-[1.6]">
          {whyNow.closer}
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Smoke-test by adding to `app/page.tsx`**

```tsx
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhyNow } from "@/components/WhyNow";
import { Divider } from "@/components/Divider";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <WhyNow />
      <Divider />
    </>
  );
}
```

- [ ] **Step 3: Eyeball + commit**

```bash
pnpm dev
```

Expected: §2 sits below hero on slightly darker parchment-2 surface, two cards side-by-side on desktop / stacked on mobile, closer line in italic muted ink. Divider visible below. Stop server.

```bash
git add components/WhyNow.tsx app/page.tsx
git commit -m "feat: add WhyNow (§2)"
```

---

## Task 7: Process scene asset + build ProductGlimpse (§3)

**Files:**
- Create: `public/art/pataliputra-scene.webp`
- Create: `components/ProductGlimpse.tsx`

This task is the only one with an art-pipeline step. We pick from the existing aitihasika asset library, convert to webp, and place in `public/art/`.

- [ ] **Step 1: Pick the source image**

Two strong candidates from your existing library:

| Path | Why |
|---|---|
| `1_PERSONAL/1_PROJECTS/z_DONE/series__aitihasika/game__city-builder/harappa_city_references/stupa-sunset_copy_side_view-removebg-preview.png` | Atmospheric, sunset palette aligns with terracotta accent. Has a clipped background — needs a colored mat. |
| `1_PERSONAL/1_PROJECTS/z_DONE/series__aitihasika/game__society-sim-harappa/the_ville2.png` | Cityscape scene; matches "gate of Pataliputra" caption better than a stupa. |

**Recommended default:** `the_ville2.png` (cityscape matches the caption's "trader" framing). If you prefer the stupa, swap path in step 2.

- [ ] **Step 2: Verify ImageMagick or `cwebp` is installed for conversion**

```bash
which cwebp || brew install webp
```

Expected: `/usr/local/bin/cwebp` or `/opt/homebrew/bin/cwebp`.

- [ ] **Step 3: Convert + resize to `public/art/pataliputra-scene.webp`**

```bash
cd /Users/ajinkyak/Desktop/2026__lifeOS/2_COMPANY/3_CONTENT_marketing/4_WEBSITES/3_aitihasika.com
mkdir -p public/art
cwebp -q 85 -resize 1600 0 \
  "/Users/ajinkyak/Desktop/2026__lifeOS/1_PERSONAL/1_PROJECTS/z_DONE/series__aitihasika/game__society-sim-harappa/the_ville2.png" \
  -o public/art/pataliputra-scene.webp
ls -lh public/art/pataliputra-scene.webp
```

Expected: a `.webp` file under ~250KB. If it's larger, drop quality to 80.

- [ ] **Step 4: Create `components/ProductGlimpse.tsx`**

```tsx
import Image from "next/image";
import { productGlimpse } from "@/content/landing";

export function ProductGlimpse() {
  return (
    <section className="bg-parchment">
      <div className="mx-auto max-w-[1100px] px-6 py-20 md:py-28">
        <div className="font-body text-whisper text-[11px] font-semibold uppercase tracking-[0.2em]">
          {productGlimpse.sectionLabel}
        </div>
        <h2 className="font-display text-ink mt-3 max-w-[640px] text-2xl font-semibold leading-[1.3] md:text-[28px]">
          {productGlimpse.heading}
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-[1.4fr_1fr]">
          {/* Scene */}
          <figure className="relative overflow-hidden rounded-[4px]">
            <Image
              src={productGlimpse.scene.image}
              alt={productGlimpse.scene.alt}
              width={1600}
              height={1000}
              priority={false}
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 p-4">
              <p className="font-display text-ink mx-auto max-w-[80%] rounded-[3px] bg-cream/90 p-3 text-[13px] italic leading-[1.45]">
                {productGlimpse.scene.caption}
              </p>
            </figcaption>
          </figure>

          {/* Dialogue */}
          <div className="flex flex-col rounded-[4px] border border-rule bg-parchment-2 p-5">
            <div className="flex flex-col gap-3 font-display text-[13px] leading-[1.55] text-body">
              {productGlimpse.dialogue.map((turn, i) => (
                <div key={i}>
                  <strong
                    className={
                      turn.isAi ? "text-terracotta" : "text-ink"
                    }
                  >
                    {turn.speaker}:
                  </strong>{" "}
                  <span className={turn.isAi ? "italic" : ""}>{turn.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 font-body text-whisper text-[10px] uppercase tracking-[0.1em]">
              — {productGlimpse.dialogueCaption}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Add to `app/page.tsx`**

```tsx
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhyNow } from "@/components/WhyNow";
import { ProductGlimpse } from "@/components/ProductGlimpse";
import { Divider } from "@/components/Divider";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <WhyNow />
      <Divider />
      <ProductGlimpse />
    </>
  );
}
```

- [ ] **Step 6: Eyeball**

```bash
pnpm dev
```

Expected:
- Image loads (no broken-image icon).
- Caption pinned bottom on a cream pill, italic, readable.
- Dialogue panel on right (or below on mobile): three turns, Chanakya in terracotta italic, "You" in dark.
- No CLS as the image loads (width/height attrs prevent it).
- Stop server.

- [ ] **Step 7: Commit**

```bash
git add public/art/pataliputra-scene.webp components/ProductGlimpse.tsx app/page.tsx
git commit -m "feat: add ProductGlimpse (§3) with scene + Chanakya dialogue"
```

---

## Task 8: Build Founders (§4)

**Files:**
- Create: `components/Founders.tsx`

- [ ] **Step 1: Create `components/Founders.tsx`**

```tsx
import { founders } from "@/content/landing";

export function Founders() {
  return (
    <section className="bg-parchment-2">
      <div className="mx-auto max-w-[1100px] px-6 py-20 md:py-28">
        <div className="font-body text-whisper text-[11px] font-semibold uppercase tracking-[0.2em]">
          {founders.sectionLabel}
        </div>
        <h2 className="font-display text-ink mt-3 max-w-[640px] text-2xl font-semibold italic leading-[1.3] md:text-[28px]">
          {founders.heading}
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {founders.list.map((person, i) => (
            <div key={person.name}>
              <div
                className="h-16 w-16 rounded-full"
                style={{ background: i === 0 ? "#A0522D" : "#5C3317" }}
                aria-hidden
              />
              <div className="font-display text-ink mt-3 text-[16px] font-semibold">
                {person.name}
              </div>
              <div className="font-body text-terracotta mt-1 text-[11px] font-semibold uppercase tracking-[0.08em]">
                {person.role}
              </div>
              <p className="font-body text-body mt-3 text-[13.5px] leading-[1.6]">
                {person.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to `app/page.tsx`**

```tsx
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhyNow } from "@/components/WhyNow";
import { ProductGlimpse } from "@/components/ProductGlimpse";
import { Founders } from "@/components/Founders";
import { Divider } from "@/components/Divider";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <WhyNow />
      <Divider />
      <ProductGlimpse />
      <Founders />
      <Divider />
    </>
  );
}
```

- [ ] **Step 3: Eyeball + commit**

```bash
pnpm dev
```

Expected: founders section in two columns, round portrait placeholders, names + roles + bios. Italic heading reads "Two founders rebuilding history education for India." Stop server.

```bash
git add components/Founders.tsx app/page.tsx
git commit -m "feat: add Founders (§4) with placeholder portraits"
```

---

## Task 9: Build Connect (§5)

**Files:**
- Create: `components/Connect.tsx`

- [ ] **Step 1: Create `components/Connect.tsx`**

```tsx
import { connect } from "@/content/landing";
import { Button } from "@/components/ui/Button";

export function Connect() {
  return (
    <section id="connect" className="bg-sand">
      <div className="mx-auto max-w-[1100px] px-6 py-20 text-center md:py-28">
        <div className="font-body text-whisper text-[11px] font-semibold uppercase tracking-[0.2em]">
          {connect.sectionLabel}
        </div>
        <h2 className="font-display text-ink mx-auto mt-3 max-w-[680px] text-[28px] font-semibold italic leading-[1.3] md:text-[34px]">
          {connect.heading}
        </h2>
        <p className="font-body text-muted mx-auto mt-4 max-w-[520px] text-[14px] leading-[1.6]">
          {connect.subhead}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={connect.primaryCta.href} variant="primary">
            {connect.primaryCta.label}
          </Button>
          <Button href={connect.ghostCta.href} variant="ghost">
            {connect.ghostCta.label}
          </Button>
        </div>

        <div className="font-body text-whisper mt-12 text-[10px] uppercase tracking-[0.15em]">
          — {connect.footer} —
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add to `app/page.tsx`** (final composition for now — Task 10 will polish metadata)

```tsx
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhyNow } from "@/components/WhyNow";
import { ProductGlimpse } from "@/components/ProductGlimpse";
import { Founders } from "@/components/Founders";
import { Connect } from "@/components/Connect";
import { Divider } from "@/components/Divider";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <WhyNow />
      <Divider />
      <ProductGlimpse />
      <Founders />
      <Divider />
      <Connect />
    </>
  );
}
```

- [ ] **Step 3: Eyeball + verify Nav anchor scrolls to §5**

```bash
pnpm dev
```

Expected:
- §5 centered, sand background (slightly darker than parchment-2).
- Italic headline, body, two CTAs side-by-side, footer wordmark line at the bottom.
- Click "Connect" in the desktop nav — page smooth-scrolls to §5.
- Stop server.

- [ ] **Step 4: Commit**

```bash
git add components/Connect.tsx app/page.tsx
git commit -m "feat: add Connect (§5) — completes 5-section composition"
```

---

## Task 10: OG image + final metadata

**Files:**
- Create: `app/opengraph-image.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create `app/opengraph-image.tsx`**

```tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AItihasika — Step into history. Talk to it. Learn from it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4ECD8",
          padding: "80px 96px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          borderLeft: "12px solid #A0522D",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            color: "#A0522D",
            fontSize: 26,
            fontStyle: "italic",
            letterSpacing: 1.2,
          }}
        >
          ऐतिहासिक · AItihasika
        </div>
        <div
          style={{
            color: "#2C1810",
            fontSize: 84,
            fontWeight: 600,
            lineHeight: 1.08,
            marginTop: 28,
            letterSpacing: -1,
          }}
        >
          Step into history.
        </div>
        <div
          style={{
            color: "#A0522D",
            fontSize: 84,
            fontWeight: 500,
            fontStyle: "italic",
            lineHeight: 1.08,
            marginTop: 4,
            letterSpacing: -1,
          }}
        >
          Talk to it. Learn from it.
        </div>
        <div
          style={{
            color: "#5C4033",
            fontSize: 28,
            marginTop: 36,
            maxWidth: 880,
            lineHeight: 1.4,
          }}
        >
          AI mentors and immersive scenes, built for UPSC aspirants.
        </div>
        <div
          style={{
            color: "#8B7355",
            fontSize: 18,
            letterSpacing: 3,
            textTransform: "uppercase",
            marginTop: 40,
          }}
        >
          aitihasika.com
        </div>
      </div>
    ),
    { ...size }
  );
}
```

- [ ] **Step 2: Expand metadata in `app/layout.tsx`**

Replace the `metadata` export inside `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  metadataBase: new URL("https://aitihasika.com"),
  title: "AItihasika — Step into history. Talk to it. Learn from it.",
  description:
    "AI mentors and immersive scenes, built for UPSC aspirants. EdTech 3.0 — replacing passive video lectures with adventure-first learning.",
  openGraph: {
    title: "AItihasika — Step into history. Talk to it. Learn from it.",
    description:
      "AI mentors and immersive scenes, built for UPSC aspirants. EdTech 3.0.",
    url: "https://aitihasika.com",
    siteName: "AItihasika",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AItihasika — Step into history. Talk to it. Learn from it.",
    description:
      "AI mentors and immersive scenes, built for UPSC aspirants.",
  },
};
```

- [ ] **Step 3: Verify production build still passes**

```bash
pnpm build
```

Expected: build completes; the OG image route appears in the build output (e.g., `/opengraph-image`).

- [ ] **Step 4: Verify OG image renders**

```bash
pnpm start
```

Open `http://localhost:3000/opengraph-image`. Expected: a 1200×630 parchment card with the headline, Devanagari kicker, subhead, and `aitihasika.com` footer. Stop the server.

- [ ] **Step 5: Commit**

```bash
git add app/opengraph-image.tsx app/layout.tsx
git commit -m "feat: add OG image + full metadata"
```

---

## Task 11: Responsive + Lighthouse audit

No new files. This task is verification + minor tweaks.

- [ ] **Step 1: Manual responsive check**

```bash
pnpm dev
```

Open `http://localhost:3000` in Chrome DevTools. Test these widths:
- 320px (iPhone SE) — text wraps cleanly, no horizontal scroll, buttons stack if needed.
- 768px (iPad portrait) — two-column sections begin or stay stacked depending on breakpoint.
- 1024px (laptop) — full two-column layout active.
- 1440px (desktop) — content capped at 1100px, centered.

If anything overflows or wraps awkwardly, fix it inline (most likely culprit: a `max-w-[600px]` exceeding mobile width — clamp with `max-w-full md:max-w-[600px]`).

- [ ] **Step 2: Run Lighthouse on production build**

Stop dev. Run production:

```bash
pnpm build && pnpm start
```

In Chrome DevTools → Lighthouse → "Mobile" + all 4 categories → Generate Report.

Expected:
- Performance ≥ 90 (mobile), ≥ 95 (desktop)
- Accessibility ≥ 95
- Best Practices ≥ 95
- SEO ≥ 95

If perf < 90 mobile, the most likely cause is the `pataliputra-scene.webp` size. Drop quality:

```bash
cwebp -q 78 -resize 1400 0 \
  "/Users/ajinkyak/Desktop/2026__lifeOS/1_PERSONAL/1_PROJECTS/z_DONE/series__aitihasika/game__society-sim-harappa/the_ville2.png" \
  -o public/art/pataliputra-scene.webp
```

Re-run lighthouse.

If accessibility < 95, common fixes:
- Missing `alt` on `<Image>` — already set.
- Insufficient color contrast — `--color-whisper` against `--color-parchment` may fail. If so, swap label colors to `--color-muted`.

- [ ] **Step 3: Stop server, commit any tweaks**

```bash
git add -A
git commit -m "fix: responsive + lighthouse polish"
```

(Skip if no tweaks were needed.)

---

## Task 12: Project documentation

**Files:**
- Create: `README.md`
- Create: `PROJECT_SUMMARY.md`

- [ ] **Step 1: Create `README.md`**

```markdown
# aitihasika.com

Public landing page for AItihasika — AI-native EdTech for India, starting with UPSC History.

## Run locally

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

Open http://localhost:3000.

## Edit copy

All copy lives in `content/landing.ts` as typed constants. Edit there — never inline strings in components.

Two placeholders to swap before launch:

| Placeholder | File | Value to set |
|---|---|---|
| Calendly URL | `content/landing.ts` → `PLACEHOLDER.calendly` | Real Calendly link |
| Email | `content/landing.ts` → `PLACEHOLDER.email` | Real founder email |

## Swap the §3 scene image

The hero scene image lives at `public/art/pataliputra-scene.webp`. To replace:

\`\`\`bash
cwebp -q 85 -resize 1600 0 path/to/source.png -o public/art/pataliputra-scene.webp
\`\`\`

Update the alt text + caption in `content/landing.ts` → `productGlimpse.scene`.

## Deploy

\`\`\`bash
pnpm build         # local sanity check
\`\`\`

Push to GitHub. Import the repo in Vercel. Add custom domain `aitihasika.com` in Vercel → Domains. Update DNS A/CNAME records per Vercel's instructions.

## Stack

- Next.js 15 (App Router) · TypeScript
- Tailwind CSS v4 (CSS-first @theme tokens)
- next/font/google: Fraunces, Inter, Noto Serif Devanagari
- Hosted on Vercel

## Spec + plan

See `docs/superpowers/specs/2026-04-27-aitihasika-website-design.md` for the full design spec.
See `docs/superpowers/plans/2026-04-27-aitihasika-website.md` for the implementation plan.
```

- [ ] **Step 2: Create `PROJECT_SUMMARY.md`** (lifeOS convention)

```markdown
# 3_aitihasika.com — PROJECT_SUMMARY

**Type:** Company marketing website
**Boundary:** `2_COMPANY/3_CONTENT_marketing/4_WEBSITES/`
**Status:** Active
**Domain:** aitihasika.com (purchased)

## What this is

A 5-section investor/partner landing page for AItihasika — the AI-native EdTech for India that the company is building. Hints at the product without being a pitch deck. Audience: VCs/angels (primary) + warm intros (secondary).

## Why it exists

Public, forward-friendly URL to share with investors and ecosystem connectors during the seed round. Replaces ad-hoc PDF pitches for a first impression. The `/journey` content route is *not* in v1 but the file structure preserves it as a v2 add.

## How to work in it

- Run: `pnpm dev`
- Edit copy: `content/landing.ts`
- Swap scene image: `public/art/pataliputra-scene.webp` (instructions in README.md)
- Deploy: push to GitHub → Vercel auto-deploys

## Decisions made (2026-04-27 brainstorm)

See `docs/superpowers/specs/2026-04-27-aitihasika-website-design.md` §11.

## Out of scope (v1)

Blog/journey route, demo embed, waitlist form, B2B coaching pitch sub-page, multi-language toggle, dark mode, CMS.
```

- [ ] **Step 3: Commit**

```bash
git add README.md PROJECT_SUMMARY.md
git commit -m "docs: add README and PROJECT_SUMMARY"
```

---

## Task 13: GitHub + Vercel deploy prep (manual)

This task is **manual / optional** — it requires accounts and authentication that the implementation agent doesn't have. Document the steps so they can be run by Ajinkya when ready.

- [ ] **Step 1: Verify git history is clean**

```bash
git log --oneline
git status
```

Expected: clean working tree, ~10–13 commits from Tasks 0–12.

- [ ] **Step 2: Create GitHub repo (manual)**

```bash
gh repo create aitihasika-com --private --source=. --remote=origin --push
```

(Requires `gh` CLI authed. Or create via GitHub UI then `git remote add origin … && git push -u origin main`.)

- [ ] **Step 3: Import in Vercel (manual via UI)**

1. Visit https://vercel.com/new
2. Select the new GitHub repo.
3. Framework auto-detects as Next.js. Accept defaults.
4. Deploy.

- [ ] **Step 4: Add custom domain in Vercel (manual)**

In Vercel project → Settings → Domains → Add `aitihasika.com` and `www.aitihasika.com`. Follow Vercel's DNS instructions in the registrar where you bought the domain.

- [ ] **Step 5: Final placeholder swap (manual, after launch decisions)**

Once you have a Calendly link and want to publish a real email:

```typescript
// content/landing.ts
export const PLACEHOLDER = {
  calendly: "https://calendly.com/ajinkyakolhe/aitihasika",  // real
  email: "ajinkya@aitihasika.com",                            // confirm or replace
};
```

Commit + push; Vercel redeploys automatically.

---

## Self-review

**Spec coverage check:**

| Spec section | Implementing task |
|---|---|
| §1 Goal | (overall plan) |
| §2 Narrative spine | Task 2 (copy) |
| §3 Page architecture — Nav | Task 4 |
| §3 §1 Hero | Task 5 |
| §3 §2 Why this, why now | Task 6 |
| §3 §3 What it feels like | Task 7 |
| §3 §4 Founders | Task 8 |
| §3 §5 Get in touch | Task 9 |
| §3 Section dividers | Task 3 (Divider primitive) + composed in Tasks 6/8 |
| §4 Visual system — palette | Task 1 |
| §4 Visual system — type | Task 1 |
| §4 Visual system — components | Task 3 |
| §4 Visual system — spacing | Task 1 (CSS) + per-component padding |
| §4 Visual system — paper grain | Task 1 (globals.css inline SVG) |
| §4 Interaction — hover transitions | Task 3 (Button), Task 4 (Nav) |
| §5 Tech stack — Next.js 15 + Tailwind v4 + fonts | Task 0, Task 1 |
| §5 Performance budget | Task 11 (Lighthouse) |
| §6 File structure | Task 0 (bootstrap) + Tasks 3–9 (components) |
| §7 Asset pipeline | Task 7 (cwebp processing) |
| §8 Copy + placeholders | Task 2 + Task 13 manual swap |
| §9 Out of scope | (deliberately omitted) |
| §10 Success criteria | Task 11 (perf, responsive) + Task 12 (docs) + Task 13 (deploy) |
| §11 Decisions resolved | (encoded throughout) |
| §12 Open questions | Task 7 step 1 (image pick), Task 11 (animation drop if costly) |

No gaps.

**Placeholder scan:** No "TBD" / "implement later" / vague "add error handling" entries. Every code step contains complete code. Every command contains the full string.

**Type consistency check:**
- `Button` props: `href`, `children`, `variant?: "primary" | "ghost"`. Used consistently in Hero and Connect.
- `content/landing.ts` exports: `PLACEHOLDER`, `nav`, `hero`, `whyNow`, `productGlimpse`, `founders`, `connect`. Each component imports the matching name.
- Tailwind theme tokens: `bg-parchment`, `bg-parchment-2`, `bg-sand`, `bg-cream`, `text-ink`, `text-body`, `text-muted`, `text-whisper`, `text-terracotta`, `text-umber`, `text-indigo`, `border-rule`, `font-display`, `font-body`, `font-devanagari`. Naming consistent in Task 1 definition and all later component usages.

No issues found.

---

## Execution

Plan complete and saved to `docs/superpowers/plans/2026-04-27-aitihasika-website.md`. Two execution options:

**1. Subagent-Driven (recommended)** — fresh subagent per task, review between tasks, fast iteration.

**2. Inline Execution** — execute tasks in this session via executing-plans, batch with checkpoints for review.

Which approach?
