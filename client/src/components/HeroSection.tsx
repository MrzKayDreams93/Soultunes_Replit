import { Button } from "@/components/ui/button";
import { Music, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      
      <div className="container relative px-4 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Discover Your Music Personality</span>
          </div>
          
          <h1 className="mb-6 font-serif text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
            The Soundtrack of{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Who You Are
            </span>
          </h1>
          
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Unlock the deeper meaning behind your music taste. AI-powered analysis reveals
            your emotional landscape, personality traits, and the themes that define you.
          </p>
          
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="gap-2" data-testid="button-get-started">
              <Music className="h-5 w-5" />
              Get Started Free
            </Button>
            <Button size="lg" variant="outline" data-testid="button-view-demo">
              View Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
