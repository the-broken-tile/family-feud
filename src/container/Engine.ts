import { Game, Round, RoundAnswer, Team } from "@/model"
import { RoundRepository, Store } from "@/container/repository"
import { RoundPhase } from "@/model/RoundPhase"
import { AnswerMatcher } from "@/container/AnswerMatcher"
import { Teams } from "@/container/factory/TeamsFactory"

export type AttemptResult = {
  round: Round
  answers: RoundAnswer[]
  teams: [Team, Team]
  success: boolean
}

type RevealAnswerResult = {
  round: Round
  answers: RoundAnswer[]
}

type FailAddedResult = {
  round: Round
  teams: Teams
}

export class Engine {
  constructor(
    private readonly storage: Store,
    private readonly answerMatcher: AnswerMatcher,
    private readonly roundRepository: RoundRepository,
  ) {}

  public startGame(game: Game): Game {
    const g: Game = game.start()
    const round: Round = this.roundRepository.getFirstByGame(game)

    round.start()
    this.storage.persist<Round>(round)
    this.storage.persist<Game>(g)

    return g
  }

  public revealAnswer(
    answer: RoundAnswer,
    answers: RoundAnswer[],
  ): RevealAnswerResult {
    const round: Round = answer.round
    if (round.phase !== RoundPhase.Revealing || answer.revealed) {
      return { round, answers }
    }

    const i: number = answers.findIndex(
      (a: RoundAnswer): boolean => a._id === answer._id,
    )

    const roundAnswer: RoundAnswer = answer.reveal(false)
    this.storage.persist<RoundAnswer>(roundAnswer)

    const roundAnswers: RoundAnswer[] = [
      ...answers.slice(0, i),
      roundAnswer,
      ...answers.slice(i + 1),
    ]

    const r: Round = this.checkAndEndRevealing(round, roundAnswers)
    this.storage.persist<Round>(r)

    return { round: r, answers: roundAnswers }
  }

  public removeFail(word: string, round: Round): Round {
    const r: Round = round.removeFail(word)
    this.storage.persist<Round>(r)

    return r
  }

  public attempt(
    word: string,
    answers: RoundAnswer[],
    round: Round,
    teams: [Team, Team],
  ): AttemptResult {
    let phase: RoundPhase = round.phase
    let t: Teams = [...teams]

    if (phase !== RoundPhase.Stealing && phase !== RoundPhase.Playing) {
      throw new Error(`Can't guess in phase ${phase}.`)
    }

    const foundAnswer: RoundAnswer | undefined = answers
      .filter((a: RoundAnswer): boolean => !a.revealed)
      .find((a: RoundAnswer): boolean =>
        this.answerMatcher.match(word, [a.answer, ...a.alt]),
      )

    if (foundAnswer !== undefined) {
      const i: number = answers.findIndex(
        (a: RoundAnswer): boolean => a._id === foundAnswer._id,
      )
      const a: RoundAnswer = foundAnswer.reveal()
      const roundAnswers: RoundAnswer[] = [
        ...answers.slice(0, i),
        a,
        ...answers.slice(i + 1),
      ]
      this.storage.persist<RoundAnswer>(a)

      if (
        roundAnswers.every((a: RoundAnswer): boolean => a.revealed) ||
        phase === RoundPhase.Stealing
      ) {
        phase = RoundPhase.Finished
      }

      if (phase === RoundPhase.Finished) {
        const points: number = this.getPoints(roundAnswers, round)
        t = teams.map((team: Team): Team => {
          if (!team.active) {
            return team
          }

          return team.addPoints(points)
        }) as Teams
      }

      return {
        round: round.setPhase(phase),
        answers: roundAnswers,
        teams: t,
        success: true,
      }
    }

    const { round: r, teams: t2 } = this.handleFailAdded(round.addFail(word), t)

    this.storage.persist<Round>(r)
    this.storage.persist<Team>(...t2)

    return { round: r, answers, teams: t, success: false }
  }

  public getPoints(answers: RoundAnswer[], round: Round): number {
    return (
      round.scoreMultiplier *
      answers
        .filter((a: RoundAnswer): boolean => a.revealed && a.answered)
        .map((a: RoundAnswer): number => a.count)
        .reduce((a: number, b: number): number => a + b, 0)
    )
  }

  private checkAndEndRevealing(round: Round, answers: RoundAnswer[]): Round {
    if (answers.every(a => a.revealed)) {
      return round.setPhase(RoundPhase.Finished)
    }

    return round
  }

  private handleFailAdded(round: Round, teams: Teams): FailAddedResult {
    if (round.fails.length < 3) {
      return { round, teams }
    }

    if (round.fails.length === 4) {
      return {
        round,
        teams: [teams[0].activate(false), teams[1].activate(false)],
      }
    }

    return {
      round,
      teams: [
        // Switch playing team
        teams[0].activate(!teams[0].active),
        teams[1].activate(!teams[1].active),
      ],
    }
  }
}
