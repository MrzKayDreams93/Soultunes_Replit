import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Music, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PlaylistCardProps {
  name: string;
  songCount: number;
  coverImage?: string;
  dominantMood?: string;
  lastAnalyzed?: string;
  onAnalyze?: () => void;
}

export function PlaylistCard({ 
  name, 
  songCount, 
  coverImage, 
  dominantMood,
  lastAnalyzed,
  onAnalyze 
}: PlaylistCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-playlist-${name}`}>
      <div className="aspect-square relative overflow-hidden bg-muted">
        {coverImage ? (
          <img 
            src={coverImage} 
            alt={`${name} cover`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Music className="h-16 w-16 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
          <Button size="icon" variant="secondary" className="rounded-full">
            <Play className="h-5 w-5" />
          </Button>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold truncate mb-1" data-testid={`text-playlist-name-${name}`}>{name}</h3>
        <p className="text-sm text-muted-foreground mb-3">
          {songCount} {songCount === 1 ? 'song' : 'songs'}
        </p>
        
        {dominantMood && (
          <Badge variant="secondary" className="mb-3">
            {dominantMood}
          </Badge>
        )}
        
        <div className="flex items-center justify-between">
          {lastAnalyzed && (
            <span className="text-xs text-muted-foreground">
              Analyzed {lastAnalyzed}
            </span>
          )}
          <Button 
            size="sm" 
            variant="outline"
            onClick={onAnalyze}
            data-testid={`button-analyze-${name}`}
          >
            Analyze
          </Button>
        </div>
      </div>
    </Card>
  );
}
