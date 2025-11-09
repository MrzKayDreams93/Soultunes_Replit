import { SongCard } from '../SongCard'

export default function SongCardExample() {
  return (
    <div className="p-6 max-w-md">
      <SongCard 
        title="Midnight City"
        artist="M83"
        mood="Energetic"
        energy="High"
        themes={['Nostalgia', 'Adventure', 'Freedom']}
      />
    </div>
  )
}
