import { AttemptRequest, AttemptResolverInterface, AttemptResult } from "."
import { Store } from "@/container/repository"
import { RoundAnswer, RoundPhase } from "@/model"

export class InitialAttemptResolver implements AttemptResolverInterface {
  constructor(private readonly storage: Store) {}

  public supports({ round: { phase } }: AttemptRequest): boolean {
    return phase === RoundPhase.Initial
  }

  public attempt(
    { answers, round, teams }: AttemptRequest,
    answer: RoundAnswer | undefined,
  ): AttemptResult {
    if (answer === undefined) {
      return {
        round,
        answers,
        teams,
        success: false,
      }
    }

    const i: number = answers.findIndex(a => a._id === answer._id)
    const a: RoundAnswer = answer.reveal(true)
    const roundAnswers: RoundAnswer[] = [
      ...answers.slice(0, i),
      a,
      ...answers.slice(i + 1),
    ]
    this.storage.persist<RoundAnswer>(a)

    return {
      round,
      answers: roundAnswers,
      teams: teams,
      success: true,
    }
  }
}
