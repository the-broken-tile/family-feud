import { ValidatorInterface } from "@/container/ValidatorInterface"
import { ValidationError } from "@/container/ValidationError"
import { Season } from "@/model"

export class SeasonValidator implements ValidatorInterface {
  private validator!: ValidatorInterface

  public setValidator(validator: ValidatorInterface): void {
    this.validator = validator
  }

  public supports(value: any): boolean {
    return value instanceof Season
  }

  public validate(value: Season): ValidationError[] {
    const errors: ValidationError[] = []
    if (value.name.trim() === "") {
      errors.push(new ValidationError("Name is required"))
    }

    for (const roundDefinition of value.roundDefinitions) {
      errors.push(...this.validator.validate(roundDefinition))
    }

    return errors
  }
}
