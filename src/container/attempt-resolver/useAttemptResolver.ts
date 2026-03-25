import {
  AttemptRequest,
  AttemptResult,
  AttemptResolver,
  InitialAttemptResolver,
  PlayingAttemptResolver,
  StealingAttemptResolver,
} from "."
import { answerMatcher, scoreCalculator, storage } from "@/container"

const attemptResolver: AttemptResolver = new AttemptResolver(answerMatcher, [
  new InitialAttemptResolver(storage),
  new PlayingAttemptResolver(storage, scoreCalculator),
  new StealingAttemptResolver(storage, scoreCalculator),
])

type ReturnType = {
  attempt: (word: string) => AttemptResult
}

export function useAttemptResolver(
  gameState: Omit<AttemptRequest, "word">,
): ReturnType {
  if (gameState === null) {
    return {
      attempt: (): never => {
        throw new Error("No game yet")
      },
    }
  }
  return {
    attempt: (word: string): AttemptResult =>
      attemptResolver.attempt({ word, ...gameState }),
  }
}
