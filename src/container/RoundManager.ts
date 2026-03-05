import { Game, Round, RoundAnswer } from "@/model"
import { RoundRepository, Store } from "@/container/repository"
import { RoundPhase } from "@/model/RoundPhase"

export class RoundManager {
  constructor(
    private readonly store: Store,
    private readonly roundRepository: RoundRepository,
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
    this.store.persist<Round>(r)

    if (r.phase === RoundPhase.Finished) {
      const nextRound: Round | undefined =
        this.roundRepository.findNextRound(round)

      if (nextRound !== undefined) {
        this.store.persist<Round>(nextRound)
        return [nextRound.game, nextRound]
      }

      const g: Game = round.game.end()
      this.store.persist<Game>(g)

      return [g, undefined]
    }

    return [r.game, r]
  }
}
