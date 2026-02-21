import { Question } from "../model/Question"
import { Store } from "./Store"

export class QuestionRepository {
  private readonly type: string = Question.name
  constructor(private readonly storage: Store) {}

  public findAll(): Question[] {
    return this.storage
      .findAll<Question>(this.type)
      .map((q: Question): Question => Question.fromJSON(q))
  }
}
