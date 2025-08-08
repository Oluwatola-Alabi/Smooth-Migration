import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertTravelFormSchema, insertTaskSchema } from "@shared/schema";
import { generateRelocationChecklist, generateAIResponse } from "./openai";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Travel Form routes
  app.post('/api/travel-forms', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Convert string date to Date object
      const formData = {
        ...req.body,
        userId,
        departureDate: req.body.departureDate ? new Date(req.body.departureDate) : null,
      };
      
      const validatedData = insertTravelFormSchema.parse(formData);

      const travelForm = await storage.createTravelForm(validatedData);
      
      // Generate AI checklist based on form data
      const checklist = await generateRelocationChecklist(travelForm);
      
      // Create tasks from checklist
      const tasks = await Promise.all(
        checklist.map((task: any) => 
          storage.createTask({
            ...task,
            travelFormId: travelForm.id,
          })
        )
      );

      res.json({ travelForm, tasks });
    } catch (error) {
      console.error("Error creating travel form:", error);
      res.status(500).json({ message: "Failed to create travel form" });
    }
  });

  app.get('/api/travel-forms', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const forms = await storage.getTravelFormsByUser(userId);
      res.json(forms);
    } catch (error) {
      console.error("Error fetching travel forms:", error);
      res.status(500).json({ message: "Failed to fetch travel forms" });
    }
  });

  // Task routes
  app.get('/api/tasks/:travelFormId', isAuthenticated, async (req: any, res) => {
    try {
      const { travelFormId } = req.params;
      const userId = req.user.claims.sub;
      
      // Verify user owns the travel form
      const travelForm = await storage.getTravelForm(travelFormId);
      if (!travelForm || travelForm.userId !== userId) {
        return res.status(404).json({ message: "Travel form not found" });
      }

      const tasks = await storage.getTasksByTravelForm(travelFormId);
      res.json(tasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res.status(500).json({ message: "Failed to fetch tasks" });
    }
  });

  app.patch('/api/tasks/:taskId', isAuthenticated, async (req: any, res) => {
    try {
      const { taskId } = req.params;
      const userId = req.user.claims.sub;
      
      // Verify user owns the task
      const task = await storage.getTask(taskId);
      if (!task) {
        return res.status(404).json({ message: "Task not found" });
      }

      const travelForm = await storage.getTravelForm(task.travelFormId);
      if (!travelForm || travelForm.userId !== userId) {
        return res.status(403).json({ message: "Unauthorized" });
      }

      const updatedTask = await storage.updateTask(taskId, req.body);
      res.json(updatedTask);
    } catch (error) {
      console.error("Error updating task:", error);
      res.status(500).json({ message: "Failed to update task" });
    }
  });

  // Service routes
  app.get('/api/services', async (req, res) => {
    try {
      const { country, category } = req.query;
      const services = await storage.getServices({
        country: country as string,
        category: category as string,
      });
      res.json(services);
    } catch (error) {
      console.error("Error fetching services:", error);
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  // AI Assistant routes
  app.post('/api/ai/chat', isAuthenticated, async (req: any, res) => {
    try {
      const { message, context } = req.body;
      const userId = req.user.claims.sub;
      
      const response = await generateAIResponse(message, context);
      res.json({ response });
    } catch (error) {
      console.error("Error generating AI response:", error);
      res.status(500).json({ message: "Failed to generate AI response" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
