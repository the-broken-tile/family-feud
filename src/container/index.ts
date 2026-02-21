import { Store } from "./Store"
import { QuestionRepository } from "./QuestionRepository"
import { QuestionParser } from "./QuestionParser"

const storage: Store = new Store(window.localStorage)
const questionRepository: QuestionRepository = new QuestionRepository(storage)
const questionParser: QuestionParser = new QuestionParser()

export { storage, questionRepository, questionParser }
