import { Round, RoundAnswer, Teams } from "@/model"

export type AttemptRequest = {
  word: string
  answers: RoundAnswer[]
  round: Round
  teams: Teams
}
