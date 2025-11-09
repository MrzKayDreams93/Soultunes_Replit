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
import { Heart, Brain, Music, Zap, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";

export default function ComponentGallery() {
  const [formEmail, setFormEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showError, setShowError] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <h1 className="mb-4 font-serif text-4xl font-bold">Component Gallery & Dev Patterns</h1>
            <p className="text-lg text-muted-foreground">
              Explore reusable UI components and learn common development patterns used in modern React apps. Each example includes live previews, source code, and usage documentation.
            </p>
          </div>

          {/* Table of Contents */}
          <Card className="mb-12 p-6">
            <h3 className="mb-4 font-semibold text-lg">Quick Navigation</h3>
            <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
              <a href="#ui-components" className="text-sm text-primary hover:underline">UI Components</a>
              <a href="#forms" className="text-sm text-primary hover:underline">Form Handling</a>
              <a href="#data-fetching" className="text-sm text-primary hover:underline">Data Fetching</a>
              <a href="#loading-states" className="text-sm text-primary hover:underline">Loading States</a>
              <a href="#error-handling" className="text-sm text-primary hover:underline">Error Handling</a>
              <a href="#theme" className="text-sm text-primary hover:underline">Theme & Dark Mode</a>
              <a href="#responsive" className="text-sm text-primary hover:underline">Responsive Design</a>
              <a href="#state" className="text-sm text-primary hover:underline">State Management</a>
            </div>
          </Card>

          <div className="space-y-16">
            {/* UI Components Section */}
            <div id="ui-components">
              <h2 className="mb-6 font-serif text-3xl font-bold border-b pb-2">UI Components</h2>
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
            </div>

            {/* Forms Section */}
            <div id="forms">
              <h2 className="mb-6 font-serif text-3xl font-bold border-b pb-2">Form Handling Patterns</h2>
              <div className="space-y-8">
                <ComponentShowcase
                  title="Basic Form with Validation"
                  description="Handle user input with controlled components and validation"
                  preview={
                    <div className="w-full max-w-md space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          data-testid="input-email"
                        />
                      </div>
                      <Button onClick={() => alert(`Email: ${formEmail}`)}>
                        Submit
                      </Button>
                    </div>
                  }
                  code={`import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function MyForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    console.log("Email:", email);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input 
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <Button onClick={handleSubmit}>Submit</Button>
    </div>
  );
}`}
                  usage={`// Key Concepts:
// 1. useState for form state management
// 2. Controlled components (value + onChange)
// 3. Label components for accessibility
// 4. data-testid for testing

// With react-hook-form (recommended for complex forms):
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("Invalid email"),
});

function AdvancedForm() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "" }
  });

  return <Form {...form}>...</Form>;
}`}
                />
              </div>
            </div>

            {/* Data Fetching Section */}
            <div id="data-fetching">
              <h2 className="mb-6 font-serif text-3xl font-bold border-b pb-2">Data Fetching with React Query</h2>
              <div className="space-y-8">
                <ComponentShowcase
                  title="useQuery - Fetching Data"
                  description="Fetch and cache data with React Query"
                  preview={
                    <Card className="p-6 w-full max-w-md">
                      <h4 className="font-semibold mb-2">Example: Fetching Playlists</h4>
                      <p className="text-sm text-muted-foreground">
                        React Query automatically handles loading, caching, and refetching
                      </p>
                    </Card>
                  }
                  code={`import { useQuery } from "@tanstack/react-query";

function PlaylistList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/playlists'],
    // queryFn is automatically set up in queryClient
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data.map(playlist => (
        <div key={playlist.id}>{playlist.name}</div>
      ))}
    </div>
  );
}`}
                  usage={`// Key Concepts:
// 1. queryKey - unique identifier for cache
// 2. isLoading - loading state
// 3. error - error state
// 4. data - fetched data

// Hierarchical query keys (for better cache invalidation):
useQuery({
  queryKey: ['/api/playlists', playlistId],
  // This allows invalidating all playlists or specific ones
});

// Manual refetch:
const { refetch } = useQuery({ queryKey: ['/api/data'] });
refetch();`}
                />

                <ComponentShowcase
                  title="useMutation - Creating/Updating Data"
                  description="Handle mutations (POST, PUT, DELETE) with automatic cache updates"
                  preview={
                    <Card className="p-6 w-full max-w-md">
                      <h4 className="font-semibold mb-2">Example: Creating a Playlist</h4>
                      <p className="text-sm text-muted-foreground">
                        Mutations trigger loading states and cache invalidation
                      </p>
                    </Card>
                  }
                  code={`import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

function CreatePlaylistButton() {
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: (data) => 
      apiRequest('/api/playlists', 'POST', data),
    onSuccess: () => {
      // Invalidate cache to trigger refetch
      queryClient.invalidateQueries({
        queryKey: ['/api/playlists']
      });
      toast({ title: "Playlist created!" });
    },
    onError: (error) => {
      toast({ 
        title: "Error", 
        description: error.message,
        variant: "destructive" 
      });
    }
  });

  return (
    <Button
      onClick={() => mutation.mutate({ name: "New Playlist" })}
      disabled={mutation.isPending}
    >
      {mutation.isPending ? "Creating..." : "Create Playlist"}
    </Button>
  );
}`}
                  usage={`// Key Concepts:
// 1. mutationFn - function to call API
// 2. isPending - loading state during mutation
// 3. onSuccess - callback after success
// 4. onError - callback on error
// 5. invalidateQueries - update cache

// For updating specific items:
queryClient.invalidateQueries({
  queryKey: ['/api/playlists', playlistId]
});`}
                />
              </div>
            </div>

            {/* Loading States Section */}
            <div id="loading-states">
              <h2 className="mb-6 font-serif text-3xl font-bold border-b pb-2">Loading States & Skeletons</h2>
              <div className="space-y-8">
                <ComponentShowcase
                  title="Loading Spinner"
                  description="Show loading state with animated icons"
                  preview={
                    <div className="flex flex-col gap-4 items-center">
                      <Button disabled>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Loading...
                      </Button>
                      <div className="text-muted-foreground">
                        <Loader2 className="h-8 w-8 animate-spin" />
                      </div>
                    </div>
                  }
                  code={`import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

<Button disabled>
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  Loading...
</Button>

// Standalone spinner
<Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />`}
                  usage={`// Use with query loading states:
if (isLoading) {
  return <Loader2 className="animate-spin" />;
}

// Use with mutation pending states:
<Button disabled={mutation.isPending}>
  {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
  Submit
</Button>`}
                />

                <ComponentShowcase
                  title="Skeleton Loading"
                  description="Show placeholder content while loading"
                  preview={
                    <div className="w-full max-w-md space-y-4">
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  }
                  code={`import { Skeleton } from "@/components/ui/skeleton";

function LoadingCard() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}`}
                  usage={`// Use with conditional rendering:
if (isLoading) {
  return <LoadingCard />;
}

return <ActualCard data={data} />;

// Match the shape of your actual content:
<Skeleton className="h-[200px] w-full rounded-lg" />`}
                />
              </div>
            </div>

            {/* Error Handling Section */}
            <div id="error-handling">
              <h2 className="mb-6 font-serif text-3xl font-bold border-b pb-2">Error Handling</h2>
              <div className="space-y-8">
                <ComponentShowcase
                  title="Error Alert"
                  description="Display user-friendly error messages"
                  preview={
                    <div className="w-full max-w-md space-y-4">
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>
                          Something went wrong. Please try again.
                        </AlertDescription>
                      </Alert>
                      <Button 
                        variant="outline" 
                        onClick={() => setShowError(!showError)}
                      >
                        {showError ? "Hide" : "Show"} Error
                      </Button>
                    </div>
                  }
                  code={`import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

<Alert variant="destructive">
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>
    Something went wrong. Please try again.
  </AlertDescription>
</Alert>`}
                  usage={`// With React Query error handling:
const { data, error } = useQuery({ queryKey: ['/api/data'] });

if (error) {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Failed to load data</AlertTitle>
      <AlertDescription>{error.message}</AlertDescription>
    </Alert>
  );
}

// With try-catch in mutations:
const mutation = useMutation({
  onError: (error) => {
    toast({
      title: "Error",
      description: error.message,
      variant: "destructive"
    });
  }
});`}
                />
              </div>
            </div>

            {/* Theme Section */}
            <div id="theme">
              <h2 className="mb-6 font-serif text-3xl font-bold border-b pb-2">Theme & Dark Mode</h2>
              <div className="space-y-8">
                <ComponentShowcase
                  title="Theme Implementation"
                  description="How dark mode works in this app"
                  preview={
                    <Card className="p-6 w-full max-w-md">
                      <div className="space-y-4">
                        <div className="p-4 rounded bg-background border">
                          <p className="text-sm">Background adapts to theme</p>
                        </div>
                        <div className="p-4 rounded bg-card border">
                          <p className="text-sm">Card background adapts too</p>
                        </div>
                      </div>
                    </Card>
                  }
                  code={`// ThemeProvider (lib/theme-provider.tsx)
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({ theme: "light", toggleTheme: () => {} });

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);`}
                  usage={`// Using theme colors in components:
// Always use semantic color tokens that adapt to theme

<div className="bg-background text-foreground">
  <div className="bg-card text-card-foreground">
    Card content
  </div>
</div>

// For custom styling:
<div className="bg-white dark:bg-black text-black dark:text-white">
  Custom styled element
</div>

// Available semantic tokens:
// - background / foreground
// - card / card-foreground
// - primary / primary-foreground
// - muted / muted-foreground
// - accent / accent-foreground`}
                />
              </div>
            </div>

            {/* Responsive Design Section */}
            <div id="responsive">
              <h2 className="mb-6 font-serif text-3xl font-bold border-b pb-2">Responsive Design</h2>
              <div className="space-y-8">
                <ComponentShowcase
                  title="Responsive Grid"
                  description="Mobile-first responsive layouts with Tailwind breakpoints"
                  preview={
                    <div className="w-full">
                      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                        {[1, 2, 3, 4].map(i => (
                          <Card key={i} className="p-4">
                            <p className="text-sm">Item {i}</p>
                          </Card>
                        ))}
                      </div>
                    </div>
                  }
                  code={`// Mobile-first approach
<div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
  {items.map(item => (
    <Card key={item.id}>{item.name}</Card>
  ))}
</div>

// Responsive text sizes
<h1 className="text-2xl md:text-3xl lg:text-4xl">
  Responsive Heading
</h1>

// Responsive padding
<div className="p-4 md:p-6 lg:p-8">
  Content
</div>`}
                  usage={`// Tailwind Breakpoints:
// sm: 640px   - Small tablets
// md: 768px   - Tablets
// lg: 1024px  - Laptops
// xl: 1280px  - Desktops
// 2xl: 1536px - Large screens

// Examples:
<div className="hidden md:block">Desktop only</div>
<div className="md:hidden">Mobile only</div>
<div className="flex-col md:flex-row">Stack on mobile</div>`}
                />
              </div>
            </div>

            {/* State Management Section */}
            <div id="state">
              <h2 className="mb-6 font-serif text-3xl font-bold border-b pb-2">State Management</h2>
              <div className="space-y-8">
                <ComponentShowcase
                  title="Local State with useState"
                  description="Simple component state management"
                  preview={
                    <div className="space-y-4 w-full max-w-md">
                      <Button onClick={() => setIsLoading(!isLoading)}>
                        {isLoading ? "Loading..." : "Click to Load"}
                      </Button>
                      {isLoading && <Loader2 className="animate-spin" />}
                    </div>
                  }
                  code={`import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

// With objects:
const [user, setUser] = useState({ name: "", age: 0 });
setUser({ ...user, name: "John" });

// With arrays:
const [items, setItems] = useState([]);
setItems([...items, newItem]);`}
                  usage={`// useState best practices:
// 1. Keep state as simple as possible
// 2. Derive values instead of duplicating state
// 3. Use multiple useState for unrelated state

// Derived state (GOOD):
const [items, setItems] = useState([]);
const itemCount = items.length; // Derived

// Duplicated state (BAD):
const [items, setItems] = useState([]);
const [itemCount, setItemCount] = useState(0); // Don't do this!`}
                />

                <ComponentShowcase
                  title="Server State with React Query"
                  description="Managing data from APIs"
                  preview={
                    <Card className="p-6 w-full max-w-md">
                      <h4 className="font-semibold mb-2">Server State</h4>
                      <p className="text-sm text-muted-foreground">
                        React Query handles caching, refetching, and synchronization
                      </p>
                    </Card>
                  }
                  code={`// React Query manages server state
import { useQuery } from "@tanstack/react-query";

function DataComponent() {
  // React Query automatically:
  // - Caches data
  // - Refetches when stale
  // - Deduplicates requests
  // - Handles loading/error states
  const { data, isLoading } = useQuery({
    queryKey: ['/api/data'],
  });

  if (isLoading) return <Skeleton />;
  return <div>{data.name}</div>;
}`}
                  usage={`// State Types:
// 1. Local UI State - useState, useReducer
//    - Form inputs, modals, dropdowns
// 2. Server State - React Query
//    - API data, cached responses
// 3. Global State - Context, Zustand
//    - Auth, theme, user preferences

// Don't use local state for server data!
// Use React Query instead.`}
                />
              </div>
            </div>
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
