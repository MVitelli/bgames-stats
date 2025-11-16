import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { PlayersService } from "./players.service.js";

const createPlayerSchema = z.object({
  alias: z.string().min(2),
  avatar: z.string().optional(),
  bggProfile: z.string().optional(),
  favoriteGameId: z.number().optional(),
});

export const playersRoutes = new Hono()
  .get("/", async (c) => {
    const data = await PlayersService.list();
    return c.json(data);
  })
  .get("/:id", async (c) => {
    const id = Number.parseInt(c.req.param("id"));
    try {
      const player = await PlayersService.getById(id);
      return c.json(player);
    } catch (error) {
      return c.json({ error: "Player not found" }, 404);
    }
  })
  .post("/", zValidator("json", createPlayerSchema), (c) => {
    const body = c.req.valid("json");
    const player = PlayersService.create(body);
    return c.json(player, 201);
  });
