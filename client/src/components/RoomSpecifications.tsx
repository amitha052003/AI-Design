import { Plus, Minus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export const ADDITIONAL_ROOMS = [
  { id: "living-room", label: "Living Room" },
  { id: "dining-room", label: "Dining Room" },
  { id: "kitchen", label: "Kitchen" },
  { id: "study", label: "Study" },
  { id: "home-office", label: "Home Office" },
  { id: "balcony", label: "Balcony/Terrace" },
  { id: "garage", label: "Garage/Parking" },
  { id: "prayer-room", label: "Prayer Room" },
  { id: "utility", label: "Utility Room" },
  { id: "guest-room", label: "Guest Room" },
];

interface RoomSpecificationsProps {
  bedrooms: number;
  bathrooms: number;
  additionalRooms: string[];
  onBedroomsChange: (value: number) => void;
  onBathroomsChange: (value: number) => void;
  onAdditionalRoomsChange: (rooms: string[]) => void;
}

export default function RoomSpecifications({
  bedrooms,
  bathrooms,
  additionalRooms,
  onBedroomsChange,
  onBathroomsChange,
  onAdditionalRoomsChange,
}: RoomSpecificationsProps) {
  const handleRoomToggle = (roomId: string) => {
    if (additionalRooms.includes(roomId)) {
      onAdditionalRoomsChange(additionalRooms.filter((r) => r !== roomId));
    } else {
      onAdditionalRoomsChange([...additionalRooms, roomId]);
    }
  };

  return (
    <div className="space-y-4">
      <Label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Room Specifications
      </Label>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <Label className="text-sm font-medium">Number of Bedrooms</Label>
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => onBedroomsChange(Math.max(1, bedrooms - 1))}
              disabled={bedrooms <= 1}
              data-testid="button-decrease-bedrooms"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center font-semibold" data-testid="text-bedrooms">
              {bedrooms}
            </span>
            <Button
              size="icon"
              variant="outline"
              onClick={() => onBedroomsChange(Math.min(10, bedrooms + 1))}
              disabled={bedrooms >= 10}
              data-testid="button-increase-bedrooms"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <Label className="text-sm font-medium">Number of Bathrooms</Label>
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => onBathroomsChange(Math.max(1, bathrooms - 1))}
              disabled={bathrooms <= 1}
              data-testid="button-decrease-bathrooms"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center font-semibold" data-testid="text-bathrooms">
              {bathrooms}
            </span>
            <Button
              size="icon"
              variant="outline"
              onClick={() => onBathroomsChange(Math.min(10, bathrooms + 1))}
              disabled={bathrooms >= 10}
              data-testid="button-increase-bathrooms"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-2">
        <Label className="text-sm font-medium">Additional Rooms</Label>
        <div className="grid grid-cols-2 gap-2">
          {ADDITIONAL_ROOMS.map((room) => (
            <div key={room.id} className="flex items-center gap-2">
              <Checkbox
                id={room.id}
                checked={additionalRooms.includes(room.id)}
                onCheckedChange={() => handleRoomToggle(room.id)}
                data-testid={`checkbox-${room.id}`}
              />
              <Label
                htmlFor={room.id}
                className="text-sm font-normal cursor-pointer"
              >
                {room.label}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
