export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function motionDuration(duration: number): number {
  return prefersReducedMotion() ? 0.01 : duration;
}

// Touch devices are almost always the ones paying for animated `filter: blur()` with
// dropped frames (it can't be GPU-composited the way transform/opacity can) — use this to
// skip that specific cost on coarse-pointer/mobile hardware while keeping cheaper effects.
export function isCoarsePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}
