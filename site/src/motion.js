import { useEffect, useRef, useState } from 'react'

// ── Pausing a section's demos ──────────────────────────────────────────────
/**
 * Demos run unless the reader, or their system, would rather they didn't.
 * Paused, they hold 1.7 s into their own loop — the frame where every tile is
 * mid-move — rather than wherever the clock happened to be, so a still page
 * still shows what each transition does.
 */
const PAUSE_AT = 1700

export function useDemoMotion() {
  const ref = useRef(null)
  const [on, setOn] = useState(true)
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setOn(!q.matches)
    sync()
    q.addEventListener('change', sync)
    return () => q.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    const root = ref.current
    if (on || !root?.getAnimations) return
    // CSS does the pausing (demos/scenes.css); a script's pause() would stop it from resuming them.
    for (const a of root.getAnimations({ subtree: true })) {
      a.currentTime = PAUSE_AT + (a.effect?.getTiming().delay || 0)
    }
  }, [on])
  return [on, () => setOn((v) => !v), ref]
}

// ── Resting off screen ─────────────────────────────────────────────────────
let screen
/**
 * A ref for a demo's outer box: while it's off screen it wears `data-rest`,
 * and demos/scenes.css pauses everything in it. One observer serves them all.
 */
export function restOffScreen(el) {
  screen ??= new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) target.toggleAttribute('data-rest', !isIntersecting)
    },
    // Wake a little early, so a demo is already moving as it scrolls in.
    { rootMargin: '80px' },
  )
  screen.observe(el)
  return () => screen.unobserve(el)
}
