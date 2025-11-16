import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { MatchesService } from "./matches.service.js";

const createMatchSchema = z.object({
  gameId: z.number(),
  matchDate: z.string(),
  players: z.array(
    z.object({
      playerId: z.number(),
      result: z.enum(["win", "draw", "loss"]).optional(),
      score: z.number().optional(),
    })
  ),
});

export const matchesRoutes = new Hono()
  .get("/", async (c) => {
    const data = await MatchesService.list();
    return c.json(data);
  })
  .get("/:id", async (c) => {
    const id = Number.parseInt(c.req.param("id"));
    try {
      const match = await MatchesService.getById(id);
      return c.json(match);
    } catch (error) {
      return c.json({ error: "Match not found" }, 404);
    }
  })
  .post("/", zValidator("json", createMatchSchema), async (c) => {
    const body = c.req.valid("json");
    const match = await MatchesService.create(body);
    return c.json(match, 201);
  });
