import { Link, NavLink, useLocation } from 'react-router'
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar'
import { Progress } from '@/components/ui/progress'
import { Logo } from '@/components/landing/Logo'
import { mainNav, teamNav, type NavItem } from './nav'

function Group({ label, items }: { label: string; items: NavItem[] }) {
  const { pathname } = useLocation()
  const { setOpenMobile } = useSidebar()
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map(i => {
            const active = i.end ? pathname === i.to : pathname.startsWith(i.to)
            return (
              <SidebarMenuItem key={i.to}>
                <SidebarMenuButton isActive={active} render={<NavLink to={i.to} end={i.end} onClick={() => setOpenMobile(false)} />} className="data-active:bg-primary/10 data-active:font-medium data-active:text-brand">
                  <i.icon className="size-4" /><span>{i.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="h-16 justify-center border-b px-4">
        <Link to="/" aria-label="Rangka, ke beranda" className="w-fit rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"><Logo /></Link>
      </SidebarHeader>
      <SidebarContent className="px-2 py-2">
        <Group label="Kerja" items={mainNav} />
        <Group label="Tim" items={teamNav} />
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="rounded-lg border bg-muted/40 p-3 text-sm">
          <p className="font-medium">Sprint 14</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Berakhir 19 Des · 6 hari lagi</p>
          <Progress value={57} className="mt-3" />
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
