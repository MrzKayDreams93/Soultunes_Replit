import { MoodCard } from '../MoodCard'
import { Heart } from 'lucide-react'

export default function MoodCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <MoodCard 
        icon={Heart}
        title="Romantic"
        percentage={68}
        description="Your music reflects deep emotional connections and intimate moments"
        color="bg-chart-3 text-white"
      />
    </div>
  )
}
