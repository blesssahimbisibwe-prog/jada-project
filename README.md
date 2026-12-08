# Jada Counter

An **independent redesign concept** for Jada Coffee Uganda. It is a client preview, not Jada's official
website. It takes no orders, sends no messages, collects no emails and processes no payments. Jada's existing
domain, DNS, email and website are untouched.

## What is in it

One page with anchor navigation (no client routes, so GitHub Pages refreshes never 404).

**Phones (up to 760 px) open with a campaign screen:** slim header (logo, quiet concept label, Menu button),
"Good coffee. Grown here.", a large concept 500g pack cropped by a block of Jada red (from the red gift bag),
and one red button, "Shop the 500g bag". It selects 500g and scrolls to the configurator with focus on the
size, so Medium and Dark can be tried at once. Desktop keeps the counter as its first screen.

1. **Shop** (`#counter`): drawn bags to scale per size, size, roast, quantity and "Review order" together.
   Roast (Medium, Dark) only appears for the 500g bag, the one size with listed variants; a fixed-size bean
   strip crossfades with it. The review drawer is an editable counter slip with the WhatsApp message the
   site *could* prepare, never opened or sent, and "Preview only. No order is sent." "Save my usual" keeps
   size, roast and quantity in `localStorage`, with Restore and Forget.
2. **Gifting** (`#gifting`): headline, illustrative hamper on Jada red, one action ("Plan a gift"). That
   reveals "Send a gift" or "Gift a team", only the chosen path's fields, and a summary on "Review gift
   enquiry". "Try a 30-hamper example" fills the team path. The editable summary grows with its text, with
   no scroll box inside the page.
3. **Jada for Business** (`#business`): dark stop with a photo and one action ("Start an enquiry"), which
   opens use, quantity and destination on an ivory sheet; summary on "Review enquiry", different per use.
4. **The Coffee Sessions** (`#sessions`): proposed series; the sample issue opens on "Read the sample issue".
5. **Sourcing** (`#sourcing`): one verified sentence.

Motion is CSS and Svelte transitions only (bag rise, pack settle, roast crossfade, reveals), all instant
under `prefers-reduced-motion`.

### Notes kept off the public page

- The counter bags and hamper are illustrations, marked on the artwork; no Jada label was redrawn.
- The bean strip is a stock photo, not Jada's beans or a calibrated roast comparison (credit shown).
- Roast options are hidden, not disabled, for 250g and 1kg because only the 500g bag had roasts listed.
- Gift and business summaries are drafts in the browser; nothing is submitted anywhere.
- The two portrait photos were supplied by the requester and still need Jada's approval and the consent of
  the people pictured.

### Desktop

Desktop has not been approved. The mobile-first revision changed it only where components are shared:
roast controls are hidden for sizes without listed roasts, and Gifting, Business and Sessions now open with
headline, image and one action (Business on a dark band). The desktop hero and header are otherwise as before.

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
