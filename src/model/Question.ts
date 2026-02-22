import { Writeable } from "@/types"
import {
  Answer,
  SerializedAnswer,
  Entity,
  QuestionDifficulty,
  IdInterface,
} from "."

export type SerializedQuestion = IdInterface & {
  created: string
  text: string
  answers: SerializedAnswer[]
  difficulty: number
}

export class Question extends Entity {
  public readonly answers: Answer[]
  public readonly created: Date
  constructor(
    public readonly text: string,
    answers: Answer[],
    public readonly difficulty: QuestionDifficulty,
  ) {
    super()
    this.answers = answers.sort(
      (a: Answer, b: Answer): number => b.count - a.count,
    )
    this.created = new Date()
  }

  public static fromJSON(q: SerializedQuestion): Question {
    const question: Writeable<Question> = new Question(
      q.text,
      q.answers.map(Answer.fromJSON),
      q.difficulty,
    )
    question._id = q._id
    question.created = new Date(q.created)

    return question
  }
}
