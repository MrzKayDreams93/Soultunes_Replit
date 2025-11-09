import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music } from "lucide-react";

interface SongCardProps {
  title: string;
  artist: string;
  albumArt?: string;
  mood: string;
  energy: string;
  themes: string[];
}

export function SongCard({ title, artist, albumArt, mood, energy, themes }: SongCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-song-${title}`}>
      <div className="flex gap-4 p-4">
        <div className="flex-shrink-0">
          {albumArt ? (
            <img 
              src={albumArt} 
              alt={`${title} album art`}
              className="h-16 w-16 rounded-lg object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-muted">
              <Music className="h-6 w-6 text-muted-foreground" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold truncate" data-testid={`text-song-title-${title}`}>{title}</h3>
          <p className="text-sm text-muted-foreground truncate">{artist}</p>
          
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">{mood}</Badge>
            <Badge variant="secondary" className="text-xs">{energy}</Badge>
          </div>
        </div>
      </div>
      
      {themes.length > 0 && (
        <div className="border-t px-4 py-3">
          <div className="flex flex-wrap gap-2">
            {themes.slice(0, 3).map((theme) => (
              <Badge key={theme} variant="outline" className="text-xs">
                {theme}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
