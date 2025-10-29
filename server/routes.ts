import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateDrawingRequestSchema } from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/generate", async (req, res) => {
    try {
      const validatedData = generateDrawingRequestSchema.parse(req.body);
      
      const {
        style,
        bedrooms,
        bathrooms,
        additionalRooms,
        colorScheme,
        specialFeatures,
        viewType,
      } = validatedData;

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
        "sunset-palette": "sunset warm colors with oranges and reds",
      };

      const roomsList = [
        `${bedrooms} bedroom(s)`,
        `${bathrooms} bathroom(s)`,
        ...(additionalRooms || []).map(room => room.replace("-", " ")),
      ].join(", ");

      const featuresText = (specialFeatures || []).length > 0
        ? `. Include ${(specialFeatures || []).map(f => f.replace("-", " ")).join(", ")}`
        : "";

      const prompt = `Create a professional architectural ${viewDescriptions[viewType]} drawing for a house with ${styleDescriptions[style]} style. The house has ${roomsList}. Use a ${colorDescriptions[colorScheme]} color scheme${featuresText}. The drawing should be a professional architectural illustration with clean, clear lines and annotations, realistic proportions and scale, high detail and precision, ultra high resolution, architectural blueprint style for technical views.`;

      console.log("Generating image with prompt:", prompt);

      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt,
        n: 1,
        size: "1792x1024",
        quality: "hd",
      });

      const imageUrl = response.data?.[0]?.url;

      if (!imageUrl) {
        throw new Error("No image URL returned from OpenAI");
      }

      const drawing = await storage.createDrawing({
        ...validatedData,
        imageUrl,
        prompt,
      });

      res.json(drawing);
    } catch (error: any) {
      console.error("Error generating image:", error);
      res.status(500).json({
        error: "Failed to generate image",
        message: error.message,
      });
    }
  });

  app.get("/api/drawings", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 20;
      const drawings = await storage.getDrawings(limit);
      res.json(drawings);
    } catch (error: any) {
      console.error("Error fetching drawings:", error);
      res.status(500).json({
        error: "Failed to fetch drawings",
        message: error.message,
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
