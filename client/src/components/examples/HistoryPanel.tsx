import HistoryPanel, { HistoryItem } from "../HistoryPanel";

const mockItems: HistoryItem[] = [
  {
    id: "1",
    imageUrl: "https://placehold.co/400x400/e8e8e0/808078?text=Floor+Plan",
    viewType: "floor-plan",
    style: "modern-minimalist",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "2",
    imageUrl: "https://placehold.co/400x400/ddb892/6f4e37?text=Elevation",
    viewType: "front-elevation",
    style: "traditional-indian",
    timestamp: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: "3",
    imageUrl: "https://placehold.co/400x400/b8d8e8/2e5c8a?text=3D+View",
    viewType: "isometric",
    style: "luxury-contemporary",
    timestamp: new Date(Date.now() - 86400000).toISOString(),
  },
];

export default function HistoryPanelExample() {
  return (
    <div className="h-screen">
      <HistoryPanel
        items={mockItems}
        onItemClick={(item) => console.log("Clicked item:", item)}
        onClearAll={() => console.log("Clear all clicked")}
      />
    </div>
  );
}
