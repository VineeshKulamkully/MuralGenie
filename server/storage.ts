import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

interface DailyUsage {
  date: string;
  count: number;
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Daily usage tracking for rate limiting
  getDailyUsage(ipAddress: string): Promise<DailyUsage | null>;
  updateDailyUsage(ipAddress: string, usage: DailyUsage): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private dailyUsage: Map<string, DailyUsage>;

  constructor() {
    this.users = new Map();
    this.dailyUsage = new Map();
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

  async getDailyUsage(ipAddress: string): Promise<DailyUsage | null> {
    const usage = this.dailyUsage.get(ipAddress);
    if (!usage) return null;
    
    // Check if it's a new day, reset if so
    const today = new Date().toDateString();
    if (usage.date !== today) {
      const newUsage = { date: today, count: 0 };
      this.dailyUsage.set(ipAddress, newUsage);
      return newUsage;
    }
    
    return usage;
  }

  async updateDailyUsage(ipAddress: string, usage: DailyUsage): Promise<void> {
    this.dailyUsage.set(ipAddress, usage);
  }
}

export const storage = new MemStorage();
