import { useState } from 'react';
import { ArtStyleSelector, type ArtStyle } from '../ArtStyleSelector';

export default function ArtStyleSelectorExample() {
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle>('mural');
  
  return (
    <div className="p-4">
      <ArtStyleSelector
        selectedStyle={selectedStyle}
        onStyleChange={setSelectedStyle}
      />
    </div>
  );
}