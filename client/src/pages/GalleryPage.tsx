import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArtworkPreview, type GeneratedArtwork } from "@/components/ArtworkPreview";
import { Search, Filter, Grid3X3, List } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Mock gallery data
const mockArtworks: GeneratedArtwork[] = [
  {
    id: "1",
    prompt: "Vibrant elephant in wild sunset landscape",
    style: "mural",
    imageUrl: "/api/placeholder/400/400",
    isLowRes: true,
    price: 9.99,
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
  },
  {
    id: "2",
    prompt: "Sacred geometry lotus mandala in purple and gold",
    style: "mandala",
    imageUrl: "/api/placeholder/400/400",
    isLowRes: false,
    price: 12.99,
    timestamp: new Date(Date.now() - 172800000), // 2 days ago
  },
  {
    id: "3",
    prompt: "Abstract ocean waves with tropical fish",
    style: "mural",
    imageUrl: "/api/placeholder/400/400",
    isLowRes: true,
    price: 8.99,
    timestamp: new Date(Date.now() - 259200000), // 3 days ago
  },
  {
    id: "4",
    prompt: "Cosmic mandala with celestial patterns",
    style: "mandala",
    imageUrl: "/api/placeholder/400/400",
    isLowRes: true,
    price: 11.99,
    timestamp: new Date(Date.now() - 345600000), // 4 days ago
  },
];

type ViewMode = "grid" | "list";
type FilterType = "all" | "mural" | "mandala" | "purchased" | "favorites";

export default function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [isPurchasing, setIsPurchasing] = useState(false);

  const filteredArtworks = mockArtworks.filter((artwork) => {
    const matchesSearch = artwork.prompt
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      filter === "all" ||
      (filter === "mural" && artwork.style === "mural") ||
      (filter === "mandala" && artwork.style === "mandala") ||
      (filter === "purchased" && !artwork.isLowRes) ||
      (filter === "favorites"); // Would check actual favorites in real app
    
    return matchesSearch && matchesFilter;
  });

  const handlePurchase = async (artworkId: string) => {
    console.log('Purchasing artwork:', artworkId);
    setIsPurchasing(true);
    
    setTimeout(() => {
      setIsPurchasing(false);
    }, 2000);
  };

  const filterLabels = {
    all: "All Artworks",
    mural: "Murals",
    mandala: "Mandalas", 
    purchased: "Purchased",
    favorites: "Favorites",
  };

  return (
    <div className="container max-w-4xl mx-auto p-4 space-y-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-serif font-bold">Your Gallery</h1>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
              data-testid="button-grid-view"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
              data-testid="button-list-view"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search your artworks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                {filterLabels[filter]}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {Object.entries(filterLabels).map(([key, label]) => (
                <DropdownMenuItem
                  key={key}
                  onClick={() => setFilter(key as FilterType)}
                  data-testid={`filter-${key}`}
                >
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        {/* Stats */}
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span>{filteredArtworks.length} artworks</span>
          <span>•</span>
          <span>{mockArtworks.filter(a => !a.isLowRes).length} purchased</span>
          <span>•</span>
          <span>{mockArtworks.filter(a => a.style === "mural").length} murals</span>
          <span>•</span>
          <span>{mockArtworks.filter(a => a.style === "mandala").length} mandalas</span>
        </div>
      </div>

      {/* Gallery Grid/List */}
      {filteredArtworks.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="space-y-3">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-medium">No artworks found</h3>
            <p className="text-sm text-muted-foreground">
              {searchQuery
                ? `No artworks match "${searchQuery}"`
                : "Start creating your first artwork!"}
            </p>
          </div>
        </Card>
      ) : (
        <div
          className={`grid gap-4 ${
            viewMode === "grid"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {filteredArtworks.map((artwork) => (
            <div key={artwork.id}>
              <ArtworkPreview
                artwork={artwork}
                onPurchase={handlePurchase}
                isPurchasing={isPurchasing}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}