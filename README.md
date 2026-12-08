# Jada Counter

An **independent redesign concept** for Jada Coffee Uganda. It is a client preview, not Jada's official
website. It takes no orders, sends no messages, collects no emails and processes no payments. Jada's existing
domain, DNS, email and website are untouched.

## What is in it

One page with anchor navigation (no client routes, so GitHub Pages refreshes never 404):

1. **The Coffee Counter** (`#counter`): bag, 250g / 500g / 1kg, roast (sample data), quantity, "Review order"
   opens an accessible counter-slip drawer with an editable summary and the WhatsApp message the site *could*
   prepare (shown only, never opened or sent). "Save my usual" stores size, roast and quantity in
   `localStorage`, with Restore and Forget.
2. **Gifting** (`#gifting`): "Send a gift" for one hamper, "Gift a team or clients" with occasion, quantity,
   date and a one-click 30-hamper example that renders an editable quote draft.
3. **Jada for Business** (`#business`): tap-only inputs for use, quantity and destination; summary differs per
   use case; corporate gifting links to the gifting flow.
4. **The Coffee Sessions** (`#sessions`): proposed series with an expandable sample issue (questions only) and
   a signup *preview* with no form.
5. **Sourcing** (`#sourcing`): short story from published company information, with photo slots to fill.

The draft catalogue lives in one typed file: `src/lib/catalogue.ts`. Image provenance is in `ASSETS.md`.

## Stack

Svelte 5 (runes) + TypeScript + Vite, custom CSS, Sora and Urbanist self-hosted via `@fontsource-variable`.
No UI kit, no animation library, no backend, no external API.

## Commands

```bash
npm ci
npm run dev        # http://localhost:5173/
npm run check      # svelte-check + tsc
npm run build      # dist/, base path /jada-project/ (override with BASE_PATH=/other-repo/)
npm run preview    # serves dist under the base path
npm run test:e2e   # Playwright: 390 px and desktop, against the production build
```

## Deploy

`.github/workflows/pages.yml` runs `npm ci`, `npm run check`, `npm run build`, uploads `dist` and deploys
with GitHub Pages. In the repo: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
The base path is taken from the repository name in CI, so a renamed repo still works.

The page carries `<meta name="robots" content="noindex, nofollow">`, but treat the published URL as public.
