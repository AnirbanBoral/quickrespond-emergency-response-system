'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { MapPin, Clock, Users, Package } from 'lucide-react'

interface Ambulance {
  id: number
  name: string
  distance: number
  eta: number
  paramedics: number
  equipment: string[]
  image: string
}

export function AmbulanceCard({ ambulance }: { ambulance: Ambulance }) {
  return (
    <Link href={`/user/ambulance/${ambulance.id}`}>
      <Card className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex gap-3 p-3">
          {/* Image */}
          <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
            <img
              src={ambulance.image}
              alt={ambulance.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-sm text-foreground">{ambulance.name}</h3>
              <div className="flex flex-wrap gap-1 mt-1">
                {ambulance.equipment.map((item, idx) => (
                  <span key={idx} className="text-xs bg-secondary/20 text-secondary-foreground px-2 py-0.5 rounded">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{ambulance.distance} km</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs font-semibold text-primary">{ambulance.eta} min ETA</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{ambulance.paramedics}</span>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="flex flex-col justify-between">
            <Button
              size="sm"
              className="h-8"
              onClick={(e) => {
                e.preventDefault()
              }}
            >
              Request
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  )
}
