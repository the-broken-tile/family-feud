import { Game, Season } from "@/model"
import { QuestionRepository } from "@/container/QuestionRepository"

export class GameFactory {
  constructor(private questionRepository: QuestionRepository) {}

  public create(season: Season): Game {
    // @todo populate questions
    // const usedQuestions: string[] = season.games
    // .map
    // (g: Game):
    // ()
    return new Game(season)
  }
}
