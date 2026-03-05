import { Game, Question, Round, RoundDefinition, Season } from "@/model"
import {
  QuestionRepository,
  RoundDefinitionRepository,
  Store,
} from "@/container/repository"
import { RoundFactory, TeamsFactory } from "."
import { pickRandom } from "@/container/pickRandom"

export class GameFactory {
  constructor(
    private readonly storage: Store,
    private readonly teamsFactory: TeamsFactory,
    private readonly questionRepository: QuestionRepository,
    private readonly roundDefinitionRepository: RoundDefinitionRepository,
    private readonly roundFactory: RoundFactory,
  ) {}
  public build(season: Season): Game {
    const game: Game = new Game(season)
    this.storage.persist(game)

    this.createRounds(game)
    this.teamsFactory.build(game)

    return game
  }

  private createRounds(game: Game): void {
    // previousQuestionIds -> from other games in the season
    let questions: Question[] = this.questionRepository.findAll()
    // .filter(q => !previousQuestionIds.includes(q._id))

    this.roundDefinitionRepository
      .findAllByGame(game)
      .forEach((definition: RoundDefinition): void => {
        const questionsForDifficulty: Question[] = questions.filter(
          (q: Question): boolean => q.difficulty === definition.difficulty,
        )

        if (questionsForDifficulty.length === 0) {
          throw new Error("Not enough questions found.")
        }

        const question: Question = pickRandom<Question>(questionsForDifficulty)
        questions = questions.filter(
          (q: Question): boolean => q._id !== question._id,
        )

        this.roundFactory.build(game, question, definition)
      })
  }
}
