import { relations } from "drizzle-orm";
import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const games = sqliteTable("games", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().unique(),
  weight: real("weight"),
  image: text("image"),
});

export const players = sqliteTable("players", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  alias: text("alias").notNull().unique(),
  avatar: text("avatar"),
  bggProfile: text("bgg_profile"),
  favoriteGameId: integer("favorite_game_id").references(() => games.id),
});

export const matches = sqliteTable("matches", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  gameId: integer("game_id")
    .notNull()
    .references(() => games.id),
  matchDate: text("match_date").notNull(),
});

export const matchesPlayers = sqliteTable("matches_players", {
  matchId: integer("match_id")
    .notNull()
    .references(() => matches.id),
  playerId: integer("player_id")
    .notNull()
    .references(() => players.id),
  result: text("result", { enum: ["win", "draw", "loss"] }),
  score: integer("score"),
});

export const gamesRelations = relations(games, ({ many }) => ({
  matches: many(matches),
  favoritedByPlayers: many(players),
}));

export const playersRelations = relations(players, ({ one, many }) => ({
  favoriteGame: one(games, {
    fields: [players.favoriteGameId],
    references: [games.id],
  }),
  matchesPlayers: many(matchesPlayers),
}));

export const matchesRelations = relations(matches, ({ one, many }) => ({
  game: one(games, {
    fields: [matches.gameId],
    references: [games.id],
  }),
  matchesPlayers: many(matchesPlayers),
}));

export const matchesPlayersRelations = relations(matchesPlayers, ({ one }) => ({
  match: one(matches, {
    fields: [matchesPlayers.matchId],
    references: [matches.id],
  }),
  player: one(players, {
    fields: [matchesPlayers.playerId],
    references: [players.id],
  }),
}));
