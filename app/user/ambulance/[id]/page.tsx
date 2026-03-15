'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, MapPin, Clock, Users, Package, Phone } from 'lucide-react'
import Link from 'next/link'

export default function AmbulanceDetailPage({ params }: { params: { id: string } }) {
  const ambulance = {
    id: params.id,
    name: 'Ambulance Unit 1',
    distance: 0.8,
    eta: 3,
    paramedics: 2,
    equipment: ['Defibrillator', 'Oxygen', 'IV Setup', 'Cardiac Monitor'],
    image: 'https://images.unsplash.com/photo-1579154204601-01d82e7482e1?w=600&h=400&fit=crop',
    driver: 'John Smith',
    license: 'AMB-001',
    phone: '+1 (555) 999-8888',
  }

  return (
    <div className="pb-20">
      {/* Header Image */}
      <div className="relative h-64 bg-muted">
        <img
          src={ambulance.image}
          alt={ambulance.name}
          className="w-full h-full object-cover"
        />
        <Link href="/user/emergency-options">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 left-4 bg-background/80 hover:bg-background"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
      </div>

      {/* Content */}
      <div className="p-4 max-w-lg mx-auto space-y-4">
        {/* Ambulance Info */}
        <Card className="p-4 -mt-8 relative z-10 bg-card">
          <div className="space-y-3">
            <h1 className="text-2xl font-bold text-foreground">{ambulance.name}</h1>
            <div className="text-sm text-muted-foreground">
              <p>License: {ambulance.license}</p>
              <p>Driver: {ambulance.driver}</p>
            </div>
          </div>
        </Card>

        {/* ETA Status */}
        <Card className="p-4 border-primary/20 bg-primary/5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">Estimated Arrival</span>
            <span className="text-2xl font-bold text-primary">{ambulance.eta} min</span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-primary"></div>
          </div>
          <p className="text-xs text-muted-foreground">Currently {ambulance.distance} km away</p>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 text-center space-y-1">
            <div className="flex items-center justify-center gap-1">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-bold">{ambulance.distance}</span>
            </div>
            <div className="text-xs text-muted-foreground">km away</div>
          </Card>
          <Card className="p-3 text-center space-y-1">
            <div className="flex items-center justify-center gap-1">
              <Users className="w-4 h-4 text-secondary" />
              <span className="font-bold">{ambulance.paramedics}</span>
            </div>
            <div className="text-xs text-muted-foreground">paramedics</div>
          </Card>
          <Card className="p-3 text-center space-y-1">
            <div className="flex items-center justify-center gap-1">
              <Package className="w-4 h-4" />
              <span className="font-bold">{ambulance.equipment.length}</span>
            </div>
            <div className="text-xs text-muted-foreground">equipment</div>
          </Card>
        </div>

        {/* Equipment */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Equipment Available</h3>
          <div className="grid grid-cols-2 gap-2">
            {ambulance.equipment.map((item) => (
              <Card key={item} className="p-3 flex items-center gap-2">
                <Package className="w-4 h-4 text-secondary" />
                <span className="text-sm text-foreground">{item}</span>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Contact Driver</h3>
          <Button variant="outline" className="w-full justify-start gap-2">
            <Phone className="w-4 h-4" />
            {ambulance.phone}
          </Button>
        </div>

        {/* Info Card */}
        <Card className="p-4 bg-secondary/5 border-secondary/20 space-y-2">
          <h3 className="font-semibold text-sm text-foreground">On the Way</h3>
          <p className="text-xs text-muted-foreground">
            Your ambulance is dispatched and on the way. Please ensure the location is accessible and keep your phone available.
          </p>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline">Cancel</Button>
          <Button>Confirm Request</Button>
        </div>
      </div>
    </div>
  )
}
