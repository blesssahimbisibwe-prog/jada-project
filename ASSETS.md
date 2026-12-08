# Assets register

Every image in the public preview is listed here with where it came from and its permission status.
Nothing in this repo was hotlinked; all files are local and resolved through Vite imports, so they
work under the GitHub Pages subpath.

| File | What it shows | Source | Permission status | Used in |
| --- | --- | --- | --- | --- |
| `src/assets/jada/jada-logo.png` | Jada Coffee logo (striped cup, wordmark). Cropped from the supplied logo, white background converted to transparency. Tagline and flag cropped out because the supplied file cut the tagline off. | Supplied by the requester in the build conversation (file `55777.jpg`, 447×447 JPG) | Supplied as Jada material. **Written approval from Jada still needed before launch.** Request an SVG or high-resolution transparent PNG master. | Header |
| `src/assets/jada/bag-500g-kraft.webp` | Kraft bag with the "JADA COFFEE UG" label, 500g. Cut out from the supplied photo of the bag beside the red gift bag. | Supplied by the requester (`55773.jpg`, 495×619) | Supplied. **Approval needed.** Low resolution (cut-out is 217×471 px): request a high-resolution front-facing pack shot on a plain background. | Coffee Counter (shown for every size, with a note) |
| `src/assets/jada/bag-and-gift-bag.webp` | Kraft bag next to the red Jada Coffee gift bag | Supplied by the requester (`55773.jpg`) | Supplied. **Approval needed.** The gift bag prints two phone numbers; confirm they are current before launch. | Gifting |
| `src/assets/jada/holding-250g-bag.webp` | A woman holding a 250g Jada kraft bag | Supplied by the requester (`55774.jpg`, 495×619) | Supplied. **Approval needed, including consent of the person pictured.** Not named on the page. | Coffee Sessions |
| `src/assets/jada/coffee-at-the-table.webp` | A woman tasting coffee beside a black Jada bag and a French press | Supplied by the requester (`55775.jpg`, 480×640) | Supplied. **Approval needed, including consent of the person pictured.** Not named on the page. The black bag's product is unknown, so it is not presented as a product. | Jada for Business |
| `src/assets/hamper-illustrative.svg` | Simple flat drawing of an open hamper from above | Drawn for this concept | Ours. Labelled "Illustrative arrangement" on the page. Contains no Jada logo or label. | Gifting |
| `public/favicon.svg` | Abstract bag on a shelf line | Drawn for this concept | Ours. Not a Jada mark. | Browser tab |

Fonts: Sora and Urbanist (SIL Open Font License 1.1), self-hosted from the `@fontsource-variable` npm packages.

## Not generated on purpose

The requester invited generating the missing product images. Jada labels were **not** redrawn or
generated, because a made-up label shown as real packaging would misrepresent the product. Where a
photo is missing the page says so (for example "Photo shows the 500g bag. A 1kg photo is still needed"),
or uses a clearly labelled illustration.

## Sources checked but not reachable from the build environment

`jadacoffee.co.ug` (down), its Wayback Machine copies, monitor.co.ug and pmldaily.com were blocked by
the build environment's network policy, so no images were taken from them.

## Files to request from Jada

1. Logo master: SVG, or transparent PNG at least 1200 px wide, with the "Your cup of inspiration" tagline as a separate version.
2. Front-facing pack shots on a plain light background, at least 1600 px tall: 250g, 500g and 1kg (and the black bag, with its product name).
3. An open gift hamper photographed from above, with a list of the actual contents.
4. Two or three sourcing photos (a buying day with farmers, coffee being weighed or sorted), with consent from everyone pictured and the location Jada is happy to name.
5. Written approval to use the two supplied portrait photos, and consent from the people in them.
