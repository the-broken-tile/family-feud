import { QuestionDifficulty } from "@/model/QuestionDifficulty"
import { v4 } from "uuid"
import { Writeable } from "@/types"

export type SerializedRoundDefinition = {
  difficulties: number
  answersCount: number
  scoreMultiplier: number
  id: string
}

export class RoundDefinition {
  public readonly id: string
  constructor(
    public readonly difficulty: QuestionDifficulty,
    public readonly answersCount: number,
    public readonly scoreMultiplier: number,
  ) {
    this.id = v4()
  }

  public static fromJSON(r: SerializedRoundDefinition): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      r.difficulties as QuestionDifficulty,
      r.answersCount,
      r.scoreMultiplier,
    )
    roundDefinition.id = r.id

    return roundDefinition
  }

  public setDifficulty(difficulty: QuestionDifficulty): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      difficulty,
      this.answersCount,
      this.scoreMultiplier,
    )
    roundDefinition.id = this.id

    return roundDefinition
  }

  public setAnswersCount(answersCount: number): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      this.difficulty,
      answersCount,
      this.scoreMultiplier,
    )
    roundDefinition.id = this.id

    return roundDefinition
  }

  public setScoreMultiplier(scoreMultiplier: number): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      this.difficulty,
      this.answersCount,
      scoreMultiplier,
    )
    roundDefinition.id = this.id

    return roundDefinition
  }
}
