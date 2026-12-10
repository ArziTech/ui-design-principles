import { useCallback, useEffect, useRef, useState } from 'react'
import { inBox, inSafeZone, type Pt } from '../lib/safeZone'

/**
 * Pointer-intent handling for hover menus (controlled Base UI NavigationMenu).
 * - Five-point safe zone: while the pointer keeps heading toward the open popup, hover-driven switches/closes are held back.
 * - The zone is recomputed on every pointer move, so turning away drops protection immediately (no long close delay).
 * - If the pointer stops inside the zone, the held-back change is applied after `stopMs` (default 50ms) so items never feel dead.
 */
export function useIntentMenu<V extends string>(stopMs = 50) {
  const [value, setValue] = useState<V | null>(null)
  const popupRef = useRef<HTMLDivElement | null>(null)
  const last = useRef<Pt | null>(null)
  const safe = useRef(false)
  const pending = useRef<{ next: V | null } | null>(null)
  const timer = useRef(0)

  const apply = useCallback(() => {
    window.clearTimeout(timer.current)
    const p = pending.current
    pending.current = null
    safe.current = false
    if (p) setValue(p.next)
  }, [])

  useEffect(() => {
    if (value == null) return
    const move = (e: PointerEvent) => {
      const p = { x: e.clientX, y: e.clientY }
      const r = popupRef.current?.getBoundingClientRect()
      if (r && inBox(p, r)) { safe.current = false; pending.current = null }
      else safe.current = !!(r && last.current && inSafeZone(last.current, p, r))
      last.current = p
      window.clearTimeout(timer.current)
      if (pending.current) { if (safe.current) timer.current = window.setTimeout(apply, stopMs); else apply() }
    }
    window.addEventListener('pointermove', move)
    return () => { window.removeEventListener('pointermove', move); window.clearTimeout(timer.current); last.current = null; safe.current = false; pending.current = null }
  }, [value, stopMs, apply])

  const onValueChange = (next: V | null, d: { reason: string; cancel: () => void }) => {
    if (d.reason === 'trigger-hover' && value != null && next !== value && safe.current) {
      d.cancel()
      pending.current = { next }
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(apply, stopMs)
      return
    }
    pending.current = null
    setValue(next)
  }

  return { value, onValueChange, popupRef }
}
