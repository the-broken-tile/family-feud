import { JSX, useEffect, useState } from "react"
import { Game, Round, RoundAnswer, RoundPhase, Team, Teams } from "@/model"
import {
  engine,
  roundAnswerRepository,
  roundManager,
  roundRepository,
  settings,
  storage,
  teamRepository,
  eventBus,
  modeManager,
} from "@/container"
import { TeamView } from "@/view/PlayView/TeamView"
import { useAttemptResolver, useBodyClassName } from "@/hooks"
import { Loading } from "@/component/Loading"
import { GameInput } from "@/view/PlayView/GameInput"
import { FailsInfo } from "@/view/PlayView/FailsInfo"
import { AnswersView } from "./AnswersView"
import { PointsView } from "@/view/PlayView/PointsView"
import { QuestionView } from "@/view/PlayView/QuestionView"
import { SoundEffects, useSoundEffects } from "@/view/PlayView/useSoundEffects"
import "./play.css"
import fullscreen from "./media/fullscreen.svg"
import { WinScreen } from "@/view/PlayView/WinScreen"
import { ScoreMultiplierView } from "@/view/PlayView/ScoreMultiplierView"
import PingEvent from "@/container/event/PingEvent"
import mode from "@/model/Mode"

type Props = {
  game: Game
  onEnd: (game: Game) => void
}

export function PlayView({ game, onEnd }: Props): JSX.Element {
  const [teams, setTeams] = useState<Teams | null>(null)
  const [round, setRound] = useState<Round | null>(null)
  const [nextRound, setNextRound] = useState<Round | null>(null)
  const [answers, setAnswers] = useState<RoundAnswer[]>([])
  const [adminMode, setAdminMode] = useState<boolean>(false)
  const soundEffects: SoundEffects = useSoundEffects()
  const [mode, setMode] = useState(modeManager.mode)

  const { attempt } = useAttemptResolver({
    answers,
    // By the time this is used, these are loaded.
    round: round!,
    teams: teams!,
  })
  useBodyClassName(
    round?.phase === RoundPhase.Finished && nextRound === null ?
      "game-over"
    : "playing",
    settings.get<string>("theme") ?? "default",
  )

  useEffect((): void => {
    eventBus.register(PingEvent.eventName, (event: PingEvent): void => {
      const { stamps } = event
      if (stamps.length === 1) {
        // modeManager.mode = "standalone"
        setMode("standalone")

        return
      }

      modeManager.mode = stamps.indexOf(eventBus.id) === 0 ? "host" : "guest"
      setMode(modeManager.mode)
    })

    eventBus.dispatch(new PingEvent())
  }, [])

  // Find teams by game.
  useEffect((): void => {
    setTeams(teamRepository.findByGame(game))
  }, [game])

  // Set current round by game.
  useEffect((): void => {
    setRound(
      roundRepository.findFirstUnfinished(game) ??
        roundRepository.findLastUnfinishedByGame(game) ??
        roundRepository.findLastRound(game),
    )
  }, [game])

  // Set next round.
  useEffect((): void => {
    if (round === null) {
      return
    }

    setNextRound(roundRepository.findNextRound(round))
  }, [round])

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

  if (round === null || teams === null) {
    return <Loading />
  }

  const toggleAdmin: VoidFunction = (): void => {
    setAdminMode(prev => !prev)
  }

  const handleSubmit = (input: string): boolean => {
    if (!round.questionShown || input.trim() === "") {
      // Let's not try to answer until we actually see the question.
      return false
    }

    const { answers: a, round: r, teams: t, success } = attempt(input)
    success ? soundEffects.success() : soundEffects.buzz()

    setAnswers(a)
    setRound(r)
    setTeams(t)

    return true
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

  const handleTeamClick = (index: 0 | 1): void => {
    const selectActiveTeam = (index: number): void => {
      if (teams[index].active) {
        // Noop.
        return
      }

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

    if (teams.some((t: Team): boolean => t.active)) {
      return
    }

    // Initial selection:
    selectActiveTeam(index)
    const r: Round = round
      .setPhase(RoundPhase.Playing)
      .removeFail(...round.fails)
    storage.persist(r)
    setRound(r)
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
    if (nextRound === null) {
      return
    }

    const n: Round = nextRound.start()
    storage.persist(n)
    setRound(n)
  }

  if (round.phase === RoundPhase.Finished && nextRound === null) {
    return <WinScreen teams={teams} />
  }

  const maxFailsDisplayed = (): number => {
    if (
      round.phase === RoundPhase.Finished ||
      round.phase === RoundPhase.Revealing
    ) {
      return 0
    }

    return teams.every((t: Team): boolean => !t.active) ? 1 : 3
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
            max={maxFailsDisplayed()}
          />
          <PointsView points={getPoints()} />
          <AnswersView answers={answers} onClick={handleAnswerClick} />
          <QuestionView
            question={round.question.text}
            visible={round.questionShown}
            onClick={handleShowQuestion}
          />
          <ScoreMultiplierView scoreMultiplier={round.scoreMultiplier} />
        </div>
      </div>
      <TeamView team={teams[1]} onClick={(): void => handleTeamClick(1)} />
      <span className="bottom-left-info">
        {(settings.get("debug") ?? false) && <span>{round.phase}</span>}
        <span>{round.question._id}</span>
        <span>{mode}</span>
        {(settings.get("debug") ?? false) && <span>r: {round._id}</span>}
      </span>
      <footer>
        {round.phase === RoundPhase.Finished && nextRound !== null ?
          <div>
            <button type="button" onClick={handleNextRoundClick}>
              Next round
            </button>
          </div>
        : <GameInput onSubmit={handleSubmit} />}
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
