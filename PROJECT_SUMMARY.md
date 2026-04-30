# 3_aitihasika.com — PROJECT_SUMMARY

**Type:** Company marketing website
**Boundary:** `2_COMPANY/3_CONTENT_marketing/4_WEBSITES/`
**Status:** Active — implementation complete (not yet deployed)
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

## Status

| Phase | Status |
|---|---|
| Brainstorm | ✅ Done (2026-04-27) |
| Spec | ✅ Approved |
| Implementation plan | ✅ Written |
| Implementation (Tasks 0–12) | ✅ Done (2026-04-29) |
| Lighthouse audit (Task 11 manual) | ⬜ Pending — run in browser DevTools |
| GitHub + Vercel deploy (Task 13 manual) | ⬜ Pending |
| Calendly + email placeholders | ⬜ Pending — swap before launch |

## Decisions made (2026-04-27 brainstorm)

See `docs/superpowers/specs/2026-04-27-aitihasika-website-design.md` §11.

## Out of scope (v1)

Blog/journey route, demo embed, waitlist form, B2B coaching pitch sub-page, multi-language toggle, dark mode, CMS.
