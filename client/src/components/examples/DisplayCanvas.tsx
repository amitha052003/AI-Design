import { useState } from "react";
import DisplayCanvas from "../DisplayCanvas";

export default function DisplayCanvasExample() {
  const [state, setState] = useState<"empty" | "generating" | "complete">("empty");

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setState("empty")} className="px-3 py-1 border rounded">
          Empty
        </button>
        <button onClick={() => setState("generating")} className="px-3 py-1 border rounded">
          Generating
        </button>
        <button onClick={() => setState("complete")} className="px-3 py-1 border rounded">
          Complete
        </button>
      </div>
      
      <DisplayCanvas
        imageUrl={state === "complete" ? "https://placehold.co/1200x675/e8e8e0/808078?text=Floor+Plan" : null}
        isGenerating={state === "generating"}
        viewType="floor-plan"
        style="modern-minimalist"
        timestamp={state === "complete" ? new Date().toLocaleString() : undefined}
        onRegenerate={() => console.log("Regenerate clicked")}
      />
    </div>
  );
}
