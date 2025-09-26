import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Download, CreditCard } from "lucide-react";
import { GeneratedArtwork } from "./ArtworkPreview";

interface RoomVisualizationProps {
  roomImage: string;
  artwork: GeneratedArtwork;
  onRegenerateVisualization: () => void;
  onPurchase: (artworkId: string) => void;
  isRegenerating?: boolean;
  isPurchasing?: boolean;
}

export function RoomVisualization({
  roomImage,
  artwork,
  onRegenerateVisualization,
  onPurchase,
  isRegenerating = false,
  isPurchasing = false,
}: RoomVisualizationProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative">
        <div className="aspect-video bg-muted relative">
          {/* Room background */}
          <img
            src={roomImage}
            alt="Room"
            className="w-full h-full object-cover"
          />
          
          {/* Simulated artwork overlay - positioned to look like it's on the wall */}
          <div className="absolute top-1/4 left-1/3 w-1/3 aspect-square transform -skew-y-1 perspective-100">
            <img
              src={artwork.imageUrl}
              alt="Artwork on wall"
              className="w-full h-full object-cover rounded shadow-lg transform rotate-1"
              style={{
                filter: 'drop-shadow(2px 4px 8px rgba(0,0,0,0.3))',
              }}
            />
            {artwork.isLowRes && (
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center rounded">
                <div className="bg-black/70 text-white px-2 py-1 rounded text-xs">
                  PREVIEW
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="text-xs">
            Room Visualization
          </Badge>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-medium text-sm">Your {artwork.style} in this room</h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {artwork.prompt}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onRegenerateVisualization}
            disabled={isRegenerating}
            data-testid="button-regenerate-visualization"
          >
            <RefreshCw className={`h-4 w-4 mr-1 ${isRegenerating ? 'animate-spin' : ''}`} />
            {isRegenerating ? 'Regenerating...' : 'Try Different Position'}
          </Button>
          
          {artwork.isLowRes ? (
            <Button
              onClick={() => onPurchase(artwork.id)}
              disabled={isPurchasing}
              size="sm"
              data-testid="button-purchase-hd"
            >
              <CreditCard className="h-4 w-4 mr-1" />
              Get HD for ${artwork.price}
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              data-testid="button-download-hd"
            >
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}