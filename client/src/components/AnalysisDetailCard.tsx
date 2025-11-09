import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface AnalysisDetailCardProps {
  theme: string;
  percentage: number;
  description: string;
  examples: string[];
}

export function AnalysisDetailCard({ theme, percentage, description, examples }: AnalysisDetailCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg">{theme}</h3>
        <span className="text-2xl font-bold font-serif text-primary">{percentage}%</span>
      </div>
      
      <Progress value={percentage} className="mb-4 h-2" />
      
      <p className="text-sm text-muted-foreground mb-4">
        {description}
      </p>
      
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase">Example Songs</p>
        <div className="space-y-1">
          {examples.map((example, idx) => (
            <p key={idx} className="text-sm">
              {example}
            </p>
          ))}
        </div>
      </div>
    </Card>
  );
}
