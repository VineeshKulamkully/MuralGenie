import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, CreditCard, Heart, Share2, ZoomIn, Printer } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export interface GeneratedArtwork {
  id: string;
  prompt: string;
  style: "mural" | "mandala";
  imageUrl: string;
  isLowRes: boolean;
  price: number;
  timestamp: Date;
}

interface PrintOptions {
  size: "8x10" | "11x14" | "16x20" | "24x36";
  frameType: "none" | "black" | "white" | "wood";
}

interface PrintPricing {
  basePrice: number;
  framePrice: number;
  shippingPrice: number;
  totalPrice: number;
}

interface ArtworkPreviewProps {
  artwork: GeneratedArtwork;
  onPurchase: (artworkId: string) => void;
  isPurchasing?: boolean;
}

export function ArtworkPreview({ artwork, onPurchase, isPurchasing = false }: ArtworkPreviewProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [showPrintOptions, setShowPrintOptions] = useState(false);
  const [printOptions, setPrintOptions] = useState<PrintOptions>({
    size: "11x14",
    frameType: "none"
  });
  const [printPricing, setPrintPricing] = useState<PrintPricing | null>(null);
  const [isCalculatingPrice, setIsCalculatingPrice] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);
  const { toast } = useToast();

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${artwork.style} artwork`,
          text: artwork.prompt,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const calculatePrintPrice = async () => {
    setIsCalculatingPrice(true);
    try {
      const response = await apiRequest("POST", "/api/calculate-print-price", {
        imageUrl: artwork.imageUrl,
        prompt: artwork.prompt,
        artStyle: artwork.style,
        size: printOptions.size,
        frameType: printOptions.frameType
      });

      if (!response.ok) {
        throw new Error("Failed to calculate pricing");
      }

      const pricing = await response.json();
      setPrintPricing(pricing);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to calculate print pricing. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsCalculatingPrice(false);
    }
  };

  const handlePrintOrder = async () => {
    setIsOrdering(true);
    try {
      const response = await apiRequest("POST", "/api/create-print-order", {
        imageUrl: artwork.imageUrl,
        prompt: artwork.prompt,
        artStyle: artwork.style,
        size: printOptions.size,
        frameType: printOptions.frameType
      });

      if (!response.ok) {
        throw new Error("Failed to create print order");
      }

      const order = await response.json();
      toast({
        title: "Print Order Created!",
        description: `Order ${order.orderId} is being processed. You'll receive tracking information via email.`
      });
      
      setShowPrintOptions(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create print order. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsOrdering(false);
    }
  };

  // Calculate pricing when print options are shown
  useEffect(() => {
    if (showPrintOptions) {
      calculatePrintPrice();
    }
  }, [showPrintOptions]);

  const handlePrintOptionsChange = (field: keyof PrintOptions, value: string) => {
    setPrintOptions(prev => ({ ...prev, [field]: value }));
    // Recalculate pricing when options change
    setTimeout(calculatePrintPrice, 100);
  };

  return (
    <Card className="overflow-hidden">
      <div className="relative">
        <Dialog>
          <DialogTrigger asChild>
            <div className="relative cursor-pointer group">
              <img
                src={artwork.imageUrl}
                alt={artwork.prompt}
                className="w-full aspect-square object-cover"
              />
              {artwork.isLowRes && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="bg-black/70 text-white px-3 py-1 rounded-full text-xs font-medium">
                    PREVIEW - Watermarked
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="bg-white/90 dark:bg-black/90 rounded-full p-2">
                  <ZoomIn className="h-4 w-4" />
                </div>
              </div>
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <img
              src={artwork.imageUrl}
              alt={artwork.prompt}
              className="w-full h-auto max-h-[70vh] object-contain"
            />
          </DialogContent>
        </Dialog>
        
        <div className="absolute top-2 right-2 flex gap-1">
          <Badge variant="secondary" className="text-xs">
            {artwork.style}
          </Badge>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <p className="text-sm font-medium line-clamp-2">{artwork.prompt}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Generated {artwork.timestamp.toLocaleDateString()}
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLiked(!isLiked)}
              data-testid="button-like"
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              data-testid="button-share"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
          
          {artwork.isLowRes && (
            <Button
              onClick={() => onPurchase(artwork.id)}
              disabled={isPurchasing}
              size="sm"
              data-testid="button-purchase"
            >
              <CreditCard className="h-4 w-4 mr-1" />
              ${artwork.price}
            </Button>
          )}
        </div>
        
        {!artwork.isLowRes && (
          <Button
            variant="outline"
            className="w-full"
            size="sm"
            data-testid="button-download"
          >
            <Download className="h-4 w-4 mr-2" />
            Download High-Res
          </Button>
        )}
      </div>
    </Card>
  );
}