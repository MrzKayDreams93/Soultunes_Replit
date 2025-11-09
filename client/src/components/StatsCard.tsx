import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: string;
}

export function StatsCard({ icon: Icon, label, value, trend }: StatsCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </div>
          <div className="text-3xl font-bold font-serif" data-testid={`text-stat-${label}`}>
            {value}
          </div>
          {trend && (
            <div className="mt-2 text-xs text-muted-foreground">{trend}</div>
          )}
        </div>
      </div>
    </Card>
  );
}
