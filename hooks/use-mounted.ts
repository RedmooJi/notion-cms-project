// SSR Hydration 안전 마운트 확인 Hook

'use client'

import { useEffect, useState } from 'react'

/**
 * 컴포넌트가 클라이언트에서 마운트되었는지 확인하는 훅
 * SSR과 hydration 시 서버-클라이언트 불일치 문제 해결에 사용
 *
 * @returns 마운트 여부
 *
 * @example
 * const mounted = useMounted()
 *
 * if (!mounted) return null  // 로딩 상태 표시
 *
 * return <Component />  // 마운트 후에만 렌더링
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
