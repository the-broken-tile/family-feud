import { Game } from "@/model"
import { QuestionRepository } from "@/container/repository"

export class GameManager {
  constructor(private questionRepository: QuestionRepository) {}

  public startRound(game: Game): Game {
    return new Game(game.season)
  }
}
