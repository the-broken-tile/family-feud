import { Answer } from "./Answer"
import { Entity } from "./Entity"

export class Question extends Entity {
  constructor(
    public readonly text: string,
    public readonly answers: Answer[],
  ) {
    super()
  }

  public static fromJSON(q: Record<string, any>): Question {
    const result: Question = new Question(q.text, q.answers)
    Object.assign(result, q)

    return result
  }
}
