import { SidebarNav } from '@/components/layout/sidebar-nav'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <SidebarNav />
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center border-b px-6">
          <SidebarTrigger className="md:hidden" />
          <Separator orientation="vertical" className="mx-4 h-6 md:hidden" />
          <h1 className="text-sm font-semibold">대시보드</h1>
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </SidebarProvider>
  )
}
