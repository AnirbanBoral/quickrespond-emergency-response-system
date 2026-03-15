'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, AlertCircle, Bed, Ambulance, Users, Settings, LogOut, ShieldAlert } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export function AdminSidebar() {
  const pathname = usePathname()

  const mainItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/emergencies', label: 'Emergency Requests', icon: AlertCircle },
    { href: '/admin/beds', label: 'Bed Management', icon: Bed },
    { href: '/admin/ambulances', label: 'Ambulances', icon: Ambulance },
    { href: '/admin/staff', label: 'Staff', icon: Users },
  ]

  const bottomItems = [
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-8 h-8 text-primary" />
          <div>
            <h1 className="font-bold text-lg text-foreground">QuickRespond</h1>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {mainItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? 'default' : 'ghost'}
                className={cn(
                  'w-full justify-start gap-3 text-sm',
                  isActive && 'bg-primary text-primary-foreground'
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="border-t border-border p-4 space-y-2">
        {bottomItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? 'default' : 'ghost'}
                className={cn(
                  'w-full justify-start gap-3 text-sm',
                  isActive && 'bg-primary text-primary-foreground'
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Button>
            </Link>
          )
        })}
        <Button variant="ghost" className="w-full justify-start gap-3 text-sm text-destructive hover:text-destructive">
          <LogOut className="w-5 h-5" />
          Logout
        </Button>
      </div>

      {/* Hospital Info */}
      <div className="border-t border-border p-4">
        <div className="text-xs space-y-1">
          <p className="font-semibold text-foreground">City Medical Center</p>
          <p className="text-muted-foreground">Hospital Admin</p>
        </div>
      </div>
    </aside>
  )
}
