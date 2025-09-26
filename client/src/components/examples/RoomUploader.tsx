import { useState } from 'react';
import { RoomUploader } from '../RoomUploader';

export default function RoomUploaderExample() {
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleUpload = (file: File) => {
    console.log('Uploaded:', file.name);
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 2000);
  };
  
  return (
    <div className="p-4">
      <RoomUploader
        onImageUpload={handleUpload}
        isProcessing={isProcessing}
      />
    </div>
  );
}