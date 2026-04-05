import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background to-muted px-4">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center">
            <AlertCircle className="h-12 w-12 text-destructive" />
          </div>
          <CardTitle className="text-2xl">404</CardTitle>
          <CardDescription>페이지를 찾을 수 없습니다</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            요청하신 페이지가 존재하지 않습니다. URL을 다시 확인하거나 홈으로 돌아가주세요.
          </p>
          <div className="flex gap-2">
            <Button asChild className="flex-1" variant="outline">
              <Link href="/">홈으로</Link>
            </Button>
            <Button asChild className="flex-1">
              <Link href="/dashboard">대시보드</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
