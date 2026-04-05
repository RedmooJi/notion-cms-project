import { Separator } from '@/components/ui/separator'
import { GitBranch } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t bg-background">
      <div className="px-4 py-8 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* 소개 */}
          <div>
            <p className="text-sm font-medium">Next.js 스타터킷</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Next.js 16 기반의 모던 웹 개발 스타터킷
            </p>
          </div>

          {/* 페이지 링크 */}
          <div>
            <p className="text-sm font-medium">페이지</p>
            <nav className="mt-3 space-y-2">
              <Link href="/" className="block text-xs text-muted-foreground transition hover:text-foreground">
                홈
              </Link>
              <Link href="/about" className="block text-xs text-muted-foreground transition hover:text-foreground">
                소개
              </Link>
              <Link href="/dashboard" className="block text-xs text-muted-foreground transition hover:text-foreground">
                대시보드
              </Link>
            </nav>
          </div>

          {/* 인증 링크 */}
          <div>
            <p className="text-sm font-medium">인증</p>
            <nav className="mt-3 space-y-2">
              <Link href="/login" className="block text-xs text-muted-foreground transition hover:text-foreground">
                로그인
              </Link>
              <Link href="/register" className="block text-xs text-muted-foreground transition hover:text-foreground">
                회원가입
              </Link>
            </nav>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {currentYear} REDMOOJI. 모든 권리 보유.
          </p>
          <Link href="https://github.com" target="_blank" rel="noreferrer">
            <GitBranch className="h-5 w-5 text-muted-foreground transition hover:text-foreground" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
