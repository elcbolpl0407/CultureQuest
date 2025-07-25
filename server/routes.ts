import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertChallengeSchema, insertProgressSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all challenges
  app.get("/api/challenges", async (req, res) => {
    try {
      const challenges = await storage.getAllChallenges();
      res.json(challenges);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch challenges" });
    }
  });

  // Get challenges by category
  app.get("/api/challenges/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const challenges = await storage.getChallengesByCategory(category);
      res.json(challenges);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch challenges by category" });
    }
  });

  // Get random challenge
  app.get("/api/challenges/random", async (req, res) => {
    try {
      const challenge = await storage.getRandomChallenge();
      if (!challenge) {
        return res.status(404).json({ error: "No challenges available" });
      }
      res.json(challenge);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch random challenge" });
    }
  });

  // Create new challenge
  app.post("/api/challenges", async (req, res) => {
    try {
      const validatedData = insertChallengeSchema.parse(req.body);
      const challenge = await storage.createChallenge(validatedData);
      res.status(201).json(challenge);
    } catch (error) {
      res.status(400).json({ error: "Invalid challenge data" });
    }
  });

  // Get all regions
  app.get("/api/regions", async (req, res) => {
    try {
      const regions = await storage.getAllRegions();
      res.json(regions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch regions" });
    }
  });

  // Update region status
  app.patch("/api/regions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const region = await storage.updateRegionStatus(id, status);
      if (!region) {
        return res.status(404).json({ error: "Region not found" });
      }
      res.json(region);
    } catch (error) {
      res.status(500).json({ error: "Failed to update region" });
    }
  });

  // Get all cultural sounds
  app.get("/api/sounds", async (req, res) => {
    try {
      const sounds = await storage.getAllSounds();
      res.json(sounds);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sounds" });
    }
  });

  // Get sounds by origin
  app.get("/api/sounds/origin/:origin", async (req, res) => {
    try {
      const { origin } = req.params;
      const sounds = await storage.getSoundsByOrigin(origin);
      res.json(sounds);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch sounds by origin" });
    }
  });

  // Update user progress
  app.post("/api/progress", async (req, res) => {
    try {
      const validatedData = insertProgressSchema.parse(req.body);
      const progress = await storage.updateProgress(validatedData);
      res.status(201).json(progress);
    } catch (error) {
      res.status(400).json({ error: "Invalid progress data" });
    }
  });

  // Get user achievements
  app.get("/api/achievements/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const achievements = await storage.getUserAchievements(userId);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });

  // Get all achievements
  app.get("/api/achievements", async (req, res) => {
    try {
      const achievements = await storage.getAllAchievements();
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
