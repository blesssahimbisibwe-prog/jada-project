# Assets register

Every image in the public preview, with where it came from and its permission status. All files are
local (no hotlinking), compressed, and resolved through Vite imports so they work under the GitHub
Pages subpath. Asset requests for Jada are in the README.

| File | What it shows | Source | Photographer / author | Licence or permission | Used in |
| --- | --- | --- | --- | --- | --- |
| `src/assets/jada/jada-logo.png` | Jada Coffee logo, cropped (no tagline or flag), white made transparent | Supplied by the requester (`55777.jpg`) | Jada Coffee | Supplied as Jada material. **Jada's written approval needed before launch.** | Header |
| `src/assets/bag-250g.svg`, `bag-500g.svg`, `bag-1kg.svg` | Flat kraft bag illustrations marked "Concept packaging" and "Illustration", drawn in proportion to each other (1kg widest and tallest, 250g about two thirds the height) | Drawn for this concept | This project | Ours. No Jada logo or label. The weight is set on the label by the page. | Coffee Counter |
| `src/assets/jada/holding-250g-bag.webp` | A woman holding a 250g Jada bag | Supplied by the requester (`55774.jpg`) | Not stated | Supplied. **Approval and consent of the person pictured needed.** | Coffee Sessions |
| `src/assets/jada/coffee-at-the-table.webp` | A woman tasting coffee beside a black Jada bag | Supplied by the requester (`55775.jpg`) | Not stated | Supplied. **Approval and consent of the person pictured needed.** | Jada for Business |
| `src/assets/beans/medium-roast.webp` | Close-up of roasted beans on a wooden spoon (540×180 crop) | [Coffee Roast Levels 4 - The Home Roaster Color Chart](https://commons.wikimedia.org/wiki/File:Coffee_Roast_Levels_4_-_The_Home_Roaster_Color_Chart.jpg), Wikimedia Commons (from ineedcoffee.com/00/roasts/), taken 2011-08-19 | Michael Allen Smith, Seattle, USA | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Cropped and recompressed; the crop is shared under the same licence. Credited on the page. | Roast strip, "Medium" |
| `src/assets/beans/dark-roast.webp` | Close-up of darker, oily roasted beans on the same spoon (540×180 crop) | [Coffee Roast Levels 8 - The Home Roaster Color Chart](https://commons.wikimedia.org/wiki/File:Coffee_Roast_Levels_8_-_The_Home_Roaster_Color_Chart.jpg), Wikimedia Commons, same series and setup | Michael Allen Smith, Seattle, USA | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Cropped and recompressed; same licence. Credited on the page. | Roast strip, "Dark" |
| `src/assets/hamper-illustrative.svg` | Flat drawing of an open hamper from above | Drawn for this concept | This project | Ours. Captioned "Illustrative hamper". No Jada logo or label. | Gifting |
| `public/favicon.svg` | Abstract bag on a shelf line | Drawn for this concept | This project | Ours. Not a Jada mark. | Browser tab |

The bean photos are illustrative stock images. They are not Jada's beans and not a calibrated roast
comparison; the page says so under the strip. Levels 4 and 8 were chosen because they share the same
spoon, angle and light, so the crossfade changes the roast colour and little else.

The supplied bag photo (`55773.jpg`) is no longer used: at the requester's preference the counter shows
drawn bags scaled to each size, with the real logo kept in the header.

Fonts: Sora and Urbanist (SIL Open Font License 1.1), self-hosted from the `@fontsource-variable` packages.

## Not generated on purpose

Jada labels were not redrawn or generated: a made-up label shown as real packaging would misrepresent
the product. The counter bags and the hamper are labelled illustrations.
