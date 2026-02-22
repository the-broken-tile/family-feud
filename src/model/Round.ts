import { v4 } from "uuid"
import { Team, RoundQuestion, Question } from "."

export class Round {
  public readonly id: string
  public readonly started: Date
  public readonly ended?: Date
  public readonly question: RoundQuestion
  constructor(
    question: Question,
    public readonly startingTeam: Team,
    public readonly activeTeam: Team,
    public readonly fails: number = 0,
  ) {
    this.id = v4()
    this.started = new Date()
    this.question = new RoundQuestion(question)
  }
}
