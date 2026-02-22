import { Store } from "./Store"
import { Game } from "../model/Game"
import { SeasonRepository } from "./SeasonRepository"
import { Season } from "../model/Season"

export class GameRepository {
  constructor(
    private readonly store: Store,
    private readonly seasonRepository: SeasonRepository,
  ) {}

  public get(id: string): Game {
    return this.seasonRepository
      .findAll()
      .map((season: Season): Game[] => season.games)
      .flat()
      .find(g => g.id === id) as Game
  }
}
