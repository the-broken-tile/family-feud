import { Round, RoundAnswer } from "@/model"

export class ScoreCalculator {
  public getPoints(answers: RoundAnswer[], round: Round): number {
    return (
      round.scoreMultiplier *
      answers
        .filter((a: RoundAnswer): boolean => a.revealed && a.answered)
        .map((a: RoundAnswer): number => a.count)
        .reduce((a: number, b: number): number => a + b, 0)
    )
  }
}
