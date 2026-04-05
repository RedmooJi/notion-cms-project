'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { TooltipProvider } from '@/components/ui/tooltip'

interface ProvidersProps {
  children: React.ReactNode
}

/**
 * 전역 Provider 래퍼
 * - ThemeProvider (next-themes): 다크모드 관리
 * - TooltipProvider: Tooltip 기능 활성화
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <TooltipProvider>{children}</TooltipProvider>
    </NextThemesProvider>
  )
}
