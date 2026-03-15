import { Card } from '@/components/ui/card'
import { Users } from 'lucide-react'

export default function FamilyPage() {
  return (
    <div className="p-4 max-w-lg mx-auto space-y-4">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-foreground">Family Tracking</h1>
        <p className="text-sm text-muted-foreground">Monitor loved ones' locations</p>
      </div>

      <Card className="p-8 text-center space-y-3">
        <Users className="w-12 h-12 text-muted-foreground mx-auto" />
        <p className="text-muted-foreground text-sm">Family tracking coming soon</p>
        <p className="text-xs text-muted-foreground">Add and track family members' real-time locations</p>
      </Card>
    </div>
  )
}
