import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import muralImage from "@assets/generated_images/Mural_painting_on_wall_a7ee8522.png";
import mandalaImage from "@assets/generated_images/Dot_mandala_artwork_343d1492.png";

export type ArtStyle = "mural" | "mandala";

interface ArtStyleSelectorProps {
  selectedStyle: ArtStyle;
  onStyleChange: (style: ArtStyle) => void;
}

const styles = [
  {
    id: "mural" as ArtStyle,
    name: "Mural Paint",
    description: "Large-scale artistic paintings perfect for walls",
    image: muralImage,
  },
  {
    id: "mandala" as ArtStyle,
    name: "Dot Mandala",
    description: "Intricate dotwork patterns with spiritual symbolism",
    image: mandalaImage,
  },
];

export function ArtStyleSelector({ selectedStyle, onStyleChange }: ArtStyleSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-muted-foreground">Choose Art Style</h3>
      <div className="grid grid-cols-2 gap-3">
        {styles.map((style) => (
          <Card
            key={style.id}
            className={`cursor-pointer transition-all hover-elevate ${
              selectedStyle === style.id
                ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                : ""
            }`}
            onClick={() => onStyleChange(style.id)}
            data-testid={`card-style-${style.id}`}
          >
            <div className="relative aspect-square overflow-hidden rounded-t-md">
              <img
                src={style.image}
                alt={style.name}
                className="h-full w-full object-cover"
              />
              {selectedStyle === style.id && (
                <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                  <Badge variant="default" className="bg-primary text-primary-foreground">
                    Selected
                  </Badge>
                </div>
              )}
            </div>
            <div className="p-3">
              <h4 className="font-medium text-sm">{style.name}</h4>
              <p className="text-xs text-muted-foreground mt-1">{style.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}