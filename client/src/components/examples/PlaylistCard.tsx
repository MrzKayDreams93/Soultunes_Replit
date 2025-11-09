import { PlaylistCard } from '../PlaylistCard'

export default function PlaylistCardExample() {
  return (
    <div className="p-6 max-w-xs">
      <PlaylistCard 
        name="Late Night Vibes"
        songCount={42}
        dominantMood="Melancholic"
        lastAnalyzed="2 days ago"
        onAnalyze={() => console.log('Analyze clicked')}
      />
    </div>
  )
}
