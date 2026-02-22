import { ValidatorInterface } from "@/container/ValidatorInterface"
import { ValidationError } from "@/container/ValidationError"
import { RoundDefinition } from "@/model/RoundDefinition"
import config from "@/config.json"

export class RoundDefinitionValidator implements ValidatorInterface {
  public supports(value: any): boolean {
    return value instanceof RoundDefinition
  }

  public validate(value: RoundDefinition): ValidationError[] {
    const errors: ValidationError[] = []

    if (value.answersCount > config.round.maxAnswers) {
      errors.push(
        new ValidationError(
          `Max answers must be less than ${config.round.maxAnswers} answers.`,
        ),
      )
    }
    if (value.answersCount < config.round.minAnswers) {
      errors.push(
        new ValidationError(
          `Max answers must be greater than ${config.round.minAnswers} answers.`,
        ),
      )
    }

    if (value.scoreMultiplier > config.round.maxMultiplier) {
      errors.push(
        new ValidationError(
          `Max score multiplier must be less than ${config.round.maxMultiplier}.`,
        ),
      )
    }
    if (value.scoreMultiplier < config.round.minMultiplier) {
      errors.push(
        new ValidationError(
          `Min score must be greater than ${config.round.minMultiplier}.`,
        ),
      )
    }

    return errors
  }
}
