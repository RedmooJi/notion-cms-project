import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { GitBranch } from 'lucide-react'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="space-y-6 px-4 py-12 text-center sm:px-6 sm:py-16 md:py-24">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex justify-center">
          <Badge variant="secondary">Next.js 16 스타터킷</Badge>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          모던 웹 개발을<br /> 빠르게 시작하세요
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Next.js 16 + TypeScript + Tailwind CSS v4 + shadcn/ui로 구성된 완전한 스타터킷.
          <br />
          프로덕션 레벨의 웹 애플리케이션을 몇 분 안에 시작할 수 있습니다.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/dashboard">시작하기</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/about">소개 보기</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/login">로그인</Link>
        </Button>
      </div>

      <div className="mx-auto max-w-4xl pt-8">
        <div className="rounded-lg border bg-card p-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {['Next.js 16', 'React 19', 'TypeScript', 'Tailwind v4', 'shadcn/ui', 'lucide-react'].map(
              tech => (
                <div key={tech} className="flex items-center justify-center">
                  <Badge variant="outline">{tech}</Badge>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
