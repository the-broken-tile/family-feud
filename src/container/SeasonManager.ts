import { Question, RoundDefinition, Season } from "@/model"
import {
  QuestionRepository,
  RoundDefinitionRepository,
  Store,
} from "@/container/repository"
import { GameFactory } from "@/container/factory"

export class SeasonManager {
  constructor(
    private readonly questionRepository: QuestionRepository,
    private readonly roundDefinitionRepository: RoundDefinitionRepository,
    private readonly storage: Store,
    private readonly gameFactory: GameFactory,
  ) {}
  public start(season: Season): Season {
    if (season.totalGames === undefined) {
      // Nothing to start.
      return season
    }

    const { totalGames } = season
    const roundDefinitions: RoundDefinition[] =
      this.roundDefinitionRepository.findAllBySeason(season)
    const questions: Question[] = this.questionRepository.findAll()

    if (totalGames * roundDefinitions.length > questions.length) {
      throw new Error(
        `Not enough questions for ${roundDefinitions.length} rounds X ${totalGames} games.`,
      )
    }

    for (let i: number = 0; i < totalGames; i++) {
      this.gameFactory.build(season)
    }

    const s: Season = season.start()
    this.storage.persist(s)

    return s
  }
}
