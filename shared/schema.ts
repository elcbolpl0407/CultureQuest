import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  score: integer("score").default(0),
  level: integer("level").default(1),
  culturesUnlocked: integer("cultures_unlocked").default(0),
});

export const culturalChallenges = pgTable("cultural_challenges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  question: text("question").notNull(),
  options: jsonb("options").notNull(), // Array of {text: string, correct: boolean}
  category: text("category").notNull(),
  region: text("region").notNull(),
  difficulty: integer("difficulty").default(1),
  imageUrl: text("image_url"),
  audioUrl: text("audio_url"),
});

export const culturalRegions = pgTable("cultural_regions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  coordinates: jsonb("coordinates").notNull(), // {x: number, y: number}
  status: text("status").notNull().default("locked"), // locked, available, completed
  challengeCount: integer("challenge_count").default(0),
});

export const culturalSounds = pgTable("cultural_sounds", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  origin: text("origin").notNull(),
  audioUrl: text("audio_url").notNull(),
  waveformData: jsonb("waveform_data"), // Array of numbers for visualization
});

export const playerProgress = pgTable("player_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  challengeId: varchar("challenge_id").references(() => culturalChallenges.id),
  completed: boolean("completed").default(false),
  score: integer("score").default(0),
  timeSpent: integer("time_spent").default(0),
});

export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  requirement: jsonb("requirement").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertChallengeSchema = createInsertSchema(culturalChallenges).omit({
  id: true,
});

export const insertRegionSchema = createInsertSchema(culturalRegions).omit({
  id: true,
});

export const insertSoundSchema = createInsertSchema(culturalSounds).omit({
  id: true,
});

export const insertProgressSchema = createInsertSchema(playerProgress).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type CulturalChallenge = typeof culturalChallenges.$inferSelect;
export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type CulturalRegion = typeof culturalRegions.$inferSelect;
export type InsertRegion = z.infer<typeof insertRegionSchema>;
export type CulturalSound = typeof culturalSounds.$inferSelect;
export type InsertSound = z.infer<typeof insertSoundSchema>;
export type PlayerProgress = typeof playerProgress.$inferSelect;
export type InsertProgress = z.infer<typeof insertProgressSchema>;
export type Achievement = typeof achievements.$inferSelect;
