import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq, desc, or, and, gt } from "drizzle-orm";
import { users, sessions, topicHistory, type User, type Session, type TopicHistory } from "@shared/schema";
import { randomBytes } from "crypto";

const client = postgres(process.env.DATABASE_URL!);
export const db = drizzle(client);

const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

function generateToken(): string {
  return randomBytes(32).toString("hex");
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByIdentifier(identifier: string): Promise<User | undefined>;
  createUser(email: string | null, phone: string | null, password: string): Promise<User>;
  createSession(userId: string): Promise<Session>;
  getSessionByToken(token: string): Promise<{ session: Session; user: User } | null>;
  deleteSession(token: string): Promise<void>;
  saveTopicHistory(userId: string, topic: string, analysisData: unknown): Promise<TopicHistory>;
  getRecentTopics(userId: string, limit?: number): Promise<TopicHistory[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByIdentifier(identifier: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(or(eq(users.email, identifier), eq(users.phone, identifier)));
    return user;
  }

  async createUser(email: string | null, phone: string | null, password: string): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({ email, phone, password })
      .returning();
    return user;
  }

  async createSession(userId: string): Promise<Session> {
    const token = generateToken();
    const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);
    
    const [session] = await db
      .insert(sessions)
      .values({ userId, token, expiresAt })
      .returning();
    return session;
  }

  async getSessionByToken(token: string): Promise<{ session: Session; user: User } | null> {
    const [result] = await db
      .select()
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(and(eq(sessions.token, token), gt(sessions.expiresAt, new Date())));
    
    if (!result) return null;
    return { session: result.sessions, user: result.users };
  }

  async deleteSession(token: string): Promise<void> {
    await db.delete(sessions).where(eq(sessions.token, token));
  }

  async saveTopicHistory(userId: string, topic: string, analysisData: unknown): Promise<TopicHistory> {
    const [history] = await db
      .insert(topicHistory)
      .values({ userId, topic, analysisData })
      .returning();
    return history;
  }

  async getRecentTopics(userId: string, limit: number = 3): Promise<TopicHistory[]> {
    const results = await db
      .select()
      .from(topicHistory)
      .where(eq(topicHistory.userId, userId))
      .orderBy(desc(topicHistory.createdAt))
      .limit(limit);
    return results;
  }
}

export const storage = new DatabaseStorage();
