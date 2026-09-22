'use client'

import { useEffect, useRef } from 'react'

/**
 * Page-wide cyan glow that trails the pointer and leaves a short comet tail. Fixed behind the
 * content (negative z-index). The lead orb is driven by an under-damped spring so it bounces when
 * the cursor stops; each tail segment springs toward the segment ahead of it, so the tail stretches
 * on fast moves and collapses back into the head at rest. Only for fine pointers; with reduced
 * motion the head snaps and the tail is hidden. Transforms are true runtime values, hence inline.
 */

// Spring constants (per second). Low damping relative to stiffness gives the visible bounce.
const STIFFNESS = 120
const DAMPING = 12
// Tail segments are stiffer and better damped so they hug the path instead of wobbling.
const TAIL_STIFFNESS = 220
const TAIL_DAMPING = 22
const MAX_DT = 1 / 30

// Literal class lists per segment (rule 2: no dynamically built class names). Index 0 is the head.
const SEGMENTS = [
  'size-[12vw] max-w-[160px] max-h-[160px] opacity-100',
  'size-[10vw] max-w-[132px] max-h-[132px] opacity-70',
  'size-[8vw] max-w-[104px] max-h-[104px] opacity-50',
  'size-[6vw] max-w-[76px] max-h-[76px] opacity-30',
  'size-[4vw] max-w-[48px] max-h-[48px] opacity-15',
] as const

const BASE =
  'pointer-events-none fixed top-0 left-0 z-[-1] rounded-full blur-[20px] will-change-transform bg-[radial-gradient(circle,rgba(52,231,255,0.14),transparent_65%)]'

export default function CursorOrb() {
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = wrap.current
    if (!root || !window.matchMedia('(pointer: fine)').matches) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = Array.from(root.children) as HTMLElement[]
    // Start roughly where the hero's static orb used to sit so the page looks the same on load.
    const target = { x: window.innerWidth * 0.18, y: window.innerHeight * 0.15 }
    const pos = nodes.map(() => ({ ...target }))
    const vel = nodes.map(() => ({ x: 0, y: 0 }))
    let frame = 0
    let last = 0

    const paint = () => {
      for (let i = 0; i < nodes.length; i++) {
        // Centre on the point in CSS (-50%/-50%) so no size measurement is needed.
        nodes[i].style.transform = `translate3d(${pos[i].x}px, ${pos[i].y}px, 0) translate(-50%, -50%)`
      }
    }
    const step = (i: number, to: { x: number; y: number }, k: number, c: number, dt: number) => {
      // Semi-implicit Euler: a = -k·x − c·v, then v += a·dt, x += v·dt.
      vel[i].x += (-(pos[i].x - to.x) * k - vel[i].x * c) * dt
      vel[i].y += (-(pos[i].y - to.y) * k - vel[i].y * c) * dt
      pos[i].x += vel[i].x * dt
      pos[i].y += vel[i].y * dt
    }
    const tick = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, MAX_DT)
      last = now
      step(0, target, STIFFNESS, DAMPING, dt)
      for (let i = 1; i < nodes.length; i++) step(i, pos[i - 1], TAIL_STIFFNESS, TAIL_DAMPING, dt)
      paint()
      const settled = pos.every(
        (p, i) =>
          Math.abs(target.x - p.x) < 0.3 &&
          Math.abs(target.y - p.y) < 0.3 &&
          Math.abs(vel[i].x) < 2 &&
          Math.abs(vel[i].y) < 2,
      )
      if (settled) {
        for (let i = 0; i < nodes.length; i++) {
          pos[i].x = target.x
          pos[i].y = target.y
          vel[i].x = vel[i].y = 0
        }
        paint()
        frame = 0
        last = 0
      } else {
        frame = requestAnimationFrame(tick)
      }
    }
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      if (reduce) {
        pos[0].x = target.x
        pos[0].y = target.y
        paint()
      } else if (!frame) {
        frame = requestAnimationFrame(tick)
      }
    }

    paint()
    root.style.opacity = '1'
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={wrap} aria-hidden className="opacity-0 transition-opacity duration-700">
      {SEGMENTS.map((cls, i) => (
        <div
          key={cls}
          className={`${BASE} ${cls} ${i > 0 ? 'motion-reduce:hidden' : ''}`.trim()}
        />
      ))}
    </div>
  )
}
