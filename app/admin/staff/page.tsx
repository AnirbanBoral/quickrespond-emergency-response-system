'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, Plus, Clock } from 'lucide-react'

export default function StaffPage() {
  const staffMembers = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'Emergency Doctor',
      status: 'On Duty',
      shift: 'Morning (8 AM - 4 PM)',
      department: 'Emergency',
    },
    {
      id: 2,
      name: 'John Martinez',
      role: 'Paramedic',
      status: 'On Duty',
      shift: 'Morning (8 AM - 4 PM)',
      department: 'Ambulance',
    },
    {
      id: 3,
      name: 'Emily Chen',
      role: 'Nurse',
      status: 'On Duty',
      shift: 'Evening (4 PM - 12 AM)',
      department: 'ICU',
    },
    {
      id: 4,
      name: 'Dr. Michael Brown',
      role: 'Surgeon',
      status: 'Off Duty',
      shift: 'Next shift: Tomorrow 8 AM',
      department: 'Surgery',
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      role: 'Nurse',
      status: 'On Duty',
      shift: 'Night (12 AM - 8 AM)',
      department: 'General Ward',
    },
  ]

  const getStatusColor = (status: string) => {
    return status === 'On Duty'
      ? 'bg-green-500/20 text-green-700'
      : 'bg-gray-500/20 text-gray-700'
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Staff Management</h1>
          <p className="text-sm text-muted-foreground">Monitor staff availability and shifts</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Staff
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 space-y-2">
          <span className="text-sm text-muted-foreground">Total Staff</span>
          <div className="text-3xl font-bold text-foreground">24</div>
          <div className="text-xs text-muted-foreground">Across all departments</div>
        </Card>
        <Card className="p-6 space-y-2 border-green-500/20 bg-green-500/5">
          <span className="text-sm text-muted-foreground">On Duty</span>
          <div className="text-3xl font-bold text-green-600">18</div>
          <div className="text-xs text-muted-foreground">Currently working</div>
        </Card>
        <Card className="p-6 space-y-2 border-gray-500/20 bg-gray-500/5">
          <span className="text-sm text-muted-foreground">Off Duty</span>
          <div className="text-3xl font-bold text-gray-600">6</div>
          <div className="text-xs text-muted-foreground">On leave or off shift</div>
        </Card>
      </div>

      {/* Staff List */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">Staff Directory</h2>
        {staffMembers.map((member) => (
          <Card key={member.id} className="p-6 hover:shadow-md transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-start">
              {/* Name and Role */}
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>

              {/* Department */}
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground block">Department</span>
                <p className="text-sm text-foreground">{member.department}</p>
              </div>

              {/* Status */}
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground block">Status</span>
                <Badge className={getStatusColor(member.status)}>{member.status}</Badge>
              </div>

              {/* Shift */}
              <div className="space-y-1">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Shift</span>
                </div>
                <p className="text-sm text-foreground">{member.shift}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="outline" size="sm">Schedule</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
