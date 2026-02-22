import { Answer, SerializedAnswer } from "./Answer"
import { Entity } from "./Entity"

export type SerializedQuestion = Record<string, any> & {
  id: string
  text: string
  answers: SerializedAnswer[]
}

export class Question extends Entity {
  public readonly answers: Answer[]
  constructor(
    public readonly text: string,
    answers: Answer[],
    id?: string,
  ) {
    super(id)
    this.answers = answers.sort(
      (a: Answer, b: Answer): number => b.count - a.count,
    )
  }

  public static fromJSON(q: SerializedQuestion): Question {
    return new Question(q.text, q.answers.map(Answer.fromJSON), q.id)
  }
}
