# aitihasika.com

Public landing page for AItihasika — AI-native EdTech for India, starting with UPSC History.

## Run locally

```bash
pnpm install
pnpm dev
```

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

```bash
cwebp -q 85 -resize 1600 0 path/to/source.png -o public/art/pataliputra-scene.webp
```

Update the alt text + caption in `content/landing.ts` → `productGlimpse.scene`.

## Deploy

```bash
pnpm build         # local sanity check
```

Push to GitHub. Import the repo in Vercel. Add custom domain `aitihasika.com` in Vercel → Domains. Update DNS A/CNAME records per Vercel's instructions.

## Stack

- Next.js 16 (App Router) · TypeScript
- Tailwind CSS v4 (CSS-first @theme tokens)
- next/font/google: Fraunces, Inter, Noto Serif Devanagari
- Hosted on Vercel

## Spec + plan

See `docs/superpowers/specs/2026-04-27-aitihasika-website-design.md` for the full design spec.
See `docs/superpowers/plans/2026-04-27-aitihasika-website.md` for the implementation plan.
