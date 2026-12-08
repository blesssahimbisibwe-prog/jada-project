/**
 * Draft catalogue for the Jada Counter concept.
 *
 * Built from Jada's historical catalogue as summarised in the brand synopsis:
 * bags of 250g, 500g and 1kg; the 500g bag was listed in medium and dark roast.
 * These are historical listings, not live prices, stock or roast availability.
 * Nothing here is a price, stock level, tasting note, origin or certification.
 */
import bag250 from '../assets/bag-250g.svg'
import bag500 from '../assets/bag-500g.svg'
import bag1kg from '../assets/bag-1kg.svg'
import tablePhoto from '../assets/jada/coffee-at-the-table.webp'
import holdingPhoto from '../assets/jada/holding-250g-bag.webp'
import logo from '../assets/jada/jada-logo.png'
import hamperIllustration from '../assets/hamper-illustrative.svg'
import mediumBeans from '../assets/beans/medium-roast.webp'
import darkBeans from '../assets/beans/dark-roast.webp'

export type SizeId = '250g' | '500g' | '1kg'
export type RoastId = 'medium' | 'dark'
export type Confirmation = 'published' | false

export interface RoastOption {
  id: RoastId
  label: string
  /** Illustrative stock photo for the roast strip. Not a photo of Jada's beans. */
  photo: ProductImage
}

export interface SizeVariant {
  id: SizeId
  label: string
  grams: number
  /** Text behind the bag on the shelf. */
  marking: string
  /** Sizes 250g, 500g and 1kg appear in published listings for Jada Coffee. */
  confirmed: Confirmation
  /**
   * Concept packaging illustration for this size (no Jada label). Width and height are the
   * drawing's proportions; `scale` is its height relative to the 1kg bag on the counter.
   */
  bag: { src: string; width: number; height: number; scale: number }
  /** Roasts listed for this size. Only the 500g bag had roasts listed (medium, dark). */
  roasts: RoastId[]
  /** Prices are deliberately absent until Jada supplies them. */
  price: null
}

export interface ProductImage {
  src: string
  alt: string
  /**
   * 'supplied': photo or logo supplied by the requester as Jada material; Jada's written
   * approval is still needed before a real launch. 'illustration': drawn for this concept.
   * See ASSETS.md.
   */
  status: 'supplied' | 'illustration' | 'stock'
}

/** No Light roast: not offered without Jada's confirmation. */
export const roasts: RoastOption[] = [
  {
    id: 'medium',
    label: 'Medium',
    photo: { src: mediumBeans, alt: 'Close-up of medium roasted coffee beans (illustrative stock photo)', status: 'stock' },
  },
  {
    id: 'dark',
    label: 'Dark',
    photo: { src: darkBeans, alt: 'Close-up of dark roasted coffee beans (illustrative stock photo)', status: 'stock' },
  },
]

export const sizes: SizeVariant[] = [
  {
    id: '250g', label: '250g', grams: 250, marking: '250g', confirmed: 'published', roasts: [], price: null,
    bag: { src: bag250, width: 230, height: 300, scale: 0.67 },
  },
  {
    id: '500g', label: '500g', grams: 500, marking: '500g', confirmed: 'published', roasts: ['medium', 'dark'], price: null,
    bag: { src: bag500, width: 240, height: 380, scale: 0.84 },
  },
  {
    id: '1kg', label: '1kg', grams: 1000, marking: '1kg', confirmed: 'published', roasts: [], price: null,
    bag: { src: bag1kg, width: 310, height: 450, scale: 1 },
  },
]

export const product = {
  brand: 'Jada Coffee',
  name: 'Roasted Ugandan coffee',
  /** Alt text for the per-size concept bag illustrations. */
  bagAlt: 'Illustrated coffee bag marked Concept packaging, drawn to suggest the size. Not Jada packaging.',
}

export const logoImage: ProductImage = { src: logo, alt: 'Jada Coffee', status: 'supplied' }

export const tableImage: ProductImage = {
  src: tablePhoto,
  alt: 'A woman tasting a cup of coffee at a kitchen table next to a black Jada Coffee bag and a French press',
  status: 'supplied',
}

export const holdingImage: ProductImage = {
  src: holdingPhoto,
  alt: 'A smiling woman holding a 250g Jada Coffee UG kraft bag',
  status: 'supplied',
}

export const hamperImage: ProductImage = {
  src: hamperIllustration,
  alt: 'Illustration of an open hamper seen from above. Illustrative arrangement, not confirmed contents.',
  status: 'illustration',
}

export function sizeById(id: SizeId): SizeVariant {
  return sizes.find((s) => s.id === id) ?? sizes[0]
}

export function roastById(id: RoastId): RoastOption {
  return roasts.find((r) => r.id === id) ?? roasts[0]
}

/** The roast for this size, or null when no roast was listed for it. */
export function roastFor(size: SizeVariant, roast: RoastId): RoastOption | null {
  return size.roasts.includes(roast) ? roastById(roast) : null
}

export const MAX_QTY = 20
