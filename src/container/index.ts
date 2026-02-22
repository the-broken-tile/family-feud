import { QuestionParser } from "./QuestionParser"
import { generateId } from "./generateId"
import {
  GameRepository,
  SeasonRepository,
  QuestionRepository,
  Store,
  TeamRepository,
  RoundDefinitionRepository,
} from "./repository"
import {
  Validator,
  TeamValidator,
  SeasonValidator,
  RoundDefinitionValidator,
  ArrayValidator,
  ValidationError,
} from "./validation"
import { GameManager } from "./GameManager"

const storage: Store = new Store(window.localStorage)
const questionRepository: QuestionRepository = new QuestionRepository(storage)
const questionParser: QuestionParser = new QuestionParser()
const seasonRepository: SeasonRepository = new SeasonRepository(storage)
const gameRepository: GameRepository = new GameRepository(
  seasonRepository,
  storage,
)
const teamRepository: TeamRepository = new TeamRepository(storage)
const roundDefinitionRepository: RoundDefinitionRepository =
  new RoundDefinitionRepository(storage)

const validator = new Validator([
  new TeamValidator(),
  new SeasonValidator(),
  new RoundDefinitionValidator(),
  new ArrayValidator(),
])
const gameFactory = new GameManager(questionRepository)

// export type ValidationError

export {
  generateId,
  storage,
  gameRepository,
  questionRepository,
  questionParser,
  seasonRepository,
  validator,
  gameFactory,
  teamRepository,
  roundDefinitionRepository,
  ValidationError,
}
