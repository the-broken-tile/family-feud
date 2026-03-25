import { AttemptRequest, AttemptResolverInterface, AttemptResult } from "."
import { AnswerMatcher } from "@/container/AnswerMatcher"
import { RoundAnswer } from "@/model"

export class AttemptResolver {
  constructor(
    private readonly answerMatcher: AnswerMatcher,
    private readonly resolvers: AttemptResolverInterface[],
  ) {}
  public attempt(request: AttemptRequest): AttemptResult {
    const foundAnswer: RoundAnswer | undefined = request.answers
      .filter((a: RoundAnswer): boolean => !a.revealed)
      .find((a: RoundAnswer): boolean =>
        this.answerMatcher.match(request.word, [a.answer, ...a.alt]),
      )

    for (const resolver of this.resolvers) {
      if (resolver.supports(request)) {
        return resolver.attempt(request, foundAnswer)
      }
    }

    throw new Error(`Can't guess in phase ${request.round.phase}`)
  }
}
