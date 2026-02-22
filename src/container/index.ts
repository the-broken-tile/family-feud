import { Store } from "./Store"
import { QuestionRepository } from "./QuestionRepository"
import { QuestionParser } from "./QuestionParser"
import { GameRepository } from "./GameRepository"
import { SeasonRepository } from "./SeasonRepository"

const storage: Store = new Store(window.localStorage)
const questionRepository: QuestionRepository = new QuestionRepository(storage)
const questionParser: QuestionParser = new QuestionParser()
const seasonRepository: SeasonRepository = new SeasonRepository(storage)
const gameRepository: GameRepository = new GameRepository(
  storage,
  seasonRepository,
)

export {
  storage,
  gameRepository,
  questionRepository,
  questionParser,
  seasonRepository,
}
