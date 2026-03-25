import { Round, RoundAnswer, RoundPhase, Team, Teams } from "@/model"
import { AttemptRequest, AttemptResult, AttemptResolverInterface } from "."
import { Store } from "@/container/repository"
import { ScoreCalculator } from "@/container/ScoreCalculator"

export class StealingAttemptResolver implements AttemptResolverInterface {
  constructor(
    private readonly storage: Store,
    private readonly scoreCalculator: ScoreCalculator,
  ) {}
  public supports({ round: { phase } }: AttemptRequest): boolean {
    return phase === RoundPhase.Stealing
  }

  public attempt(
    { word, answers, round, teams }: AttemptRequest,
    answer: RoundAnswer | undefined,
  ): AttemptResult {
    if (answer === undefined) {
      const r: Round = round.addFail(word)

      this.storage.persist<Round>(r)

      return this.addPoints({ round: r, answers, teams, success: false })
    }

    const i: number = answers.findIndex(
      (a: RoundAnswer): boolean => a._id === answer._id,
    )
    const a: RoundAnswer = answer.reveal(true)
    const roundAnswers: RoundAnswer[] = [
      ...answers.slice(0, 1),
      a,
      ...answers.slice(i + 1),
    ]
    this.storage.persist<RoundAnswer>(a)
    const phase: RoundPhase =
      roundAnswers.every((a: RoundAnswer): boolean => a.revealed) ?
        RoundPhase.Finished
      : RoundPhase.Revealing
    const r: Round = round.setPhase(phase)

    return this.addPoints({
      round: r,
      answers: roundAnswers,
      teams,
      success: true,
    })
  }

  private addPoints({
    round,
    answers,
    teams,
    success,
  }: AttemptResult): AttemptResult {
    const points: number = this.scoreCalculator.getPoints(answers, round)

    const t2: Teams = teams.map((t: Team): Team => {
      if (t.active && success) {
        // active/stealing team has successfully stolen, add to them.
        return t.activate(false).addPoints(points)
      }

      if (!t.active && !success) {
        // inactive/defending teams gets their points on fail.
        return t.activate(false).addPoints(points)
      }

      return t.activate(false)
    }) as Teams

    this.storage.persist<Team>(...t2)

    return {
      round,
      answers,
      teams: t2,
      success,
    }
  }
}
