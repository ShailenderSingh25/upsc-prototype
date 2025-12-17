import type { Express } from "express";
import { createServer, type Server } from "node:http";
import { analyseHandler } from "./api/analyse";
import { signupHandler, loginHandler, logoutHandler, getMeHandler } from "./api/auth";
import { saveTopicHandler, getRecentTopicsHandler } from "./api/history";

export async function registerRoutes(app: Express): Promise<Server> {
  console.log("Registering API routes...");
  
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });
  
  app.post("/api/signup", signupHandler);
  app.post("/api/login", loginHandler);
  app.post("/api/logout", logoutHandler);
  app.get("/api/me", getMeHandler);
  
  app.post("/api/analyse", analyseHandler);
  
  app.post("/api/topics", saveTopicHandler);
  app.get("/api/topics", getRecentTopicsHandler);
  
  console.log("API routes registered");

  const httpServer = createServer(app);

  return httpServer;
}
