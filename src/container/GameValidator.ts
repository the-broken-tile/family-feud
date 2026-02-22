import { Game, Team } from "@/model"
import { QuestionRepository } from "./QuestionRepository"
import { ValidationError } from "./ValidationError"
import { ValidatorInterface } from "./ValidatorInterface"

export class GameValidator implements ValidatorInterface {
  private validator!: ValidatorInterface
  constructor(private readonly questionRepository: QuestionRepository) {}

  public setValidator(validator: ValidatorInterface): void {
    this.validator = validator
  }

  public supports(value: any): boolean {
    return value instanceof Game
  }

  public validate(game: Game): ValidationError[] {
    // const availableQuestionsCount: number =
    //   this.questionRepository.findAll().length

    const errors: ValidationError[] = []
    // if (game.rounds > availableQuestionsCount) {
    //   errors.push(
    //     new ValidationError(
    //       `Not enough questions for the game, rounds must be ${availableQuestionsCount} or less`,
    //     ),
    //   )
    // }

    game.teams.forEach((team: Team): void => {
      errors.push(...this.validator.validate(team))
    })

    return errors
  }
}
