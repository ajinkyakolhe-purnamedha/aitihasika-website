# AItihasika Website — Design Spec

**Date:** 2026-04-27
**Author:** Ajinkya Kolhe (with Claude)
**Project root:** `2_COMPANY/3_CONTENT_marketing/4_WEBSITES/3_aitihasika.com/`
**Domain:** `aitihasika.com` (purchased)

---

## 1. Goal

A simple, public landing page for **AItihasika** — the AI-native EdTech for India, starting with UPSC History — that hints at the product without becoming a pitch deck.

Optimized for two audiences, in priority order:
1. **Indian VCs and angel investors** evaluating a seed round.
2. **Warm intros** — advisors, accelerator partners, ecosystem connectors who may forward the link.

Both groups need: substance in 60 seconds, a tangible sense of the bet, a clear way to start a conversation. Tone is founder-warm and confident, not corporate-formal.

This is **not**:
- A blog or content hub.
- A B2B coaching-institute pitch site.
- A live demo or interactive prototype.
- A waitlist capture page.

## 2. Narrative spine

**Hero positioning (product-led):**
> Step into history. Talk to it. Learn from it. AI mentors and immersive scenes, built for UPSC aspirants.

**Founder section tone (founder-led):**
> Two founders rebuilding history education for India.

The page must convince a reader of three things in this order: (1) there is a real, opening market gap; (2) the product is qualitatively different — adventure-first, not video-first; (3) the founders have unfair fit and are already doing the work.

## 3. Page architecture — 5 sections + minimal nav

### Top nav
- Wordmark `aitihasika` (left, links to `#top`).
- Single text link "Connect" (right, anchors to §5).
- No menu, no dropdown.

### §1 · Hero
- Devanagari kicker: *ऐतिहासिक · AItihasika*.
- Two-line display headline: *"Step into history."* / *"Talk to it. Learn from it."* (italic + terracotta on the second line).
- 1–2 sentence subhead introducing "AI mentors and immersive scenes" + "EdTech 3.0" framing.
- Primary CTA button: **Talk to a founder** → Calendly placeholder.
- Secondary inline cue: "or — read the bet ↓" (anchors to §2).
- ~60% viewport on desktop.

### §2 · Why this, why now
- Section heading: *"Two market corrections collided. We're built for the gap they left."*
- Two side-by-side cards:
  - **Post-hype AI** — foundational models commoditize; the next decade rewards applied AI in deep verticals.
  - **Post-hype EdTech** — EdTech 2.0 collapsed because it sold logistics, not learning. Vacuum is wide open.
- One closing sentence below the cards naming the bet: *"AItihasika is built for this moment — applied AI, deep vertical, UPSC History first."*
- ~150 words total.

### §3 · What it feels like
- Section heading: *"A glimpse, not a brochure. UPSC History as a place you walk into."*
- 1.4 : 1 split layout:
  - **Left:** Real Pataliputra/Harappa scene (cropped from existing aitihasika asset library — see §6) with one italic narrative line pinned at bottom (*"You are at the gate of Pataliputra. The trader sees your robes and asks what you bring."*).
  - **Right:** A short Socratic-style mentor exchange between Chanakya and the learner, in 3 message turns, demonstrating the AI-mentor pattern.
- No live interactivity. Static glimpse. Investors should leave wanting to see more.
- One small caption below the right panel: *"AI mentor, fine-tuned on UPSC History."*

### §4 · Who's building it
- Section heading: *"Two founders rebuilding history education for India."* (italic, founder-led tone).
- Two-column founder bios, ~80 words each:
  - **Ajinkya Kolhe** — CEO · Product · AI. 15y industry, 5y as AI/ML trainer at Google Cloud, 2× TEDx. Currently preparing for UPSC 2026/27 — *"the user we're building for."*
  - **Shreya Bhattacharya** — Art · Experience. Builds the visual worlds — Harappa, Pataliputra, Vijayanagara — that turn chapters into places.
- Round portrait placeholders (replace with real photos when available).
- Ajinkya's bio explicitly leads with the unfair-fit moat (he is the user).

### §5 · Get in touch
- Centered, italic display heading: *"If this resonates, we'd love to talk."*
- One clarifying sentence: *"Raising ₹5Cr seed. Open to advisors, partners, and coaching-institute conversations."*
- Two CTAs side-by-side:
  - Primary: **Book a call** → Calendly placeholder.
  - Ghost: **ajinkya@aitihasika.com** → `mailto:` placeholder.
