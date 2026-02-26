import { Entity, Game, Question } from "."
import { Writeable } from "@/types"
import { RoundPhase } from "@/model/RoundPhase"

export type SerializedRound = {
  _id: string
  _gameId: string
  _questionId: string
  scoreMultiplier: number
  answersCount: number
  started?: string
  ended?: string
  startingTeamId?: string
  fails: string[]
  phase: string
  questionShown: boolean
}

export class Round extends Entity {
  public readonly started?: Date
  public readonly ended?: Date
  public readonly startingTeamId: string | undefined = undefined
  public readonly fails: string[] = []
  public readonly phase: RoundPhase = RoundPhase.Created
  public readonly questionShown: boolean = false

  constructor(
    public readonly game: Game,
    public readonly question: Question,
    public readonly scoreMultiplier: number,
    public readonly answersCount: number,
  ) {
    super()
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
    round.started = r.started === undefined ? undefined : new Date(r.started)
    round.ended = r.ended === undefined ? undefined : new Date(r.ended)
    round.fails = r.fails
    round.phase = r.phase as RoundPhase
    round.questionShown = r.questionShown

    return round
  }

  public addFail(word: string): Round {
    const r: Writeable<Round> = new Round(
      this.game,
      this.question,
      this.scoreMultiplier,
      this.answersCount,
    )

    r.fails = [...this.fails, word]
    if (r.fails.length === 3) {
      r.phase = RoundPhase.Stealing
    } else if (r.fails.length === 4) {
      r.phase = RoundPhase.Revealing
    }
    r.startingTeamId = this.startingTeamId
    r._id = this._id
    r.started = this.started
    r.phase = this.phase
    r.questionShown = this.questionShown

    return r
  }

  public removeFail(word: string): Round {
    const r: Writeable<Round> = new Round(
      this.game,
      this.question,
      this.scoreMultiplier,
      this.answersCount,
    )

    r.fails = this.fails.filter(w => w !== word)
    r.startingTeamId = this.startingTeamId
    r._id = this._id
    r.started = this.started
    r.phase = this.phase
    r.questionShown = this.questionShown

    if (this.fails.length === 3) {
      // Revert to playing
      r.phase = RoundPhase.Playing
    }

    return r
  }

  public start(): Round {
    const r: Writeable<Round> = new Round(
      this.game,
      this.question,
      this.scoreMultiplier,
      this.answersCount,
    )

    r.fails = [...this.fails]
    r.startingTeamId = this.startingTeamId
    r._id = this._id
    r.started = new Date()
    r.phase = RoundPhase.Initial

    return r
  }

  public setPhase(phase: RoundPhase): Round {
    const r: Writeable<Round> = new Round(
      this.game,
      this.question,
      this.scoreMultiplier,
      this.answersCount,
    )

    r.fails = [...this.fails]
    r.startingTeamId = this.startingTeamId
    r._id = this._id
    r.started = this.started
    r.phase = phase
    r.questionShown = this.questionShown

    if (phase === RoundPhase.Finished) {
      r.ended = new Date()
    }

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
      started: this.started?.toISOString(),
      ended: this.ended?.toISOString(),
      startingTeamId: this.startingTeamId,
      fails: this.fails,
      phase: this.phase,
      questionShown: this.questionShown,
    }
  }
}
