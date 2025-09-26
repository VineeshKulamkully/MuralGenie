import { useState } from 'react';
import { PromptInput } from '../PromptInput';
import { type ArtStyle } from '../ArtStyleSelector';

export default function PromptInputExample() {
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleGenerate = (prompt: string, style: ArtStyle) => {
    console.log('Generating:', { prompt, style });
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