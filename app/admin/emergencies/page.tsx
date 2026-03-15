'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, Search, Filter, Phone, MapPin, Clock } from 'lucide-react'
import { Input } from '@/components/ui/input'

export default function EmergenciesPage() {
  const emergencies = [
    {
      id: '#EM-001',
      patient: 'John Doe',
      type: 'Trauma - Head Injury',
      status: 'In Progress',
      priority: 'Critical',
      location: '123 Main St, 2.3 km',
      ambulance: 'Unit 1',
      phone: '+1 (555) 123-4567',
      time: '2 min ago',
    },
    {
      id: '#EM-002',
      patient: 'Jane Smith',
      type: 'Cardiac Arrest',
      status: 'Admitted',
      priority: 'Critical',
      location: '456 Oak Ave, 1.8 km',
      ambulance: 'Unit 2',
      phone: '+1 (555) 234-5678',
      time: '8 min ago',
    },
    {
      id: '#EM-003',
      patient: 'Robert Johnson',
      type: 'Broken Leg',
      status: 'Admitted',
      priority: 'Moderate',
      location: '789 Pine Rd, 3.5 km',
      ambulance: 'Unit 3',
      phone: '+1 (555) 345-6789',
      time: '15 min ago',
    },
    {
      id: '#EM-004',
      patient: 'Sarah Wilson',
      type: 'Internal Bleeding',
      status: 'Waiting',
      priority: 'Critical',
      location: '321 Elm St, 4.1 km',
      ambulance: 'Unit 5',
      phone: '+1 (555) 456-7890',
      time: '22 min ago',
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-primary text-primary-foreground'
      case 'Moderate':
        return 'bg-yellow-500 text-white'
      case 'Minor':
        return 'bg-green-500 text-white'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress':
        return 'bg-primary/20 text-primary'
      case 'Admitted':
        return 'bg-green-500/20 text-green-700'
      case 'Waiting':
        return 'bg-yellow-500/20 text-yellow-700'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Emergency Requests</h1>
        <p className="text-sm text-muted-foreground">Manage and monitor all active emergencies</p>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex-1 min-w-[250px] relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by patient name or ID..."
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
        <Button variant="outline">Export</Button>
      </div>

      {/* Emergencies List */}
      <div className="space-y-3">
        {emergencies.map((emergency) => (
          <Card key={emergency.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {/* Main Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  <span className="font-mono text-sm font-semibold text-foreground">{emergency.id}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{emergency.patient}</h3>
                <p className="text-sm text-muted-foreground">{emergency.type}</p>
              </div>

              {/* Status and Priority */}
              <div className="space-y-2">
                <div className="space-y-1">
                  <span className="text-xs text-muted-foreground block">Status</span>
                  <span className={`text-xs px-3 py-1 rounded-full inline-block ${getStatusColor(emergency.status)}`}>
                    {emergency.status}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-muted-foreground block">Priority</span>
                  <span className={`text-xs px-3 py-1 rounded-full inline-block ${getPriorityColor(emergency.priority)}`}>
                    {emergency.priority}
                  </span>
                </div>
              </div>

              {/* Location and Time */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{emergency.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{emergency.time}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Ambulance: <span className="font-semibold">{emergency.ambulance}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <Button className="gap-2" size="sm">
                  <Phone className="w-4 h-4" />
                  Call
                </Button>
                <Button variant="outline" size="sm">View Details</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
