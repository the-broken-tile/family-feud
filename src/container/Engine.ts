import { GameManager } from "@/container/GameManager"
import { RoundManager } from "@/container/RoundManager"
import { Game, Round, RoundAnswer, Team } from "@/model"
import { Store } from "@/container/repository"
import { RoundPhase } from "@/model/RoundPhase"
import { AnswerMatcher } from "@/container/AnswerMatcher"

export class Engine {
  constructor(
    private readonly gameManager: GameManager,
    private readonly roundManager: RoundManager,
    private readonly storage: Store,
    private readonly answerMatcher: AnswerMatcher,
  ) {}

  public startGame(game: Game): Game {
    const g: Game = game.start()
    const [round, ...rounds]: Round[] = this.gameManager.startGame(game)

    round.start()
    this.storage.persist(rounds)
    this.storage.persist(round)
    this.storage.persist(g)

    return g
  }

  public revealAnswer(
    answer: RoundAnswer,
    answers: RoundAnswer[],
  ): [Round, RoundAnswer[]] {
    const round: Round = answer.round
    if (round.phase !== RoundPhase.Revealing || answer.revealed) {
      return [round, answers]
    }

    const i: number = answers.findIndex(
      (a: RoundAnswer): boolean => a._id === answer._id,
    )

    const roundAnswer: RoundAnswer = answer.reveal(false)
    this.storage.persist(roundAnswer)

    const roundAnswers: RoundAnswer[] = [
      ...answers.slice(0, i),
      roundAnswer,
      ...answers.slice(i + 1),
    ]

    const r: Round = this.checkAndEndRevealing(round, roundAnswers)
    this.storage.persist(r)

    return [r, roundAnswers]
  }

  public removeFail(word: string, round: Round): Round {
    const r: Round = round.removeFail(word)
    this.storage.persist(r)

    return r
  }

  public attempt(
    word: string,
    answers: RoundAnswer[],
    round: Round,
    teams: Team[],
  ): [Round, RoundAnswer[], Team[], boolean] {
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
      this.storage.persist(a)

      // @todo play music
      // @todo check if all revealed

      return [round, roundAnswers, teams, true]
    }

    const [r, t] = this.handleFailAdded(round.addFail(word), teams)
    // @todo play music
    // @todo check if 3rd fail

    this.storage.persist(r)
    this.storage.persist(t)

    return [r, answers, t, false]
  }

  private checkAndEndRevealing(round: Round, answers: RoundAnswer[]): Round {
    if (answers.every(a => a.revealed)) {
      return round.setPhase(RoundPhase.Finished)
    }

    return round
  }

  private handleFailAdded(round: Round, teams: Team[]): [Round, Team[]] {
    if (round.fails.length < 3) {
      return [round, teams]
    }

    // Switch playing team
    const t: [Team, Team] = [
      teams[0].activate(!teams[0].active),
      teams[1].activate(!teams[1].active),
    ]

    return [round, t]
  }
}
