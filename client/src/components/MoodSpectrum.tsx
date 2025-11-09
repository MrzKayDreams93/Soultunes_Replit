import { Card } from "@/components/ui/card";

interface MoodSpectrumProps {
  happy: number;
  melancholic: number;
  energetic: number;
  calm: number;
}

export function MoodSpectrum({ happy, melancholic, energetic, calm }: MoodSpectrumProps) {
  const happyPercent = (happy / (happy + melancholic)) * 100;
  const energeticPercent = (energetic / (energetic + calm)) * 100;

  return (
    <Card className="p-8">
      <h2 className="mb-6 font-serif text-2xl font-semibold">Mood Spectrum</h2>
      
      <div className="space-y-8">
        <div>
          <div className="mb-3 flex justify-between text-sm font-medium">
            <span>Happy</span>
            <span>Melancholic</span>
          </div>
          <div className="relative h-3 w-full rounded-full bg-gradient-to-r from-yellow-400 via-purple-400 to-blue-500 overflow-hidden">
            <div 
              className="absolute top-0 h-full w-1 bg-white shadow-lg transition-all duration-500"
              style={{ left: `${happyPercent}%` }}
            />
          </div>
          <div className="mt-2 text-center text-sm text-muted-foreground">
            {Math.round(happyPercent)}% Happy / {Math.round(100 - happyPercent)}% Melancholic
          </div>
        </div>

        <div>
          <div className="mb-3 flex justify-between text-sm font-medium">
            <span>Energetic</span>
            <span>Calm</span>
          </div>
          <div className="relative h-3 w-full rounded-full bg-gradient-to-r from-red-400 via-orange-400 to-green-400 overflow-hidden">
            <div 
              className="absolute top-0 h-full w-1 bg-white shadow-lg transition-all duration-500"
              style={{ left: `${energeticPercent}%` }}
            />
          </div>
          <div className="mt-2 text-center text-sm text-muted-foreground">
            {Math.round(energeticPercent)}% Energetic / {Math.round(100 - energeticPercent)}% Calm
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-lg bg-muted/50 p-4">
        <p className="text-sm text-muted-foreground">
          Your music balances emotional depth with energy, suggesting a complex emotional landscape
          that values both introspection and vitality.
        </p>
      </div>
    </Card>
  );
}
