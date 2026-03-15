import { Card } from '@/components/ui/card'
import { MessageCircle } from 'lucide-react'

export default function ChatPage() {
  return (
    <div className="p-4 max-w-lg mx-auto space-y-4">
      <div className="pt-4">
        <h1 className="text-2xl font-bold text-foreground">Chat Support</h1>
        <p className="text-sm text-muted-foreground">24/7 emergency medical guidance</p>
      </div>

      <Card className="p-8 text-center space-y-3">
        <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto" />
        <p className="text-muted-foreground text-sm">Chat support coming soon</p>
        <p className="text-xs text-muted-foreground">Connect with emergency medical professionals</p>
      </Card>
    </div>
  )
}
