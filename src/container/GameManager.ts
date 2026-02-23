import { Game, Question, Round, RoundDefinition } from "@/model"
import {
  QuestionRepository,
  RoundDefinitionRepository,
  RoundRepository,
} from "@/container/repository"
import { pickRandom } from "@/container/pickRandom"

export class GameManager {
  constructor(
    private questionRepository: QuestionRepository,
    private roundDefinitionRepository: RoundDefinitionRepository,
    private roundRepository: RoundRepository,
  ) {}

  public startRound(game: Game): Round {
    const definitions: RoundDefinition[] =
      this.roundDefinitionRepository.findAllByGame(game)

    const previousQuestionIds: string[] = this.roundRepository
      .findAllByGame(game)
      .map(r => r._questionId)
    const definition: RoundDefinition = definitions[previousQuestionIds.length]

    const questions: Question[] = this.questionRepository
      .findAll()
      .filter(q => !previousQuestionIds.includes(q._id))
      .filter(q => q.difficulty === definition.difficulty) // @todo move to repo

    return new Round(
      game,
      pickRandom<Question>(questions),
      definition.scoreMultiplier,
      definition.answersCount,
    )
  }
}
