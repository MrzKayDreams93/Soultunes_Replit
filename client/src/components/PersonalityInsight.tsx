import { Card } from "@/components/ui/card";

interface PersonalityInsightProps {
  title: string;
  description: string;
  emoji: string;
}

export function PersonalityInsight({ title, description, emoji }: PersonalityInsightProps) {
  return (
    <Card className="p-6 text-center hover-elevate active-elevate-2 transition-all duration-300">
      <div className="mb-4 text-5xl">{emoji}</div>
      <h3 className="mb-2 font-serif text-xl font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </Card>
  );
}
