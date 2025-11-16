import { PlayersRepository } from "./players.repository.js";

export const PlayersService = {
  list: () => PlayersRepository.findAll(),

  getById: async (id: number) => {
    const player = await PlayersRepository.findById(id);
    if (!player) {
      throw new Error("Player not found");
    }
    return player;
  },

  create: (payload: {
    alias: string;
    avatar?: string;
    bggProfile?: string;
    favoriteGameId?: number;
  }) => PlayersRepository.create(payload),
};
