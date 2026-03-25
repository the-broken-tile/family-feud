import { Game, Round, RoundAnswer, RoundPhase } from "@/model"
import { RoundRepository, Store } from "@/container/repository"

export class RoundManager {
  constructor(
    private readonly store: Store,
    private readonly roundRepository: RoundRepository,
  ) {}
  public completeRound(round: Round): Round {
    return round
  }

  public endRound(round: Round, answers: RoundAnswer[]): [Game, Round | null] {
    const phase: RoundPhase =
      answers.every((a: RoundAnswer): boolean => a.answered) ?
        RoundPhase.Finished
      : RoundPhase.Revealing

    const r: Round = round.setPhase(phase)
    this.store.persist<Round>(r)

    if (r.phase === RoundPhase.Finished) {
      const nextRound: Round | null = this.roundRepository.findNextRound(round)

      if (nextRound !== null) {
        this.store.persist<Round>(nextRound)
        return [nextRound.game, nextRound]
      }

      const g: Game = round.game.end()
      this.store.persist<Game>(g)

      return [g, null]
    }

    return [r.game, r]
  }
}
