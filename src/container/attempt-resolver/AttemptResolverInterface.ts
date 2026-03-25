import { AttemptRequest, AttemptResult } from "."
import { RoundAnswer } from "@/model"

export interface AttemptResolverInterface {
  supports(request: AttemptRequest): boolean
  attempt(
    request: AttemptRequest,
    answer: RoundAnswer | undefined,
  ): AttemptResult
}
