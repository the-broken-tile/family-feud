import { Question } from "../model/Question"
import { Answer } from "../model/Answer"

export class QuestionParser {
  public parse(question: string, payload: string): Question {
    return new Question(question, this.parseAnswers(payload))
  }

  private parseAnswers(payload: string): Answer[] {
    return payload
      .split("\n")
      .map((line: string): Answer => this.parseAnswer(line))
  }

  private parseAnswer(line: string): Answer {
    const [text, count, ...rest] = line.split("\t")

    return new Answer(text, Number.parseInt(count), rest)
  }
}
