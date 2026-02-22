import { QuestionDifficulty } from "@/model/QuestionDifficulty"
import { Writeable } from "@/types"
import { Entity } from "@/model/Entity"

export type SerializedRoundDefinition = {
  difficulty: number
  answersCount: number
  scoreMultiplier: number
  _id: string
}

export class RoundDefinition extends Entity {
  constructor(
    public readonly difficulty: QuestionDifficulty,
    public readonly answersCount: number,
    public readonly scoreMultiplier: number,
  ) {
    super()
  }

  public static initial(
    difficulty: QuestionDifficulty = QuestionDifficulty.Easy,
    answersCount: number = 5,
    scoreMultiplier: number = 1,
  ): RoundDefinition {
    return new RoundDefinition(difficulty, answersCount, scoreMultiplier)
  }

  public static fromJSON(r: SerializedRoundDefinition): RoundDefinition {
    const roundDefinition: Writeable<RoundDefinition> = new RoundDefinition(
      r.difficulty as QuestionDifficulty,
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
