import { useState } from "react";
import ViewTypeSelector from "../ViewTypeSelector";

export default function ViewTypeSelectorExample() {
  const [view, setView] = useState("floor-plan");

  return (
    <ViewTypeSelector 
      selectedView={view} 
      onViewChange={setView} 
    />
  );
}
