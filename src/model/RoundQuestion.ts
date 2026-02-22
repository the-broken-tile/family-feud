import { Answer, RoundAnswer, Question } from "."

export class RoundQuestion {
  public readonly question: string
  public readonly answers: RoundAnswer[]
  constructor(question: Question) {
    this.question = question.text
    this.answers = question.answers.map(
      (answer: Answer): RoundAnswer => new RoundAnswer(answer),
    )
  }
}
