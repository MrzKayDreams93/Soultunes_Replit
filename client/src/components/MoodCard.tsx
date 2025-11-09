import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MoodCardProps {
  icon: LucideIcon;
  title: string;
  percentage: number;
  description: string;
  color: string;
}

export function MoodCard({ icon: Icon, title, percentage, description, color }: MoodCardProps) {
  return (
    <Card className="p-6 hover-elevate active-elevate-2 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`rounded-lg p-3 ${color}`}>
          <Icon className="h-6 w-6" />
        </div>
        <span className="text-2xl font-bold font-serif">{percentage}%</span>
      </div>
      
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
      
      <div className="mt-4 h-2 w-full rounded-full bg-muted overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </Card>
  );
}
