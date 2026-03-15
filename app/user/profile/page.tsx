'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { User, Phone, MapPin, Heart } from 'lucide-react'

export default function ProfilePage() {
  return (
    <div className="p-4 max-w-lg mx-auto space-y-6">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your medical information</p>
      </div>

      {/* Profile Section */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">John Doe</h2>
            <p className="text-sm text-muted-foreground">Member since 2024</p>
          </div>
        </div>
      </Card>

      {/* Medical Information */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Medical Information</h3>
        <FieldGroup>
          <Field>
            <FieldLabel>Blood Type</FieldLabel>
            <Input placeholder="O+" disabled />
          </Field>
        </FieldGroup>
        <FieldGroup>
          <Field>
            <FieldLabel>Allergies</FieldLabel>
            <Input placeholder="Add allergies..." disabled />
          </Field>
        </FieldGroup>
        <FieldGroup>
          <Field>
            <FieldLabel>Medical Conditions</FieldLabel>
            <Input placeholder="Any chronic conditions..." disabled />
          </Field>
        </FieldGroup>
      </div>

      {/* Contact Information */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Contact Information</h3>
        <FieldGroup>
          <Field>
            <FieldLabel>
              <Phone className="w-4 h-4 inline mr-2" />
              Phone
            </FieldLabel>
            <Input placeholder="+1 (555) 123-4567" disabled />
          </Field>
        </FieldGroup>
        <FieldGroup>
          <Field>
            <FieldLabel>
              <MapPin className="w-4 h-4 inline mr-2" />
              Address
            </FieldLabel>
            <Input placeholder="123 Main St, City" disabled />
          </Field>
        </FieldGroup>
      </div>

      {/* Emergency Contacts */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Emergency Contacts</h3>
          <Button size="sm" variant="outline">
            Add
          </Button>
        </div>
        <Card className="p-4 text-center text-muted-foreground text-sm">
          No emergency contacts added yet
        </Card>
      </div>

      {/* Edit Button */}
      <Button className="w-full" size="lg">
        Edit Profile
      </Button>
    </div>
  )
}
