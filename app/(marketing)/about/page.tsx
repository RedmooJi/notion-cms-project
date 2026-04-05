import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'

export const metadata = {
  title: '소개',
  description: 'Next.js 스타터킷에 대한 소개',
}

export default function AboutPage() {
  return (
    <div className="space-y-8 px-4 py-12 sm:px-6 md:py-24">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Next.js 스타터킷</h1>
        <p className="text-xl text-muted-foreground">
          모던 웹 개발을 위한 완전한 스타터 템플릿
        </p>
      </div>

      <Separator className="mx-auto max-w-3xl" />

      <div className="mx-auto max-w-3xl space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>프로젝트 목표</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              이 프로젝트는 Next.js를 사용하여 빠르고 효율적으로 웹 애플리케이션을 개발할 수 있도록
              설계되었습니다.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                <span>프로덕션 레벨의 코드 베이스</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                <span>재사용 가능한 컴포넌트 시스템</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                <span>타입 안전성과 개발자 경험</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                <span>모던한 UI/UX 디자인</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>기술 스택</CardTitle>
            <CardDescription>최신 기술을 사용한 견고한 스택</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                'Next.js 16',
                'React 19',
                'TypeScript',
                'Tailwind CSS v4',
                'shadcn/ui',
                'React Hook Form',
                'Zod',
                'Zustand',
                'date-fns',
              ].map(tech => (
                <Badge key={tech} variant="secondary" className="w-fit px-3 py-1">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>주요 기능</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-semibold">컴포넌트 시스템</h4>
                <p className="text-sm text-muted-foreground">
                  shadcn/ui 기반의 31개 이상의 UI 컴포넌트
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">다크모드</h4>
                <p className="text-sm text-muted-foreground">
                  next-themes로 구현된 완벽한 다크모드 지원
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">폼 관리</h4>
                <p className="text-sm text-muted-foreground">
                  react-hook-form + Zod로 견고한 폼 검증
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">상태 관리</h4>
                <p className="text-sm text-muted-foreground">
                  Zustand로 간단한 전역 상태 관리
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">레이아웃</h4>
                <p className="text-sm text-muted-foreground">
                  마케팅, 인증, 대시보드 레이아웃 제공
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold">커스텀 훅</h4>
                <p className="text-sm text-muted-foreground">
                  SSR-safe 훅과 유틸리티 함수 포함
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>로딩 상태 데모</CardTitle>
            <CardDescription>Skeleton 컴포넌트 사용 예시</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
