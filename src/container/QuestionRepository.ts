import { Question, SerializedQuestion } from "@/model"
import { Store } from "./Store"

export class QuestionRepository {
  private readonly type: string = Question.name
  constructor(private readonly storage: Store) {}

  public findAll(): Question[] {
    return this.storage
      .findAll<SerializedQuestion>(this.type)
      .map(Question.fromJSON)
  }

  public get(id: string): Question {
    return this.findAll().find(q => q._id === id)!
  }
}
