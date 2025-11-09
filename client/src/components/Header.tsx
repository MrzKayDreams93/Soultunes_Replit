import { Music2 } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { SiSpotify } from "react-icons/si";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Music2 className="h-6 w-6 text-primary" />
          <span className="font-serif text-xl font-semibold">SoulTunes</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" data-testid="button-connect-spotify">
            <SiSpotify className="h-4 w-4 mr-2" />
            Connect Spotify
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
