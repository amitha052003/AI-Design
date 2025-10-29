import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";

interface GenerateButtonProps {
  onClick: () => void;
  isGenerating: boolean;
  disabled?: boolean;
}

export default function GenerateButton({
  onClick,
  isGenerating,
  disabled = false,
}: GenerateButtonProps) {
  return (
    <Button
      size="lg"
      className="w-full h-12 text-base font-semibold"
      onClick={onClick}
      disabled={disabled || isGenerating}
      data-testid="button-generate"
    >
      {isGenerating ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Generating...</span>
        </>
      ) : (
        <>
          <Sparkles className="h-5 w-5" />
          <span>Generate AI Design</span>
        </>
      )}
    </Button>
  );
}
