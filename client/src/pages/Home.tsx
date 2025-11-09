import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { FeatureCard } from "@/components/FeatureCard";
import { PersonalityInsight } from "@/components/PersonalityInsight";
import { MoodCard } from "@/components/MoodCard";
import { SongCard } from "@/components/SongCard";
import { MoodSpectrum } from "@/components/MoodSpectrum";
import { StatsCard } from "@/components/StatsCard";
import { Button } from "@/components/ui/button";
import { Brain, Heart, TrendingUp, Music, Sparkles, Zap, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      
      {/* Features Section */}
      <section className="container px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl">
              Discover Your Music Personality
            </h2>
            <p className="text-lg text-muted-foreground">
              AI-powered insights that reveal the deeper meaning behind your playlists
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard 
              icon={Brain}
              title="Deep Analysis"
              description="AI analyzes lyrics, genres, and moods to understand your emotional landscape and personality traits"
            />
            <FeatureCard 
              icon={Heart}
              title="Emotional Themes"
              description="Discover recurring themes in your music like love, nostalgia, motivation, and self-discovery"
            />
            <FeatureCard 
              icon={TrendingUp}
              title="Track Evolution"
              description="Watch how your music taste changes over time and reflects your personal growth journey"
            />
            <FeatureCard 
              icon={Sparkles}
              title="Mood Mapping"
              description="Visualize your playlist's emotional spectrum from happy to melancholic, energetic to calm"
            />
            <FeatureCard 
              icon={Zap}
              title="Smart Recommendations"
              description="Get personalized playlist suggestions based on your current emotional state and patterns"
            />
            <FeatureCard 
              icon={Users}
              title="Find Your Tribe"
              description="Connect with others who share your musical identity and discover new perspectives"
            />
          </div>
        </div>
      </section>

      {/* Demo Dashboard Section */}
      <section className="bg-muted/30 py-16">
        <div className="container px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl">
                Your Music Dashboard
              </h2>
              <p className="text-lg text-muted-foreground">
                See what insights await you
              </p>
            </div>

            <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
              <StatsCard 
                icon={Music}
                label="Songs Analyzed"
                value={247}
                trend="+12 this week"
              />
              <StatsCard 
                icon={Heart}
                label="Top Theme"
                value="Nostalgia"
              />
              <StatsCard 
                icon={Zap}
                label="Energy Level"
                value="High"
              />
              <StatsCard 
                icon={Brain}
                label="Personality Type"
                value="Reflective"
              />
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mb-8">
              <MoodSpectrum 
                happy={45}
                melancholic={55}
                energetic={60}
                calm={40}
              />
              
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-semibold">Recent Analysis</h3>
                <SongCard 
                  title="Midnight City"
                  artist="M83"
                  mood="Energetic"
                  energy="High"
                  themes={['Nostalgia', 'Adventure', 'Freedom']}
                />
                <SongCard 
                  title="The Night We Met"
                  artist="Lord Huron"
                  mood="Melancholic"
                  energy="Low"
                  themes={['Heartbreak', 'Memory', 'Longing']}
                />
              </div>
            </div>

            <div>
              <h3 className="mb-6 font-serif text-2xl font-semibold">Your Emotional Landscape</h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <MoodCard 
                  icon={Heart}
                  title="Romantic"
                  percentage={68}
                  description="Deep emotional connections"
                  color="bg-chart-3 text-white"
                />
                <MoodCard 
                  icon={Brain}
                  title="Introspective"
                  percentage={75}
                  description="Self-reflection and growth"
                  color="bg-chart-1 text-white"
                />
                <MoodCard 
                  icon={Zap}
                  title="Energetic"
                  percentage={60}
                  description="High energy and momentum"
                  color="bg-chart-4 text-white"
                />
                <MoodCard 
                  icon={Sparkles}
                  title="Optimistic"
                  percentage={55}
                  description="Hope and positivity"
                  color="bg-chart-2 text-white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personality Insights Section */}
      <section className="container px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl">
              What Your Music Says About You
            </h2>
            <p className="text-lg text-muted-foreground">
              Personalized insights based on your unique taste
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <PersonalityInsight 
              emoji="🌙"
              title="Nocturnal Soul"
              description="Your music suggests you find peace and creativity in quiet, introspective moments"
            />
            <PersonalityInsight 
              emoji="🎭"
              title="Emotional Depth"
              description="You value authentic expression and aren't afraid to explore complex feelings"
            />
            <PersonalityInsight 
              emoji="🌊"
              title="Free Spirit"
              description="Your playlist reveals a desire for freedom, adventure, and new experiences"
            />
            <PersonalityInsight 
              emoji="💫"
              title="Dreamer"
              description="You're drawn to music that inspires hope, wonder, and imaginative thinking"
            />
            <PersonalityInsight 
              emoji="🔥"
              title="Passionate"
              description="Your song choices show intensity and deep emotional investment in life"
            />
            <PersonalityInsight 
              emoji="🌱"
              title="Growth Mindset"
              description="Your evolving taste reflects continuous self-discovery and personal development"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl">
              Ready to Discover Your Musical Identity?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Connect your Spotify and unlock deep insights about who you are through your music
            </p>
            <Button size="lg" className="gap-2" data-testid="button-start-analysis">
              <Sparkles className="h-5 w-5" />
              Start Your Analysis
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container px-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 SoulTunes. The soundtrack of who you are.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
