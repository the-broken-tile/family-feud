import { Store } from "@/container/repository/Store"
import {
  Answer,
  Question,
  Round,
  RoundAnswer,
  SerializedRoundAnswer,
} from "@/model"
import { QuestionRepository } from "@/container/repository/QuestionRepository"

export class RoundAnswerRepository {
  constructor(
    private store: Store,
    private questionRepository: QuestionRepository,
  ) {}

  public findAllByRound(round: Round): RoundAnswer[] {
    const answers: RoundAnswer[] = this.store
      .findAll<SerializedRoundAnswer>(RoundAnswer.name)
      .filter(a => a._roundId === round._id)
      .map(s => RoundAnswer.fromJSON(s, round))
      .sort((b, a): number => b.number - a.number)

    if (answers.length > 0) {
      return answers
    }

    // or create
    const question: Question = this.questionRepository.get(round._questionId)
    const roundAnswers: RoundAnswer[] = question.answers
      .map(
        (a: Answer, i: number): RoundAnswer =>
          RoundAnswer.create(a, round, i + 1),
      )
      .slice(0, round.answersCount)
    this.store.persist(...roundAnswers)

    return roundAnswers
  }
}
