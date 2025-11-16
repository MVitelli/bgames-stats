import { eq } from "drizzle-orm";
import { db } from "../../core/db.js";
import { players } from "../../core/schema.js";

export const PlayersRepository = {
  findAll: () =>
    db.query.players.findMany({
      with: {
        favoriteGame: true,
      },
    }),

  findById: (id: number) =>
    db.query.players.findFirst({
      where: eq(players.id, id),
      with: {
        favoriteGame: true,
      },
    }),

  create: (data: {
    alias: string;
    avatar?: string;
    bggProfile?: string;
    favoriteGameId?: number;
  }) => db.insert(players).values(data).returning().get(),
};
