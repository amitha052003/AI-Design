import { type User, type InsertUser, type Drawing, type InsertDrawing } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createDrawing(drawing: InsertDrawing): Promise<Drawing>;
  getDrawings(limit?: number): Promise<Drawing[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private drawings: Map<string, Drawing>;

  constructor() {
    this.users = new Map();
    this.drawings = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createDrawing(insertDrawing: InsertDrawing): Promise<Drawing> {
    const id = randomUUID();
    const drawing: Drawing = {
      ...insertDrawing,
      id,
      createdAt: new Date(),
    };
    this.drawings.set(id, drawing);
    return drawing;
  }

  async getDrawings(limit: number = 20): Promise<Drawing[]> {
    const drawings = Array.from(this.drawings.values());
    drawings.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return drawings.slice(0, limit);
  }
}

export const storage = new MemStorage();
