import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";

// Initialize OpenAI client - from javascript_openai integration
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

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

      // Enhance prompt based on art style
      let enhancedPrompt = prompt;
      if (style === "mural") {
        enhancedPrompt = `Large-scale artistic wall mural painting: ${prompt}. Vibrant colors, bold composition, suitable for interior wall display`;
      } else if (style === "mandala") {
        enhancedPrompt = `Intricate mandala artwork: ${prompt}. Sacred geometry, detailed patterns, spiritual symbols, circular design, meditative art`;
      }

      // Generate image using OpenAI DALL-E 3 (reduced size for cost savings)
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: enhancedPrompt,
        n: 1,
        size: "512x512", // Reduced from 1024x1024 for cost control
        quality: "standard",
      });

      if (!response.data || !response.data[0] || !response.data[0].url) {
        throw new Error("No image URL returned from OpenAI");
      }

      const imageUrl = response.data[0].url;
      
      // Increment usage count on successful generation
      usage.count += 1;
      await storage.updateDailyUsage(clientIP, usage);
      
      // Return the generated image data
      res.json({
        imageUrl,
        enhancedPrompt,
      });

    } catch (error: any) {
      console.error("OpenAI image generation error:", error);
      
      // Handle specific OpenAI errors with proper status codes
      if (error.status === 400 && error.message && error.message.includes("Billing hard limit")) {
        return res.status(402).json({ 
          code: "BILLING_HARD_LIMIT", 
          message: "We've hit our monthly OpenAI budget cap. Please try again later." 
        });
      }
      
      if (error.status === 429) {
        const retryAfter = error.headers?.['retry-after'] || '60';
        res.set('Retry-After', retryAfter);
        return res.status(429).json({ 
          code: "RATE_LIMIT", 
          message: "Too many requests. Please try again in a moment.",
          retryAfter: parseInt(retryAfter)
        });
      }
      
      if (error.status === 400 && error.message && error.message.includes("insufficient")) {
        return res.status(402).json({ 
          code: "INSUFFICIENT_QUOTA", 
          message: "OpenAI quota exceeded. Please try again later." 
        });
      }
      
      // Generic server error
      res.status(500).json({ 
        code: "GENERIC_ERROR",
        error: "Failed to generate image" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
