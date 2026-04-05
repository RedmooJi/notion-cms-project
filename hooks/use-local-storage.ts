// SSR-safe LocalStorage Hook

'use client'

import { useState, useEffect, useCallback } from 'react'

/**
 * SSR-safe localStorage 훅
 * @template T 값의 타입
 * @param key localStorage 키
 * @param initialValue 초기값
 * @returns [값, 업데이트 함수]
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue)
  const [isLoaded, setIsLoaded] = useState(false)

  // 서버에서는 실행되지 않고, 클라이언트 마운트 후 실행
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (item) {
        setStoredValue(JSON.parse(item) as T)
      }
    } catch (error) {
      console.error(`localStorage.getItem 에러 (${key}):`, error)
    } finally {
      setIsLoaded(true)
    }
  }, [key])

  // 값 업데이트 함수
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value
        setStoredValue(valueToStore)
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      } catch (error) {
        console.error(`localStorage.setItem 에러 (${key}):`, error)
      }
    },
    [key, storedValue]
  )

  // 로드 완료 전까지는 초기값 반환 (hydration mismatch 방지)
  return [isLoaded ? storedValue : initialValue, setValue]
}
