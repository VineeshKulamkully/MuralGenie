import { useState } from "react";
import { Switch, Route } from "wouter";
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

function Router() {
  const [activeTab, setActiveTab] = useState<NavigationTab>("generate");

  const handleTabChange = (tab: NavigationTab) => {
    setActiveTab(tab);
  };

  const renderPage = () => {
    switch (activeTab) {
      case "generate":
        return <HomePage />;
      case "gallery":
        return <GalleryPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <Switch>
      <Route path="/">
        <div className="min-h-screen bg-background">
          <Header />
          <main className="flex-1">
            {renderPage()}
          </main>
          <MobileNavigation activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="light">
          <Toaster />
          <Router />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
