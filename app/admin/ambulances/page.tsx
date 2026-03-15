'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Ambulance, MapPin, Users, Clock } from 'lucide-react'

export default function AmbulancesPage() {
  const ambulances = [
    {
      id: 'Unit 1',
      status: 'In Transit',
      location: 'Main St, 2.3 km',
      destination: 'Emergency Call #EM-001',
      crew: 2,
      eta: '3 min',
    },
    {
      id: 'Unit 2',
      status: 'Available',
      location: 'Hospital Base',
      destination: '-',
      crew: 2,
      eta: '-',
    },
    {
      id: 'Unit 3',
      status: 'At Hospital',
      location: 'Emergency Ward',
      destination: 'Unloading patient',
      crew: 2,
      eta: '15 min',
    },
    {
      id: 'Unit 4',
      status: 'Maintenance',
      location: 'Service Center',
      destination: 'Routine checkup',
      crew: 0,
      eta: 'Unavailable',
    },
    {
      id: 'Unit 5',
      status: 'In Transit',
      location: 'Oak Ave, 1.8 km',
      destination: 'Emergency Call #EM-002',
      crew: 2,
      eta: '4 min',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Transit':
        return 'bg-primary/20 text-primary'
      case 'Available':
        return 'bg-green-500/20 text-green-700'
      case 'At Hospital':
        return 'bg-blue-500/20 text-blue-700'
      case 'Maintenance':
        return 'bg-gray-500/20 text-gray-700'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Ambulance Management</h1>
          <p className="text-sm text-muted-foreground">Monitor and dispatch ambulances</p>
        </div>
        <Button className="gap-2">
          <Ambulance className="w-4 h-4" />
          Add Ambulance
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 space-y-2">
          <span className="text-sm text-muted-foreground">Total Ambulances</span>
          <div className="text-3xl font-bold text-foreground">5</div>
        </Card>
        <Card className="p-6 space-y-2 border-primary/20 bg-primary/5">
          <span className="text-sm text-muted-foreground">In Service</span>
          <div className="text-3xl font-bold text-primary">4</div>
        </Card>
        <Card className="p-6 space-y-2 border-green-500/20 bg-green-500/5">
          <span className="text-sm text-muted-foreground">Available</span>
          <div className="text-3xl font-bold text-green-600">1</div>
        </Card>
        <Card className="p-6 space-y-2 border-gray-500/20 bg-gray-500/5">
          <span className="text-sm text-muted-foreground">Maintenance</span>
          <div className="text-3xl font-bold text-gray-600">1</div>
        </Card>
      </div>

      {/* Ambulances List */}
      <div className="space-y-3">
        {ambulances.map((amb) => (
          <Card key={amb.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-start">
              {/* ID and Status */}
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-foreground">{amb.id}</h3>
                <Badge className={getStatusColor(amb.status)}>{amb.status}</Badge>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{amb.location}</span>
                </div>
                <p className="text-xs text-muted-foreground">{amb.destination}</p>
              </div>

              {/* Crew */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{amb.crew} paramedics</span>
                </div>
                <p className="text-xs text-muted-foreground">Crew assigned</p>
              </div>

              {/* ETA */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-semibold text-foreground">{amb.eta}</span>
                </div>
                <p className="text-xs text-muted-foreground">Estimated time</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Track</Button>
                <Button size="sm">Dispatch</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
