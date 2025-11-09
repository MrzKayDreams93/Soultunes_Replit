import { Link, useLocation } from "wouter";
import { Music2 } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { SiSpotify } from "react-icons/si";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/analysis", label: "Analysis" },
  { path: "/playlists", label: "Playlists" },
  { path: "/collections", label: "Collections" },
  { path: "/components", label: "Components" },
];

export function Navigation() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-6">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-2 py-1 -ml-2" data-testid="link-home">
              <Music2 className="h-6 w-6 text-primary" />
              <span className="font-serif text-xl font-semibold">SoulTunes</span>
            </a>
          </Link>
          
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors hover-elevate active-elevate-2",
                    location === item.path
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground"
                  )}
                  data-testid={`link-nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" data-testid="button-connect-spotify">
            <SiSpotify className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Connect Spotify</span>
          </Button>
          <ThemeToggle />
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className="md:hidden border-t">
        <nav className="container flex items-center gap-1 px-4 py-2 overflow-x-auto">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors hover-elevate active-elevate-2",
                  location === item.path
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </a>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
