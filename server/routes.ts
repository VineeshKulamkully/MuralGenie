import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";

// Initialize OpenAI client - from javascript_openai integration
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function registerRoutes(app: Express): Promise<Server> {
  // API route for generating images using OpenAI DALL-E 3
  app.post("/api/generate-image", async (req, res) => {
    try {
      const { prompt, style } = req.body;
      
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      // Enhance prompt based on art style
      let enhancedPrompt = prompt;
      if (style === "mural") {
        enhancedPrompt = `Large-scale artistic wall mural painting: ${prompt}. Vibrant colors, bold composition, suitable for interior wall display`;
      } else if (style === "mandala") {
        enhancedPrompt = `Intricate mandala artwork: ${prompt}. Sacred geometry, detailed patterns, spiritual symbols, circular design, meditative art`;
      }

      // Generate image using OpenAI DALL-E 3
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: enhancedPrompt,
        n: 1,
        size: "1024x1024",
        quality: "standard",
      });

      if (!response.data || !response.data[0] || !response.data[0].url) {
        throw new Error("No image URL returned from OpenAI");
      }

      const imageUrl = response.data[0].url;
      
      // Return the generated image data
      res.json({
        imageUrl,
        enhancedPrompt,
      });

    } catch (error) {
      console.error("OpenAI image generation error:", error);
      res.status(500).json({ error: "Failed to generate image" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
