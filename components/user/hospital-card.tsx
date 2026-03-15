'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { MapPin, Clock, Star, Bed } from 'lucide-react'

interface Hospital {
  id: number
  name: string
  distance: number
  waitTime: number
  rating: number
  beds: number
  image: string
}

export function HospitalCard({ hospital }: { hospital: Hospital }) {
  return (
    <Link href={`/user/hospital/${hospital.id}`}>
      <Card className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex gap-3 p-3">
          {/* Image */}
          <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
            <img
              src={hospital.image}
              alt={hospital.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-sm text-foreground">{hospital.name}</h3>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-muted-foreground">{hospital.rating}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{hospital.distance} km</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{hospital.waitTime} min</span>
              </div>
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{hospital.beds} beds</span>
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
              Select
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  )
}
