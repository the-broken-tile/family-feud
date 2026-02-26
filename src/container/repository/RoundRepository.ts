import { Store } from "@/container/repository/Store"
import { Game, Round } from "@/model"
import { SerializedRound } from "@/model/Round"
import { QuestionRepository } from "@/container/repository/QuestionRepository"

export class RoundRepository {
  constructor(
    private readonly store: Store,
    private readonly questionRepository: QuestionRepository,
  ) {}

  public findAllByGame(game: Game): Round[] {
    return this.store
      .findAll<SerializedRound>(Round.name)
      .filter(r => r._gameId === game._id)
      .map(r =>
        Round.fromJSON(r, game, this.questionRepository.get(r._questionId)),
      )
  }

  public findActiveByGame(game: Game): Round {
    return this.findAllByGame(game).find(
      r => r.ended === undefined && r.started !== undefined,
    )!
  }

  public findNextRound(round: Round): Round | undefined {
    const allRounds: Round[] = this.findAllByGame(round.game)
    const i: number = allRounds.findIndex(r => r._id === round._id) + 1

    return allRounds[i]
  }
}
