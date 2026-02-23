import { JSX, useEffect, useState } from "react"
import { Game, Round, RoundAnswer, Team } from "@/model"
import {
  answerMatcher,
  roundAnswerRepository,
  roundRepository,
  storage,
  teamRepository,
} from "@/container"
import { TeamView } from "@/view/PlayView/TeamView"
import "./play.css"
import { QuestionView } from "@/view/PlayView/QuestionView"
import { useBodyClassName } from "@/hooks/BodyClassNameContext"
import { Loading } from "@/component/Loading"
import { GameInput } from "@/view/PlayView/GameInput"

type Props = {
  game: Game
}

export function PlayView({ game }: Props): JSX.Element {
  const [teams, setTeams] = useState<[Team, Team] | null>(null)
  const [round, setRound] = useState<Round | null>(null)
  const [answers, setAnswers] = useState<RoundAnswer[]>([])

  useBodyClassName("playing")

  useEffect((): void => {
    setTeams(teamRepository.findByGame(game))
  }, [game])

  useEffect((): void => {
    setRound(roundRepository.findActiveByGame(game))
  }, [game])

  useEffect((): void => {
    if (round === null) {
      return
    }

    setAnswers(roundAnswerRepository.findAllByRound(round))
  }, [round])

  const handleSubmit = (input: string): void => {
    if (round === null) {
      return
    }

    const foundAnswer = answers
      .filter((a: RoundAnswer): boolean => !a.revealed)
      .find((a: RoundAnswer): boolean => answerMatcher.match(a.answer, input))

    if (foundAnswer !== undefined) {
      return
    }

    const r: Round = round.addFail()
    storage.persist(r)
    setRound(r)
  }

  if (round === null || teams === null) {
    return <Loading />
  }

  return (
    <div id="playing-area">
      <TeamView team={teams[0]} />
      <div>
        <div>{round.fails}</div>
        <QuestionView question={round.question} answers={answers} />
      </div>
      <TeamView team={teams[1]} />
      <GameInput onSubmit={handleSubmit} />
    </div>
  )
}
