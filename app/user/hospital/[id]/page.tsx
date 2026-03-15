'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, MapPin, Clock, Star, Bed, Phone, MapIcon } from 'lucide-react'
import Link from 'next/link'

export default function HospitalDetailPage({ params }: { params: { id: string } }) {
  const hospital = {
    id: params.id,
    name: 'City Medical Center',
    distance: 2.3,
    waitTime: 15,
    rating: 4.8,
    beds: 5,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0d?w=600&h=400&fit=crop',
    address: '123 Medical Drive, City, ST 12345',
    phone: '+1 (555) 123-4567',
    specialties: ['Trauma', 'Cardiology', 'Emergency Medicine'],
  }

  return (
    <div className="pb-20">
      {/* Header Image */}
      <div className="relative h-64 bg-muted">
        <img
          src={hospital.image}
          alt={hospital.name}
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
        {/* Hospital Info */}
        <Card className="p-4 -mt-8 relative z-10 bg-card">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">{hospital.name}</h1>
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{hospital.rating}</span>
              <span className="text-xs text-muted-foreground">(234 reviews)</span>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 text-center space-y-1">
            <div className="flex items-center justify-center gap-1 text-primary">
              <MapPin className="w-4 h-4" />
              <span className="font-bold">{hospital.distance}</span>
            </div>
            <div className="text-xs text-muted-foreground">km away</div>
          </Card>
          <Card className="p-3 text-center space-y-1">
            <div className="flex items-center justify-center gap-1 text-secondary">
              <Clock className="w-4 h-4" />
              <span className="font-bold">{hospital.waitTime}</span>
            </div>
            <div className="text-xs text-muted-foreground">wait time</div>
          </Card>
          <Card className="p-3 text-center space-y-1">
            <div className="flex items-center justify-center gap-1">
              <Bed className="w-4 h-4" />
              <span className="font-bold">{hospital.beds}</span>
            </div>
            <div className="text-xs text-muted-foreground">beds free</div>
          </Card>
        </div>

        {/* Contact Information */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Contact</h3>
          <Button variant="outline" className="w-full justify-start gap-2">
            <Phone className="w-4 h-4" />
            {hospital.phone}
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2">
            <MapIcon className="w-4 h-4" />
            {hospital.address}
          </Button>
        </div>

        {/* Specialties */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Specialties</h3>
          <div className="flex flex-wrap gap-2">
            {hospital.specialties.map((specialty) => (
              <span key={specialty} className="text-xs bg-secondary/20 text-secondary-foreground px-3 py-1 rounded-full">
                {specialty}
              </span>
            ))}
          </div>
        </div>

        {/* About */}
        <Card className="p-4 bg-secondary/5 border-secondary/20 space-y-2">
          <h3 className="font-semibold text-sm text-foreground">About</h3>
          <p className="text-xs text-muted-foreground">
            City Medical Center is a leading tertiary care hospital with state-of-the-art emergency facilities and trauma centers.
          </p>
        </Card>

        {/* Action Button */}
        <Button size="lg" className="w-full">
          Request Admission
        </Button>
      </div>
    </div>
  )
}
