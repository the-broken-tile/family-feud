import { AttemptResolverInterface } from "@/container/attempt-resolver/AttemptResolverInterface"
import { AttemptRequest } from "@/container/attempt-resolver/AttemptRequest"
import { Round, RoundAnswer, RoundPhase, Team, Teams } from "@/model"
import { AttemptResult } from "@/container/attempt-resolver/AttemptResult"
import { Store } from "@/container/repository"
import { ScoreCalculator } from "@/container/ScoreCalculator"

export class PlayingAttemptResolver implements AttemptResolverInterface {
  constructor(
    private readonly storage: Store,
    private readonly scoreCalculator: ScoreCalculator,
  ) {}
  public supports({ round: { phase } }: AttemptRequest): boolean {
    return phase === RoundPhase.Playing
  }

  public attempt(
    { word, answers, round, teams }: AttemptRequest,
    answer: RoundAnswer | undefined,
  ): AttemptResult {
    if (answer === undefined) {
      const r: Round = round.addFail(word)
      const t2: Teams = this.handleFailAdded(r, teams)
      this.storage.persist<Round>(r)

      return { round: r, answers, teams: t2, success: false }
    }

    const i: number = answers.findIndex(
      (a: RoundAnswer): boolean => a._id === answer._id,
    )
    const a: RoundAnswer = answer.reveal(true)
    const roundAnswers: RoundAnswer[] = [
      ...answers.slice(0, i),
      a,
      ...answers.slice(i + 1),
    ]
    this.storage.persist<RoundAnswer>(a)
    let r: Round = round
    if (roundAnswers.every((a: RoundAnswer): boolean => a.revealed)) {
      return this.finishRound({ round: r, answers: roundAnswers, teams })
    }

    return {
      round: r,
      answers: roundAnswers,
      teams,
      success: true,
    }
  }

  private handleFailAdded({ fails }: Round, teams: Teams): Teams {
    if (fails.length < 3) {
      return teams
    }

    const t2: Teams = [
      // Switch active team
      teams[0].activate(!teams[0].active),
      teams[1].activate(!teams[1].active),
    ]
    this.storage.persist<Team>(...t2)

    return t2
  }

  private finishRound({
    round,
    answers,
    teams,
  }: Omit<AttemptRequest, "word">): AttemptResult {
    const r: Round = round.setPhase(RoundPhase.Finished)
    this.storage.persist<Round>(r)

    const points: number = this.scoreCalculator.getPoints(answers, round)
    const t: Teams = [
      teams[0].active ? teams[0].addPoints(points) : teams[0],
      teams[1].active ? teams[1].addPoints(points) : teams[0],
    ]
    this.storage.persist<Team>(...t)

    return {
      round,
      answers,
      teams: t,
      success: true,
    }
  }
}
