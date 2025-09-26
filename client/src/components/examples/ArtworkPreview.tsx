import { ArtworkPreview, type GeneratedArtwork } from '../ArtworkPreview';

const mockArtwork: GeneratedArtwork = {
  id: 'example-1',
  prompt: 'A vibrant elephant in a wild sunset landscape with warm colors',
  style: 'mural',
  imageUrl: '/api/placeholder/400/400',
  isLowRes: true,
  price: 9.99,
  timestamp: new Date(),
};

export default function ArtworkPreviewExample() {
  const handlePurchase = (id: string) => {
    console.log('Purchase clicked for:', id);
  };
  
  return (
    <div className="p-4 max-w-sm">
      <ArtworkPreview
        artwork={mockArtwork}
        onPurchase={handlePurchase}
        isPurchasing={false}
      />
    </div>
  );
}