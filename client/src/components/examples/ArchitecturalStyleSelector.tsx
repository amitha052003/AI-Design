import { useState } from "react";
import ArchitecturalStyleSelector from "../ArchitecturalStyleSelector";

export default function ArchitecturalStyleSelectorExample() {
  const [style, setStyle] = useState("modern-minimalist");

  return (
    <ArchitecturalStyleSelector 
      selectedStyle={style} 
      onStyleChange={setStyle} 
    />
  );
}
