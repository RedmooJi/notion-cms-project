'use client'

import { StatsCard } from '@/components/ui/stats-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DataTable } from '@/components/ui/data-table'
import { Skeleton } from '@/components/ui/skeleton'
import { dashboardStats } from '@/lib/constants'
import { toast } from 'sonner'
import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'

interface SampleData {
  id: string
  name: string
  email: string
  date: string
}

const columns: ColumnDef<SampleData>[] = [
  {
    accessorKey: 'name',
    header: '이름',
  },
  {
    accessorKey: 'email',
    header: '이메일',
  },
  {
    accessorKey: 'date',
    header: '날짜',
  },
]

const sampleData: SampleData[] = [
  { id: '1', name: '홍길동', email: 'hong@example.com', date: '2024-01-01' },
  { id: '2', name: '김철수', email: 'kim@example.com', date: '2024-01-02' },
  { id: '3', name: '이영희', email: 'lee@example.com', date: '2024-01-03' },
]

export default function DashboardPage() {
  const [showSkeleton, setShowSkeleton] = useState(false)

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">대시보드</h1>
          <p className="text-muted-foreground">스타터킷 대시보드 예시</p>
        </div>
      </div>

      {/* 통계 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map(stat => (
          <StatsCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
            description={stat.description}
          />
        ))}
      </div>

      {/* 탭 섹션 */}
      <Card>
        <CardHeader>
          <CardTitle>데이터 예시</CardTitle>
          <CardDescription>데이터 테이블과 탭 컴포넌트 사용 예시</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="table">
            <TabsList>
              <TabsTrigger value="table">테이블</TabsTrigger>
              <TabsTrigger value="skeleton">로딩 상태</TabsTrigger>
              <TabsTrigger value="actions">액션</TabsTrigger>
            </TabsList>

            <TabsContent value="table" className="space-y-4">
              <DataTable columns={columns} data={sampleData} />
            </TabsContent>

            <TabsContent value="skeleton" className="space-y-3">
              {showSkeleton && (
                <>
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                </>
              )}
              <Button
                variant="outline"
                onClick={() => setShowSkeleton(!showSkeleton)}
                size="sm"
              >
                {showSkeleton ? '로딩 숨기기' : '로딩 표시'}
              </Button>
            </TabsContent>

            <TabsContent value="actions" className="space-y-4">
              <Button
                onClick={() => {
                  toast.success('성공 메시지입니다!')
                }}
              >
                성공 토스트
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  toast.error('오류 메시지입니다!')
                }}
              >
                오류 토스트
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
