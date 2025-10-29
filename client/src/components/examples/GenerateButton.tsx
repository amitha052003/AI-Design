import { useState } from "react";
import GenerateButton from "../GenerateButton";

export default function GenerateButtonExample() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleClick = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  return (
    <GenerateButton 
      onClick={handleClick} 
      isGenerating={isGenerating} 
    />
  );
}
