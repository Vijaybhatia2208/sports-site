import {
  pgEnum,
  integer,
  pgTable as table,
  varchar,
  text,
  serial,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export const rolesEnum = pgEnum("match_status", [
  "scheduled",
  "live",
  "finished",
]);

export const matches = table("matches", {
  id: serial("id").primaryKey(),
  sport: text("sport").notNull(),
  homeTeam: text("sport").notNull(),
  awayTeam: text("away_team").notNull(),
  status: rolesEnum("status").notNull().default("scheduled"),
  startTime: timestamp("start_time"),
  endTime: timestamp("start_time"),
  homeScore: integer("home_score").notNull().default(0),
  awayScore: integer("away_score").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const commentary = table("commentary", {
  id: serial("id").primaryKey(),
  matchId: integer("match_id")
    .notNull()
    .references(() => matches.id),
  minute: integer("minutes"),
  sequence: integer("sequence"),
  period: text("period"),
  eventType: text("event_type"),
  actor: text("team"),
  message: text("message").notNull(),
  metadata: jsonb("metadata"),
  tags: text("tags").array(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
