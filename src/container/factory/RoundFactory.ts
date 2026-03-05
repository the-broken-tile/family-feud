import { Game, Question, Round, RoundDefinition } from "@/model"
import { Store } from "@/container/repository"

export class RoundFactory {
  constructor(private readonly storage: Store) {}
  public build(
    game: Game,
    question: Question,
    definition: RoundDefinition,
  ): Round {
    const round: Round = new Round(
      game,
      question,
      definition.scoreMultiplier,
      definition.answersCount,
    )
    this.storage.persist(round)

    return round
  }
}
