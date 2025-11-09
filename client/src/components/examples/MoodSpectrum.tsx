import { MoodSpectrum } from '../MoodSpectrum'

export default function MoodSpectrumExample() {
  return (
    <div className="p-6 max-w-2xl">
      <MoodSpectrum 
        happy={45}
        melancholic={55}
        energetic={60}
        calm={40}
      />
    </div>
  )
}
