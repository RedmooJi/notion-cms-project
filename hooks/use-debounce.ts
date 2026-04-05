// 디바운스 Hook (검색 입력 최적화)

'use client'

import { useEffect, useState } from 'react'

/**
 * 값의 변경을 지정된 시간만큼 지연시키는 훅
 * 검색 입력, API 호출 최적화 등에 사용
 *
 * @template T 값의 타입
 * @param value 디바운스할 값
 * @param delay 지연 시간 (밀리초, 기본값 500ms)
 * @returns 지연된 값
 *
 * @example
 * const [searchTerm, setSearchTerm] = useState('')
 * const debouncedSearchTerm = useDebounce(searchTerm, 300)
 *
 * useEffect(() => {
 *   if (debouncedSearchTerm) {
 *     // API 호출
 *   }
 * }, [debouncedSearchTerm])
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    // 지연 타이머 설정
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // 다음 effect 또는 언마운트 시 타이머 정리
    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}
