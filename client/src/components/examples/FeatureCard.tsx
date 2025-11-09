import { FeatureCard } from '../FeatureCard'
import { Brain } from 'lucide-react'

export default function FeatureCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <FeatureCard 
        icon={Brain}
        title="AI-Powered Analysis"
        description="Advanced algorithms analyze lyrics, mood, and themes to reveal deep insights about your personality"
      />
    </div>
  )
}
