import { QuestionParser } from "./QuestionParser"
import { generateId } from "./generateId"
import {
  GameRepository,
  SeasonRepository,
  QuestionRepository,
  Store,
  TeamRepository,
  RoundDefinitionRepository,
  RoundRepository,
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
import { RoundAnswerRepository } from "@/container/repository/RoundAnswerRepository"
import { AnswerMatcher } from "@/container/AnswerMatcher"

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
const roundAnswerRepository: RoundAnswerRepository = new RoundAnswerRepository(
  storage,
  questionRepository,
)

const validator = new Validator([
  new TeamValidator(),
  new SeasonValidator(),
  new RoundDefinitionValidator(),
  new ArrayValidator(),
])

const roundRepository: RoundRepository = new RoundRepository(
  storage,
  questionRepository,
)

const gameManager = new GameManager(
  questionRepository,
  roundDefinitionRepository,
  roundRepository,
)

const answerMatcher: AnswerMatcher = new AnswerMatcher(["a", "an", "the", "to"])

// export type ValidationError

export {
  generateId,
  storage,
  gameRepository,
  questionRepository,
  questionParser,
  seasonRepository,
  validator,
  gameManager,
  teamRepository,
  roundDefinitionRepository,
  roundRepository,
  roundAnswerRepository,
  answerMatcher,
  ValidationError,
}
