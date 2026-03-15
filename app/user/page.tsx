'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { AlertCircle, Clock, MapPin, ShieldAlert } from 'lucide-react'
import Link from 'next/link'

export default function UserHome() {
  const [isPressed, setIsPressed] = useState(false)

  const handleSOS = () => {
    setIsPressed(true)
    // Navigate to emergency selection
    setTimeout(() => {
      window.location.href = '/user/emergency-options'
    }, 500)
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-4 bg-gradient-to-b from-background to-muted">
      <div className="w-full max-w-sm space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 pt-8">
          <div className="inline-flex items-center gap-2 bg-card px-4 py-2 rounded-full border border-border">
            <ShieldAlert className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-foreground">QuickRespond</span>
          </div>
          <p className="text-sm text-muted-foreground">Emergency Help in Seconds</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 text-center space-y-1">
            <div className="text-lg font-bold text-primary">{'< 2 min'}</div>
            <div className="text-xs text-muted-foreground">Avg Response</div>
          </Card>
          <Card className="p-4 text-center space-y-1">
            <div className="text-lg font-bold text-secondary">24/7</div>
            <div className="text-xs text-muted-foreground">Available</div>
          </Card>
        </div>

        {/* Main SOS Button */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleSOS}
            className={`relative w-48 h-48 rounded-full transition-all duration-300 flex items-center justify-center ${
              isPressed
                ? 'scale-95 bg-primary shadow-lg'
                : 'bg-primary shadow-2xl hover:shadow-xl active:scale-95'
            }`}
          >
            <div className="absolute inset-0 rounded-full animate-pulse bg-primary opacity-20"></div>
            <div className="relative space-y-2 text-center">
              <AlertCircle className="w-16 h-16 text-primary-foreground mx-auto" />
              <div className="font-bold text-lg text-primary-foreground">SOS</div>
              <div className="text-xs text-primary-foreground opacity-90">Press Now</div>
            </div>
          </button>
          <p className="text-center text-sm text-muted-foreground max-w-xs">
            Tap the SOS button to get immediate emergency medical assistance
          </p>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Quick Actions</p>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/user/emergency-options">
              <Button
                variant="outline"
                className="w-full h-20 flex flex-col items-center justify-center gap-2"
              >
                <MapPin className="w-5 h-5" />
                <span className="text-xs">Find Hospital</span>
              </Button>
            </Link>
            <Button
              variant="outline"
              className="w-full h-20 flex flex-col items-center justify-center gap-2"
            >
              <Clock className="w-5 h-5" />
              <span className="text-xs">Recent Calls</span>
            </Button>
          </div>
        </div>

        {/* Info Card */}
        <Card className="p-4 bg-secondary/5 border-secondary/20 space-y-2">
          <h3 className="font-semibold text-sm text-foreground">Need Help?</h3>
          <p className="text-xs text-muted-foreground">
            Your location will be shared with emergency responders to ensure fastest assistance.
          </p>
        </Card>
      </div>
    </div>
  )
}
