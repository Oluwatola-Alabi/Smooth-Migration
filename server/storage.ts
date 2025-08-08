import {
  users,
  travelForms,
  tasks,
  services,
  type User,
  type UpsertUser,
  type TravelForm,
  type InsertTravelForm,
  type Task,
  type InsertTask,
  type Service,
  type InsertService,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Travel Form operations
  createTravelForm(travelForm: InsertTravelForm): Promise<TravelForm>;
  getTravelForm(id: string): Promise<TravelForm | undefined>;
  getTravelFormsByUser(userId: string): Promise<TravelForm[]>;
  updateTravelForm(id: string, updates: Partial<InsertTravelForm>): Promise<TravelForm>;
  
  // Task operations
  createTask(task: InsertTask): Promise<Task>;
  getTask(id: string): Promise<Task | undefined>;
  getTasksByTravelForm(travelFormId: string): Promise<Task[]>;
  updateTask(id: string, updates: Partial<InsertTask>): Promise<Task>;
  deleteTask(id: string): Promise<void>;
  
  // Service operations
  createService(service: InsertService): Promise<Service>;
  getServices(filters?: { country?: string; category?: string }): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations - mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Travel Form operations
  async createTravelForm(travelFormData: InsertTravelForm): Promise<TravelForm> {
    const [travelForm] = await db
      .insert(travelForms)
      .values(travelFormData)
      .returning();
    return travelForm;
  }

  async getTravelForm(id: string): Promise<TravelForm | undefined> {
    const [travelForm] = await db
      .select()
      .from(travelForms)
      .where(eq(travelForms.id, id));
    return travelForm;
  }

  async getTravelFormsByUser(userId: string): Promise<TravelForm[]> {
    const forms = await db
      .select()
      .from(travelForms)
      .where(eq(travelForms.userId, userId))
      .orderBy(desc(travelForms.createdAt));
    return forms;
  }

  async updateTravelForm(id: string, updates: Partial<InsertTravelForm>): Promise<TravelForm> {
    const [travelForm] = await db
      .update(travelForms)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(travelForms.id, id))
      .returning();
    return travelForm;
  }

  // Task operations
  async createTask(taskData: InsertTask): Promise<Task> {
    const [task] = await db
      .insert(tasks)
      .values(taskData)
      .returning();
    return task;
  }

  async getTask(id: string): Promise<Task | undefined> {
    const [task] = await db
      .select()
      .from(tasks)
      .where(eq(tasks.id, id));
    return task;
  }

  async getTasksByTravelForm(travelFormId: string): Promise<Task[]> {
    const taskList = await db
      .select()
      .from(tasks)
      .where(eq(tasks.travelFormId, travelFormId))
      .orderBy(tasks.dueDate);
    return taskList;
  }

  async updateTask(id: string, updates: Partial<InsertTask>): Promise<Task> {
    const [task] = await db
      .update(tasks)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(tasks.id, id))
      .returning();
    return task;
  }

  async deleteTask(id: string): Promise<void> {
    await db.delete(tasks).where(eq(tasks.id, id));
  }

  // Service operations
  async createService(serviceData: InsertService): Promise<Service> {
    const [service] = await db
      .insert(services)
      .values(serviceData)
      .returning();
    return service;
  }

  async getServices(filters?: { country?: string; category?: string }): Promise<Service[]> {
    let query = db.select().from(services);
    
    const conditions = [];
    
    if (filters?.country) {
      conditions.push(eq(services.country, filters.country));
    }
    
    if (filters?.category) {
      conditions.push(eq(services.category, filters.category));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    const serviceList = await query.execute();
    return serviceList;
  }

  async getService(id: string): Promise<Service | undefined> {
    const [service] = await db
      .select()
      .from(services)
      .where(eq(services.id, id));
    return service;
  }
}

export const storage = new DatabaseStorage();
