import { Navigation } from "@/components/Navigation";
import { ComponentShowcase } from "@/components/ComponentShowcase";
import { MoodCard } from "@/components/MoodCard";
import { SongCard } from "@/components/SongCard";
import { PersonalityInsight } from "@/components/PersonalityInsight";
import { FeatureCard } from "@/components/FeatureCard";
import { StatsCard } from "@/components/StatsCard";
import { PlaylistCard } from "@/components/PlaylistCard";
import { CollectionCard } from "@/components/CollectionCard";
import { AnalysisDetailCard } from "@/components/AnalysisDetailCard";
import { MoodSpectrum } from "@/components/MoodSpectrum";
import { Heart, Brain, Music, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ComponentGallery() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <h1 className="mb-4 font-serif text-4xl font-bold">Component Gallery</h1>
            <p className="text-lg text-muted-foreground">
              Explore all the reusable UI components built for SoulTunes. Click on tabs to see code and usage examples.
            </p>
          </div>

          <div className="space-y-8">
            {/* MoodCard */}
            <ComponentShowcase
              title="MoodCard"
              description="Display emotional metrics with progress bars and percentage visualization"
              preview={
                <div className="w-full max-w-sm">
                  <MoodCard 
                    icon={Heart}
                    title="Romantic"
                    percentage={68}
                    description="Your music reflects deep emotional connections"
                    color="bg-chart-3 text-white"
                  />
                </div>
              }
              code={`import { MoodCard } from "@/components/MoodCard";
import { Heart } from "lucide-react";

<MoodCard 
  icon={Heart}
  title="Romantic"
  percentage={68}
  description="Your music reflects deep emotional connections"
  color="bg-chart-3 text-white"
/>`}
              usage={`interface MoodCardProps {
  icon: LucideIcon;      // Lucide icon component
  title: string;         // Card title
  percentage: number;    // 0-100 percentage value
  description: string;   // Description text
  color: string;        // Tailwind background color class
}`}
            />

            {/* SongCard */}
            <ComponentShowcase
              title="SongCard"
              description="Display song information with mood tags, energy levels, and themes"
              preview={
                <div className="w-full max-w-md">
                  <SongCard 
                    title="Midnight City"
                    artist="M83"
                    mood="Energetic"
                    energy="High"
                    themes={['Nostalgia', 'Adventure', 'Freedom']}
                  />
                </div>
              }
              code={`import { SongCard } from "@/components/SongCard";

<SongCard 
  title="Midnight City"
  artist="M83"
  mood="Energetic"
  energy="High"
  themes={['Nostalgia', 'Adventure', 'Freedom']}
/>`}
              usage={`interface SongCardProps {
  title: string;         // Song title
  artist: string;        // Artist name
  albumArt?: string;     // Optional album artwork URL
  mood: string;          // Mood classification
  energy: string;        // Energy level
  themes: string[];      // Array of theme tags
}`}
            />

            {/* PersonalityInsight */}
            <ComponentShowcase
              title="PersonalityInsight"
              description="Display personality traits with emoji and descriptive text"
              preview={
                <div className="w-full max-w-sm">
                  <PersonalityInsight 
                    emoji="🌙"
                    title="Nocturnal Soul"
                    description="You find peace and creativity in quiet, introspective moments"
                  />
                </div>
              }
              code={`import { PersonalityInsight } from "@/components/PersonalityInsight";

<PersonalityInsight 
  emoji="🌙"
  title="Nocturnal Soul"
  description="You find peace and creativity in quiet moments"
/>`}
              usage={`interface PersonalityInsightProps {
  title: string;        // Trait title
  description: string;  // Detailed description
  emoji: string;        // Single emoji character
}`}
            />

            {/* FeatureCard */}
            <ComponentShowcase
              title="FeatureCard"
              description="Showcase features with icons and descriptions"
              preview={
                <div className="w-full max-w-sm">
                  <FeatureCard 
                    icon={Brain}
                    title="AI-Powered Analysis"
                    description="Advanced algorithms analyze lyrics and mood to reveal insights"
                  />
                </div>
              }
              code={`import { FeatureCard } from "@/components/FeatureCard";
import { Brain } from "lucide-react";

<FeatureCard 
  icon={Brain}
  title="AI-Powered Analysis"
  description="Advanced algorithms analyze lyrics and mood"
/>`}
              usage={`interface FeatureCardProps {
  icon: LucideIcon;     // Lucide icon component
  title: string;        // Feature title
  description: string;  // Feature description
}`}
            />

            {/* StatsCard */}
            <ComponentShowcase
              title="StatsCard"
              description="Display statistics with icons, values, and trends"
              preview={
                <div className="w-full max-w-xs">
                  <StatsCard 
                    icon={Music}
                    label="Songs Analyzed"
                    value={247}
                    trend="+12 this week"
                  />
                </div>
              }
              code={`import { StatsCard } from "@/components/StatsCard";
import { Music } from "lucide-react";

<StatsCard 
  icon={Music}
  label="Songs Analyzed"
  value={247}
  trend="+12 this week"
/>`}
              usage={`interface StatsCardProps {
  icon: LucideIcon;          // Lucide icon component
  label: string;             // Stat label
  value: string | number;    // Stat value
  trend?: string;            // Optional trend indicator
}`}
            />

            {/* PlaylistCard */}
            <ComponentShowcase
              title="PlaylistCard"
              description="Display playlists with cover art, song count, and analysis info"
              preview={
                <div className="w-full max-w-xs">
                  <PlaylistCard 
                    name="Late Night Vibes"
                    songCount={42}
                    dominantMood="Melancholic"
                    lastAnalyzed="2 days ago"
                    onAnalyze={() => console.log('Analyze clicked')}
                  />
                </div>
              }
              code={`import { PlaylistCard } from "@/components/PlaylistCard";

<PlaylistCard 
  name="Late Night Vibes"
  songCount={42}
  dominantMood="Melancholic"
  lastAnalyzed="2 days ago"
  onAnalyze={() => console.log('Analyze clicked')}
/>`}
              usage={`interface PlaylistCardProps {
  name: string;              // Playlist name
  songCount: number;         // Number of songs
  coverImage?: string;       // Optional cover image URL
  dominantMood?: string;     // Optional mood classification
  lastAnalyzed?: string;     // Optional last analysis timestamp
  onAnalyze?: () => void;    // Optional analyze callback
}`}
            />

            {/* CollectionCard */}
            <ComponentShowcase
              title="CollectionCard"
              description="Curated collection cards with save functionality and tags"
              preview={
                <div className="w-full max-w-sm">
                  <CollectionCard 
                    title="Rainy Day Reflections"
                    description="Perfect soundtrack for contemplative moments"
                    songCount={28}
                    tags={['Melancholic', 'Calm']}
                    imageGradient="from-blue-500 to-cyan-500"
                  />
                </div>
              }
              code={`import { CollectionCard } from "@/components/CollectionCard";

<CollectionCard 
  title="Rainy Day Reflections"
  description="Perfect soundtrack for contemplative moments"
  songCount={28}
  tags={['Melancholic', 'Calm']}
  imageGradient="from-blue-500 to-cyan-500"
/>`}
              usage={`interface CollectionCardProps {
  title: string;                   // Collection title
  description: string;             // Description text
  songCount: number;               // Number of songs
  tags: string[];                  // Category tags
  imageGradient?: string;          // Optional gradient class
}`}
            />

            {/* AnalysisDetailCard */}
            <ComponentShowcase
              title="AnalysisDetailCard"
              description="Detailed theme analysis with progress bars and example songs"
              preview={
                <div className="w-full max-w-md">
                  <AnalysisDetailCard 
                    theme="Nostalgia"
                    percentage={72}
                    description="Your music frequently explores memories and reflections"
                    examples={[
                      'The Night We Met - Lord Huron',
                      'Photograph - Ed Sheeran',
                      'Good Riddance - Green Day'
                    ]}
                  />
                </div>
              }
              code={`import { AnalysisDetailCard } from "@/components/AnalysisDetailCard";

<AnalysisDetailCard 
  theme="Nostalgia"
  percentage={72}
  description="Your music explores memories and reflections"
  examples={[
    'The Night We Met - Lord Huron',
    'Photograph - Ed Sheeran'
  ]}
/>`}
              usage={`interface AnalysisDetailCardProps {
  theme: string;          // Theme name
  percentage: number;     // 0-100 percentage
  description: string;    // Theme description
  examples: string[];     // Array of example songs
}`}
            />

            {/* MoodSpectrum */}
            <ComponentShowcase
              title="MoodSpectrum"
              description="Interactive mood visualization with gradient sliders"
              preview={
                <div className="w-full max-w-2xl">
                  <MoodSpectrum 
                    happy={45}
                    melancholic={55}
                    energetic={60}
                    calm={40}
                  />
                </div>
              }
              code={`import { MoodSpectrum } from "@/components/MoodSpectrum";

<MoodSpectrum 
  happy={45}
  melancholic={55}
  energetic={60}
  calm={40}
/>`}
              usage={`interface MoodSpectrumProps {
  happy: number;          // Happy value (0-100)
  melancholic: number;    // Melancholic value (0-100)
  energetic: number;      // Energetic value (0-100)
  calm: number;          // Calm value (0-100)
}

// Note: happy + melancholic should sum to 100
// Note: energetic + calm should sum to 100`}
            />

            {/* Shadcn Components */}
            <ComponentShowcase
              title="Button (Shadcn)"
              description="Pre-built button component with multiple variants"
              preview={
                <div className="flex flex-wrap gap-4">
                  <Button variant="default">Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button size="sm">Small</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon"><Heart className="h-4 w-4" /></Button>
                </div>
              }
              code={`import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Heart className="h-4 w-4" /></Button>`}
              usage={`// Variants: default, secondary, outline, ghost, destructive, link
// Sizes: default, sm, lg, icon

<Button 
  variant="default"  // or secondary, outline, etc.
  size="default"     // or sm, lg, icon
  onClick={() => {}}
  disabled={false}
  data-testid="button-id"
>
  Click me
</Button>`}
            />

            <ComponentShowcase
              title="Badge (Shadcn)"
              description="Compact badge component for tags and labels"
              preview={
                <div className="flex flex-wrap gap-4">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                </div>
              }
              code={`import { Badge } from "@/components/ui/badge";

<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>`}
              usage={`// Variants: default, secondary, outline, destructive

<Badge variant="secondary">
  Tag Name
</Badge>`}
            />
          </div>

          {/* Footer Note */}
          <div className="mt-16 rounded-lg bg-muted/50 p-6">
            <h3 className="mb-2 font-semibold">Component Guidelines</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• All components support light and dark mode automatically</li>
              <li>• Use <code className="rounded bg-muted px-1 py-0.5">data-testid</code> attributes for testing</li>
              <li>• Components use Tailwind CSS for styling</li>
              <li>• Icons are from <code className="rounded bg-muted px-1 py-0.5">lucide-react</code></li>
              <li>• All cards support <code className="rounded bg-muted px-1 py-0.5">hover-elevate</code> and <code className="rounded bg-muted px-1 py-0.5">active-elevate-2</code> classes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
