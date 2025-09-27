import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { MobileNavigation, type NavigationTab } from "@/components/MobileNavigation";
import HomePage from "@/pages/HomePage";
import GalleryPage from "@/pages/GalleryPage";
import ProfilePage from "@/pages/ProfilePage";
import NotFound from "@/pages/not-found";
import { type GeneratedArtwork } from "@/components/ArtworkPreview";

interface AppStateProps {
  generatedArtwork: GeneratedArtwork | null;
  setGeneratedArtwork: (artwork: GeneratedArtwork | null) => void;
  roomImage: string | null;
  setRoomImage: (image: string | null) => void;
}

function Router({ generatedArtwork, setGeneratedArtwork, roomImage, setRoomImage }: AppStateProps) {
  const [location, navigate] = useLocation();
  
  
  // Determine active tab based on current route
  const getActiveTab = (): NavigationTab => {
    if (location === "/gallery") return "gallery";
    if (location === "/profile") return "profile";
    return "generate";
  };

  const handleTabChange = (tab: NavigationTab) => {
    switch (tab) {
      case "generate":
        navigate("/");
        break;
      case "gallery":
        navigate("/gallery");
        break;
      case "profile":
        navigate("/profile");
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/">
            <HomePage
              generatedArtwork={generatedArtwork}
              setGeneratedArtwork={setGeneratedArtwork}
              roomImage={roomImage}
              setRoomImage={setRoomImage}
            />
          </Route>
          <Route path="/gallery">
            <GalleryPage />
          </Route>
          <Route path="/profile">
            <ProfilePage />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </main>
      <MobileNavigation activeTab={getActiveTab()} onTabChange={handleTabChange} />
    </div>
  );
}

function App() {
  const [generatedArtwork, setGeneratedArtwork] = useState<GeneratedArtwork | null>(() => {
    // Try to restore from sessionStorage on app initialization
    try {
      const saved = sessionStorage.getItem('artisan-generated-artwork');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Convert timestamp string back to Date object
        if (parsed.timestamp) {
          parsed.timestamp = new Date(parsed.timestamp);
        }
        return parsed;
      }
      return null;
    } catch (error) {
      return null;
    }
  });
  
  const [roomImage, setRoomImage] = useState<string | null>(() => {
    try {
      const saved = sessionStorage.getItem('artisan-room-image');
      return saved;
    } catch (error) {
      return null;
    }
  });
  
  // Persist to sessionStorage whenever state changes
  useEffect(() => {
    if (generatedArtwork) {
      sessionStorage.setItem('artisan-generated-artwork', JSON.stringify(generatedArtwork));
    } else {
      sessionStorage.removeItem('artisan-generated-artwork');
    }
  }, [generatedArtwork]);
  
  useEffect(() => {
    if (roomImage) {
      sessionStorage.setItem('artisan-room-image', roomImage);
    } else {
      sessionStorage.removeItem('artisan-room-image');
    }
  }, [roomImage]);
  

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="dark">
          <Toaster />
          <Router 
            generatedArtwork={generatedArtwork}
            setGeneratedArtwork={setGeneratedArtwork}
            roomImage={roomImage}
            setRoomImage={setRoomImage}
          />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
