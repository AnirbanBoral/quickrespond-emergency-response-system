import type { Metadata } from 'next'
import { AdminSidebar } from '@/components/admin/sidebar'

export const metadata: Metadata = {
  title: 'QuickRespond - Admin Dashboard',
  description: 'Hospital emergency management system',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
