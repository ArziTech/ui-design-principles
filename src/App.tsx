import { BrowserRouter, Route, Routes } from 'react-router'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppProvider } from '@/store/app'
import LandingPage from '@/pages/landing/LandingPage'

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <AppProvider>
          <BrowserRouter>
            <Routes>
              <Route index element={<LandingPage />} />
            </Routes>
          </BrowserRouter>
          <Toaster position="bottom-right" />
        </AppProvider>
      </TooltipProvider>
    </ThemeProvider>
  )
}
