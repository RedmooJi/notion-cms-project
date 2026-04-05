// 전역 앱 상태 관리 (Zustand)

import { create } from 'zustand'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface AppState {
  // 사용자 상태
  user: User | null
  isLoggedIn: boolean
  setUser: (user: User | null) => void
  logout: () => void

  // UI 상태
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void

  // 테마 상태 (next-themes로 관리되지만 스토어에서도 참조 가능)
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void
}

export const useAppStore = create<AppState>(set => ({
  // 초기 사용자 상태
  user: null,
  isLoggedIn: false,
  setUser: (user: User | null) =>
    set({
      user,
      isLoggedIn: !!user,
    }),
  logout: () =>
    set({
      user: null,
      isLoggedIn: false,
    }),

  // 초기 UI 상태
  sidebarOpen: true,
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
  toggleSidebar: () =>
    set(state => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  // 초기 테마 상태
  theme: 'system',
  setTheme: (theme: 'light' | 'dark' | 'system') => set({ theme }),
}))
