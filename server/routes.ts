import type { Express } from "express";
import { createServer, type Server } from "node:http";
import { analyseHandler } from "./api/analyse";

export async function registerRoutes(app: Express): Promise<Server> {
  console.log("Registering API routes...");
  
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });
  
  app.post("/api/analyse", analyseHandler);
  
  console.log("API routes registered");

  const httpServer = createServer(app);

  return httpServer;
}
