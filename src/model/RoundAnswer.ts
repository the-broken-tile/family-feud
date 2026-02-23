import { Round } from "@/model/Round"
import { Entity } from "@/model/Entity"
import { Writeable } from "@/types"

export type SerializedRoundAnswer = {
  _id: string
  _roundId: string
  answer: string
  revealed: boolean
  count: number
  number: number
}

export class RoundAnswer extends Entity {
  public readonly revealed: boolean = false

  constructor(
    public readonly round: Round,
    public readonly answer: string,
    public readonly count: number,
    public readonly number: number,
  ) {
    super()
  }

  public get _roundId(): string {
    return this.round._id
  }

  public static fromJSON(r: SerializedRoundAnswer, round: Round): RoundAnswer {
    const ra: Writeable<RoundAnswer> = new RoundAnswer(
      round,
      r.answer,
      r.count,
      r.number,
    )
    ra.revealed = r.revealed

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
    }
  }
}
