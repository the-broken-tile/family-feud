import { generateId } from "@/container"
import { Writeable } from "@/types"

export type SerializedAnswer = Record<string, any> & {
  id: string
  text: string
  count: number
  alt: string[]
}

export class Answer {
  public readonly id: string
  constructor(
    public readonly text: string,
    public readonly count: number,
    public readonly alt: string[] = [],
  ) {
    this.id = generateId()
  }

  public static fromJSON(a: SerializedAnswer): Answer {
    const answer: Writeable<Answer> = new Answer(a.text, a.count, a.alt)

    answer.id = a.id

    return answer
  }
}
