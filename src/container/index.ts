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
  SeasonQuestionRepository,
  RoundAnswerRepository,
} from "./repository"
import {
  Validator,
  TeamValidator,
  SeasonValidator,
  RoundDefinitionValidator,
  ArrayValidator,
  ValidationError,
} from "./validation"
import {
  GameFactory,
  TeamsFactory,
  RoundFactory,
  SeasonFactory,
} from "./factory"
import { AnswerMatcher } from "@/container/AnswerMatcher"
import { RoundManager } from "@/container/RoundManager"
import { Engine } from "@/container/Engine"
import { SeasonManager } from "@/container/SeasonManager"
import { Settings } from "@/container/Settings"
import config from "@/config.json"
import { ScoreCalculator } from "@/container/ScoreCalculator"
import ModeManager from "@/container/ModeManager"
import EventBus from "@/container/event/EventBus"

const storage: Store = new Store(window.localStorage)
const modeManager: ModeManager = new ModeManager()
const eventBus: EventBus = new EventBus(
  modeManager,
  new BroadcastChannel("family-feud"),
)
const settings: Settings = new Settings(window.localStorage)
const questionRepository: QuestionRepository = new QuestionRepository(storage)
const questionParser: QuestionParser = new QuestionParser()
const teamRepository: TeamRepository = new TeamRepository(storage)
const roundDefinitionRepository: RoundDefinitionRepository =
  new RoundDefinitionRepository(storage)
const seasonRepository: SeasonRepository = new SeasonRepository(
  storage,
  roundDefinitionRepository,
)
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

const gameRepository: GameRepository = new GameRepository(
  seasonRepository,
  storage,
  roundRepository,
  roundAnswerRepository,
  teamRepository,
)

const seasonQuestionRepository: SeasonQuestionRepository =
  new SeasonQuestionRepository(
    questionRepository,
    gameRepository,
    roundRepository,
  )

const teamsFactory: TeamsFactory = new TeamsFactory(storage)
const roundFactory: RoundFactory = new RoundFactory(storage)
const seasonFactory: SeasonFactory = new SeasonFactory(seasonRepository)
const gameFactory: GameFactory = new GameFactory(
  storage,
  teamsFactory,
  questionRepository,
  roundDefinitionRepository,
  roundFactory,
)

const seasonManager: SeasonManager = new SeasonManager(
  questionRepository,
  roundDefinitionRepository,
  storage,
  gameFactory,
)

const roundManager: RoundManager = new RoundManager(storage, roundRepository)
const answerMatcher: AnswerMatcher = new AnswerMatcher(config.ignoredWords)

const scoreCalculator = new ScoreCalculator()
const engine: Engine = new Engine(
  storage,
  answerMatcher,
  roundRepository,
  scoreCalculator,
)

export {
  generateId,
  engine,
  storage,
  gameRepository,
  questionRepository,
  questionParser,
  seasonRepository,
  seasonQuestionRepository,
  validator,
  teamRepository,
  roundDefinitionRepository,
  roundRepository,
  roundAnswerRepository,
  answerMatcher,
  roundManager,
  seasonManager,
  settings,
  gameFactory,
  seasonFactory,
  ValidationError,
  scoreCalculator,
  modeManager,
  eventBus,
}
