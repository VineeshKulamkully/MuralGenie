import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

export interface Tag {
  id: string;
  label: string;
  category: "mood" | "temperature" | "style";
}

interface TagSelectorProps {
  selectedTags: Tag[];
  onTagsChange: (tags: Tag[]) => void;
  maxTags?: number;
}

const availableTags: Tag[] = [
  // Mood tags
  { id: "peaceful", label: "Peaceful", category: "mood" },
  { id: "energetic", label: "Energetic", category: "mood" },
  { id: "mystical", label: "Mystical", category: "mood" },
  { id: "dramatic", label: "Dramatic", category: "mood" },
  { id: "serene", label: "Serene", category: "mood" },
  { id: "playful", label: "Playful", category: "mood" },
  { id: "romantic", label: "Romantic", category: "mood" },
  { id: "powerful", label: "Powerful", category: "mood" },
  
  // Temperature tags
  { id: "warm", label: "Warm", category: "temperature" },
  { id: "cool", label: "Cool", category: "temperature" },
  { id: "neutral", label: "Neutral", category: "temperature" },
  
  // Style tags
  { id: "vibrant", label: "Vibrant", category: "style" },
  { id: "subtle", label: "Subtle", category: "style" },
  { id: "bold", label: "Bold", category: "style" },
  { id: "minimalist", label: "Minimalist", category: "style" },
  { id: "ornate", label: "Ornate", category: "style" },
  { id: "geometric", label: "Geometric", category: "style" },
  { id: "organic", label: "Organic", category: "style" },
  { id: "abstract", label: "Abstract", category: "style" },
];

const categoryLabels = {
  mood: "Mood",
  temperature: "Temperature",
  style: "Style",
};

const categoryColors = {
  mood: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
  temperature: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/20",
  style: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20",
};

export function TagSelector({ selectedTags, onTagsChange, maxTags = 3 }: TagSelectorProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const isTagSelected = (tag: Tag) => {
    return selectedTags.some(selected => selected.id === tag.id);
  };

  const handleTagClick = (tag: Tag) => {
    if (isTagSelected(tag)) {
      // Remove tag
      onTagsChange(selectedTags.filter(selected => selected.id !== tag.id));
    } else {
      // Add tag if under limit
      if (selectedTags.length < maxTags) {
        onTagsChange([...selectedTags, tag]);
      }
    }
  };

  const removeTag = (tagId: string) => {
    onTagsChange(selectedTags.filter(tag => tag.id !== tagId));
  };

  const getTagsByCategory = (category: string) => {
    return availableTags.filter(tag => tag.category === category);
  };

  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <div className="space-y-4">
      {/* Selected tags */}
      {selectedTags.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">
              Selected Tags ({selectedTags.length}/{maxTags})
            </label>
            {selectedTags.length >= maxTags && (
              <span className="text-xs text-muted-foreground">Maximum reached</span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedTags.map((tag) => (
              <Badge
                key={tag.id}
                variant="secondary"
                className={`${categoryColors[tag.category]} cursor-pointer hover-elevate`}
                onClick={() => removeTag(tag.id)}
                data-testid={`selected-tag-${tag.id}`}
              >
                {tag.label}
                <X className="h-3 w-3 ml-1" />
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Available tags by category */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Choose up to {maxTags} tags to influence your artwork:</label>
        
        {Object.entries(categoryLabels).map(([category, label]) => {
          const categoryTags = getTagsByCategory(category);
          const isExpanded = expandedCategory === category;
          const hasSelectedInCategory = selectedTags.some(tag => tag.category === category);
          
          return (
            <div key={category} className="space-y-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleCategory(category)}
                className={`w-full justify-between h-auto py-2 px-3 ${hasSelectedInCategory ? 'bg-accent' : ''}`}
                data-testid={`category-${category}`}
              >
                <span className="font-medium text-sm">{label}</span>
                <span className="text-xs text-muted-foreground">
                  {isExpanded ? '−' : '+'}
                </span>
              </Button>
              
              {isExpanded && (
                <div className="pl-3 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {categoryTags.map((tag) => {
                      const selected = isTagSelected(tag);
                      const disabled = !selected && selectedTags.length >= maxTags;
                      
                      return (
                        <Button
                          key={tag.id}
                          variant={selected ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleTagClick(tag)}
                          disabled={disabled}
                          className={`h-auto py-1 px-3 text-xs ${selected ? categoryColors[tag.category] : ''}`}
                          data-testid={`tag-${tag.id}`}
                        >
                          {tag.label}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}