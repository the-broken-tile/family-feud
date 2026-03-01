import { JSX, useEffect, useState } from "react"
import { Game, Round, RoundAnswer, Team } from "@/model"
import {
  answerMatcher,
  engine,
  roundAnswerRepository,
  roundManager,
  roundRepository,
  settings,
  storage,
  teamRepository,
} from "@/container"
import { TeamView } from "@/view/PlayView/TeamView"
import "./play.css"
import { QuestionView } from "@/view/PlayView/QuestionView"
import { useBodyClassName } from "@/hooks/BodyClassNameContext"
import { Loading } from "@/component/Loading"
import { GameInput } from "@/view/PlayView/GameInput"
import { FailsInfo } from "@/view/PlayView/FailsInfo"
import { RoundPhase } from "@/model/RoundPhase"

type Props = {
  game: Game
  onEnd: (game: Game) => void
}

export function PlayView({ game, onEnd }: Props): JSX.Element {
  const [teams, setTeams] = useState<[Team, Team] | null>(null)
  const [round, setRound] = useState<Round | null>(null)
  const [answers, setAnswers] = useState<RoundAnswer[]>([])
  const [adminMode, setAdminMode] = useState<boolean>(false)

  useBodyClassName("playing", settings.get<string>("theme") ?? "default")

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

  useEffect((): void => {
    if (round === null || round.fails.length < 3 || teams === null) {
      return
    }

    if (round.fails.length === 4 && round.phase === RoundPhase.Stealing) {
      setRound(round.setPhase(RoundPhase.Revealing))
      // const [g, nextRound] = roundManager.endRound(round, answers)
      // if (nextRound !== undefined) {
      //   setRound(nextRound)
      //
      //   return
      // }
      //
      // onEnd(g)

      //@todo end round, show all answers, maybe similar to admin mode - click to reveal
    }

    // @todo one more guess for the newly active team
    // @todo on successful guess with 3 fails - end round?
  }, [round?.fails])

  useEffect((): void => {
    if (
      round === null ||
      answers.filter(r => r.revealed).length !== round.answersCount
    ) {
      return
    }

    // All solved.
    setRound(roundManager.completeRound(round))
  }, [answers, round])

  if (round === null || teams === null) {
    return <Loading />
  }

  const toggleAdmin: VoidFunction = (): void => {
    setAdminMode(prev => !prev)
  }

  const handleSubmit = (input: string): void => {
    const [r, roundAnswers, t] = engine.attempt(input, answers, round, teams)

    setAnswers(roundAnswers)
    setRound(r)
  }

  const getPoints = (): number => {
    return (
      round.scoreMultiplier *
      answers
        .filter(a => a.revealed && a.answered)
        .map(a => a.count)
        .reduce((a: number, b: number) => a + b, 0)
    )
  }

  const handleFailClick = (word: string) => {
    if (!adminMode) {
      return
    }

    const r: Round = engine.removeFail(word, round)

    setAdminMode(false)
    setRound(r)
  }

  const handleTeamClick = (index: number): void => {
    const selectActiveTeam = (index: number): void => {
      const otherIndex: number = 1 - index
      const team: Team = teams[index].activate()
      const otherTeam: Team = teams[otherIndex].activate(false)
      storage.persist([team, otherTeam])
      setTeams(index === 0 ? [team, otherTeam] : [otherTeam, team])
    }

    if (adminMode) {
      selectActiveTeam(index)
      setAdminMode(false)

      return
    }

    if (teams.some(t => t.active)) {
      return
    }

    // Initial selection:
    selectActiveTeam(index)
    const r: Round = round.setPhase(RoundPhase.Playing)
    setRound(r)
    storage.persist(r)
  }

  const handleAnswerClick = (answer: RoundAnswer): void => {
    const [r, a] = engine.revealAnswer(answer, answers)

    setRound(r)
    setAnswers(a)
  }

  return (
    <div id="playing-area">
      <TeamView team={teams[0]} onClick={(): void => handleTeamClick(0)}>
        {round.phase}
      </TeamView>
      <div>
        <FailsInfo
          fails={round.fails}
          onClick={handleFailClick}
          showWords={adminMode}
        />
        <QuestionView
          question={round.question}
          answers={answers}
          onClick={handleAnswerClick}
        />
        <div>Points: {getPoints()}</div>
      </div>
      <TeamView team={teams[1]} onClick={(): void => handleTeamClick(1)} />
      <span id="question-id">
        <span>{round.question._id}</span>
      </span>
      <GameInput onSubmit={handleSubmit} />
      <span
        id="admin-mode"
        onClick={toggleAdmin}
        className={adminMode ? "active" : ""}
      >
        ⚙️
      </span>
    </div>
  )
}
