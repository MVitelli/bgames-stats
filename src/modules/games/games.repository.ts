import { eq } from "drizzle-orm";
import { db } from "../../core/db.js";
import { games } from "../../core/schema.js";

export const GamesRepository = {
  findAll: () => db.select().from(games).all(),
  findById: (id: number) =>
    db.select().from(games).where(eq(games.id, id)).get(),
  create: (data: { name: string; weight?: number; image?: string }) =>
    db.insert(games).values(data).returning().get(),
};
