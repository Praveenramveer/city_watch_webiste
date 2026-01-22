import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const citizens = pgTable("citizens", {
  id: serial("id").primaryKey(),
  phoneNumber: text("phone_number").notNull(),
  state: text("state").notNull(),
});

export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  missingPersonName: text("missing_person_name").notNull(),
  age: integer("age").notNull(),
  gender: text("gender").notNull(),
  lastSeenLocation: text("last_seen_location").notNull(),
  state: text("state").notNull(),
  photoUrl: text("photo_url").notNull(),
  contactNumber: text("contact_number").notNull(),
  description: text("description").notNull(),
});

export const insertCitizenSchema = createInsertSchema(citizens).pick({
  phoneNumber: true,
  state: true,
});

export const insertAlertSchema = createInsertSchema(alerts).pick({
  missingPersonName: true,
  age: true,
  gender: true,
  lastSeenLocation: true,
  state: true,
  photoUrl: true,
  contactNumber: true,
  description: true,
});

export const adminLoginSchema = z.object({
  key: z.string().min(1, "Admin key is required"),
});

export type Citizen = typeof citizens.$inferSelect;
export type InsertCitizen = z.infer<typeof insertCitizenSchema>;
export type Alert = typeof alerts.$inferSelect;
export type InsertAlert = z.infer<typeof insertAlertSchema>;
