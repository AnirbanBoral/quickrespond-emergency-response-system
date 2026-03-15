'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Settings, Bell, Lock, Users } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-3xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage hospital and system settings</p>
      </div>

      {/* Hospital Information */}
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Hospital Information
          </h2>
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel>Hospital Name</FieldLabel>
            <Input defaultValue="City Medical Center" />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel>Hospital Address</FieldLabel>
            <Input defaultValue="123 Medical Drive, City, ST 12345" />
          </Field>
        </FieldGroup>

        <div className="grid grid-cols-2 gap-4">
          <FieldGroup>
            <Field>
              <FieldLabel>Phone Number</FieldLabel>
              <Input defaultValue="+1 (555) 123-4567" />
            </Field>
          </FieldGroup>
          <FieldGroup>
            <Field>
              <FieldLabel>Email Address</FieldLabel>
              <Input defaultValue="admin@citymedical.com" />
            </Field>
          </FieldGroup>
        </div>

        <Button>Save Changes</Button>
      </Card>

      {/* Notifications */}
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-foreground">Emergency Alerts</h3>
              <p className="text-sm text-muted-foreground">Get notified of critical emergencies</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-foreground">Bed Availability</h3>
              <p className="text-sm text-muted-foreground">Notify when beds become available</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-foreground">Staff Updates</h3>
              <p className="text-sm text-muted-foreground">Shift changes and availability updates</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-foreground">System Alerts</h3>
              <p className="text-sm text-muted-foreground">System maintenance and updates</p>
            </div>
            <Switch />
          </div>
        </div>

        <Button>Save Preferences</Button>
      </Card>

      {/* Security */}
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Security
          </h2>
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel>Current Password</FieldLabel>
            <Input type="password" />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel>New Password</FieldLabel>
            <Input type="password" />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel>Confirm Password</FieldLabel>
            <Input type="password" />
          </Field>
        </FieldGroup>

        <Button>Update Password</Button>
      </Card>

      {/* Access Control */}
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <Users className="w-5 h-5" />
            Access Control
          </h2>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Manage admin users and their permissions</p>
          <div className="space-y-2">
            {[
              { name: 'Sarah Johnson', email: 'sarah@citymedical.com', role: 'Super Admin' },
              { name: 'Michael Chen', email: 'michael@citymedical.com', role: 'Admin' },
              { name: 'Lisa Anderson', email: 'lisa@citymedical.com', role: 'Manager' },
            ].map((user, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded">
                <div>
                  <p className="font-medium text-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                    {user.role}
                  </span>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full">Add Admin User</Button>
        </div>
      </Card>
    </div>
  )
}
