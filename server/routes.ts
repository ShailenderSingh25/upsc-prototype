import type { Express } from "express";
import { createServer, type Server } from "node:http";
import { analyseHandler } from "./api/analyse";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/analyse", analyseHandler);

  const httpServer = createServer(app);

  return httpServer;
}
