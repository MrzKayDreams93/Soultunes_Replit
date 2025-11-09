import { PersonalityInsight } from '../PersonalityInsight'

export default function PersonalityInsightExample() {
  return (
    <div className="p-6 max-w-sm">
      <PersonalityInsight 
        emoji="🌙"
        title="Nocturnal Soul"
        description="Your music suggests you find peace and creativity in quiet, introspective moments"
      />
    </div>
  )
}
