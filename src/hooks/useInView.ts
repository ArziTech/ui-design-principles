import { useEffect, useRef, useState } from 'react'

/** True once the element has entered the viewport (one-shot). Used to start counters and entrance motion. */
export function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T | null>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [seen, threshold])
  return { ref, seen }
}
