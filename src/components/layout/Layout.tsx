import { useEffect, useMemo, useRef, useState } from 'react'
import { Outlet, useNavigate } from 'react-router'
import { BarChart3, CalendarPlus, CheckSquare, Handshake, LayoutDashboard, Moon, Plus, Settings, UserPlus, Users } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { CommandPalette, type Command } from './CommandPalette'
import { DealForm } from '../forms/DealForm'
import { ContactForm } from '../forms/ContactForm'
import { ScheduleDrawer } from '../forms/ScheduleDrawer'
import { useCrm } from '../../store/crm'

export function Layout() {
  const nav = useNavigate()
  const { toggleTheme } = useCrm()
  const [menu, setMenu] = useState(false)
  const [palette, setPalette] = useState(false)
  const [modal, setModal] = useState<null | 'deal' | 'contact' | 'meeting'>(null)

  const commands = useMemo<Command[]>(() => [
    { id: 'n-dash', group: 'Navigasi', label: 'Dashboard', icon: LayoutDashboard, keys: ['g', 'd'], run: () => nav('/') },
    { id: 'n-kontak', group: 'Navigasi', label: 'Kontak', icon: Users, keys: ['g', 'k'], run: () => nav('/kontak') },
    { id: 'n-deals', group: 'Navigasi', label: 'Deals', icon: Handshake, keys: ['g', 'e'], run: () => nav('/deals') },
    { id: 'n-tugas', group: 'Navigasi', label: 'Tugas', icon: CheckSquare, keys: ['g', 't'], run: () => nav('/tugas') },
    { id: 'n-laporan', group: 'Navigasi', label: 'Laporan', icon: BarChart3, keys: ['g', 'l'], run: () => nav('/laporan') },
    { id: 'n-set', group: 'Navigasi', label: 'Pengaturan', icon: Settings, keys: ['g', 's'], run: () => nav('/pengaturan') },
    { id: 'a-deal', group: 'Aksi', label: 'Deal baru', icon: Plus, keys: ['n'], run: () => setModal('deal') },
    { id: 'a-kontak', group: 'Aksi', label: 'Kontak baru', icon: UserPlus, keys: ['c'], run: () => setModal('contact') },
    { id: 'a-meet', group: 'Aksi', label: 'Jadwalkan meeting', icon: CalendarPlus, keys: ['m'], run: () => setModal('meeting') },
    { id: 'a-tema', group: 'Aksi', label: 'Ganti tema', icon: Moon, keys: ['d'], run: toggleTheme },
  ], [nav, toggleTheme])

  const cmdRef = useRef(commands)
  useEffect(() => { cmdRef.current = commands }, [commands])

  useEffect(() => {
    let pendingG = false
    let timer: ReturnType<typeof setTimeout>
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(p => !p); return }
      const t = e.target as HTMLElement
      if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable || document.querySelector('[role="dialog"]')) return
      const k = e.key.toLowerCase()
      if (pendingG) {
        pendingG = false
        const c = cmdRef.current.find(x => x.keys.length === 2 && x.keys[1] === k)
        if (c) { e.preventDefault(); c.run() }
        return
      }
      if (k === 'g') { pendingG = true; clearTimeout(timer); timer = setTimeout(() => { pendingG = false }, 1000); return }
      const c = cmdRef.current.find(x => x.keys.length === 1 && x.keys[0] === k)
      if (c) { e.preventDefault(); c.run() }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); clearTimeout(timer) }
  }, [])

  return (
    <div className="min-h-screen">
      <Sidebar open={menu} onClose={() => setMenu(false)} />
      <div className="lg:pl-60">
        <Topbar onMenu={() => setMenu(true)} onPalette={() => setPalette(true)} />
        <div className="relative mx-auto max-w-7xl">
          <div aria-hidden className="pattern pattern-grid pattern-fade-top bottom-auto h-80 [--pat-size:16px] [--pat-x:var(--pat-size)] [--pat-y:var(--pat-size)] lg:[--pat-size:24px]" />
          <main className="relative space-y-6 p-4 lg:p-6"><Outlet /></main>
        </div>
      </div>
      <CommandPalette open={palette} onClose={() => setPalette(false)} commands={commands} />
      {modal === 'deal' && <DealForm onClose={() => setModal(null)} />}
      {modal === 'contact' && <ContactForm onClose={() => setModal(null)} />}
      {modal === 'meeting' && <ScheduleDrawer onClose={() => setModal(null)} />}
    </div>
  )
}
