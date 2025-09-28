import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { GoogleGenAI, Modality } from "@google/genai";
import { ArteloAPI, type ArteloPrintOptions } from "./artelo";

// Initialize Google Gemini client - from javascript_gemini integration
// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// Initialize Artelo print service
const artelo = new ArteloAPI(process.env.ARTELO_API_KEY || "mock-key");

const DAILY_LIMIT = 7;

export async function registerRoutes(app: Express): Promise<Server> {
  // API route for generating images using OpenAI DALL-E 3
  app.post("/api/generate-image", async (req, res) => {
    try {
      const { prompt, style } = req.body;
      
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      // Server-side rate limiting by IP address
      const clientIP = req.ip || req.connection.remoteAddress || 'unknown';
      const today = new Date().toDateString();
      
      let usage = await storage.getDailyUsage(clientIP);
      if (!usage) {
        usage = { date: today, count: 0 };
      }
      
      if (usage.count >= DAILY_LIMIT) {
        return res.status(429).json({
          code: "DAILY_LIMIT_REACHED",
          message: `Daily limit of ${DAILY_LIMIT} generations reached. Please try again tomorrow.`,
        });
      }

      // Enhance prompt based on art style with strict guardrails
      let enhancedPrompt = "";
      if (style === "mural") {
        enhancedPrompt = `ONLY generate a large-scale artistic wall mural painting with the following description: ${prompt}. Use vibrant colors, bold composition, suitable for interior wall display. This must be a mural painting style artwork only. Do not generate any other type of image, character, person, or non-mural content.`;
      } else if (style === "mandala") {
        enhancedPrompt = `ONLY generate an intricate mandala artwork with the following description: ${prompt}. Use sacred geometry, detailed patterns, spiritual symbols, circular design, meditative art style. This must be a mandala artwork only. Do not generate any other type of image, character, person, or non-mandala content.`;
      } else {
        return res.status(400).json({
          code: "INVALID_STYLE",
          message: "Only 'mural' and 'mandala' art styles are supported."
        });
      }

      // Generate image using Google Imagen 3 via Gemini API
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-preview-image-generation",
        contents: [{ role: "user", parts: [{ text: enhancedPrompt }] }],
        config: {
          responseModalities: [Modality.IMAGE], // Only images, no text
          systemInstruction: "You are an expert art generator that ONLY creates mural paintings or mandala artwork. Never generate any other type of content, characters, people, or non-art images.",
        },
      });

      const candidates = response.candidates;
      if (!candidates || candidates.length === 0) {
        throw new Error("No image generated from Gemini");
      }

      const content = candidates[0].content;
      if (!content || !content.parts) {
        throw new Error("No content parts in Gemini response");
      }

      // Find the image data in the response
      let imageUrl = "";
      for (const part of content.parts) {
        if (part.inlineData && part.inlineData.data) {
          // Convert base64 to data URL for immediate use
          const mimeType = part.inlineData.mimeType || "image/jpeg";
          imageUrl = `data:${mimeType};base64,${part.inlineData.data}`;
          break;
        }
      }

      if (!imageUrl) {
        throw new Error("No image data found in Gemini response");
      }
      
      // Increment usage count on successful generation
      usage.count += 1;
      await storage.updateDailyUsage(clientIP, usage);
      
      // Return the generated image data
      res.json({
        imageUrl,
        enhancedPrompt,
      });

    } catch (error: any) {
      console.error("Gemini image generation error:", error);
      
      // Handle specific Gemini errors with proper status codes
      if (error.message && error.message.includes("quota") || error.message && error.message.includes("billing")) {
        return res.status(402).json({
          code: "BILLING_HARD_LIMIT",
          message: "Billing limit reached. Please check your Google AI account."
        });
      } else if (error.message && error.message.includes("rate") || error.message && error.message.includes("limit")) {
        return res.status(429).json({
          code: "RATE_LIMIT_EXCEEDED", 
          message: "Too many requests. Please try again later."
        });
      } else if (error.message && error.message.includes("safety") || error.message && error.message.includes("content")) {
        return res.status(400).json({
          code: "CONTENT_FILTERED",
          message: "Content filtered for safety. Please try a different prompt."
        });
      }
      
      // Generic error response
      res.status(500).json({
        code: "GENERATION_FAILED",
        message: "Failed to generate artwork. Please try again."
      });
    }
  });

  // API route for calculating print pricing
  app.post("/api/calculate-print-price", async (req, res) => {
    try {
      const { imageUrl, prompt, artStyle, size, frameType } = req.body;
      
      if (!imageUrl || !artStyle || !size) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const printOptions: ArteloPrintOptions = {
        imageUrl,
        prompt: prompt || "",
        artStyle,
        size,
        frameType: frameType || "none"
      };

      const pricing = await artelo.calculatePricing(printOptions);
      
      res.json(pricing);
    } catch (error: any) {
      console.error("Print pricing calculation error:", error);
      res.status(500).json({
        code: "PRICING_ERROR",
        message: "Failed to calculate print pricing"
      });
    }
  });

  // API route for creating print orders
  app.post("/api/create-print-order", async (req, res) => {
    try {
      const { imageUrl, prompt, artStyle, size, frameType } = req.body;
      
      if (!imageUrl || !artStyle || !size) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const printOptions: ArteloPrintOptions = {
        imageUrl,
        prompt: prompt || "",
        artStyle,
        size,
        frameType: frameType || "none"
      };

      const order = await artelo.createOrder(printOptions);
      
      res.json(order);
    } catch (error: any) {
      console.error("Print order creation error:", error);
      res.status(500).json({
        code: "ORDER_ERROR",
        message: "Failed to create print order"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
