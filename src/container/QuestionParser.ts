import { Answer, Question, QuestionDifficulty } from "@/model"

export class QuestionParser {
  public parse(
    question: string,
    difficulty: QuestionDifficulty,
    payload: string,
  ): Question {
    return new Question(question, this.parseAnswers(payload), difficulty)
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

  public export(answers: Answer[]): string {
    return answers
      .map(a => `${a.text}\t${a.count}\t${a.alt.join(";")}`)
      .join("\n")
  }
}
