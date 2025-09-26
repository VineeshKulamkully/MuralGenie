import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Wand2, Loader2 } from "lucide-react";
import { ArtStyle } from "./ArtStyleSelector";
import { TagSelector, type Tag } from "./TagSelector";

interface PromptInputProps {
  onGenerate: (prompt: string, style: ArtStyle, tags: Tag[]) => void;
  selectedStyle: ArtStyle;
  isGenerating?: boolean;
}

const examplePrompts = {
  mural: [
    "A vibrant elephant in a wild sunset landscape with warm colors",
    "Abstract flowing water with tropical fish and coral reefs",
    "Mountain forest with ancient trees and mystical fog",
  ],
  mandala: [
    "Sacred geometry with lotus petals in purple and gold",
    "Cosmic mandala with stars and celestial patterns",
    "Nature mandala with leaves, flowers, and butterfly motifs",
  ],
};

export function PromptInput({ onGenerate, selectedStyle, isGenerating = false }: PromptInputProps) {
  const [prompt, setPrompt] = useState("");
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);

  const handleGenerate = () => {
    if (prompt.trim()) {
      onGenerate(prompt.trim(), selectedStyle, selectedTags);
    }
  };

  const useExample = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="prompt" className="text-sm font-medium">
          Describe your artwork
        </label>
        <Textarea
          id="prompt"
          placeholder={`Describe your ${selectedStyle} painting... e.g., "${examplePrompts[selectedStyle][0]}"`}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={4}
          className="resize-none"
          data-testid="input-prompt"
        />
      </div>
      
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">Try these examples:</p>
        <div className="flex flex-wrap gap-2">
          {examplePrompts[selectedStyle].map((example, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => useExample(example)}
              className="text-xs h-auto py-1 px-2"
              data-testid={`button-example-${index}`}
            >
              {example.length > 30 ? `${example.substring(0, 30)}...` : example}
            </Button>
          ))}
        </div>
      </div>
      
      {/* Tag Selector */}
      <TagSelector
        selectedTags={selectedTags}
        onTagsChange={setSelectedTags}
        maxTags={3}
      />
      
      <Button
        onClick={handleGenerate}
        disabled={!prompt.trim() || isGenerating}
        className="w-full"
        size="lg"
        data-testid="button-generate"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Wand2 className="h-4 w-4 mr-2" />
            Generate Artwork
          </>
        )}
      </Button>
    </div>
  );
}