- Footer line, small caps muted: *"aitihasika · est. 2026 · made in india"*.

### Section dividers
A thin terracotta rule with a centered ornament glyph (`❋`), used between sections. Not on every section — between §2/§3 and between §4/§5 only.

## 4. Visual system

### Palette
- **Surfaces:** Parchment `#F4ECD8` (primary bg), Parchment-2 `#F0E5CC`, Sand `#E8DBBE`, Cream `#FFF8E7`.
- **Ink:** `#2C1810` (headlines), `#3D2817` (body), `#5C4033` (muted), `#8B7355` (whisper / labels).
- **Accent:** Terracotta `#A0522D` (primary), Umber `#5C3317` (depth on dark blocks), Indigo `#2D3E5C` (links only).
- **Rule:** `#d4c5a3`.
- Single-accent rule: terracotta is the only accent color on interactive elements. Indigo only on text links. Umber only on dark gradient backgrounds within the §3 scene.

### Type
- **Display:** Fraunces (Google Fonts, weights 400/500/600, italic enabled). Used for all headings and the headline.
- **Body:** Inter (Google Fonts, 400/500/600). Used for all paragraphs, cards, captions, buttons.
- **Accent:** Noto Serif Devanagari (400/500). Used for the *ऐतिहासिक* mark and any future Devanagari text.
- All three loaded via `next/font/google`, self-hosted, with `display: 'swap'`.
- Headlines have `letter-spacing: -0.015em`, body uses default tracking.

### Components

**Buttons** — 2px border-radius, no shadow.
- **Primary:** terracotta bg, cream text, 11px letter-spaced uppercase.
- **Ghost:** transparent bg, terracotta border + text, otherwise identical.
- Hover: 80ms opacity shift to 0.9. No transforms.

**Cards** — Parchment-2 surface with a 2px terracotta left border. Used in §2 and the §3 dialogue panel.

**Section divider** — `flex` row: `flex:1` 1px rule, centered terracotta `❋` ornament, `flex:1` 1px rule. Used only between §2/§3 and §4/§5.

**Top nav** — sticky on desktop only (collapses to non-sticky on mobile to maximize hero space).

### Spacing & layout
- 8px base grid. No off-grid magic numbers.
- Section vertical padding: 120px desktop, 72px tablet, 56px mobile.
- Container max-width: 1100px. Reading column max-width: 660px.
- Page background: parchment `#F4ECD8` with a paper-grain noise overlay at ~3% opacity (single SVG noise pattern, no image).

### Interaction
- Hover effects: opacity + 80ms color transitions only. No bounces, no large transforms.
- No scroll-jacking, no parallax, no auto-scroll-snap.
- One subtle entrance: fade-in on scroll for §3 image (intersection observer, 200ms). Optional — can skip if it adds complexity.

## 5. Tech stack

- **Framework:** Next.js 15 (App Router) + TypeScript.
- **Styling:** Tailwind CSS v4. Theme tokens (`bg-parchment`, `text-ink`, `accent-terracotta`, `font-display`, etc.) defined in `tailwind.config.ts`.
- **Fonts:** `next/font/google` for Fraunces, Inter, Noto Serif Devanagari.
- **No CMS:** All copy lives in `content/landing.ts` as typed constants.
- **No DB, no auth, no API routes.** Pure marketing static-export-friendly.
- **Analytics:** Vercel Web Analytics (no cookies, no banner).
- **Deploy:** Vercel. Domain `aitihasika.com` + `www` aliases.
- **OG image:** generated via `app/opengraph-image.tsx` using Next.js's built-in OG image API (no separate Figma file).

### Performance budget
- Lighthouse perf ≥ 95 desktop, ≥ 90 mobile.
- LCP < 1.8s, CLS < 0.05.
- Total page weight: < 700KB including the §3 image; < 350KB excluding.

## 6. File structure

```
3_aitihasika.com/
├── app/
│   ├── layout.tsx              # global fonts, html lang, head/og metadata
│   ├── page.tsx                # landing — composes the 5 sections
│   ├── globals.css             # tailwind directives + paper-grain SVG
│   └── opengraph-image.tsx     # generated OG image
├── components/
│   ├── Nav.tsx                 # wordmark + Connect anchor
│   ├── Hero.tsx                # §1
│   ├── WhyNow.tsx              # §2
│   ├── ProductGlimpse.tsx      # §3 — scene + Chanakya dialogue
│   ├── Founders.tsx            # §4
│   ├── Connect.tsx             # §5
│   ├── Divider.tsx             # rule + ornament
│   └── ui/Button.tsx           # primary + ghost variants
├── content/
│   └── landing.ts              # all copy, typed constants
├── public/
│   ├── art/
│   │   ├── pataliputra-scene.webp    # cropped from game__city-builder/ or mauryan_pataliputra/
│   │   └── (optional) chanakya-portrait.webp
│   ├── og.png                  # fallback social card
│   └── favicon.ico
├── docs/superpowers/specs/
│   └── 2026-04-27-aitihasika-website-design.md
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
├── README.md                   # how to run, edit copy, deploy
└── PROJECT_SUMMARY.md          # required by lifeOS CLAUDE.md
```

