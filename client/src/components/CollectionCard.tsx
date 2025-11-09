import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookmarkPlus, Bookmark } from "lucide-react";
import { useState } from "react";

interface CollectionCardProps {
  title: string;
  description: string;
  songCount: number;
  tags: string[];
  imageGradient?: string;
}

export function CollectionCard({ 
  title, 
  description, 
  songCount, 
  tags,
  imageGradient = "from-purple-500 to-pink-500"
}: CollectionCardProps) {
  const [saved, setSaved] = useState(false);

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-collection-${title}`}>
      <div className={`h-32 bg-gradient-to-br ${imageGradient} relative`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl">{title.charAt(0)}</span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold flex-1" data-testid={`text-collection-title-${title}`}>{title}</h3>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={() => {
              setSaved(!saved);
              console.log(`Collection ${saved ? 'unsaved' : 'saved'}: ${title}`);
            }}
            data-testid={`button-save-${title}`}
          >
            {saved ? (
              <Bookmark className="h-4 w-4 fill-current" />
            ) : (
              <BookmarkPlus className="h-4 w-4" />
            )}
          </Button>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <p className="text-xs text-muted-foreground">
          {songCount} songs
        </p>
      </div>
    </Card>
  );
}
