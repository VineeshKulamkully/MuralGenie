import { useState } from 'react';
import { PromptInput } from '../PromptInput';
import { type ArtStyle } from '../ArtStyleSelector';
import { type Tag } from '../TagSelector';

export default function PromptInputExample() {
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleGenerate = (prompt: string, style: ArtStyle, tags: Tag[]) => {
    console.log('Generating:', { prompt, style, tags });
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };
  
  return (
    <div className="p-4">
      <PromptInput
        onGenerate={handleGenerate}
        selectedStyle="mural"
        isGenerating={isGenerating}
      />
    </div>
  );
}