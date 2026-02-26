import { Round } from "@/model/Round"
import { Entity } from "@/model/Entity"
import { Writeable } from "@/types"
import { Answer } from "@/model/Answer"

export type SerializedRoundAnswer = {
  _id: string
  _roundId: string
  answer: string
  revealed: boolean
  count: number
  number: number
  alt: string[]
  answered: boolean
}

export class RoundAnswer extends Entity {
  public readonly revealed: boolean = false
  public readonly answered: boolean = false

  constructor(
    public readonly round: Round,
    public readonly answer: string,
    public readonly count: number,
    public readonly number: number,
    public readonly alt: string[] = [],
  ) {
    super()
  }

  public get _roundId(): string {
    return this.round._id
  }

  public reveal(answered: boolean = true): RoundAnswer {
    const ra: Writeable<RoundAnswer> = new RoundAnswer(
      this.round,
      this.answer,
      this.count,
      this.number,
      this.alt,
    )
    ra.revealed = true
    ra._id = this._id
    ra.answered = answered

    return ra
  }

  public static create(
    answer: Answer,
    round: Round,
    number: number,
  ): RoundAnswer {
    return new RoundAnswer(round, answer.text, answer.count, number, answer.alt)
  }

  public static fromJSON(r: SerializedRoundAnswer, round: Round): RoundAnswer {
    const ra: Writeable<RoundAnswer> = new RoundAnswer(
      round,
      r.answer,
      r.count,
      r.number,
      r.alt,
    )
    ra._id = r._id
    ra.revealed = r.revealed
    ra.answered = r.answered

    return ra
  }

  public toJSON(): SerializedRoundAnswer {
    return {
      _id: this._id,
      _roundId: this._roundId,
      count: this.count,
      answer: this.answer,
      revealed: this.revealed,
      number: this.number,
      alt: this.alt,
      answered: this.answered,
    }
  }
}
