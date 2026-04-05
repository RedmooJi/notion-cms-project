'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle } from 'lucide-react'
import { useEffect } from 'react'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // 에러 로깅 (실제 환경에서는 로깅 서비스로 전송)
    console.error('에러 발생:', error)
  }, [error])

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background to-muted px-4">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center">
            <AlertTriangle className="h-12 w-12 text-destructive" />
          </div>
          <CardTitle className="text-2xl">오류가 발생했습니다</CardTitle>
          <CardDescription>예상치 못한 오류가 발생했습니다</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{error.message || '알 수 없는 오류가 발생했습니다'}</p>
            {error.digest && <p className="text-xs text-muted-foreground/50">오류 ID: {error.digest}</p>}
          </div>
          <div className="flex gap-2">
            <Button onClick={() => reset()} className="flex-1" variant="outline">
              다시 시도
            </Button>
            <Button asChild className="flex-1">
              <a href="/">홈으로</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
