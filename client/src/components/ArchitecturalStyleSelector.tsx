import { Home, Building2, Leaf, Castle, Factory, Church } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export interface ArchitecturalStyle {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const ARCHITECTURAL_STYLES: ArchitecturalStyle[] = [
  {
    id: "modern-minimalist",
    name: "Modern Minimalist",
    description: "Clean lines, open spaces, neutral colors",
    icon: Home,
  },
  {
    id: "traditional-indian",
    name: "Traditional Indian",
    description: "Classic architecture, warm colors, cultural elements",
    icon: Church,
  },
  {
    id: "luxury-contemporary",
    name: "Luxury Contemporary",
    description: "Premium finishes, sophisticated design, high-end materials",
    icon: Building2,
  },
  {
    id: "eco-friendly",
    name: "Eco-Friendly",
    description: "Sustainable materials, green technology, natural lighting",
    icon: Leaf,
  },
  {
    id: "colonial",
    name: "Colonial",
    description: "Classic elegance, symmetrical design, grand features",
    icon: Castle,
  },
  {
    id: "industrial-loft",
    name: "Industrial Loft",
    description: "Exposed materials, open floor plans, urban aesthetic",
    icon: Factory,
  },
];

interface ArchitecturalStyleSelectorProps {
  selectedStyle: string;
  onStyleChange: (style: string) => void;
}

export default function ArchitecturalStyleSelector({
  selectedStyle,
  onStyleChange,
}: ArchitecturalStyleSelectorProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Architectural Style
      </Label>
      <RadioGroup value={selectedStyle} onValueChange={onStyleChange}>
        <div className="grid grid-cols-2 gap-3">
          {ARCHITECTURAL_STYLES.map((style) => {
            const Icon = style.icon;
            const isSelected = selectedStyle === style.id;
            
            return (
              <label key={style.id} htmlFor={style.id} className="cursor-pointer">
                <Card
                  className={`p-4 hover-elevate transition-all ${
                    isSelected ? "ring-2 ring-primary" : ""
                  }`}
                  data-testid={`style-card-${style.id}`}
                >
                  <div className="flex items-start gap-3">
                    <RadioGroupItem
                      value={style.id}
                      id={style.id}
                      className="mt-1"
                      data-testid={`radio-${style.id}`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="font-semibold text-sm">{style.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {style.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </label>
            );
          })}
        </div>
      </RadioGroup>
    </div>
  );
}
