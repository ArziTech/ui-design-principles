import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Card({ title, action, children, className = '' }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${className}`}>
      {title && (
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold">{title}</h2>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}

const tones = {
  gray: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
  blue: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
  green: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  red: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
}
export function Badge({ tone = 'gray', children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>
}
export const stageTone = { Lead: 'gray', Kontak: 'blue', Proposal: 'indigo', Negosiasi: 'amber', Menang: 'green' } as const

export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  const init = name.split(' ').map(w => w[0]).slice(0, 2).join('')
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700 dark:bg-zinc-700 dark:text-zinc-200"
      style={{ width: size, height: size }}>{init}</span>
  )
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-zinc-800">
      <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  )
}

export function Tabs<T extends string>({ items, value, onChange }: { items: T[]; value: T; onChange: (v: T) => void }) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const [box, setBox] = useState<{ x: number; w: number } | null>(null)
  const [ready, setReady] = useState(false)
  useLayoutEffect(() => {
    const el = refs.current[value]
    if (el) setBox({ x: el.offsetLeft, w: el.offsetWidth })
  }, [value, items])
  useEffect(() => { const id = requestAnimationFrame(() => setReady(true)); return () => cancelAnimationFrame(id) }, [])
  return (
    <div className="relative inline-flex rounded-lg bg-slate-100 p-0.5 text-xs dark:bg-black/25">
      {box && <span aria-hidden className={`absolute inset-y-0.5 left-0 rounded-md bg-white shadow-sm dark:bg-zinc-600 ${ready ? 'transition-[transform,width] duration-200 ease-out' : ''}`} style={{ width: box.w, transform: `translateX(${box.x}px)` }} />}
      {items.map(i => (
        <button key={i} ref={el => { refs.current[i] = el }} onClick={() => onChange(i)}
          className={`press relative rounded-md px-2.5 py-1 font-medium tabular-nums transition-colors ${i === value ? '' : 'text-slate-500 dark:text-zinc-400'}`}>{i}</button>
      ))}
    </div>
  )
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div role="dialog" aria-modal className="w-full max-w-md rounded-xl bg-white p-6 shadow-raised dark:bg-zinc-800" onClick={e => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onClose} aria-label="Tutup" className="press grid size-11 place-items-center rounded-lg -m-2 hover:bg-slate-100 dark:hover:bg-zinc-700"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Toast({ message, action, onAction }: { message: string | null; action?: { label: string }; onAction?: () => void }) {
  if (!message) return null
  return (
    <div role="status" className="animate-pop-in fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow-raised dark:bg-zinc-100 dark:text-zinc-900">
      {message}
      {action && <button onClick={onAction} className="press -my-2 -mr-2 rounded-md px-3 py-3 font-semibold text-indigo-300 hover:bg-white/10 dark:text-indigo-600 dark:hover:bg-black/5">{action.label}</button>}
    </div>
  )
}

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-slate-200 dark:bg-zinc-800 ${className}`} />
}

export const inputCls = 'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-800'

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-slate-700 dark:text-zinc-300">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}
    </label>
  )
}

const variants = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
  ghost: 'border border-slate-200 hover:bg-slate-100 dark:border-zinc-700 dark:hover:bg-zinc-800',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
  text: 'text-indigo-600 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-500/10',
  dangerText: 'text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10',
  quiet: 'hover:bg-slate-100 dark:hover:bg-white/10',
}
// `sm` stays visually compact but its hit area is extended to 44px tall via ::before (see tap-target-size.md)
const sizes = {
  md: 'px-3 py-2 text-sm',
  sm: 'relative h-8 px-2.5 text-xs before:absolute before:-inset-x-1 before:-inset-y-1.5 before:content-[\'\']',
}
export function Button({ variant = 'primary', size = 'md', className = '', ...p }: { variant?: keyof typeof variants; size?: keyof typeof sizes } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...p} className={`press inline-flex items-center justify-center gap-1.5 rounded-lg font-medium disabled:opacity-50 ${sizes[size]} ${variants[variant]} ${className}`} />
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={`press relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-zinc-700'}`}>
      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
  )
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div><h1 className="text-xl font-bold">{title}</h1>{subtitle && <p className="text-sm text-slate-500 dark:text-zinc-400">{subtitle}</p>}</div>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  )
}

export function Drawer({ open, onClose, title, description, children, footer }: { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode; footer?: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <div className="animate-fade-in absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <aside role="dialog" aria-modal aria-label={title} className="animate-slide-in absolute inset-y-0 right-0 flex w-full max-w-md flex-col rounded-l-3xl border-l border-slate-200 bg-white p-6 shadow-raised dark:border-zinc-700 dark:bg-zinc-800 max-sm:rounded-none">
        <header className="mb-5 flex items-start justify-between gap-4">
          <div><h3 className="text-lg font-semibold">{title}</h3>{description && <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">{description}</p>}</div>
          <button onClick={onClose} aria-label="Tutup" className="press grid size-11 place-items-center rounded-lg -m-2 hover:bg-slate-100 dark:hover:bg-zinc-700"><X size={18} /></button>
        </header>
        <div className="-mx-1 flex-1 overflow-y-auto px-1">{children}</div>
        {footer && <footer className="mt-4 space-y-2">{footer}</footer>}
      </aside>
    </div>
  )
}
