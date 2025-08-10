import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all font pairings
  app.get("/api/font-pairings", async (req, res) => {
    try {
      const pairings = await storage.getAllFontPairings();
      res.json(pairings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch font pairings" });
    }
  });

  // Get a random font pairing
  app.get("/api/font-pairings/random", async (req, res) => {
    try {
      const pairing = await storage.getRandomFontPairing();
      res.json(pairing);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch random font pairing" });
    }
  });

  // Get a specific font pairing by ID
  app.get("/api/font-pairings/:id", async (req, res) => {
    try {
      const pairing = await storage.getFontPairing(req.params.id);
      if (!pairing) {
        return res.status(404).json({ message: "Font pairing not found" });
      }
      res.json(pairing);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch font pairing" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
