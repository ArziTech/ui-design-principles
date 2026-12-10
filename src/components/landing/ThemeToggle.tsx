import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === 'dark'
  return (
    <Button variant="ghost" size="icon" aria-label={dark ? 'Pakai tema terang' : 'Pakai tema gelap'} onClick={() => setTheme(dark ? 'light' : 'dark')}>
      <span key={String(dark)} className="animate-icon-in grid place-items-center">{dark ? <Sun /> : <Moon />}</span>
    </Button>
  )
}
