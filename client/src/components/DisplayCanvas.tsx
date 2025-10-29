import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, ZoomIn, ZoomOut, Maximize2, RefreshCw, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DisplayCanvasProps {
  imageUrl: string | null;
  isGenerating: boolean;
  viewType: string;
  style: string;
  timestamp?: string;
  onRegenerate?: () => void;
}

export default function DisplayCanvas({
  imageUrl,
  isGenerating,
  viewType,
  style,
  timestamp,
  onRegenerate,
}: DisplayCanvasProps) {
  if (isGenerating) {
    return (
      <Card className="w-full aspect-video flex flex-col items-center justify-center bg-muted/30">
        <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
        <p className="text-lg font-semibold text-foreground mb-2">Generating Your Design</p>
        <p className="text-sm text-muted-foreground">Analyzing requirements...</p>
        <p className="text-sm text-muted-foreground">Creating architectural blueprint...</p>
        <p className="text-xs text-muted-foreground mt-4">Estimated time: 30-45 seconds</p>
      </Card>
    );
  }

  if (!imageUrl) {
    return (
      <Card className="w-full aspect-video flex flex-col items-center justify-center border-2 border-dashed">
        <div className="text-center p-8">
          <svg
            className="mx-auto h-24 w-24 text-muted-foreground/40 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12h6m-3-3v6"
            />
          </svg>
          <h3 className="text-lg font-semibold mb-2">No Drawing Generated Yet</h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Configure your preferences and generate your first architectural drawing
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="w-full overflow-hidden">
        <div className="aspect-video bg-muted/20 relative group">
          <img
            src={imageUrl}
            alt="Generated architectural drawing"
            className="w-full h-full object-contain"
            data-testid="img-generated-drawing"
          />
          <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="icon" variant="secondary" data-testid="button-zoom-in">
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="secondary" data-testid="button-zoom-out">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="secondary" data-testid="button-fullscreen">
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary" className="capitalize" data-testid="badge-view-type">
            {viewType.replace("-", " ")}
          </Badge>
          <Badge variant="outline" className="capitalize" data-testid="badge-style">
            {style.replace("-", " ")}
          </Badge>
          {timestamp && (
            <span className="text-xs text-muted-foreground" data-testid="text-timestamp">
              {timestamp}
            </span>
          )}
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" data-testid="button-download">
            <Download className="h-4 w-4" />
            <span>Download PNG</span>
          </Button>
          <Button variant="outline" data-testid="button-download-pdf">
            <Download className="h-4 w-4" />
            <span>Download PDF</span>
          </Button>
          {onRegenerate && (
            <Button variant="default" onClick={onRegenerate} data-testid="button-regenerate">
              <RefreshCw className="h-4 w-4" />
              <span>Regenerate</span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
