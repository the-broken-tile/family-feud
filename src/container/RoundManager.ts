import { Game, Round, RoundAnswer } from "@/model"
import { RoundRepository, Store } from "@/container/repository"
import { RoundPhase } from "@/model/RoundPhase"
import { GameManager } from "@/container/GameManager"

export class RoundManager {
  constructor(
    private readonly store: Store,
    private readonly roundRepository: RoundRepository,
    private readonly gameManager: GameManager,
  ) {}
  public completeRound(round: Round): Round {
    return round
  }

  public endRound(
    round: Round,
    answers: RoundAnswer[],
  ): [Game, Round | undefined] {
    const phase: RoundPhase =
      answers.every((a: RoundAnswer): boolean => a.answered) ?
        RoundPhase.Finished
      : RoundPhase.Revealing

    const r: Round = round.setPhase(phase)
    this.store.persist(r)

    if (r.phase === RoundPhase.Finished) {
      const nextRound: Round | undefined =
        this.roundRepository.findNextRound(round)

      if (nextRound !== undefined) {
        this.store.persist(nextRound)
        return [nextRound.game, nextRound]
      }

      return [this.gameManager.endGame(round.game), undefined]
    }

    return [r.game, r]
  }
}
