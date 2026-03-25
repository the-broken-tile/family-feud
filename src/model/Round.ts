import { Entity, Game, Question, RoundPhase } from "."
import { Writeable } from "@/types"

export type SerializedRound = {
  _id: string
  _gameId: string
  _questionId: string
  scoreMultiplier: number
  answersCount: number
  started?: string
  ended?: string
  created: string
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
  public readonly created: Date = new Date()

  constructor(
    public readonly game: Game,
    public readonly question: Question,
    public readonly scoreMultiplier: number,
    /** @todo is this needed, maybe use the actual answers */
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
    round.created = new Date(r.created)

    return round as Round
  }

  public addFail(word: string): Round {
    let phase: RoundPhase = this.phase
    if (this.fails.length === 2) {
      phase = RoundPhase.Stealing
    } else if (this.fails.length === 3) {
      phase = RoundPhase.Revealing
    }

    return this.update({
      fails: [...this.fails, word],
      phase,
    })
  }

  public removeFail(...word: string[]): Round {
    return this.update({
      fails: this.fails.filter(w => !word.includes(w)),
      // Revert back to playing, if needed.
      phase: this.fails.length === 3 ? this.phase : RoundPhase.Playing,
    })
  }

  public start(): Round {
    return this.update({
      phase: RoundPhase.Initial,
      started: new Date().toISOString(),
    })
  }

  public setPhase(phase: RoundPhase): Round {
    return this.update({
      phase,
      ended:
        phase === RoundPhase.Finished ?
          new Date().toISOString()
        : this.ended?.toISOString(),
    })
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
      created: this.created.toISOString(),
    }
  }

  public showQuestion(show: boolean = true): Round {
    return this.update({
      questionShown: show,
    })
  }

  private update(payload: Partial<SerializedRound>): Round {
    const r: Writeable<Round> = new Round(
      this.game,
      this.question,
      payload.scoreMultiplier ?? this.scoreMultiplier,
      payload.answersCount ?? this.answersCount,
    )
    r._id = this._id

    if (payload.hasOwnProperty("started")) {
      r.started =
        payload.started === undefined ? undefined : new Date(payload.started)
    } else {
      r.started = this.started
    }

    if (payload.hasOwnProperty("ended")) {
      r.ended =
        payload.ended === undefined ? undefined : new Date(payload.ended)
    } else {
      r.ended = this.ended
    }
    r.startingTeamId = payload.startingTeamId ?? this.startingTeamId
    r.fails = payload.fails ?? this.fails
    r.phase = (payload.phase ?? this.phase) as RoundPhase
    r.questionShown = payload.questionShown ?? this.questionShown
    r.created = this.created

    return r as Round
  }
}
