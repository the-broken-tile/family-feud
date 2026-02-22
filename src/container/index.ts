import { Store } from "./Store"
import { QuestionRepository } from "./QuestionRepository"
import { QuestionParser } from "./QuestionParser"
import { GameRepository } from "./GameRepository"
import { SeasonRepository } from "./SeasonRepository"
import { Validator } from "./Validator"
import { TeamValidator } from "./TeamValidator"
import { GameFactory } from "./GameFactory"
import { SeasonValidator } from "@/container/SeasonValidator"
import { RoundDefinitionValidator } from "@/container/RoundDefinitionValidator"
import { ArrayValidator } from "@/container/ArrayValidator"
import { TeamRepository } from "@/container/TeamRepository"
export type { ValidationError } from "./ValidationError"

const storage: Store = new Store(window.localStorage)
const questionRepository: QuestionRepository = new QuestionRepository(storage)
const questionParser: QuestionParser = new QuestionParser()
const seasonRepository: SeasonRepository = new SeasonRepository(storage)
const gameRepository: GameRepository = new GameRepository(
  seasonRepository,
  storage,
)
const teamRepository: TeamRepository = new TeamRepository(storage)

const validator = new Validator([
  new TeamValidator(),
  new SeasonValidator(),
  new RoundDefinitionValidator(),
  new ArrayValidator(),
])
const gameFactory = new GameFactory(questionRepository)

export {
  storage,
  gameRepository,
  questionRepository,
  questionParser,
  seasonRepository,
  validator,
  gameFactory,
  teamRepository,
}
