import { StatsCard } from '../StatsCard'
import { Music } from 'lucide-react'

export default function StatsCardExample() {
  return (
    <div className="p-6 max-w-xs">
      <StatsCard 
        icon={Music}
        label="Songs Analyzed"
        value={247}
        trend="+12 this week"
      />
    </div>
  )
}
