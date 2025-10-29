import { useState } from "react";
import RoomSpecifications from "../RoomSpecifications";

export default function RoomSpecificationsExample() {
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [additionalRooms, setAdditionalRooms] = useState<string[]>(["living-room", "kitchen"]);

  return (
    <RoomSpecifications
      bedrooms={bedrooms}
      bathrooms={bathrooms}
      additionalRooms={additionalRooms}
      onBedroomsChange={setBedrooms}
      onBathroomsChange={setBathrooms}
      onAdditionalRoomsChange={setAdditionalRooms}
    />
  );
}
