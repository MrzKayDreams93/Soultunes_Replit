import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name"),
  spotifyConnected: text("spotify_connected").default("false"),
});

export const playlists = pgTable("playlists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  spotifyId: text("spotify_id"),
  analyzedAt: timestamp("analyzed_at"),
});

export const songs = pgTable("songs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  playlistId: varchar("playlist_id").notNull(),
  title: text("title").notNull(),
  artist: text("artist").notNull(),
  albumArt: text("album_art"),
  spotifyId: text("spotify_id"),
  mood: text("mood"),
  energy: text("energy"),
  themes: text("themes").array(),
  analysis: jsonb("analysis"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
});

export const insertPlaylistSchema = createInsertSchema(playlists).omit({
  id: true,
  analyzedAt: true,
});

export const insertSongSchema = createInsertSchema(songs).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Playlist = typeof playlists.$inferSelect;
export type Song = typeof songs.$inferSelect;
export type InsertPlaylist = z.infer<typeof insertPlaylistSchema>;
export type InsertSong = z.infer<typeof insertSongSchema>;
