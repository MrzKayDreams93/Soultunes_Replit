import { Navigation } from "@/components/Navigation";
import { PlaylistCard } from "@/components/PlaylistCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import { useState } from "react";

const mockPlaylists = [
  { name: "Late Night Vibes", songCount: 42, dominantMood: "Melancholic", lastAnalyzed: "2 days ago" },
  { name: "Morning Energy", songCount: 28, dominantMood: "Energetic", lastAnalyzed: "1 week ago" },
  { name: "Focus Flow", songCount: 35, dominantMood: "Calm", lastAnalyzed: "3 days ago" },
  { name: "Road Trip", songCount: 67, dominantMood: "Happy", lastAnalyzed: "5 days ago" },
  { name: "Workout Mix", songCount: 45, dominantMood: "Energetic", lastAnalyzed: "1 day ago" },
  { name: "Chill Sundays", songCount: 38, dominantMood: "Calm", lastAnalyzed: "4 days ago" },
  { name: "Throwback Hits", songCount: 52, dominantMood: "Nostalgic", lastAnalyzed: "1 week ago" },
  { name: "Study Session", songCount: 41, dominantMood: "Calm", lastAnalyzed: "2 days ago" },
];

export default function Playlists() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPlaylists = mockPlaylists.filter(playlist =>
    playlist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container px-4 py-8">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="mb-2 font-serif text-4xl font-bold">Your Playlists</h1>
                <p className="text-lg text-muted-foreground">
                  Analyze your playlists to discover their emotional themes
                </p>
              </div>
              <Button className="gap-2" data-testid="button-add-playlist">
                <Plus className="h-4 w-4" />
                Add Playlist
              </Button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search playlists..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-playlists"
              />
            </div>
          </div>

          {/* Playlists Grid */}
          {filteredPlaylists.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredPlaylists.map((playlist) => (
                <PlaylistCard
                  key={playlist.name}
                  name={playlist.name}
                  songCount={playlist.songCount}
                  dominantMood={playlist.dominantMood}
                  lastAnalyzed={playlist.lastAnalyzed}
                  onAnalyze={() => console.log(`Analyzing ${playlist.name}`)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-6 mb-4">
                <Search className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="mb-2 font-semibold text-lg">No playlists found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or add a new playlist
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
