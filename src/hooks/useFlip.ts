import { useLayoutEffect, useRef } from 'react'

/**
 * FLIP for lists: when `order` changes, items that stayed on screen slide from their old position to the new one.
 * Usage: const flip = useFlip(ids.join()); <tr key={id} ref={flip(id)}>
 */
export function useFlip(order: string, ms = 250) {
  const els = useRef(new Map<string, HTMLElement>())
  const tops = useRef(new Map<string, number>())
  useLayoutEffect(() => {
    const next = new Map<string, number>()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    els.current.forEach((el, k) => {
      const top = el.getBoundingClientRect().top
      next.set(k, top)
      const old = tops.current.get(k)
      if (old !== undefined && old !== top && !reduce) el.animate([{ transform: `translateY(${old - top}px)` }, { transform: 'none' }], { duration: ms, easing: 'ease-out' })
    })
    tops.current = next
  }, [order, ms])
  return (key: string) => (el: HTMLElement | null) => { if (el) els.current.set(key, el); else els.current.delete(key) }
}
