import { Game, Round, SerializedRound } from "@/model"
import { QuestionRepository, Store } from "."

export class RoundRepository {
  constructor(
    private readonly store: Store,
    private readonly questionRepository: QuestionRepository,
  ) {}

  public findAllByGame(game: Game): Round[] {
    return this.store
      .findAll<SerializedRound>(Round.name)
      .filter((r: SerializedRound): boolean => r._gameId === game._id)
      .map(
        (r: SerializedRound): Round =>
          Round.fromJSON(r, game, this.questionRepository.get(r._questionId)),
      )
      .sort((a: Round, b: Round): number => +b.created - +a.created)
  }

  public getFirstByGame(game: Game): Round {
    return this.findAllByGame(game)[0]
  }

  public findActiveByGame(game: Game): Round | undefined {
    return this.findAllByGame(game).find(
      (r: Round): boolean => r.ended === undefined && r.started !== undefined,
    )
  }

  public getLastInactiveByGame(game: Game): Round {
    return this.findAllByGame(game)
      .reverse()
      .find(
        (r: Round): boolean => r.started === undefined && r.ended === undefined,
      )!
  }

  public findNextRound(round: Round): Round | null {
    const allRounds: Round[] = this.findAllByGame(round.game)
    const i: number = allRounds.findIndex(r => r._id === round._id) + 1

    return allRounds[i] ?? null
  }
}
