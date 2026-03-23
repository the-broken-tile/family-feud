import { Store, SeasonRepository, RoundRepository, TeamRepository } from "."
import { Game, Round, RoundAnswer, Season, SerializedGame, Team } from "@/model"
import { RoundAnswerRepository } from "@/container/repository/RoundAnswerRepository"

type FindByPredicate = {
  ended?: boolean
  season?: Season
}

export class GameRepository {
  constructor(
    private readonly seasonRepository: SeasonRepository,
    private readonly store: Store,
    private readonly roundRepository: RoundRepository,
    private readonly roundAnswerRepository: RoundAnswerRepository,
    private readonly teamRepository: TeamRepository,
  ) {}

  public get(id: string): Game {
    return this.findAll().find(g => g._id === id)!
  }

  public findAll(): Game[] {
    return this.store
      .findAll<SerializedGame>(Game.name)
      .map(this.deserialize.bind(this))
  }

  private deserialize(g: SerializedGame): Game {
    return Game.fromJSON(g, this.seasonRepository.get(g._seasonId))
  }

  public findBy(predicate: FindByPredicate): Game[] {
    return this.findAll().filter((g: Game): boolean => {
      let match: boolean = true
      if (predicate.ended !== undefined) {
        match &&= (g.ended !== undefined) === predicate.ended
      }

      if (predicate.season !== undefined) {
        match &&= g.season._id === predicate.season._id
      }

      return match
    })
  }

  public delete(game: Game): void {
    this.store.delete<Game>(game)
    const rounds: Round[] = this.roundRepository.findAllByGame(game)
    for (const round of rounds) {
      this.store.delete<RoundAnswer>(
        ...this.roundAnswerRepository.findAllByRound(round),
      )
    }
    this.store.delete<Round>(...rounds)
    this.store.delete<Team>(...this.teamRepository.findByGame(game))
  }
}
