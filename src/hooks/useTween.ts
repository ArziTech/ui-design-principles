import { useEffect, useRef, useState } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Eases a number toward `target`. Retargets from the current value if `target` changes mid-flight. */
export function useTween(target: number, ms = 600) {
  const [value, setValue] = useState(0)
  const cur = useRef(0)
  useEffect(() => {
    const from = cur.current, start = performance.now(), dur = reduced() ? 0 : ms
    let id = 0
    const tick = (now: number) => {
      const p = dur === 0 ? 1 : Math.min(1, (now - start) / dur)
      cur.current = from + (target - from) * (1 - (1 - p) ** 3)
      setValue(cur.current)
      if (p < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [target, ms])
  return value
}
