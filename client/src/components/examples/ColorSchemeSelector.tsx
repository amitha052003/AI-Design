import { useState } from "react";
import ColorSchemeSelector from "../ColorSchemeSelector";

export default function ColorSchemeSelectorExample() {
  const [scheme, setScheme] = useState("neutral-elegance");

  return (
    <ColorSchemeSelector 
      selectedScheme={scheme} 
      onSchemeChange={setScheme} 
    />
  );
}
