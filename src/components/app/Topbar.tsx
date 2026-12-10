import { Link, useLocation } from 'react-router'
import { Bell, Check, LogOut, Moon, Plus, Search, Settings, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { ago } from '@/lib/time'
import { useApp } from '@/store/app'
import { allNav } from './nav'
import { initials } from './shared'

function Notifications() {
  const { notifs, actions } = useApp()
  const unread = notifs.filter(n => !n.read).length
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label={`Notifikasi, ${unread} belum dibaca`} className="relative" />}>
        <Bell />
        {unread > 0 && <span className="absolute top-1.5 right-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-destructive px-1 text-[0.625rem] font-semibold text-white tabular-nums">{unread}</span>}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-96 max-w-[calc(100vw-2rem)] gap-0 p-0">
        <div className="flex items-center justify-between border-b p-3">
          <h2 className="text-sm font-semibold">Notifikasi</h2>
          <Button variant="text" size="sm" disabled={unread === 0} onClick={actions.readAllNotifs}><Check />Tandai dibaca</Button>
        </div>
        <ul className="max-h-80 overflow-y-auto p-1">
          {notifs.map(n => (
            <li key={n.id}>
              <Link to={n.to} onClick={() => actions.readNotif(n.id)} className="flex items-start gap-3 rounded p-3 text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">
                <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${n.read ? 'bg-transparent' : 'bg-primary'}`} />
                <span><span className="block text-pretty">{n.text}</span><span className="text-xs text-muted-foreground">{ago(n.at)}</span></span>
              </Link>
            </li>
          ))}
          {notifs.length === 0 && <li className="px-3 py-10 text-center text-sm text-muted-foreground">Tidak ada notifikasi</li>}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

export function Topbar({ onPalette, onNewTask }: { onPalette: () => void; onNewTask: () => void }) {
  const { pathname } = useLocation()
  const { resolvedTheme, setTheme } = useTheme()
  const { settings } = useApp()
  const current = allNav.find(i => (i.end ? pathname === i.to : pathname.startsWith(i.to)))
  const dark = resolvedTheme === 'dark'
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-md lg:px-6">
      <SidebarTrigger className="-ml-2 size-10" />
      <Breadcrumb className="hidden sm:block">
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink render={<Link to="/app" />}>Rangka</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>{current?.label ?? 'Ringkasan'}</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="ml-auto flex items-center gap-1">
        <Button variant="outline" onClick={onPalette} className="hidden w-56 justify-between font-normal text-muted-foreground md:inline-flex">
          <span className="inline-flex items-center gap-2"><Search />Cari atau jalankan…</span>
          <kbd className="rounded bg-muted px-1.5 py-0.5 text-[0.6875rem] font-medium">⌘K</kbd>
        </Button>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Cari" onClick={onPalette}><Search /></Button>
        <Button size="sm" className="mx-1 hidden sm:inline-flex" onClick={onNewTask}><Plus />Tugas baru</Button>
        <Notifications />
        <Button variant="ghost" size="icon" aria-label={dark ? 'Pakai tema terang' : 'Pakai tema gelap'} onClick={() => setTheme(dark ? 'light' : 'dark')}>
          <span key={String(dark)} className="animate-icon-in grid place-items-center">{dark ? <Sun /> : <Moon />}</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Menu akun" className="rounded-full" />}>
            <span className="grid size-8 place-items-center rounded-full bg-secondary text-xs font-semibold">{initials(settings.name)}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="py-2"><span className="block text-sm font-medium text-foreground">{settings.name}</span><span className="block font-normal">{settings.email}</span></DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link to="/app/pengaturan" />}><Settings />Pengaturan</DropdownMenuItem>
            <DropdownMenuItem render={<Link to="/" />}><LogOut />Keluar</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
