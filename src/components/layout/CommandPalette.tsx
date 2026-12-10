import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { useNavigate } from 'react-router'
import { CornerDownLeft, Handshake, Search } from 'lucide-react'
import { useCrm } from '../../store/crm'

export interface Command { id: string; group: 'Navigasi' | 'Aksi' | 'Deal'; label: string; icon: ComponentType<{ size?: number }>; keys: string[]; run: () => void }

export function CommandPalette({ open, onClose, commands }: { open: boolean; onClose: () => void; commands: Command[] }) {
  const { deals, setQuery } = useCrm()
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)

  const items = useMemo(() => {
    const t = q.trim().toLowerCase()
    const cmds = commands.filter(c => !t || c.label.toLowerCase().includes(t))
    const found: Command[] = t
      ? deals.filter(d => [d.company, d.name].some(s => s.toLowerCase().includes(t))).slice(0, 4)
          .map(d => ({ id: `deal-${d.id}`, group: 'Deal', label: `${d.company} — ${d.name}`, icon: Handshake, keys: [], run: () => { setQuery(d.company); nav('/deals') } }))
      : []
    return [...cmds, ...found]
  }, [q, commands, deals, nav, setQuery])

  useEffect(() => { if (open) { setQ(''); setIdx(0) } }, [open])
  useEffect(() => { setIdx(0) }, [q])
  useEffect(() => { listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }) }, [idx])

  if (!open) return null
  const run = (c?: Command) => { if (!c) return; onClose(); c.run() }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx(i => Math.min(items.length - 1, i + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx(i => Math.max(0, i - 1)) }
    else if (e.key === 'Enter') { e.preventDefault(); run(items[idx]) }
    else if (e.key === 'Escape') onClose()
  }

  const groups = ['Navigasi', 'Aksi', 'Deal'].map(g => ({ g, list: items.filter(i => i.group === g) })).filter(x => x.list.length)

  return (
    <div className="animate-fade-in fixed inset-0 z-[60] flex items-start justify-center bg-black/50 p-4 pt-[12vh] backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal aria-label="Command palette" onClick={e => e.stopPropagation()} onKeyDown={onKey}
        className="animate-pop-in w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-raised dark:border-zinc-700 dark:bg-zinc-800">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Ketik perintah atau cari…" role="combobox" aria-expanded aria-controls="cmd-list"
            className="w-full rounded-lg bg-slate-100 py-3 pl-10 pr-3 text-sm outline-none dark:bg-zinc-800" />
        </div>
        <ul id="cmd-list" role="listbox" ref={listRef} className="mt-2 max-h-80 overflow-y-auto">
          {groups.map(({ g, list }, gi) => (
            <li key={g} role="presentation" className={gi ? 'mt-1 border-t border-slate-100 pt-1 dark:border-zinc-700' : ''}>
              <p className="px-3 py-2 text-xs font-medium text-slate-500 dark:text-zinc-400">{g}</p>
              <ul role="group" aria-label={g}>
                {list.map(c => {
                  const i = items.indexOf(c), Icon = c.icon
                  return (
                    <li key={c.id} role="option" aria-selected={i === idx} onMouseMove={() => setIdx(i)} onClick={() => run(c)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${i === idx ? 'bg-slate-100 dark:bg-zinc-800' : ''}`}>
                      <Icon size={18} /><span className="flex-1">{c.label}</span>
                      {i === idx && c.keys.length === 0 && <CornerDownLeft size={14} className="text-slate-400" />}
                      <span className="flex gap-1">{c.keys.map((k, n) => <kbd key={n} className="min-w-5 rounded bg-slate-100 px-1.5 py-0.5 text-center text-xs font-medium uppercase text-slate-500 dark:bg-zinc-800 dark:text-zinc-400">{k}</kbd>)}</span>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
          {items.length === 0 && <li className="px-3 py-8 text-center text-sm text-slate-400">Tidak ada hasil untuk “{q}”</li>}
        </ul>
      </div>
    </div>
  )
}
