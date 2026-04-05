import { Button } from '@/components/ui/button'
import { GitBranch, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export function Cta() {
  return (
    <section className="border-t bg-primary px-4 py-12 text-primary-foreground sm:px-6 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">지금 시작하세요</h2>
        <p className="mt-4 text-lg opacity-90">
          Next.js 스타터킷으로 몇 분 안에 모던 웹 애플리케이션을 만들 수 있습니다.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild variant="secondary" size="lg" className="font-semibold">
            <Link href="/dashboard">대시보드로 이동</Link>
          </Button>
          <Button asChild variant="ghost" size="lg" className="border border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
            <Link href="https://github.com" target="_blank" rel="noreferrer">
              <GitBranch className="mr-2 h-4 w-4" />
              GitHub 저장소
            </Link>
          </Button>
        </div>

        <p className="mt-6 text-xs opacity-75">
          스타터킷 문서와 가이드는 GitHub 저장소를 참고하세요.
        </p>
      </div>
    </section>
  )
}
