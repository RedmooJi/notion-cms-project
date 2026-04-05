# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Next.js 16 + React 19 + TypeScript 기반의 모던 웹 애플리케이션 스타터킷입니다. shadcn/ui, Tailwind CSS v4, React Hook Form + Zod로 구성되어 있으며, 사용자 인증 및 대시보드 기능을 포함합니다.

## 개발 환경 및 설정

### 필수 명령어
- `npm run dev` - 개발 서버 실행 (localhost:3000)
- `npm run build` - 프로덕션 빌드
- `npm start` - 빌드된 프로덕션 서버 실행
- `npm run lint` - ESLint 실행

### 중요 참고사항 (AGENTS.md)
**Next.js 16은 API와 규칙이 이전 버전과 크게 다릅니다.** 코드 작성 전 `node_modules/next/dist/docs/`의 관련 가이드를 반드시 읽으세요. 특히 deprecated API 사용에 주의하세요.

## 프로젝트 구조 및 아키텍처

```
app/
├── (marketing)/        # 마케팅 페이지 (퍼블릭)
│   ├── layout.tsx
│   ├── page.tsx        # 랜딩페이지
│   └── about/
├── (auth)/            # 인증 관련 페이지
│   ├── layout.tsx
│   ├── login/page.tsx
│   └── register/page.tsx
├── (dashboard)/       # 대시보드 (인증 필요)
│   ├── layout.tsx
│   ├── dashboard/page.tsx
│   └── settings/page.tsx
├── layout.tsx         # 루트 레이아웃 (Providers, Sonner Toaster 포함)
├── error.tsx          # 에러 바운더리
└── not-found.tsx      # 404 페이지

components/
├── ui/                # shadcn/ui 컴포넌트 + 커스텀 UI 컴포넌트
├── layout/            # 재사용 가능한 레이아웃 컴포넌트
└── sections/          # 페이지별 섹션 컴포넌트

lib/
├── constants.ts       # 사이트 설정, 네비게이션 링크, 대시보드 메뉴
├── validations.ts     # Zod 스키마 (로그인, 회원가입, 프로필 등)
└── utils.ts           # 유틸리티 함수

hooks/
├── use-mobile.ts      # 모바일 반응형 감지
├── use-mounted.ts     # 클라이언트 hydration 감지
├── use-debounce.ts    # 디바운스 유틸
└── use-local-storage.ts # 로컬 스토리지 훅
```

### 라우트 그룹 (Route Groups) 설명
- `(marketing)` - 퍼블릭 마케팅 페이지 (로그인 불필요)
- `(auth)` - 인증 페이지 (로그인, 회원가입)
- `(dashboard)` - 대시보드 및 사용자 페이지 (인증 필요)

각 그룹은 고유한 `layout.tsx`를 가져 독립적인 레이아웃을 적용할 수 있습니다.

## 기술 스택 및 핵심 라이브러리

### UI & 스타일
- **shadcn/ui**: Radix UI + Tailwind CSS 기반 컴포넌트
- **Tailwind CSS v4**: 유틸리티 기반 CSS
- **next-themes**: 다크모드/라이트모드 관리

### 폼 & 검증
- **React Hook Form**: 폼 상태 관리 (효율적인 리렌더링)
- **Zod**: TypeScript-first 스키마 검증
- **@hookform/resolvers**: Zod를 Hook Form과 통합

### 데이터 & UI
- **@tanstack/react-table**: 데이터 테이블 구성
- **cmdk**: 커맨드 팔레트 UI
- **sonner**: 토스트 알림
- **lucide-react**: 아이콘
- **date-fns**: 날짜 유틸

## 개발 규칙

### 코딩 스타일
- **들여쓰기**: 2칸 (공백)
- **타입스크립트**: `any` 타입 금지
- **컴포넌트 네이밍**: PascalCase
- **변수/함수**: camelCase

### 언어 규칙
- **코드 주석**: 한국어
- **커밋 메시지**: 한국어
- **문서화**: 한국어
- **변수명/함수명**: 영어

### UI 컴포넌트 개발
1. **shadcn/ui 우선**: 기존 컴포넌트가 있으면 재사용
2. **커스텀 UI**: `components/ui/` 디렉토리에 배치
3. **재사용성**: 재사용 가능한 컴포넌트는 별도 파일로 분리
4. **반응형**: 모든 컴포넌트는 모바일 반응형 필수

### 폼 개발 패턴
```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginInput } from '@/lib/validations'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'

export default function LoginForm() {
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  function onSubmit(data: LoginInput) {
    // API 호출
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl>
                <Input type="email" placeholder="이메일" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
```

## Providers 구조

`app/layout.tsx`에서 글로벌 Provider들을 초기화합니다:
- **NextThemesProvider**: 다크모드 관리
- **TooltipProvider**: Tooltip 기능 활성화
- **Sonner Toaster**: 토스트 알림

`components/providers.tsx`에서 모든 Provider를 한 곳에서 관리합니다.

## 검증 스키마 위치

`lib/validations.ts`에 모든 Zod 스키마가 중앙집중식으로 관리됩니다:
- `loginSchema` / `LoginInput`
- `registerSchema` / `RegisterInput`
- `profileSchema` / `ProfileInput`
- `changePasswordSchema` / `ChangePasswordInput`
- `notificationSchema` / `NotificationSettings`

새로운 폼을 만들 때는 먼저 여기에 스키마를 정의하세요.

## 상수 관리

`lib/constants.ts`에서 다음을 관리합니다:
- `siteConfig`: 사이트 메타데이터 (이름, 설명, URL, 소셜 링크)
- `navLinks`: 퍼블릭 네비게이션 링크
- `dashboardNav`: 대시보드 사이드바 메뉴

이를 통해 레이아웃, 메타데이터, 네비게이션을 중앙에서 관리할 수 있습니다.

## 주요 버그 수정 이력

### FormControl의 Slot 임포트 오류
`components/ui/form.tsx`에서 `Slot`을 잘못 임포트하면 Element Type Error가 발생합니다.
- ❌ `import { Slot } from 'radix-ui'` (Slot은 namespace 객체)
- ✅ `<Slot.Root ... />` 사용 필수
- `typeof Slot.Root` 제네릭 타입 사용

## 개발 팁

### 클라이언트 컴포넌트 필수 확인
폼, 상태 관리, 이벤트 리스너를 사용하는 컴포넌트는 `'use client'` 디렉티브 필수입니다.

### 타입 안정성
TypeScript strict 모드가 활성화되어 있으므로 모든 타입을 명시적으로 지정하세요.
```typescript
interface Props {
  title: string
  count: number
  onSubmit: (data: FormData) => Promise<void>
}
```

### 모바일 반응형
`hooks/use-mobile.ts`를 사용하여 모바일 환경 감지:
```typescript
const isMobile = useMobile()
```

### Path 별칭
TypeScript의 path 별칭이 설정되어 있습니다:
```typescript
import { Button } from '@/components/ui/button'  // components/ui/button
import { siteConfig } from '@/lib/constants'      // lib/constants
```

## 다음 단계

새로운 기능 추가 시:
1. 필요한 Zod 스키마를 `lib/validations.ts`에 추가
2. 컴포넌트를 `app/` 또는 `components/`에 생성
3. UI 컴포넌트가 필요하면 shadcn/ui에서 먼저 확인
4. 한국어 주석 및 커밋 메시지 사용
5. 모든 컴포넌트는 반응형으로 개발
