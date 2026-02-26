import { Game, Question, Round, RoundDefinition } from "@/model"
import {
  QuestionRepository,
  RoundDefinitionRepository,
  RoundRepository,
  Store,
} from "@/container/repository"
import { pickRandom } from "@/container/pickRandom"

export class GameManager {
  constructor(
    private questionRepository: QuestionRepository,
    private roundDefinitionRepository: RoundDefinitionRepository,
    private roundRepository: RoundRepository,
    private readonly storage: Store,
  ) {}

  public startGame(game: Game): Round[] {
    const [firstRound, ...rounds] = this.createRounds(game)

    return [firstRound.start(), ...rounds]
  }

  public endGame(game: Game): Game {
    const g: Game = game.end()
    this.storage.persist(g)

    return g
  }

  private createRounds(game: Game): Round[] {
    // previousQuestionIds -> from other games in the season
    let questions: Question[] = this.questionRepository.findAll()
    // .filter(q => !previousQuestionIds.includes(q._id))

    return this.roundDefinitionRepository
      .findAllByGame(game)
      .map((definition: RoundDefinition): Round => {
        const questionsForDifficulty = questions.filter(
          (q: Question): boolean => q.difficulty === definition.difficulty,
        )

        if (questionsForDifficulty.length === 0) {
          throw new Error("Not enough questions found.")
        }

        const question: Question = pickRandom<Question>(questionsForDifficulty)
        questions = questions.filter(q => q._id !== question._id)

        return new Round(
          game,
          question,
          definition.scoreMultiplier,
          definition.answersCount,
        )
      })
  }
}
