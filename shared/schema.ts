import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm';
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Travel forms for storing user relocation preferences
export const travelForms = pgTable("travel_forms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  departureDate: timestamp("departure_date"),
  originCountry: varchar("origin_country"),
  destinationCountry: varchar("destination_country"),
  destinationCity: varchar("destination_city"),
  purposeOfTravel: varchar("purpose_of_travel"),
  adults: integer("adults").default(1),
  children: integer("children").default(0),
  hasPets: boolean("has_pets").default(false),
  selectedServices: text("selected_services").array().default([]),
  additionalInfo: text("additional_info"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Tasks generated for each user's checklist
export const tasks = pgTable("tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  travelFormId: varchar("travel_form_id").notNull().references(() => travelForms.id, { onDelete: 'cascade' }),
  title: varchar("title").notNull(),
  description: text("description"),
  category: varchar("category").notNull(), // pre-departure, departure, arrival
  dueDate: timestamp("due_date"),
  isCompleted: boolean("is_completed").default(false),
  priority: varchar("priority").default('medium'), // high, medium, low
  estimatedDays: integer("estimated_days"), // days before departure
  serviceType: varchar("service_type"), // banking, property, etc.
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Service vendors and recommendations
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description"),
  category: varchar("category").notNull(), // banking, insurance, shipping, etc.
  country: varchar("country").notNull(),
  website: varchar("website"),
  rating: integer("rating").default(0), // 1-5 stars
  features: text("features").array().default([]),
  isPartner: boolean("is_partner").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  travelForms: many(travelForms),
}));

export const travelFormsRelations = relations(travelForms, ({ one, many }) => ({
  user: one(users, {
    fields: [travelForms.userId],
    references: [users.id],
  }),
  tasks: many(tasks),
}));

export const tasksRelations = relations(tasks, ({ one }) => ({
  travelForm: one(travelForms, {
    fields: [tasks.travelFormId],
    references: [travelForms.id],
  }),
}));

// Insert schemas
export const insertTravelFormSchema = createInsertSchema(travelForms).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  createdAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type TravelForm = typeof travelForms.$inferSelect;
export type InsertTravelForm = z.infer<typeof insertTravelFormSchema>;
export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Service = typeof services.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;
