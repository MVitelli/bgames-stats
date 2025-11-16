import { eq } from "drizzle-orm";
import { db } from "../../core/db.js";
import { matches, matchesPlayers } from "../../core/schema.js";

export const MatchesRepository = {
  findAll: () =>
    db.query.matches.findMany({
      with: {
        game: true,
        matchesPlayers: {
          with: {
            player: true,
          },
        },
      },
    }),

  findById: (id: number) =>
    db.query.matches.findFirst({
      where: eq(matches.id, id),
      with: {
        game: true,
        matchesPlayers: {
          with: {
            player: true,
          },
        },
      },
    }),

  create: (data: { gameId: number; matchDate: string }) =>
    db.insert(matches).values(data).returning().get(),

  createMatchPlayer: (data: {
    matchId: number;
    playerId: number;
    result?: "win" | "draw" | "loss";
    score?: number;
  }) => db.insert(matchesPlayers).values(data),

  createMatchPlayers: async (
    matchId: number,
    players: Array<{
      playerId: number;
      result?: "win" | "draw" | "loss";
      score?: number;
    }>
  ) => {
    const values = players.map((p) => ({
      matchId,
      playerId: p.playerId,
      result: p.result,
      score: p.score,
    }));
    return db.insert(matchesPlayers).values(values);
  },
};
