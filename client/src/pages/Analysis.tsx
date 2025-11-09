import { Navigation } from "@/components/Navigation";
import { MoodSpectrum } from "@/components/MoodSpectrum";
import { PersonalityInsight } from "@/components/PersonalityInsight";
import { AnalysisDetailCard } from "@/components/AnalysisDetailCard";
import { StatsCard } from "@/components/StatsCard";
import { Card } from "@/components/ui/card";
import { Brain, Heart, Music, TrendingUp, Sparkles, Zap } from "lucide-react";

export default function Analysis() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container px-4 py-8">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 font-serif text-4xl font-bold">Your Music Analysis</h1>
            <p className="text-lg text-muted-foreground">
              Deep insights into your emotional landscape and personality
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard 
              icon={Music}
              label="Total Songs"
              value={247}
              trend="+12 this week"
            />
            <StatsCard 
              icon={Brain}
              label="Playlists Analyzed"
              value={8}
            />
            <StatsCard 
              icon={Heart}
              label="Top Emotion"
              value="Melancholic"
            />
            <StatsCard 
              icon={Zap}
              label="Average Energy"
              value="High"
            />
          </div>

          {/* Mood Spectrum */}
          <div className="mb-8">
            <MoodSpectrum 
              happy={45}
              melancholic={55}
              energetic={60}
              calm={40}
            />
          </div>

          {/* Personality Insights */}
          <div className="mb-8">
            <h2 className="mb-6 font-serif text-2xl font-semibold">Personality Insights</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <PersonalityInsight 
                emoji="🌙"
                title="Nocturnal Soul"
                description="You find peace and creativity in quiet, introspective moments"
              />
              <PersonalityInsight 
                emoji="🎭"
                title="Emotional Depth"
                description="You value authentic expression and complex feelings"
              />
              <PersonalityInsight 
                emoji="🌊"
                title="Free Spirit"
                description="Your playlist reveals a desire for freedom and adventure"
              />
              <PersonalityInsight 
                emoji="💫"
                title="Dreamer"
                description="Music that inspires hope and imaginative thinking"
              />
              <PersonalityInsight 
                emoji="🔥"
                title="Passionate"
                description="Deep emotional investment in life and experiences"
              />
              <PersonalityInsight 
                emoji="🌱"
                title="Growth Mindset"
                description="Your taste reflects continuous self-discovery"
              />
            </div>
          </div>

          {/* Dominant Themes */}
          <div className="mb-8">
            <h2 className="mb-6 font-serif text-2xl font-semibold">Dominant Themes</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <AnalysisDetailCard 
                theme="Nostalgia"
                percentage={72}
                description="Your music frequently explores memories, longing for the past, and bittersweet reflections"
                examples={[
                  'The Night We Met - Lord Huron',
                  'Photograph - Ed Sheeran',
                  'Good Riddance - Green Day'
                ]}
              />
              <AnalysisDetailCard 
                theme="Self-Discovery"
                percentage={68}
                description="Songs about finding yourself, personal growth, and understanding your identity"
                examples={[
                  'Unwritten - Natasha Bedingfield',
                  'Hall of Fame - The Script',
                  'Brave - Sara Bareilles'
                ]}
              />
              <AnalysisDetailCard 
                theme="Heartbreak"
                percentage={64}
                description="Emotional songs about lost love, relationships, and healing from pain"
                examples={[
                  'Someone Like You - Adele',
                  'The Scientist - Coldplay',
                  'Stay - Rihanna'
                ]}
              />
              <AnalysisDetailCard 
                theme="Freedom"
                percentage={58}
                description="Music celebrating independence, breaking free, and living authentically"
                examples={[
                  'Born to Run - Bruce Springsteen',
                  'Free Bird - Lynyrd Skynyrd',
                  'Shake It Off - Taylor Swift'
                ]}
              />
            </div>
          </div>

          {/* Emotional Core */}
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-primary/20 p-3">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="mb-3 font-serif text-2xl font-semibold">Your Emotional Core</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Your music reveals a deeply introspective person who values emotional authenticity
                  and isn't afraid to explore complex feelings. You find beauty in melancholy and 
                  strength in vulnerability. Your taste suggests someone who uses music as a tool for
                  self-reflection and emotional processing, often gravitating toward songs that mirror
                  your internal landscape. You're drawn to artists who express raw emotion and tell
                  genuine stories about the human experience.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This emotional depth is balanced by an appreciation for high-energy moments and
                  optimistic themes, showing your ability to embrace the full spectrum of human emotion
                  and find meaning in both joy and sadness.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
