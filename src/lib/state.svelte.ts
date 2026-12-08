import type { RoastId, SizeId } from './catalogue'

export type GiftMode = 'single' | 'team'

/** Cross-section UI state (single page, anchor navigation). */
export const ui = $state({
  giftMode: 'single' as GiftMode,
})

export interface Selection {
  size: SizeId
  roast: RoastId
  qty: number
}

export const USUAL_KEY = 'jada-counter:usual'

/** Only non-personal selection data is stored. */
export function loadUsual(): Selection | null {
  try {
    const raw = localStorage.getItem(USUAL_KEY)
    if (!raw) return null
    const v = JSON.parse(raw) as Partial<Selection>
    if (!v || typeof v.size !== 'string' || typeof v.roast !== 'string' || typeof v.qty !== 'number') return null
    return { size: v.size as SizeId, roast: v.roast as RoastId, qty: v.qty }
  } catch {
    return null
  }
}

export function saveUsual(sel: Selection): boolean {
  try {
    localStorage.setItem(USUAL_KEY, JSON.stringify({ size: sel.size, roast: sel.roast, qty: sel.qty }))
    return true
  } catch {
    return false
  }
}

export function forgetUsual(): void {
  try {
    localStorage.removeItem(USUAL_KEY)
  } catch {
    /* storage unavailable: nothing to remove */
  }
}

/** The bag currently on the counter. */
export const order = $state<Selection & { note: string }>({
  size: '250g',
  roast: 'medium',
  qty: 1,
  note: '',
})
