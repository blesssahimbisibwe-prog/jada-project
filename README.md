# Jada Counter

An **independent redesign concept** for Jada Coffee Uganda. It is a client preview, not Jada's official
website. It takes no orders, sends no messages, collects no emails and processes no payments. Jada's existing
domain, DNS, email and website are untouched.

## What is in it

One page with anchor navigation (no client routes, so GitHub Pages refreshes never 404):

1. **Shop Coffee** (`#counter`): bag rising from behind the shelf on first load, 250g / 500g / 1kg,
   roast (Medium or Dark, offered only for the 500g bag, as historically listed) with a crossfading bean
   strip, quantity, and "Review order", which opens an accessible counter-slip drawer with an editable summary
   and the WhatsApp message the site *could* prepare (never opened or sent). "Save my usual" stores size, roast
   and quantity in `localStorage`, with Restore and Forget.
2. **Gifting** (`#gifting`): "Send a gift" or "Gift a team". Only the chosen path's fields show; the summary
   appears on "Review gift enquiry". "Try a 30-hamper example" fills the team path and shows an editable draft.
3. **Jada for Business** (`#business`): use, quantity and destination; summary on "Review enquiry", different
   per use case.
4. **The Coffee Sessions** (`#sessions`): proposed series; the sample issue (introduction and questions only)
   opens on "Read the sample issue".
5. **Sourcing** (`#sourcing`): one verified sentence.

Motion is CSS and Svelte transitions only, and everything is instant under `prefers-reduced-motion`.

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

## Sources for the copy

- Brand synopsis supplied by the requester: Kampala-based Jada Coffee Limited buys directly from Ugandan
  farmers; roasted, ground and green coffee; bulk supply for local and export buyers; historical catalogue of
  250g, 500g and 1kg bags, the 500g bag in medium and dark roast, gift hampers, a French press and a branded cup.
- Uganda Coffee Roasters Company Profile Catalogue (UCDA, July 2024), via a web search summary. Jada's old
  website, its archived copies and press articles could not be reached from the build environment.
- No prices, stock, tasting notes, farm names, origins, certifications, opening hours or delivery terms are
  shown. "Good coffee. Grown here." is proposed concept copy, not an official slogan.

## Files and facts to request from Jada

1. Logo master: SVG, or transparent PNG at least 1200 px wide.
2. Front-facing pack shots on a plain light background, at least 1600 px tall: 250g, 500g and 1kg, plus the
   black bag with its product name.
3. Close-up photos of Jada's own medium and dark roast beans, to replace the stock strip.
4. An open gift hamper photographed from above, with its actual contents.
5. One sourcing photo (a buying day with farmers), with consent from everyone pictured.
6. Written approval for the supplied photos and consent from the people in them.
7. Current roast options for each size, prices, stock, hamper contents, delivery terms and the WhatsApp
   ordering number.
