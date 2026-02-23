import { Entity, Game, Question } from "."
import { Writeable } from "@/types"

export type SerializedRound = {
  _id: string
  _gameId: string
  _questionId: string
  scoreMultiplier: number
  answersCount: number
  started: string
  ended?: string
  startingTeamId?: string
  fails: number
}

export class Round extends Entity {
  public readonly started: Date
  public readonly ended?: Date
  public readonly startingTeamId: string | undefined = undefined
  public readonly fails: number = 0

  constructor(
    public readonly game: Game,
    public readonly question: Question,
    public readonly scoreMultiplier: number,
    public readonly answersCount: number,
  ) {
    super()
    this.started = new Date()
  }

  public get _questionId(): string {
    return this.question._id
  }

  public static fromJSON(
    r: SerializedRound,
    game: Game,
    question: Question,
  ): Round {
    const round: Writeable<Round> = new Round(
      game,
      question,
      r.scoreMultiplier,
      r.answersCount,
    )

    round.startingTeamId = r.startingTeamId
    round._id = r._id
    round.started = new Date(r.started)
    round.ended = r.ended === undefined ? undefined : new Date(r.ended)
    round.fails = r.fails

    return round
  }

  public addFail(): Round {
    const r: Writeable<Round> = new Round(
      this.game,
      this.question,
      this.scoreMultiplier,
      this.answersCount,
    )

    r.fails = this.fails + 1

    r.startingTeamId = this.startingTeamId
    r._id = this._id
    r.started = new Date(this.started)

    return r
  }

  public get _gameId(): string {
    return this.game._id
  }

  public toJSON(): SerializedRound {
    return {
      _id: this._id,
      _gameId: this._gameId,
      _questionId: this._questionId,
      answersCount: this.answersCount,
      scoreMultiplier: this.scoreMultiplier,
      started: this.started.toISOString(),
      ended: this.ended?.toISOString(),
      startingTeamId: this.startingTeamId,
      fails: this.fails,
    }
  }
}
