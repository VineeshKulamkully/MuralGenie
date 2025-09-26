import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArtStyleSelector, type ArtStyle } from "@/components/ArtStyleSelector";
import { PromptInput } from "@/components/PromptInput";
import { RoomUploader } from "@/components/RoomUploader";
import { ArtworkPreview, type GeneratedArtwork } from "@/components/ArtworkPreview";
import { RoomVisualization } from "@/components/RoomVisualization";
import { Wand2, Camera } from "lucide-react";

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

export default function HomePage() {
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle>("mural");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedArtwork, setGeneratedArtwork] = useState<GeneratedArtwork | null>(null);
  const [roomImage, setRoomImage] = useState<string | null>(null);
  const [isProcessingRoom, setIsProcessingRoom] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [activeTab, setActiveTab] = useState("prompt");

  const handleGenerate = async (prompt: string, style: ArtStyle) => {
    console.log('Generating artwork:', { prompt, style });
    setIsGenerating(true);
    
    // Simulate API call
    setTimeout(() => {
      setGeneratedArtwork({
        ...mockArtwork,
        prompt,
        style,
        id: `generated-${Date.now()}`,
      });
      setIsGenerating(false);
    }, 3000);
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
          Create Beautiful Art with AI
        </h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Generate stunning murals and mandalas, then visualize them in your space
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