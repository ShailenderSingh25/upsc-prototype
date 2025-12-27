import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { storage } from "../storage";
import { signupSchema, loginSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

const SALT_ROUNDS = 10;

function isEmail(identifier: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
}

export async function signupHandler(req: Request, res: Response) {
  try {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: fromZodError(parsed.error).message,
      });
    }

    const { identifier, password } = parsed.data;

    const existingUser = await storage.getUserByIdentifier(identifier);
    if (existingUser) {
      return res.status(400).json({
        error: "An account with this email or phone already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const email = isEmail(identifier) ? identifier : null;
    const phone = !isEmail(identifier) ? identifier : null;

    const user = await storage.createUser(email, phone, hashedPassword);
    const session = await storage.createSession(user.id);

    res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
      },
      token: session.token,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ error: "Failed to create account" });
  }
}

export async function loginHandler(req: Request, res: Response) {
  try {
    console.log("➡️ LOGIN HIT", req.body);

    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: fromZodError(parsed.error).message,
      });
    }

    const { identifier, password } = parsed.data;

    const user = await storage.getUserByIdentifier(identifier);
    if (!user) {
      return res.status(401).json({
        error: "Invalid email/phone or password",
      });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({
        error: "Invalid email/phone or password",
      });
    }

    // ✅ SUCCESS RESPONSE (THIS WAS MISSING)
    return res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (err) {
    console.error("❌ LOGIN ERROR", err);
    return res.status(500).json({
      error: "Login failed",
    });
  }
}

export async function logoutHandler(req: Request, res: Response) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (token) {
      await storage.deleteSession(token);
    }
    res.json({ success: true });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ error: "Failed to logout" });
  }
}

export async function getMeHandler(req: Request, res: Response) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const result = await storage.getSessionByToken(token);
    if (!result) {
      return res.status(401).json({ error: "Session expired or invalid" });
    }

    res.json({
      user: {
        id: result.user.id,
        email: result.user.email,
        phone: result.user.phone,
      },
    });
  } catch (error) {
    console.error("Get me error:", error);
    res.status(500).json({ error: "Failed to get user" });
  }
}
