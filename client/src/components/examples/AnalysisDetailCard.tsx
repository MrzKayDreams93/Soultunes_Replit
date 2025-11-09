import { AnalysisDetailCard } from '../AnalysisDetailCard'

export default function AnalysisDetailCardExample() {
  return (
    <div className="p-6 max-w-md">
      <AnalysisDetailCard 
        theme="Nostalgia"
        percentage={72}
        description="Your music frequently explores memories, longing for the past, and bittersweet reflections"
        examples={[
          'The Night We Met - Lord Huron',
          'Photograph - Ed Sheeran',
          'Good Riddance - Green Day'
        ]}
      />
    </div>
  )
}
