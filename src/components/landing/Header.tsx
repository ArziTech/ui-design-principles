import { useState } from 'react'
import { Link } from 'react-router'
import { BarChart3, ChevronRight, KanbanSquare, ListChecks, Menu, Users } from 'lucide-react'
import { NavigationMenu as NavPrimitive } from '@base-ui/react/navigation-menu'
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useIntentMenu } from '@/hooks/useIntentMenu'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { Container } from './Section'

const features = [
  { icon: KanbanSquare, title: 'Papan kanban', desc: 'Seret kartu antar tahap, urutan tersimpan.', href: '#fitur' },
  { icon: ListChecks, title: 'Tugas & tenggat', desc: 'Hapus tanpa takut, selalu bisa diurungkan.', href: '#fitur' },
  { icon: BarChart3, title: 'Laporan sprint', desc: 'Burndown dan kecepatan tanpa spreadsheet.', href: '#fitur' },
  { icon: Users, title: 'Beban kerja tim', desc: 'Lihat siapa kewalahan sebelum terlambat.', href: '#fitur' },
]
const integrations = ['Slack', 'GitHub', 'Figma', 'Kalender']
const links = [{ label: 'Harga', href: '#harga' }, { label: 'Pertanyaan', href: '#faq' }]

const row = 'flex w-full items-start gap-3 rounded p-2 text-left text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-accent'

function Integrations() {
  const nav = useIntentMenu<string>()
  return (
    <NavPrimitive.Root orientation="vertical" value={nav.value} onValueChange={nav.onValueChange}>
      <NavPrimitive.List>
        <NavPrimitive.Item value="integrasi">
          <NavPrimitive.Trigger className={row}>
            <span className="flex-1"><span className="block font-medium">Integrasi</span><span className="block text-xs text-muted-foreground">Hubungkan alat yang sudah dipakai.</span></span>
            <NavPrimitive.Icon className="mt-0.5 text-muted-foreground"><ChevronRight className="size-4" /></NavPrimitive.Icon>
          </NavPrimitive.Trigger>
          <NavPrimitive.Content className="w-44 p-1 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0">
            <ul>
              {integrations.map(i => (
                <li key={i}><NavPrimitive.Link href="#fitur" className="block rounded px-3 py-2 text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">{i}</NavPrimitive.Link></li>
              ))}
            </ul>
          </NavPrimitive.Content>
        </NavPrimitive.Item>
      </NavPrimitive.List>
      <NavPrimitive.Portal>
        <NavPrimitive.Positioner side="right" align="start" sideOffset={8} alignOffset={-8} collisionPadding={16}
          className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) before:absolute before:inset-y-0 before:-left-2 before:w-2 data-instant:transition-none">
          <NavPrimitive.Popup ref={nav.popupRef} className="relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl bg-popover text-popover-foreground shadow-raised ring-1 ring-foreground/10 transition-[opacity,transform,width,height] duration-300 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <NavPrimitive.Viewport className="relative h-full w-full overflow-hidden" />
          </NavPrimitive.Popup>
        </NavPrimitive.Positioner>
      </NavPrimitive.Portal>
    </NavPrimitive.Root>
  )
}

function DesktopNav() {
  const nav = useIntentMenu<string>()
  return (
    <NavigationMenu className="hidden lg:flex" value={nav.value} onValueChange={nav.onValueChange} popupRef={nav.popupRef}>
      <NavigationMenuList className="gap-1">
        <NavigationMenuItem value="produk">
          <NavigationMenuTrigger>Produk</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-96 gap-0.5 p-2">
              {features.map(f => (
                <li key={f.title}>
                  <NavigationMenuLink href={f.href} className="items-start gap-3 p-2">
                    <f.icon className="mt-0.5 size-4 shrink-0 text-brand" />
                    <span><span className="block text-sm font-medium">{f.title}</span><span className="block text-xs text-muted-foreground">{f.desc}</span></span>
                  </NavigationMenuLink>
                </li>
              ))}
              <li><Integrations /></li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        {links.map(l => (
          <NavigationMenuItem key={l.href}>
            <NavigationMenuLink href={l.href} className={navigationMenuTriggerStyle()}>{l.label}</NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center gap-6">
        <Link to="/" aria-label="Rangka, beranda" className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"><Logo /></Link>
        <DesktopNav />
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" className="hidden sm:inline-flex" render={<Link to="/app" />} nativeButton={false}>Masuk</Button>
          <Button className="hidden sm:inline-flex" render={<Link to="/app" />} nativeButton={false}>Mulai gratis</Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Buka menu" />}><Menu /></SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader><SheetTitle><Logo /></SheetTitle></SheetHeader>
              <nav className="grid gap-1 px-4">
                {[...features.map(f => ({ label: f.title, href: f.href })), ...links].map(l => (
                  <a key={l.label} href={l.href} onClick={() => setOpen(false)} className={cn('flex h-11 items-center rounded-lg px-3 text-sm font-medium outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring')}>{l.label}</a>
                ))}
              </nav>
              <div className="mt-auto grid gap-2 p-4">
                <Button render={<Link to="/app" />} nativeButton={false}>Mulai gratis</Button>
                <Button variant="outline" render={<Link to="/app" />} nativeButton={false}>Masuk</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  )
}
