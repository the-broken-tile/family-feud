import { GameRepository, QuestionRepository, RoundRepository } from "."
import { Game, Question, Round, Season } from "@/model"

export class SeasonQuestionRepository {
  constructor(
    private readonly questionRepository: QuestionRepository,
    private readonly gameRepository: GameRepository,
    private readonly roundRepository: RoundRepository,
  ) {}

  public findAllBySeason(season: Season): Question[] {
    const games: Game[] = this.gameRepository.findBy({ season })

    const rounds: Round[] = []

    for (const game of games) {
      rounds.push(...this.roundRepository.findAllByGame(game))
    }

    return rounds.map((round: Round): Question => {
      return this.questionRepository.get(round._questionId)
    })
  }
}
