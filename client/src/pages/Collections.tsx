import { Navigation } from "@/components/Navigation";
import { CollectionCard } from "@/components/CollectionCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles } from "lucide-react";

const curatedCollections = [
  {
    title: "Rainy Day Reflections",
    description: "Perfect soundtrack for contemplative moments and introspective thinking",
    songCount: 28,
    tags: ["Melancholic", "Calm"],
    imageGradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "Sunrise Motivation",
    description: "Energizing tracks to start your day with purpose and positivity",
    songCount: 35,
    tags: ["Energetic", "Happy"],
    imageGradient: "from-orange-500 to-yellow-500"
  },
  {
    title: "Midnight Dreamscape",
    description: "Ethereal and atmospheric music for late-night creativity",
    songCount: 32,
    tags: ["Calm", "Dreamy"],
    imageGradient: "from-purple-500 to-indigo-500"
  },
  {
    title: "Healing Hearts",
    description: "Songs that understand heartbreak and guide you through emotional recovery",
    songCount: 41,
    tags: ["Melancholic", "Hopeful"],
    imageGradient: "from-pink-500 to-rose-500"
  },
  {
    title: "Adventure Awaits",
    description: "Bold, uplifting anthems for those seeking freedom and new experiences",
    songCount: 38,
    tags: ["Energetic", "Inspiring"],
    imageGradient: "from-green-500 to-teal-500"
  },
  {
    title: "Deep Thoughts",
    description: "Philosophical and introspective tracks for contemplation",
    songCount: 29,
    tags: ["Calm", "Thoughtful"],
    imageGradient: "from-gray-500 to-slate-600"
  },
];

const savedCollections = [
  {
    title: "My Comfort Songs",
    description: "Personal collection of songs that bring peace and familiarity",
    songCount: 24,
    tags: ["Calm", "Nostalgic"],
    imageGradient: "from-amber-500 to-orange-500"
  },
  {
    title: "Growth Journey",
    description: "Tracks that mark important moments in your personal development",
    songCount: 18,
    tags: ["Inspiring", "Reflective"],
    imageGradient: "from-emerald-500 to-green-500"
  },
];

export default function Collections() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container px-4 py-8">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 font-serif text-4xl font-bold">Collections</h1>
            <p className="text-lg text-muted-foreground">
              Curated playlists based on emotional themes and moods
            </p>
          </div>

          <Tabs defaultValue="curated" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="curated" data-testid="tab-curated">
                <Sparkles className="h-4 w-4 mr-2" />
                Curated for You
              </TabsTrigger>
              <TabsTrigger value="saved" data-testid="tab-saved">
                Saved Collections
              </TabsTrigger>
            </TabsList>

            <TabsContent value="curated">
              <div className="mb-6">
                <h2 className="mb-2 font-serif text-2xl font-semibold">
                  Personalized Collections
                </h2>
                <p className="text-muted-foreground">
                  Based on your music personality and listening patterns
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {curatedCollections.map((collection) => (
                  <CollectionCard
                    key={collection.title}
                    title={collection.title}
                    description={collection.description}
                    songCount={collection.songCount}
                    tags={collection.tags}
                    imageGradient={collection.imageGradient}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="saved">
              {savedCollections.length > 0 ? (
                <>
                  <div className="mb-6">
                    <h2 className="mb-2 font-serif text-2xl font-semibold">
                      Your Saved Collections
                    </h2>
                    <p className="text-muted-foreground">
                      Collections you've bookmarked for later
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {savedCollections.map((collection) => (
                      <CollectionCard
                        key={collection.title}
                        title={collection.title}
                        description={collection.description}
                        songCount={collection.songCount}
                        tags={collection.tags}
                        imageGradient={collection.imageGradient}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="rounded-full bg-muted p-6 mb-4">
                    <Sparkles className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <h3 className="mb-2 font-semibold text-lg">No saved collections yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Explore curated collections and save your favorites
                  </p>
                  <Button variant="outline">Browse Collections</Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
