import { GamesRepository } from "./games.repository.js";

export const GamesService = {
  list: () => GamesRepository.findAll(),
  getById: (id: number) => GamesRepository.findById(id),
  create: (payload: { name: string; weight?: number; image?: string }) =>
    GamesRepository.create(payload),
};
