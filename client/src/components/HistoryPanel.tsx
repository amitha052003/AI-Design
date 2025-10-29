import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2, Clock } from "lucide-react";

export interface HistoryItem {
  id: string;
  imageUrl: string;
  viewType: string;
  style: string;
  timestamp: string;
}

interface HistoryPanelProps {
  items: HistoryItem[];
  onItemClick: (item: HistoryItem) => void;
  onClearAll?: () => void;
}

export default function HistoryPanel({
  items,
  onItemClick,
  onClearAll,
}: HistoryPanelProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-semibold">History</h3>
          <Badge variant="secondary" data-testid="badge-history-count">
            {items.length}
          </Badge>
        </div>
        {items.length > 0 && onClearAll && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            data-testid="button-clear-history"
          >
            <Trash2 className="h-3 w-3" />
            <span className="text-xs">Clear</span>
          </Button>
        )}
      </div>

      <ScrollArea className="flex-1">
        {items.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground">No history yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Generated designs will appear here
            </p>
          </div>
        ) : (
          <div className="p-4 grid grid-cols-2 gap-3">
            {items.map((item) => (
              <Card
                key={item.id}
                className="cursor-pointer hover-elevate overflow-hidden group"
                onClick={() => onItemClick(item)}
                data-testid={`history-item-${item.id}`}
              >
                <div className="aspect-square bg-muted/20 relative overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={`${item.viewType} - ${item.style}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2">
                    <p className="text-white text-xs font-medium text-center capitalize mb-1">
                      {item.viewType.replace("-", " ")}
                    </p>
                    <p className="text-white/80 text-xs text-center capitalize">
                      {item.style.replace("-", " ")}
                    </p>
                  </div>
                </div>
                <div className="p-2">
                  <p className="text-xs text-muted-foreground truncate">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
