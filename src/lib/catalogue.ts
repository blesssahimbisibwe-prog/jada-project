/**
 * Draft catalogue for the Jada Counter concept.
 *
 * Everything here is either sourced from published listings (marked `confirmed: 'published'`)
 * or is SAMPLE DATA for the preview (marked `confirmed: false`). Nothing in this file is a
 * price, a stock level, a tasting note or a sourcing claim. Replace with data approved by Jada.
 */
import bagPhoto from '../assets/jada/bag-500g-kraft.webp'
import giftBagPhoto from '../assets/jada/bag-and-gift-bag.webp'
import tablePhoto from '../assets/jada/coffee-at-the-table.webp'
import holdingPhoto from '../assets/jada/holding-250g-bag.webp'
import logo from '../assets/jada/jada-logo.png'
import hamperIllustration from '../assets/hamper-illustrative.svg'

export type SizeId = '250g' | '500g' | '1kg'
export type RoastId = 'medium' | 'dark' | 'espresso'
export type Confirmation = 'published' | false

export interface RoastOption {
  id: RoastId
  label: string
  /** false = sample option shown only to demonstrate the configurator. */
  confirmed: Confirmation
}

export interface SizeVariant {
  id: SizeId
  label: string
  grams: number
  /** Text behind the bag on the shelf. */
  marking: string
  /** Sizes 250g, 500g and 1kg appear in published listings for Jada Coffee. */
  confirmed: Confirmation
  roasts: RoastOption[]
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
  status: 'supplied' | 'illustration'
}

const medium: RoastOption = { id: 'medium', label: 'Medium roast', confirmed: false }
const dark: RoastOption = { id: 'dark', label: 'Dark roast', confirmed: false }
const espresso: RoastOption = { id: 'espresso', label: 'Espresso roast', confirmed: false }

export const sizes: SizeVariant[] = [
  { id: '250g', label: '250g', grams: 250, marking: '250g', confirmed: 'published', roasts: [medium, dark], price: null },
  { id: '500g', label: '500g', grams: 500, marking: '500g', confirmed: 'published', roasts: [medium, dark], price: null },
  { id: '1kg', label: '1kg', grams: 1000, marking: '1kg', confirmed: 'published', roasts: [medium, dark, espresso], price: null },
]

export const product = {
  brand: 'Jada Coffee',
  name: 'Roasted Ugandan coffee',
  /** The only verified bag photo is the 500g kraft bag. It is shown for every size. */
  image: {
    src: bagPhoto,
    alt: 'Jada Coffee UG kraft coffee bag with the striped cup logo label',
    status: 'supplied',
  } satisfies ProductImage,
  photoSize: '500g' as SizeId,
}

export const logoImage: ProductImage = { src: logo, alt: 'Jada Coffee', status: 'supplied' }

export const giftBagImage: ProductImage = {
  src: giftBagPhoto,
  alt: 'A Jada Coffee UG kraft bag beside a red Jada Coffee gift bag',
  status: 'supplied',
}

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

export function roastLabel(size: SizeVariant, roast: RoastId): string {
  return size.roasts.find((r) => r.id === roast)?.label ?? size.roasts[0].label
}

export const MAX_QTY = 20
