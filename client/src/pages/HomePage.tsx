import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArtStyleSelector, type ArtStyle } from "@/components/ArtStyleSelector";
import { PromptInput } from "@/components/PromptInput";
import { RoomUploader } from "@/components/RoomUploader";
import { ArtworkPreview, type GeneratedArtwork } from "@/components/ArtworkPreview";
import { RoomVisualization } from "@/components/RoomVisualization";
import { type Tag } from "@/components/TagSelector";
import { Wand2, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
  roomImage: string | null;
  setRoomImage: (image: string | null) => void;
}

export default function HomePage({
  generatedArtwork,
  setGeneratedArtwork,
  roomImage,
  setRoomImage,
}: HomePageProps) {
  const { toast } = useToast();
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle>("mural");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isProcessingRoom, setIsProcessingRoom] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [activeTab, setActiveTab] = useState("prompt");
  

  const handleGenerate = async (prompt: string, style: ArtStyle, tags: Tag[]) => {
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

  const handleRoomUpload = async (file: File) => {
    console.log('Uploading room image:', file.name);
    setIsProcessingRoom(true);
    
    // Create preview URL
    const url = URL.createObjectURL(file);
    setRoomImage(url);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessingRoom(false);
    }, 2000);
  };

  const handlePurchase = async (artworkId: string) => {
    console.log('Purchasing artwork:', artworkId);
    setIsPurchasing(true);
    
    // Simulate payment process
    setTimeout(() => {
      setIsPurchasing(false);
      // In real app, would update artwork to purchased state
    }, 2000);
  };

  const handleRegenerateVisualization = () => {
    console.log('Regenerating room visualization');
    setIsProcessingRoom(true);
    setTimeout(() => setIsProcessingRoom(false), 2000);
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

      {/* Generation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="prompt" className="flex items-center gap-2">
            <Wand2 className="h-4 w-4" />
            Text Prompt
          </TabsTrigger>
          <TabsTrigger value="room" className="flex items-center gap-2">
            <Camera className="h-4 w-4" />
            Room Photo
          </TabsTrigger>
        </TabsList>

        <TabsContent value="prompt" className="space-y-6">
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
        </TabsContent>

        <TabsContent value="room" className="space-y-6">
          <RoomUploader
            onImageUpload={handleRoomUpload}
            isProcessing={isProcessingRoom}
          />

          {roomImage && generatedArtwork && (
            <RoomVisualization
              roomImage={roomImage}
              artwork={generatedArtwork}
              onRegenerateVisualization={handleRegenerateVisualization}
              onPurchase={handlePurchase}
              isRegenerating={isProcessingRoom}
              isPurchasing={isPurchasing}
            />
          )}

          {roomImage && !generatedArtwork && (
            <Card className="p-6 text-center">
              <p className="text-muted-foreground">
                Generate an artwork first using the Text Prompt tab, then come back here to see it in your room!
              </p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}