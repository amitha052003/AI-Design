import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export interface ColorScheme {
  id: string;
  name: string;
  colors: string[];
}

export const COLOR_SCHEMES: ColorScheme[] = [
  {
    id: "neutral-elegance",
    name: "Neutral Elegance",
    colors: ["#F5F5F0", "#E8E8E0", "#C0C0B8", "#808078"],
  },
  {
    id: "warm-earth",
    name: "Warm Earth",
    colors: ["#F4E4D7", "#DDB892", "#A47148", "#6F4E37"],
  },
  {
    id: "cool-blues",
    name: "Cool Blues",
    colors: ["#E8F4F8", "#B8D8E8", "#6B9AC4", "#2E5C8A"],
  },
  {
    id: "vibrant-accent",
    name: "Vibrant Accent",
    colors: ["#FFE5E5", "#FF9999", "#CC6699", "#994466"],
  },
  {
    id: "monochrome",
    name: "Monochrome",
    colors: ["#FFFFFF", "#D0D0D0", "#808080", "#404040"],
  },
  {
    id: "sunset-palette",
    name: "Sunset Palette",
    colors: ["#FFE8CC", "#FFB366", "#FF8C42", "#D95D39"],
  },
];

interface ColorSchemeSelectorProps {
  selectedScheme: string;
  onSchemeChange: (scheme: string) => void;
}

export default function ColorSchemeSelector({
  selectedScheme,
  onSchemeChange,
}: ColorSchemeSelectorProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Color Scheme
      </Label>
      <RadioGroup value={selectedScheme} onValueChange={onSchemeChange}>
        <div className="space-y-2">
          {COLOR_SCHEMES.map((scheme) => {
            const isSelected = selectedScheme === scheme.id;
            
            return (
              <label key={scheme.id} htmlFor={`scheme-${scheme.id}`} className="cursor-pointer">
                <Card
                  className={`p-3 hover-elevate transition-all ${
                    isSelected ? "ring-2 ring-primary" : ""
                  }`}
                  data-testid={`scheme-card-${scheme.id}`}
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem
                      value={scheme.id}
                      id={`scheme-${scheme.id}`}
                      data-testid={`radio-scheme-${scheme.id}`}
                    />
                    <div className="flex-1 min-w-0">
                      <span className="font-medium text-sm">{scheme.name}</span>
                    </div>
                    <div className="flex gap-1">
                      {scheme.colors.map((color, idx) => (
                        <div
                          key={idx}
                          className="w-6 h-6 rounded-sm border border-border"
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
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
