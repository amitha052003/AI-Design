import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { 
  LayoutGrid, 
  Home, 
  Building, 
  Box, 
  Triangle,
  Layers
} from "lucide-react";

export interface ViewType {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const VIEW_TYPES: ViewType[] = [
  {
    id: "floor-plan",
    label: "Floor Plan",
    icon: LayoutGrid,
  },
  {
    id: "front-elevation",
    label: "Front Elevation",
    icon: Home,
  },
  {
    id: "back-elevation",
    label: "Back Elevation",
    icon: Building,
  },
  {
    id: "left-side",
    label: "Left Side Elevation",
    icon: Box,
  },
  {
    id: "right-side",
    label: "Right Side Elevation",
    icon: Box,
  },
  {
    id: "top-view",
    label: "Top/Roof View",
    icon: Triangle,
  },
  {
    id: "isometric",
    label: "3D Isometric",
    icon: Layers,
  },
];

interface ViewTypeSelectorProps {
  selectedView: string;
  onViewChange: (view: string) => void;
}

export default function ViewTypeSelector({
  selectedView,
  onViewChange,
}: ViewTypeSelectorProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        View Type
      </Label>
      <div className="flex flex-col gap-2">
        {VIEW_TYPES.map((view) => {
          const Icon = view.icon;
          const isSelected = selectedView === view.id;
          
          return (
            <Button
              key={view.id}
              variant={isSelected ? "default" : "outline"}
              className="justify-start gap-3 h-auto py-3"
              onClick={() => onViewChange(view.id)}
              data-testid={`button-view-${view.id}`}
            >
              <Icon className="h-4 w-4" />
              <span className="font-medium">{view.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
