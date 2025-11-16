import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { GamesService } from "./games.service.js";

const createGameSchema = z.object({
  name: z.string().min(2),
  weight: z.number().optional(),
  image: z.string().optional(),
});

export const gamesRoutes = new Hono()
  .get("/", (c) => {
    const data = GamesService.list();
    return c.json(data);
  })
  .get("/:id", (c) => {
    const id = Number.parseInt(c.req.param("id"));
    const game = GamesService.getById(id);
    if (!game) {
      return c.json({ error: "Game not found" }, 404);
    }
    return c.json(game);
  })
  .post("/", zValidator("json", createGameSchema), (c) => {
    const body = c.req.valid("json");
    const game = GamesService.create(body);
    return c.json(game, 201);
  });
