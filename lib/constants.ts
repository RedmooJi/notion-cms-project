// 사이트 메타데이터 및 설정 상수

import {
  LayoutDashboard,
  Settings,
  Home,
  HelpCircle,
  GitBranch,
  Menu,
  type LucideIcon,
} from 'lucide-react'

// 사이트 기본 설정
export const siteConfig = {
  name: 'Next.js 스타터킷',
  description: 'Next.js 16 + TypeScript + Tailwind v4 + shadcn/ui 모던 웹 스타터킷',
  url: 'https://localhost:3000',
  ogImage: 'https://localhost:3000/og.png',
  links: {
    github: 'https://github.com',
    twitter: 'https://twitter.com',
    docs: 'https://docs.example.com',
  },
}

// 네비게이션 링크
export interface NavLink {
  href: string
  label: string
  icon?: LucideIcon
}

export const navLinks: NavLink[] = [
  { href: '/', label: '홈' },
  { href: '/about', label: '소개' },
  { href: '/dashboard', label: '대시보드' },
]

// 대시보드 네비게이션 (사이드바)
export interface DashboardNavItem {
  href: string
  label: string
  icon: LucideIcon
  badge?: string
}

export const dashboardNav: DashboardNavItem[] = [
  {
    href: '/dashboard',
    label: '대시보드',
    icon: Home,
  },
  {
    href: '/dashboard',
    label: '분석',
    icon: LayoutDashboard,
    badge: '새로움',
  },
  {
    href: '/settings',
    label: '설정',
    icon: Settings,
  },
  {
    href: '/',
    label: '도움말',
    icon: HelpCircle,
  },
]

// 라우트 상수
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  SETTINGS: '/settings',
} as const

// 기술 스택 정보
export interface TechStackItem {
  name: string
  description: string
  icon: LucideIcon
  color: string
}

export const techStack: TechStackItem[] = [
  {
    name: 'Next.js 16',
    description: 'App Router, Server Components, 최신 기능',
    icon: Home,
    color: 'bg-blue-100 dark:bg-blue-900',
  },
  {
    name: 'TypeScript',
    description: '타입 안전성, strict 모드, 개발 생산성',
    icon: Menu,
    color: 'bg-indigo-100 dark:bg-indigo-900',
  },
  {
    name: 'Tailwind CSS v4',
    description: 'CSS-first, 유틸리티 우선, 반응형 디자인',
    icon: Menu,
    color: 'bg-cyan-100 dark:bg-cyan-900',
  },
  {
    name: 'shadcn/ui',
    description: 'Radix UI + Tailwind, 복사 가능한 컴포넌트',
    icon: Menu,
    color: 'bg-slate-100 dark:bg-slate-900',
  },
  {
    name: 'React 19',
    description: ' 최신 React, Server Components, Hooks',
    icon: Menu,
    color: 'bg-emerald-100 dark:bg-emerald-900',
  },
  {
    name: 'lucide-react',
    description: '간단하고 일관된 SVG 아이콘 라이브러리',
    icon: GitBranch,
    color: 'bg-orange-100 dark:bg-orange-900',
  },
]

// 대시보드 통계 예시 데이터
export interface StatsData {
  title: string
  value: string
  change: string
  changeType: 'increase' | 'decrease'
  description: string
}

export const dashboardStats: StatsData[] = [
  {
    title: '총 방문자',
    value: '2,543',
    change: '+12.5%',
    changeType: 'increase',
    description: '지난 달 대비',
  },
  {
    title: '판매량',
    value: '1,234',
    change: '+8.2%',
    changeType: 'increase',
    description: '지난 달 대비',
  },
  {
    title: '전환율',
    value: '3.2%',
    change: '-2.1%',
    changeType: 'decrease',
    description: '지난 달 대비',
  },
  {
    title: '활성 사용자',
    value: '892',
    change: '+5.4%',
    changeType: 'increase',
    description: '지난 주 대비',
  },
]
