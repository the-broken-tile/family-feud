import { Round, RoundAnswer, Teams } from "@/model"

export type AttemptResult = {
  answers: RoundAnswer[]
  round: Round
  teams: Teams
  success: boolean
}
