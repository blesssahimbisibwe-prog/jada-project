/** Returns true when the visitor asked the OS for reduced motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Duration helper: 0 under reduced motion. */
export function dur(ms: number): number {
  return prefersReducedMotion() ? 0 : ms
}
