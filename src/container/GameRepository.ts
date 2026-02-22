import { Game, Season, SerializedGame } from "@/model"
import { SeasonRepository } from "./SeasonRepository"
import { Store } from "@/container/Store"

type FindByPredicate = {
  ended?: boolean
  season?: Season
}

export class GameRepository {
  constructor(
    private readonly seasonRepository: SeasonRepository,
    private readonly store: Store,
  ) {}

  public get(id: string): Game {
    return this.findAll().find(g => g._id === id)!
  }

  public findAll(): Game[] {
    return this.store
      .findAll<SerializedGame>(Game.name)
      .map(g => Game.fromJSON(g, this.seasonRepository.get(g._seasonId)))
  }

  public findBy(predicate: FindByPredicate): Game[] {
    return this.findAll().filter((g: Game): boolean => {
      let match: boolean = true
      if (predicate.ended !== undefined) {
        match &&= (g.ended !== undefined) === predicate.ended
      }

      if (predicate.season !== undefined) {
        match &&= g.season === predicate.season
      }

      return match
    })
  }
}
