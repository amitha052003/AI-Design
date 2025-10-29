import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Header from "@/components/Header";
import ArchitecturalStyleSelector from "@/components/ArchitecturalStyleSelector";
import RoomSpecifications from "@/components/RoomSpecifications";
import ColorSchemeSelector from "@/components/ColorSchemeSelector";
import SpecialFeaturesToggle from "@/components/SpecialFeaturesToggle";
import ViewTypeSelector from "@/components/ViewTypeSelector";
import GenerateButton from "@/components/GenerateButton";
import DisplayCanvas from "@/components/DisplayCanvas";
import HistoryPanel, { HistoryItem } from "@/components/HistoryPanel";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const [style, setStyle] = useState("modern-minimalist");
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [additionalRooms, setAdditionalRooms] = useState<string[]>(["living-room", "kitchen", "dining-room"]);
  const [colorScheme, setColorScheme] = useState("neutral-elegance");
  const [specialFeatures, setSpecialFeatures] = useState<string[]>(["vastu-compliance", "solar-panels"]);
  const [viewType, setViewType] = useState("floor-plan");
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentDrawing, setCurrentDrawing] = useState<{
    imageUrl: string;
    timestamp: string;
  } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleGenerate = () => {
    console.log("Generate clicked with config:", {
      style,
      bedrooms,
      bathrooms,
      additionalRooms,
      colorScheme,
      specialFeatures,
      viewType,
    });

    setIsGenerating(true);

    setTimeout(() => {
      const newDrawing = {
        imageUrl: `https://placehold.co/1200x675/e8e8e0/808078?text=${encodeURIComponent(viewType.replace("-", " ").toUpperCase())}`,
        timestamp: new Date().toLocaleString(),
      };

      setCurrentDrawing(newDrawing);

      const historyItem: HistoryItem = {
        id: Date.now().toString(),
        imageUrl: newDrawing.imageUrl,
        viewType,
        style,
        timestamp: new Date().toISOString(),
      };
      setHistory([historyItem, ...history].slice(0, 20));

      setIsGenerating(false);
    }, 2000);
  };

  const handleHistoryClick = (item: HistoryItem) => {
    setCurrentDrawing({
      imageUrl: item.imageUrl,
      timestamp: new Date(item.timestamp).toLocaleString(),
    });
    setStyle(item.style);
    setViewType(item.viewType);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Card className="w-[400px] flex flex-col border-r border-t-0 rounded-none">
          <ScrollArea className="flex-1">
            <div className="p-6 space-y-6">
              <ArchitecturalStyleSelector
                selectedStyle={style}
                onStyleChange={setStyle}
              />
              
              <Separator />
              
              <RoomSpecifications
                bedrooms={bedrooms}
                bathrooms={bathrooms}
                additionalRooms={additionalRooms}
                onBedroomsChange={setBedrooms}
                onBathroomsChange={setBathrooms}
                onAdditionalRoomsChange={setAdditionalRooms}
              />
              
              <Separator />
              
              <ColorSchemeSelector
                selectedScheme={colorScheme}
                onSchemeChange={setColorScheme}
              />
              
              <Separator />
              
              <SpecialFeaturesToggle
                selectedFeatures={specialFeatures}
                onFeaturesChange={setSpecialFeatures}
              />
              
              <Separator />
              
              <ViewTypeSelector
                selectedView={viewType}
                onViewChange={setViewType}
              />
            </div>
          </ScrollArea>
          
          <div className="p-6 border-t">
            <GenerateButton
              onClick={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>
        </Card>

        <div className="flex-1 flex flex-col overflow-hidden">
          <ScrollArea className="flex-1">
            <div className="p-8 max-w-5xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Your Architectural Design</h2>
                <p className="text-sm text-muted-foreground">
                  Configure your preferences and generate professional architectural drawings
                </p>
              </div>
              
              <DisplayCanvas
                imageUrl={currentDrawing?.imageUrl || null}
                isGenerating={isGenerating}
                viewType={viewType}
                style={style}
                timestamp={currentDrawing?.timestamp}
                onRegenerate={handleGenerate}
              />
            </div>
          </ScrollArea>
        </div>

        <Card className="w-[320px] border-l border-t-0 rounded-none">
          <HistoryPanel
            items={history}
            onItemClick={handleHistoryClick}
            onClearAll={handleClearHistory}
          />
        </Card>
      </div>
    </div>
  );
}
