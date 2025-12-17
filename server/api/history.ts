import { Request, Response } from "express";
import { storage } from "../storage";

export async function saveTopicHandler(req: Request, res: Response) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const result = await storage.getSessionByToken(token);
    if (!result) {
      return res.status(401).json({ error: "Session expired or invalid" });
    }

    const { topic, analysisData } = req.body;
    
    if (!topic || !analysisData) {
      return res.status(400).json({ 
        error: "topic and analysisData are required" 
      });
    }

    const history = await storage.saveTopicHistory(result.user.id, topic, analysisData);
    
    res.status(201).json({ history });
  } catch (error) {
    console.error("Save topic error:", error);
    res.status(500).json({ error: "Failed to save topic" });
  }
}

export async function getRecentTopicsHandler(req: Request, res: Response) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const result = await storage.getSessionByToken(token);
    if (!result) {
      return res.status(401).json({ error: "Session expired or invalid" });
    }

    const topics = await storage.getRecentTopics(result.user.id, 3);
    
    res.json({ topics });
  } catch (error) {
    console.error("Get recent topics error:", error);
    res.status(500).json({ error: "Failed to get recent topics" });
  }
}
