import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateDrawingRequestSchema } from "@shared/schema";
import { generateImage } from "./stability";

export async function registerRoutes(app: Express): Promise<Server> {
  const server = createServer(app);

  const styleDescriptions: Record<string, string> = {
    "modern-minimalist": "modern minimalist with clean lines, open spaces, and neutral colors",
    "traditional-indian": "traditional Indian architecture with warm colors and cultural elements",
    "luxury-contemporary": "luxury contemporary with premium finishes and sophisticated design",
    "eco-friendly": "eco-friendly sustainable design with green technology and natural lighting",
    "colonial": "colonial style with classic elegance and symmetrical design",
    "industrial-loft": "industrial loft with exposed materials and urban aesthetic",
  };

  const viewDescriptions: Record<string, string> = {
    "floor-plan": "complete floor plan view from above with room layouts, dimensions, door and window placements, furniture arrangement suggestions, and clear labeling of all spaces",
    "front-elevation": "front exterior elevation with architectural details, materials, windows, doors, roofing, and landscaping elements",
    "back-elevation": "back exterior elevation with architectural details, materials, windows, doors, and roofing",
    "left-side": "left side elevation with height details, material transitions, and architectural features",
    "right-side": "right side elevation with height details, material transitions, and architectural features",
    "top-view": "complete top/roof view with roofing materials, roof pitch, chimneys, solar panel placement areas, and overall building footprint",
    "isometric": "3D isometric view showing the complete architectural design from an elevated angle",
  };

  const colorDescriptions: Record<string, string> = {
    "neutral-elegance": "neutral elegant color palette with whites, grays, and beiges",
    "warm-earth": "warm earth tones with browns, tans, and terracotta",
    "cool-blues": "cool blue color scheme with light blues and grays",
    "vibrant-accent": "vibrant accent colors with pinks and purples",
    "monochrome": "monochrome black and white palette",
  };

  app.post("/api/generate", async (req, res) => {
    try {
      const validatedData = generateDrawingRequestSchema.parse(req.body);
      
      const {
        style,
        bedrooms,
        bathrooms,
        additionalRooms = [],
        colorScheme,
        specialFeatures = [],
        viewType,
      } = validatedData;

      const prompt = `Create a professional architectural ${viewDescriptions[viewType]} drawing for a house with ${styleDescriptions[style]} style. The house has ${bedrooms} bedroom(s), ${bathrooms} bathroom(s)${additionalRooms.length > 0 ? `, ${additionalRooms.join(", ")}` : ""}. Use a ${colorDescriptions[colorScheme]} color scheme.${specialFeatures.length > 0 ? ` Include ${specialFeatures.join(", ")}.` : ""} The drawing should be a professional architectural illustration with clean, clear lines and annotations, realistic proportions and scale, high detail and precision, ultra high resolution, architectural blueprint style for technical views.`;

      const imageUrl = await generateImage(prompt);

      if (!imageUrl) {
        throw new Error("Failed to generate image");
      }

      const historyItem = {
        id: Math.random().toString(36).substring(7),
        imageUrl,
        prompt,
        timestamp: new Date().toISOString(),
        metadata: {
          style,
          bedrooms,
          bathrooms,
          additionalRooms: additionalRooms || [],
          colorScheme,
          specialFeatures: specialFeatures || [],
          viewType,
        },
      };

      storage.addToHistory(historyItem);

      res.json({ imageUrl, historyItem });
    } catch (error: any) {
      console.error("Error generating image:", error);
      res.status(500).json({
        error: "Failed to generate image",
        message: error.message,
      });
    }
  });

  return server;
}