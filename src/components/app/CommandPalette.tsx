import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { useTheme } from 'next-themes'
import { Moon, Plus } from 'lucide-react'
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from '@/components/ui/command'
import { allNav } from './nav'

/** ⌘K / Ctrl+K opens it; "g" then a letter jumps to a page (see nav.ts keys). */
export function CommandPalette({ open, onOpenChange, onNewTask }: { open: boolean; onOpenChange: (o: boolean) => void; onNewTask: () => void }) {
  const nav = useNavigate()
  const { resolvedTheme, setTheme } = useTheme()
  const [pendingG, setPendingG] = useState(false)

  const go = useMemo(() => Object.fromEntries(allNav.filter(i => i.keys).map(i => [i.keys!.split(' ')[1], i.to])), [])

  useEffect(() => {
    let timer = 0
    let g = false
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); onOpenChange(!open); return }
      const el = e.target as HTMLElement
      if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable || document.querySelector('[role="dialog"]')) return
      const k = e.key.toLowerCase()
      if (g) { g = false; setPendingG(false); const to = go[k]; if (to) { e.preventDefault(); nav(to) } return }
      if (k === 'g') { g = true; setPendingG(true); window.clearTimeout(timer); timer = window.setTimeout(() => { g = false; setPendingG(false) }, 1000); return }
      if (k === 'n') { e.preventDefault(); onNewTask() }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); window.clearTimeout(timer) }
  }, [open, onOpenChange, onNewTask, nav, go])

  const run = (fn: () => void) => { onOpenChange(false); fn() }
  return (
    <>
      <CommandDialog open={open} onOpenChange={onOpenChange} title="Perintah" description="Cari halaman atau aksi" className="sm:max-w-lg">
        <Command>
        <CommandInput placeholder="Cari halaman atau aksi…" />
        <CommandList>
          <CommandEmpty>Tidak ada hasil.</CommandEmpty>
          <CommandGroup heading="Navigasi">
            {allNav.map(i => (
              <CommandItem key={i.to} value={i.label} onSelect={() => run(() => nav(i.to))}>
                <i.icon /> {i.label}<CommandShortcut>{i.keys}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Aksi">
            <CommandItem value="Tugas baru" onSelect={() => run(onNewTask)}><Plus /> Tugas baru<CommandShortcut>n</CommandShortcut></CommandItem>
            <CommandItem value="Ganti tema" onSelect={() => run(() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'))}><Moon /> Ganti tema</CommandItem>
          </CommandGroup>
        </CommandList>
        </Command>
      </CommandDialog>
      {pendingG && <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-popover px-3 py-2 text-sm shadow-raised ring-1 ring-foreground/10">g … lalu r, p, b, t, i, l, atau s</div>}
    </>
  )
}
