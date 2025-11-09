import { CollectionCard } from '../CollectionCard'

export default function CollectionCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <CollectionCard 
        title="Rainy Day Reflections"
        description="Perfect soundtrack for contemplative moments and introspective thinking"
        songCount={28}
        tags={['Melancholic', 'Calm']}
        imageGradient="from-blue-500 to-cyan-500"
      />
    </div>
  )
}
