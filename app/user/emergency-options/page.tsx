'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, MapPin, Zap } from 'lucide-react'
import Link from 'next/link'
import { HospitalCard } from '@/components/user/hospital-card'
import { AmbulanceCard } from '@/components/user/ambulance-card'

export default function EmergencyOptionsPage() {
  const [selectedType, setSelectedType] = useState<'hospital' | 'ambulance' | null>(null)

  // Mock data
  const hospitals = [
    {
      id: 1,
      name: 'City Medical Center',
      distance: 2.3,
      waitTime: 15,
      rating: 4.8,
      beds: 5,
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde0d?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'St. Joseph Hospital',
      distance: 3.5,
      waitTime: 20,
      rating: 4.6,
      beds: 2,
      image: 'https://images.unsplash.com/photo-1576091160399-21a3e10a58f3?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      name: 'Emergency Care Plus',
      distance: 4.1,
      waitTime: 25,
      rating: 4.5,
      beds: 8,
      image: 'https://images.unsplash.com/photo-1631217343646-c0244b01f1f6?w=400&h=300&fit=crop',
    },
  ]

  const ambulances = [
    {
      id: 1,
      name: 'Ambulance Unit 1',
      distance: 0.8,
      eta: 3,
      paramedics: 2,
      equipment: ['Defibrillator', 'Oxygen'],
      image: 'https://images.unsplash.com/photo-1579154204601-01d82e7482e1?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Ambulance Unit 5',
      distance: 1.2,
      eta: 4,
      paramedics: 2,
      equipment: ['Defibrillator', 'IV Setup'],
      image: 'https://images.unsplash.com/photo-1579154204601-01d82e7482e1?w=400&h=300&fit=crop',
    },
  ]

  return (
    <div className="p-4 max-w-lg mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3 pt-4">
        <Link href="/user">
          <Button variant="ghost" size="icon" className="h-10 w-10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Emergency Help</h1>
          <p className="text-xs text-muted-foreground">Choose how you need assistance</p>
        </div>
      </div>

      {/* Type Selection */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setSelectedType('ambulance')}
          className={`relative p-4 rounded-lg border-2 transition-all ${
            selectedType === 'ambulance'
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-foreground/20'
          }`}
        >
          <Zap className={`w-8 h-8 mx-auto mb-2 ${
            selectedType === 'ambulance' ? 'text-primary' : 'text-muted-foreground'
          }`} />
          <div className="text-sm font-semibold text-foreground">Quick Ambulance</div>
          <div className="text-xs text-muted-foreground">Get paramedics fast</div>
        </button>

        <button
          onClick={() => setSelectedType('hospital')}
          className={`relative p-4 rounded-lg border-2 transition-all ${
            selectedType === 'hospital'
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-foreground/20'
          }`}
        >
          <MapPin className={`w-8 h-8 mx-auto mb-2 ${
            selectedType === 'hospital' ? 'text-primary' : 'text-muted-foreground'
          }`} />
          <div className="text-sm font-semibold text-foreground">Find Hospital</div>
          <div className="text-xs text-muted-foreground">Locate nearest one</div>
        </button>
      </div>

      {/* Results */}
      <div className="space-y-3">
        {selectedType === 'ambulance' && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Nearest Ambulances</h2>
              <span className="text-xs text-muted-foreground">{ambulances.length} available</span>
            </div>
            {ambulances.map((ambulance) => (
              <AmbulanceCard key={ambulance.id} ambulance={ambulance} />
            ))}
          </>
        )}

        {selectedType === 'hospital' && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Nearby Hospitals</h2>
              <span className="text-xs text-muted-foreground">{hospitals.length} found</span>
            </div>
            {hospitals.map((hospital) => (
              <HospitalCard key={hospital.id} hospital={hospital} />
            ))}
          </>
        )}

        {!selectedType && (
          <Card className="p-8 text-center space-y-2">
            <p className="text-muted-foreground text-sm">Select an option above to view available services</p>
          </Card>
        )}
      </div>
    </div>
  )
}
