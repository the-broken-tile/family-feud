import { Store } from "./Store"
import { QuestionRepository } from "./QuestionRepository"
import { QuestionParser } from "./QuestionParser"
import { GameRepository } from "./GameRepository"
import { SeasonRepository } from "./SeasonRepository"
import { GameValidator } from "./GameValidator"
import { Validator } from "./Validator"
import { TeamValidator } from "./TeamValidator"
import { GameFactory } from "./GameFactory"
import { SeasonValidator } from "@/container/SeasonValidator"
import { RoundDefinitionValidator } from "@/container/RoundDefinitionValidator"
export type { ValidationError } from "./ValidationError"

const storage: Store = new Store(window.localStorage)
const questionRepository: QuestionRepository = new QuestionRepository(storage)
const questionParser: QuestionParser = new QuestionParser()
const seasonRepository: SeasonRepository = new SeasonRepository(storage)
const gameRepository: GameRepository = new GameRepository(seasonRepository)

const gameValidator = new GameValidator(questionRepository)
const validator = new Validator([
  gameValidator,
  new TeamValidator(),
  new SeasonValidator(),
  new RoundDefinitionValidator(),
])
const gameFactory = new GameFactory()

export {
  storage,
  gameRepository,
  questionRepository,
  questionParser,
  seasonRepository,
  validator,
  gameFactory,
}
