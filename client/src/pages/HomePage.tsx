import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArtStyleSelector, type ArtStyle } from "@/components/ArtStyleSelector";
import { PromptInput } from "@/components/PromptInput";
import { ArtworkPreview, type GeneratedArtwork } from "@/components/ArtworkPreview";
import { type Tag } from "@/components/TagSelector";
import { Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

// Mock data for demonstration
const mockArtwork: GeneratedArtwork = {
  id: "mock-1",
  prompt: "A vibrant elephant in a wild sunset landscape with warm colors",
  style: "mural",
  imageUrl: "/api/placeholder/400/400", // In real app, this would be generated
  isLowRes: true,
  price: 9.99,
  timestamp: new Date(),
};

interface HomePageProps {
  generatedArtwork: GeneratedArtwork | null;
  setGeneratedArtwork: (artwork: GeneratedArtwork | null) => void;
}

interface DailyUsage {
  date: string;
  count: number;
}

const DAILY_LIMIT = 7;

export default function HomePage({
  generatedArtwork,
  setGeneratedArtwork,
}: HomePageProps) {
  const { toast } = useToast();
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle>("mural");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [remainingGenerations, setRemainingGenerations] = useState(DAILY_LIMIT);

  // Track daily usage
  useEffect(() => {
    const today = new Date().toDateString();
    const savedUsage = localStorage.getItem('artisan-daily-usage');
    
    try {
      const usage: DailyUsage = savedUsage ? JSON.parse(savedUsage) : { date: today, count: 0 };
      
      // Reset count if it's a new day
      if (usage.date !== today) {
        usage.date = today;
        usage.count = 0;
        localStorage.setItem('artisan-daily-usage', JSON.stringify(usage));
      }
      
      setRemainingGenerations(Math.max(0, DAILY_LIMIT - usage.count));
    } catch (error) {
      // Reset if corrupted data
      const usage: DailyUsage = { date: today, count: 0 };
      localStorage.setItem('artisan-daily-usage', JSON.stringify(usage));
      setRemainingGenerations(DAILY_LIMIT);
    }
  }, []);

  const incrementUsage = () => {
    const today = new Date().toDateString();
    const savedUsage = localStorage.getItem('artisan-daily-usage');
    
    try {
      const usage: DailyUsage = savedUsage ? JSON.parse(savedUsage) : { date: today, count: 0 };
      usage.count += 1;
      usage.date = today;
      
      localStorage.setItem('artisan-daily-usage', JSON.stringify(usage));
      setRemainingGenerations(Math.max(0, DAILY_LIMIT - usage.count));
    } catch (error) {
      console.error('Failed to update usage:', error);
    }
  };
  

  const handleGenerate = async (prompt: string, style: ArtStyle, tags: Tag[]) => {
    // Check daily limit
    if (remainingGenerations <= 0) {
      toast({
        variant: "destructive",
        title: "Daily Limit Reached",
        description: `You've used all ${DAILY_LIMIT} free generations for today. Try again tomorrow or upgrade for unlimited access.`,
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      // Enhance prompt with selected tags
      const tagDescriptions = tags.map(tag => tag.label.toLowerCase()).join(', ');
      const enhancedPrompt = tagDescriptions ? `${prompt}, ${tagDescriptions} style` : prompt;
      
      // Call OpenAI image generation API
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: enhancedPrompt,
          style: style === 'mural' ? 'mural' : 'mandala'
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ code: 'UNKNOWN' }));
        
        if (errorData.code === 'BILLING_HARD_LIMIT') {
          toast({
            variant: "destructive",
            title: "Generation Temporarily Unavailable",
            description: "We've reached our monthly usage limit. Please try again later or contact support.",
          });
          return;
        }
        
        if (errorData.code === 'RATE_LIMIT') {
          const retryAfter = errorData.retryAfter || 60;
          toast({
            variant: "destructive", 
            title: "Too Many Requests",
            description: `Please wait ${retryAfter} seconds before trying again.`,
          });
          return;
        }
        
        if (errorData.code === 'INSUFFICIENT_QUOTA') {
          toast({
            variant: "destructive",
            title: "Service Limit Reached", 
            description: "We've exceeded our daily quota. Please try again tomorrow.",
          });
          return;
        }
        
        throw new Error(errorData.message || 'Failed to generate image');
      }

      const { imageUrl } = await response.json();
      
      const newArtwork: GeneratedArtwork = {
        id: `generated-${Date.now()}`,
        prompt: enhancedPrompt,
        style: style === 'mural' ? 'mural' : 'mandala',
        imageUrl,
        isLowRes: true, // DALL-E images are high quality, but we treat as preview
        price: style === 'mural' ? 12.99 : 8.99,
        timestamp: new Date(),
      };
      
      setGeneratedArtwork(newArtwork);
      incrementUsage(); // Only increment on successful generation
    } catch (error) {
      console.error('Generation failed:', error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Something went wrong while generating your artwork. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePurchase = () => {
    setIsPurchasing(true);
    // Simulate purchase process
    setTimeout(() => {
      setIsPurchasing(false);
      console.log('Purchase completed');
    }, 2000);
  };

  return (
    <div className="container max-w-2xl mx-auto p-4 space-y-6 pb-20 md:pb-6">
      {/* Hero Section */}
      <div className="text-center space-y-2 py-6">
        <h1 className="text-2xl md:text-3xl font-serif font-bold">
          Every Home Deserves Extraordinary Art
        </h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Create your one-in-a-million artwork and visualize it in your space
        </p>
      </div>

      {/* Art Style Selector */}
      <ArtStyleSelector
        selectedStyle={selectedStyle}
        onStyleChange={setSelectedStyle}
      />

      {/* Daily Limit Display */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Generate Your Artwork</h2>
        <Badge variant="outline" data-testid="remaining-generations">
          {remainingGenerations} of {DAILY_LIMIT} free generations remaining
        </Badge>
      </div>

      {/* Generation Interface */}
      <Card className="p-6">
        <PromptInput
          onGenerate={handleGenerate}
          selectedStyle={selectedStyle}
          isGenerating={isGenerating}
        />
      </Card>

      {generatedArtwork && (
        <ArtworkPreview
          artwork={generatedArtwork}
          onPurchase={handlePurchase}
          isPurchasing={isPurchasing}
        />
      )}
    </div>
  );
}