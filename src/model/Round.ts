import { RoundAnswer, SerializedRoundAnswer } from "."
import { Writeable } from "@/types"
import { generateId } from "@/container"

export type SerializedRound = {
  id: string
  questionId: string
  question: string
  started: string
  ended?: string
  answers: SerializedRoundAnswer[]
  startingTeamId?: string
  activeTeamId?: string
  fails: number
}

export class Round {
  public readonly id: string
  public readonly started: Date
  public readonly ended?: Date

  constructor(
    public readonly question: string,
    public readonly questionId: string,
    public readonly answers: RoundAnswer[],
    public readonly startingTeamId: string | undefined = undefined,
    public readonly activeTeamId: string | undefined = undefined,
    public readonly fails: number = 0,
  ) {
    this.id = generateId()
    this.started = new Date()
  }

  public static fromJSON(r: SerializedRound): Round {
    const round: Writeable<Round> = new Round(
      r.question,
      r.questionId,
      r.answers.map(RoundAnswer.fromJSON),
      r.startingTeamId,
      r.activeTeamId,
    )
    round.id = r.id
    round.started = new Date(r.started)
    round.ended = r.ended === undefined ? undefined : new Date(r.ended)

    return round
  }

  public toJSON(): SerializedRound {
    return {
      id: this.id,
      questionId: this.questionId,
      question: this.question,
      started: this.started.toDateString(),
      ended: this.ended?.toDateString(),
      answers: this.answers.map(a => a.toJSON()),
      startingTeamId: this.startingTeamId,
      activeTeamId: this.activeTeamId,
      fails: this.fails,
    }
  }
}
