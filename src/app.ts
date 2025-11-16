import { Hono } from "hono";
import { gamesRoutes } from "./modules/games/games.routes.js";
import { matchesRoutes } from "./modules/matches/matches.routes.js";
import { playersRoutes } from "./modules/players/players.routes.js";
import { uploadRoutes } from "./modules/upload/upload.routes.js";

export const app = new Hono();

// Health check
app.get("/", (c) => {
  return c.json({ status: "ok", message: "BGames Stats API" });
});

// Routes
app.route("/games", gamesRoutes);
app.route("/players", playersRoutes);
app.route("/matches", matchesRoutes);
app.route("/uploads", uploadRoutes);
