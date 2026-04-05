'use client'

import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { Layers, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { navLinks, ROUTES } from '@/lib/constants'
import { useState } from 'react'

export function Header() {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Layers className="h-6 w-6" />
          <span className="hidden sm:inline">Next.js</span>
        </Link>

        {/* 데스크탑 네비게이션 */}
        {!isMobile && (
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              {navLinks.map(link => (
                <NavigationMenuItem key={link.href}>
                  <Link href={link.href} legacyBehavior passHref>
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      {link.label}
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        )}

        {/* 액션 버튼 */}
        <div className="flex items-center gap-2">
          {!isMobile && (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href={ROUTES.LOGIN}>로그인</Link>
              </Button>
              <Button asChild size="sm">
                <Link href={ROUTES.REGISTER}>회원가입</Link>
              </Button>
            </>
          )}
          <ThemeToggle />

          {/* 모바일 메뉴 */}
          {isMobile && (
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="메뉴">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>네비게이션</SheetTitle>
                </SheetHeader>
                <nav className="mt-6 space-y-4">
                  {navLinks.map(link => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-muted"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <hr className="my-2 border-border" />
                  <Link
                    href={ROUTES.LOGIN}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-muted"
                  >
                    로그인
                  </Link>
                  <Link
                    href={ROUTES.REGISTER}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-muted"
                  >
                    회원가입
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  )
}
