import { JSX, useEffect, useState } from "react"
import { Game, Round, RoundAnswer, Team } from "@/model"
import {
  engine,
  roundAnswerRepository,
  roundManager,
  roundRepository,
  settings,
  storage,
  teamRepository,
} from "@/container"
import { TeamView } from "@/view/PlayView/TeamView"
import { useBodyClassName } from "@/hooks/BodyClassNameContext"
import { Loading } from "@/component/Loading"
import { GameInput } from "@/view/PlayView/GameInput"
import { FailsInfo } from "@/view/PlayView/FailsInfo"
import { RoundPhase } from "@/model/RoundPhase"
import { AnswersView } from "./AnswersView"
import { PointsView } from "@/view/PlayView/PointsView"
import { QuestionView } from "@/view/PlayView/QuestionView"
import { SoundEffects, useSoundEffects } from "@/view/PlayView/useSoundEffects"
import "./play.css"
import fullscreen from "./media/fullscreen.svg"

type Props = {
  game: Game
  onEnd: (game: Game) => void
}

export function PlayView({ game, onEnd }: Props): JSX.Element {
  const [teams, setTeams] = useState<[Team, Team] | null>(null)
  const [round, setRound] = useState<Round | null>(null)
  const [answers, setAnswers] = useState<RoundAnswer[]>([])
  const [adminMode, setAdminMode] = useState<boolean>(false)
  const [maxFails, setMaxFails] = useState<number>(1)
  const soundEffects: SoundEffects = useSoundEffects()

  useBodyClassName("playing", settings.get<string>("theme") ?? "default")

  // Find teams by game.
  useEffect((): void => {
    setTeams(teamRepository.findByGame(game))
  }, [game])

  // Set current round by game.
  useEffect((): void => {
    setRound(
      roundRepository.findActiveByGame(game) ??
        roundRepository.getLastInactiveByGame(game),
    )
  }, [game])

  // Find questions by round.
  useEffect((): void => {
    if (round === null) {
      return
    }

    setAnswers(roundAnswerRepository.findAllByRound(round))
  }, [round])

  // Update round when all answers were found.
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

  // Update max fails displayed, based on phase/whether there is an active team
  // Only for display purposes.
  useEffect((): void => {
    if (teams === null) {
      return
    }

    if (teams.every(t => !t.active)) {
      setMaxFails(1)

      return
    }

    return setMaxFails(3)
  }, [teams])

  if (round === null || teams === null) {
    return <Loading />
  }

  const toggleAdmin: VoidFunction = (): void => {
    setAdminMode(prev => !prev)
  }

  const handleSubmit = (input: string): void => {
    const {
      answers: a,
      round: r,
      teams: t,
      success,
    } = engine.attempt(input, answers, round, teams)
    if (success) {
      soundEffects.success()
    } else {
      soundEffects.buzz()
    }

    setAnswers(a)
    setRound(r)
    setTeams(t)
  }

  const getPoints = (): number => {
    return engine.getPoints(answers, round)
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
      storage.persist(team, otherTeam)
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
    const r: Round = round
      .setPhase(RoundPhase.Playing)
      .removeFail(...round.fails)
    setRound(r)
    storage.persist(r)
  }

  const handleAnswerClick = (answer: RoundAnswer): void => {
    const { round: r, answers: a } = engine.revealAnswer(answer, answers)

    setRound(r)
    setAnswers(a)
  }

  const handleShowQuestion: VoidFunction = (): void => {
    if (round.questionShown && !adminMode) {
      return
    }

    const r: Round = round.showQuestion(adminMode ? !round.questionShown : true)
    setAdminMode(false)
    setRound(r)
    storage.persist(r)
  }

  const toggleFullscreen: VoidFunction = (): void => {
    if (document.fullscreenElement) {
      document.exitFullscreen()

      return
    }

    document.body.requestFullscreen()
  }

  const handleNextRoundClick: VoidFunction = (): void => {
    const nextRound: Round | undefined = roundRepository.findNextRound(round)

    console.log(nextRound, round)
    debugger
  }

  return (
    <div id="playing-area">
      <TeamView team={teams[0]} onClick={(): void => handleTeamClick(0)} />
      <div>
        <div className="board-view">
          <FailsInfo
            fails={round.fails}
            onClick={handleFailClick}
            showWords={adminMode}
            max={round.phase === RoundPhase.Finished ? 0 : maxFails}
          />
          <PointsView points={getPoints()} />
          <AnswersView answers={answers} onClick={handleAnswerClick} />
          <QuestionView
            question={round.question.text}
            visible={round.questionShown}
            onClick={handleShowQuestion}
          />
        </div>
      </div>
      <TeamView team={teams[1]} onClick={(): void => handleTeamClick(1)} />
      <span id="question-id">
        <span>{round.question._id}</span>
      </span>
      <footer>
        <GameInput onSubmit={handleSubmit} />
        {round.phase === RoundPhase.Finished && (
          <div>
            <button type="button" onClick={handleNextRoundClick}>
              Next round
            </button>
          </div>
        )}
      </footer>
      <div className="settings">
        <img
          id="fullscreen"
          src={fullscreen}
          alt="fullscreen"
          onClick={toggleFullscreen}
        />
        <span
          id="admin-mode"
          onClick={toggleAdmin}
          className={adminMode ? "active" : ""}
        >
          ⚙️
        </span>
      </div>
    </div>
  )
}
