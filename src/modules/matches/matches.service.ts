import { MatchesRepository } from "./matches.repository.js";

export const MatchesService = {
  list: async () => {
    const matches = await MatchesRepository.findAll();
    return matches.map((match) => ({
      id: match.id,
      date: new Date(match.matchDate),
      game: match.game,
      playersResults: match.matchesPlayers.map((mp) => ({
        player: mp.player,
        result: mp.result,
        score: mp.score,
      })),
    }));
  },

  getById: async (id: number) => {
    const match = await MatchesRepository.findById(id);
    if (!match) {
      throw new Error("Match not found");
    }
    return {
      id: match.id,
      date: new Date(match.matchDate),
      game: match.game,
      playersResults: match.matchesPlayers.map((mp) => ({
        player: mp.player,
        result: mp.result,
        score: mp.score,
      })),
    };
  },

  create: async (payload: {
    gameId: number;
    matchDate: string;
    players: Array<{
      playerId: number;
      result?: "win" | "draw" | "loss";
      score?: number;
    }>;
  }) => {
    const match = await MatchesRepository.create({
      gameId: payload.gameId,
      matchDate: payload.matchDate,
    });

    if (payload.players && payload.players.length > 0) {
      await MatchesRepository.createMatchPlayers(match.id, payload.players);
    }

    return MatchesService.getById(match.id);
  },
};
