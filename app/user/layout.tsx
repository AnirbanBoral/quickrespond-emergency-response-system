import type { Metadata } from 'next'
import { BottomNav } from '@/components/user/bottom-nav'

export const metadata: Metadata = {
  title: 'QuickRespond - Emergency Help',
  description: 'Get emergency medical assistance when you need it',
}

export default function UserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}
