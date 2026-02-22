import { Game, Season } from "@/model"
import { SeasonRepository } from "./SeasonRepository"

export class GameRepository {
  constructor(private readonly seasonRepository: SeasonRepository) {}

  public get(id: string): Game {
    return this.seasonRepository
      .findAll()
      .map((season: Season): Game[] => season.games)
      .flat()
      .find(g => g.id === id) as Game
  }
}
