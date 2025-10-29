import { useState } from "react";
import SpecialFeaturesToggle from "../SpecialFeaturesToggle";

export default function SpecialFeaturesToggleExample() {
  const [features, setFeatures] = useState<string[]>(["vastu-compliance", "solar-panels"]);

  return (
    <SpecialFeaturesToggle 
      selectedFeatures={features} 
      onFeaturesChange={setFeatures} 
    />
  );
}
