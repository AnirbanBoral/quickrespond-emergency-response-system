'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertCircle, Bed, Clock, TrendingUp, Users } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

export default function AdminDashboard() {
  const emergencyData = [
    { time: '00:00', count: 2 },
    { time: '04:00', count: 3 },
    { time: '08:00', count: 8 },
    { time: '12:00', count: 12 },
    { time: '16:00', count: 15 },
    { time: '20:00', count: 10 },
    { time: '24:00', count: 5 },
  ]

  const stats = [
    { label: 'Active Emergencies', value: 7, icon: AlertCircle, color: 'text-primary' },
    { label: 'Available Beds', value: 23, icon: Bed, color: 'text-secondary' },
    { label: 'Avg Response Time', value: '2.5 min', icon: Clock, color: 'text-green-500' },
    { label: 'Staff Online', value: 18, icon: Users, color: 'text-blue-500' },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Real-time hospital emergency management</p>
        </div>
        <Button className="gap-2">
          <TrendingUp className="w-4 h-4" />
          Generate Report
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emergency Trends */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Emergency Requests (24h)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={emergencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius)',
                  color: 'var(--color-foreground)'
                }} 
              />
              <Legend />
              <Bar dataKey="count" fill="var(--color-primary)" name="Requests" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Bed Occupancy */}
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Bed Occupancy Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={emergencyData.map(d => ({ ...d, occupied: 35 - d.count }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius)',
                  color: 'var(--color-foreground)'
                }} 
              />
              <Legend />
              <Line dataKey="occupied" stroke="var(--color-secondary)" name="Occupied Beds" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Emergencies */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Recent Emergency Requests</h3>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">ID</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Patient</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Type</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: '#EM-001', patient: 'John Doe', type: 'Trauma', status: 'In Progress', time: '2 min ago' },
                { id: '#EM-002', patient: 'Jane Smith', type: 'Cardiac', status: 'Admitted', time: '8 min ago' },
                { id: '#EM-003', patient: 'Robert Johnson', type: 'Emergency', status: 'Admitted', time: '15 min ago' },
                { id: '#EM-004', patient: 'Sarah Wilson', type: 'Trauma', status: 'Waiting', time: '22 min ago' },
                { id: '#EM-005', patient: 'Michael Brown', type: 'Medical', status: 'Admitted', time: '35 min ago' },
              ].map((req, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-foreground font-mono">{req.id}</td>
                  <td className="py-3 px-4 text-foreground">{req.patient}</td>
                  <td className="py-3 px-4">
                    <span className="text-xs bg-secondary/20 text-secondary-foreground px-2 py-1 rounded">
                      {req.type}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded ${
                      req.status === 'In Progress' ? 'bg-primary/20 text-primary' :
                      req.status === 'Admitted' ? 'bg-green-500/20 text-green-700' :
                      'bg-yellow-500/20 text-yellow-700'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{req.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
