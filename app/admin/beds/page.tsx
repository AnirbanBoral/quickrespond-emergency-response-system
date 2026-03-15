'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Bed, Plus } from 'lucide-react'

export default function BedsPage() {
  const departments = [
    {
      name: 'Emergency/Trauma',
      total: 12,
      occupied: 8,
      available: 4,
      color: 'text-primary',
    },
    {
      name: 'Intensive Care Unit',
      total: 8,
      occupied: 6,
      available: 2,
      color: 'text-orange-500',
    },
    {
      name: 'Cardiac Care',
      total: 6,
      occupied: 4,
      available: 2,
      color: 'text-red-500',
    },
    {
      name: 'General Ward',
      total: 20,
      occupied: 15,
      available: 5,
      color: 'text-blue-500',
    },
    {
      name: 'Surgery',
      total: 5,
      occupied: 3,
      available: 2,
      color: 'text-green-500',
    },
    {
      name: 'Pediatrics',
      total: 10,
      occupied: 6,
      available: 4,
      color: 'text-purple-500',
    },
  ]

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Bed Management</h1>
          <p className="text-sm text-muted-foreground">Monitor and manage hospital bed availability</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Bed
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 space-y-2">
          <span className="text-sm text-muted-foreground">Total Beds</span>
          <div className="text-3xl font-bold text-foreground">61</div>
          <div className="text-xs text-muted-foreground">Across all departments</div>
        </Card>
        <Card className="p-6 space-y-2 border-primary/20 bg-primary/5">
          <span className="text-sm text-muted-foreground">Occupied</span>
          <div className="text-3xl font-bold text-primary">42</div>
          <div className="text-xs text-muted-foreground">68.9% occupancy rate</div>
        </Card>
        <Card className="p-6 space-y-2 border-green-500/20 bg-green-500/5">
          <span className="text-sm text-muted-foreground">Available</span>
          <div className="text-3xl font-bold text-green-600">19</div>
          <div className="text-xs text-muted-foreground">Ready for admissions</div>
        </Card>
      </div>

      {/* Department Beds */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">Beds by Department</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {departments.map((dept) => {
            const occupancyPercent = Math.round((dept.occupied / dept.total) * 100)
            return (
              <Card key={dept.name} className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">{dept.name}</h3>
                    <p className="text-sm text-muted-foreground">{dept.occupied}/{dept.total} occupied</p>
                  </div>
                  <Bed className={`w-6 h-6 ${dept.color}`} />
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Occupancy</span>
                    <span className="font-semibold text-foreground">{occupancyPercent}%</span>
                  </div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${dept.color.replace('text', 'bg')}`}
                      style={{ width: `${occupancyPercent}%` }}
                    ></div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="text-center p-2 rounded bg-muted">
                    <div className="text-sm font-bold text-foreground">{dept.total}</div>
                    <div className="text-xs text-muted-foreground">Total</div>
                  </div>
                  <div className="text-center p-2 rounded bg-primary/10">
                    <div className="text-sm font-bold text-primary">{dept.occupied}</div>
                    <div className="text-xs text-muted-foreground">Occupied</div>
                  </div>
                  <div className="text-center p-2 rounded bg-green-500/10">
                    <div className="text-sm font-bold text-green-600">{dept.available}</div>
                    <div className="text-xs text-muted-foreground">Available</div>
                  </div>
                </div>

                <Button variant="outline" className="w-full" size="sm">
                  Manage Beds
                </Button>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Bed Details Table */}
      <Card className="p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Recent Admissions</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Bed #</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Department</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Patient</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Admitted</th>
              </tr>
            </thead>
            <tbody>
              {[
                { bed: 'T-01', dept: 'Emergency/Trauma', patient: 'John Doe', status: 'Stable', time: '2 hours' },
                { bed: 'I-02', dept: 'ICU', patient: 'Jane Smith', status: 'Critical', time: '8 hours' },
                { bed: 'C-01', dept: 'Cardiac', patient: 'Robert J.', status: 'Stable', time: '12 hours' },
                { bed: 'G-15', dept: 'General Ward', patient: 'Sarah W.', status: 'Recovering', time: '1 day' },
                { bed: 'S-03', dept: 'Surgery', patient: 'Michael B.', status: 'Post-op', time: '6 hours' },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 font-mono font-semibold text-foreground">{row.bed}</td>
                  <td className="py-3 px-4 text-foreground">{row.dept}</td>
                  <td className="py-3 px-4 text-foreground">{row.patient}</td>
                  <td className="py-3 px-4">
                    <Badge variant="outline">{row.status}</Badge>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
