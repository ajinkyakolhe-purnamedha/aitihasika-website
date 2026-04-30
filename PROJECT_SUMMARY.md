# 3_aitihasika.com — PROJECT_SUMMARY

> **Status as of 2026-04-27:** Spec + plan written. **Implementation has not started yet.** This file is a handoff signpost; Task 12 of the plan rewrites it.

## What this is

Public investor/partner landing page for **AItihasika** — the AI-native EdTech the company is building, starting with UPSC History. A tight 5-section one-pager that hints at the product without becoming a pitch deck.

- **Domain:** aitihasika.com (purchased)
- **Audience:** Indian VCs/angels (primary) + warm intros / advisors / accelerator partners (secondary)
- **Tagline:** *"Step into history. Talk to it. Learn from it."*

## Where we are

| Phase | Status |
|---|---|
| Brainstorm | ✅ Done (2026-04-27) |
| Spec | ✅ Approved |
| Implementation plan | ✅ Written + self-reviewed |
| Implementation | ⬜ **Not started — start at Task 0** |
| Deploy | ⬜ Not started (Task 13 — manual) |

## Resume here

To continue building this project:

1. **Read the spec first** (15 min):
   `docs/superpowers/specs/2026-04-27-aitihasika-website-design.md`
   Captures every design decision, the visual system, scope discipline, and what is intentionally out of scope for v1.

2. **Then execute the plan** task-by-task:
   `docs/superpowers/plans/2026-04-27-aitihasika-website.md`
   14 tasks. Each task has exact code blocks, exact commands, and a commit at the end. Task 0 bootstraps Next.js (and initializes git as part of `create-next-app`).

3. **Two recommended execution modes:**
   - Run `superpowers:subagent-driven-development` — fresh subagent per task (recommended, keeps context lean).
   - Or `superpowers:executing-plans` — inline execution with batched checkpoints.

## Decisions encoded in spec/plan (do not re-litigate without reason)

- **Tech stack:** Next.js 15 (App Router) + TypeScript + Tailwind CSS v4. Mirrors `1_ajinkyakolhe.com`.
- **Package manager:** pnpm.
- **Visual identity:** "cultural / parchment with restraint" — parchment palette + Devanagari accent + modern-tech layout discipline. Single accent color (terracotta).
- **Type:** Fraunces (display) + Inter (body) + Noto Serif Devanagari (accent), via `next/font/google`.
- **Architecture:** 5-section one-pager — Hero / Why-now / Product-glimpse / Founders / Connect. No `/journey` route in v1 (file structure preserves the option).
- **Calendly link + founder email:** intentional placeholders. Swap before launch — see plan Task 13 step 5.
- **Scene image for §3:** default pick is `1_PERSONAL/1_PROJECTS/z_DONE/series__aitihasika/game__society-sim-harappa/the_ville2.png` (cityscape matches the "gate of Pataliputra" copy). Alternative listed in plan Task 7 step 1.
- **Out of scope for v1:** blog, demo embed, waitlist form, B2B coaching pitch sub-page, multi-language toggle, dark mode, CMS.

## Known unknowns (open questions, all small)

These are flagged in spec §12 and surface during specific plan tasks — none block starting:

- Final scene-image pick (Task 7 step 1) — default already chosen, can swap.
- Whether the §3 fade-in scroll animation is worth the ~10 lines of code (Task 7 / spec §4 — drop if costly).
- When to wire Vercel Web Analytics — day one vs. after first investor send-out.

## Working directory

```
/Users/ajinkyak/Desktop/2026__lifeOS/2_COMPANY/3_CONTENT_marketing/4_WEBSITES/3_aitihasika.com
```

All commands in the plan assume this is `cwd`.

## Brainstorm artifacts (optional reference)

The mockup HTMLs we iterated through during brainstorming live at:

```
2026__lifeOS/.superpowers/brainstorm/18406-1777273968/content/
```

These are not load-bearing — the spec captured every decision. Useful only if you want to see the visual options that were considered and rejected.

## Pre-flight checks before starting Task 0

- `pnpm --version` works (any recent v8+ is fine).
- `node --version` is ≥ 18.18.
- `cwebp --version` works (Task 7) — install via `brew install webp` if missing.
- This folder currently contains only `docs/` and this file. Task 0 step 2 moves `docs/` out temporarily so `create-next-app` can scaffold into the empty folder, then restores it.
