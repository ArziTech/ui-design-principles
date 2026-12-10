import { NavLink } from 'react-router'
import { NavigationMenu } from '@base-ui/react/navigation-menu'
import { useIntentMenu } from '../../hooks/useIntentMenu'
import { BarChart3, CheckSquare, ChevronDown, ChevronRight, Handshake, Settings, Users, type LucideIcon } from 'lucide-react'

interface Sub { label: string; to: string }
interface Item { label: string; to: string; desc: string; icon: LucideIcon; sub?: Sub[] }
const groups: { label: string; items: Item[] }[] = [
  { label: 'Penjualan', items: [
    { label: 'Deals', to: '/deals', desc: 'Pipeline dan tahap penawaran.', icon: Handshake },
    { label: 'Kontak', to: '/kontak', desc: 'Daftar klien dan prospek.', icon: Users },
    { label: 'Laporan', to: '/laporan', desc: 'Ringkasan performa dan ekspor.', icon: BarChart3, sub: [{ label: 'Pendapatan', to: '/laporan' }, { label: 'Sumber lead', to: '/laporan' }, { label: 'Funnel penjualan', to: '/laporan' }, { label: 'Ekspor CSV', to: '/laporan' }] },
  ] },
  { label: 'Kerja', items: [
    { label: 'Tugas', to: '/tugas', desc: 'Daftar tugas dan tenggat.', icon: CheckSquare },
    { label: 'Pengaturan', to: '/pengaturan', desc: 'Profil dan preferensi.', icon: Settings },
  ] },
]

const trigger = 'press flex h-9 items-center gap-1 rounded-lg px-3 text-sm font-medium text-slate-600 outline-none hover:bg-slate-100 data-popup-open:bg-slate-100 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:data-popup-open:bg-zinc-800'

const row = 'flex w-full items-start gap-3 rounded px-3 py-2 text-left hover:bg-slate-100 data-popup-open:bg-slate-100 dark:hover:bg-zinc-700 dark:data-popup-open:bg-zinc-700'
const popup = 'relative rounded-xl border border-slate-200 bg-white shadow-raised transition-[opacity,transform,width,height] duration-300 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 dark:border-zinc-700 dark:bg-zinc-800'

function Label({ i }: { i: Item }) {
  return (
    <>
      <i.icon size={18} className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-300" />
      <span className="flex-1"><span className="block text-sm font-medium">{i.label}</span><span className="block text-xs text-slate-500 dark:text-zinc-400">{i.desc}</span></span>
    </>
  )
}

function SubMenu({ item }: { item: Item & { sub: Sub[] } }) {
  const nav = useIntentMenu<string>()
  return (
    <NavigationMenu.Root orientation="vertical" value={nav.value} onValueChange={nav.onValueChange}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="sub">
          <NavigationMenu.Trigger className={row}>
            <Label i={item} />
            <NavigationMenu.Icon className="mt-0.5 text-slate-400"><ChevronRight size={16} /></NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content className="w-48 p-2 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0">
            <ul>
              {item.sub.map(x => (
                <li key={x.label}>
                  <NavigationMenu.Link render={<NavLink to={x.to} />} className="block rounded px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-zinc-700">{x.label}</NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner side="right" align="start" sideOffset={8} alignOffset={-8} collisionPadding={16}
          className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) before:absolute before:inset-y-0 before:-left-2 before:w-2 data-instant:transition-none">
          <NavigationMenu.Popup ref={nav.popupRef} className={`h-(--popup-height) w-(--popup-width) origin-(--transform-origin) ${popup}`}>
            <NavigationMenu.Viewport className="relative h-full w-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}

export function NavMenu() {
  const nav = useIntentMenu<string>()
  return (
    <NavigationMenu.Root className="hidden lg:block" value={nav.value} onValueChange={nav.onValueChange}>
      <NavigationMenu.List className="flex items-center gap-1">
        {groups.map(g => (
          <NavigationMenu.Item key={g.label} value={g.label}>
            <NavigationMenu.Trigger className={trigger}>
              {g.label}
              <NavigationMenu.Icon className="transition-transform duration-200 data-popup-open:rotate-180"><ChevronDown size={14} /></NavigationMenu.Icon>
            </NavigationMenu.Trigger>
            <NavigationMenu.Content className="w-72 p-2 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0">
              <ul>
                {g.items.map(i => (
                  <li key={i.to}>
                    {i.sub ? <SubMenu item={{ ...i, sub: i.sub }} /> : (
                      <NavigationMenu.Link render={<NavLink to={i.to} />} className={row}><Label i={i} /></NavigationMenu.Link>
                    )}
                  </li>
                ))}
              </ul>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
        <NavigationMenu.Item>
          <NavigationMenu.Link render={<NavLink to="/" end />} className={`${trigger} aria-[current=page]:text-indigo-700 dark:aria-[current=page]:text-indigo-300`}>Dashboard</NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner sideOffset={8} collisionPadding={16}
          className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left] duration-300 ease-out before:absolute before:inset-x-0 before:-top-2 before:h-2 data-instant:transition-none">
          <NavigationMenu.Popup ref={nav.popupRef} className={`h-(--popup-height) w-(--popup-width) origin-(--transform-origin) ${popup}`}>
            <NavigationMenu.Viewport className="relative h-full w-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}