## 7. Asset pipeline

Source assets already exist at:
- `1_PERSONAL/1_PROJECTS/z_DONE/series__aitihasika/game__city-builder/harappa_city_references/`
- `1_PERSONAL/1_PROJECTS/z_DONE/series__aitihasika/game__society-sim-custom-env/environments/mauryan_pataliputra/`
- `1_PERSONAL/1_PROJECTS/z_DONE/series__aitihasika/game__simulation-indian-society/assets/portraits/`

For v1, select **one hero-grade image** for §3 (Pataliputra gate or Mauryan scene). Process:
- Crop to a clean focal point (~16:10 aspect).
- Convert to `.webp` at quality 85.
- Resize to a 1600px max dimension (responsive variants generated by `next/image`).
- Copy to `public/art/`. Originals stay where they are.

Optional secondary: a small Chanakya/mentor portrait crop for the dialogue panel — only if it doesn't make the panel busy. Default is text-only dialogue.

## 8. Copy

All copy is finalized in this spec at the section level. Implementation should pull strings into `content/landing.ts` so future tweaks happen in one place.

**Placeholders to replace before launch:**
- Calendly URL (currently `#calendly-placeholder`).
- Email address (currently `ajinkya@aitihasika.com` placeholder — confirm or replace).
- Founder portrait images (currently round colored placeholders).
- §3 scene image filename + alt text.

## 9. Out of scope (v1)

Saying these out loud so they don't creep in mid-build:

- ❌ Blog / `/journey` content route. (File structure leaves room; no posts written yet.)
- ❌ Live demo or playable prototype embed.
- ❌ Email capture / waitlist form. CTA is "talk to a founder," not "leave your email."
- ❌ Coaching-institute B2B pitch sub-page.
- ❌ Multi-language toggle (Hindi/English).
- ❌ Dark mode. Parchment palette doesn't translate; audience won't expect it.
- ❌ CMS. Copy lives in code.
- ❌ Pitch deck embed.
- ❌ Press / mentions section. Add when there are mentions.

## 10. Success criteria

The v1 website is done when:

1. Landing page renders all 5 sections + nav with no console errors and no layout shift on load.
2. Lighthouse desktop perf ≥ 95, mobile ≥ 90, accessibility ≥ 95, best-practices ≥ 95.
3. Page works on iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari at widths 320 / 768 / 1024 / 1440.
4. All Calendly + email CTAs are placeholders that visibly indicate "TODO" until real values are wired in.
5. Deployed to Vercel preview URL. Production deploy and DNS cutover for `aitihasika.com` is a separate manual step.
6. README documents: local dev command, how to edit copy, how to swap placeholder URLs, how to deploy.
7. PROJECT_SUMMARY.md exists per lifeOS convention.

## 11. Decisions resolved during brainstorming

- **Audience:** VCs/angels (primary) + warm intros (secondary).
- **Hero positioning:** product-led headline + founder-led tone in team section.
- **Visual identity:** "cultural / parchment with restraint" — warm palette + Devanagari accent + modern-tech layout discipline.
- **Architecture:** tight 5-section one-pager (Approach 2). Approach 3 (`/journey` route) deferred to v2 — file structure preserves the option.
- **Stack:** Next.js App Router, matching `ajinkyakolhe.com` style.
- **Folder:** `2_COMPANY/3_CONTENT_marketing/4_WEBSITES/3_aitihasika.com/`.
- **Calendly + email:** placeholders for v1.
- **Product glimpse:** real cropped art from existing aitihasika asset library, not stylized type-mock.

## 12. Open questions for implementation phase

- Which exact source image becomes `pataliputra-scene.webp` — to be picked when implementing §3.
- Whether the §3 "fade-in on scroll" entrance animation is worth the complexity — drop if it adds >10 lines.
- Whether to include Vercel Web Analytics from day one, or wait until first investor send-out.
