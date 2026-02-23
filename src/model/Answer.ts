import { generateId } from "@/container"
import { Writeable } from "@/types"
import { IdInterface } from "@/model/IdInterface"

export type SerializedAnswer = Record<string, any> & {
  _id: string
  text: string
  count: number
  alt: string[]
}

export class Answer implements IdInterface {
  public readonly _id: string
  constructor(
    public readonly text: string,
    public readonly count: number,
    public readonly alt: string[] = [],
  ) {
    this._id = generateId()
  }

  public setAlt(alt: string[]): Answer {
    const a: Writeable<Answer> = new Answer(this.text, this.count, alt)
    a._id = this._id

    return a
  }

  public setText(text: string): Answer {
    const a: Writeable<Answer> = new Answer(text, this.count, this.alt)
    a._id = this._id

    return a
  }

  public static fromJSON(a: SerializedAnswer): Answer {
    const answer: Writeable<Answer> = new Answer(a.text, a.count, a.alt)

    answer._id = a._id

    return answer
  }
}
