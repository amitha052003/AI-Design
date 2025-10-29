import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Sun, Droplet, Wind, Zap, Accessibility, Sparkles } from "lucide-react";

export interface SpecialFeature {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const SPECIAL_FEATURES: SpecialFeature[] = [
  {
    id: "vastu-compliance",
    label: "Vastu Compliance",
    description: "Follow Vastu principles for positive energy",
    icon: Sparkles,
  },
  {
    id: "solar-panels",
    label: "Solar Panel Ready",
    description: "Pre-wiring for solar panel installation",
    icon: Sun,
  },
  {
    id: "rainwater-harvesting",
    label: "Rainwater Harvesting",
    description: "Integrated rainwater collection system",
    icon: Droplet,
  },
  {
    id: "natural-ventilation",
    label: "Natural Ventilation",
    description: "Optimized airflow and ventilation design",
    icon: Wind,
  },
  {
    id: "smart-home",
    label: "Smart Home Pre-wiring",
    description: "Infrastructure for smart home automation",
    icon: Zap,
  },
  {
    id: "universal-accessibility",
    label: "Universal Accessibility",
    description: "Wheelchair-friendly and barrier-free design",
    icon: Accessibility,
  },
];

interface SpecialFeaturesToggleProps {
  selectedFeatures: string[];
  onFeaturesChange: (features: string[]) => void;
}

export default function SpecialFeaturesToggle({
  selectedFeatures,
  onFeaturesChange,
}: SpecialFeaturesToggleProps) {
  const handleToggle = (featureId: string) => {
    if (selectedFeatures.includes(featureId)) {
      onFeaturesChange(selectedFeatures.filter((f) => f !== featureId));
    } else {
      onFeaturesChange([...selectedFeatures, featureId]);
    }
  };

  return (
    <div className="space-y-3">
      <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Special Features
      </Label>
      <div className="space-y-3">
        {SPECIAL_FEATURES.map((feature) => {
          const Icon = feature.icon;
          const isEnabled = selectedFeatures.includes(feature.id);
          
          return (
            <div
              key={feature.id}
              className="flex items-start justify-between gap-3 p-3 rounded-md border hover-elevate"
              data-testid={`feature-${feature.id}`}
            >
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <Icon className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <Label
                    htmlFor={feature.id}
                    className="text-sm font-medium cursor-pointer"
                  >
                    {feature.label}
                  </Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {feature.description}
                  </p>
                </div>
              </div>
              <Switch
                id={feature.id}
                checked={isEnabled}
                onCheckedChange={() => handleToggle(feature.id)}
                data-testid={`switch-${feature.id}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
