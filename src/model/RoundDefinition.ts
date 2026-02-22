import { QuestionDifficulty } from "@/model/QuestionDifficulty"
import { v4 } from "uuid"
import { Writeable } from "@/types"
import { IdInterface } from "@/model/IdInterface"

export type SerializedRoundDefinition = {
  difficulties: number
  answersCount: number
  scoreMultiplier: number
  _id: string
}

export class RoundDefinition implements IdInterface {
  public readonly _id: string
  constructor(
    public readonly difficulty: QuestionDifficulty,
    public readonly answersCount: number,
    public readonly scoreMultiplier: number,
  ) {
    this._id = v4()
  }

  public static fromJSON(r: SerializedRoundDefinition): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      r.difficulties as QuestionDifficulty,
      r.answersCount,
      r.scoreMultiplier,
    )
    roundDefinition._id = r._id

    return roundDefinition
  }

  public setDifficulty(difficulty: QuestionDifficulty): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      difficulty,
      this.answersCount,
      this.scoreMultiplier,
    )
    roundDefinition._id = this._id

    return roundDefinition
  }

  public setAnswersCount(answersCount: number): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      this.difficulty,
      answersCount,
      this.scoreMultiplier,
    )
    roundDefinition._id = this._id

    return roundDefinition
  }

  public setScoreMultiplier(scoreMultiplier: number): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      this.difficulty,
      this.answersCount,
      scoreMultiplier,
    )
    roundDefinition._id = this._id

    return roundDefinition
  }
}
