import { Game, Question, Round, RoundDefinition, Season } from "@/model"
import { GameManager } from "@/container/GameManager"
import {
  QuestionRepository,
  RoundDefinitionRepository,
  Store,
} from "@/container/repository"

export class SeasonManager {
  constructor(
    private readonly gameManager: GameManager,
    private readonly questionRepository: QuestionRepository,
    private readonly roundDefinitionRepository: RoundDefinitionRepository,
    private readonly storage: Store,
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

    const rounds: Round[] = []
    const games: Game[] = []
    for (let i: number = 0; i < totalGames; i++) {
      games[i] = new Game(season)
      rounds.push(...this.gameManager.startGame(games[i]))
    }

    const s: Season = season.start()
    this.storage.persist(rounds)
    this.storage.persist(games)
    this.storage.persist(s)

    return s
  }
}
