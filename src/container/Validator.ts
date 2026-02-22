import { ValidatorInterface } from "./ValidatorInterface"
import { ValidationError } from "./ValidationError"

export class Validator implements ValidatorInterface {
  constructor(private readonly validators: ValidatorInterface[]) {
    for (const validator of this.validators) {
      if (validator.setValidator) {
        validator.setValidator(this)
      }
    }
  }
  public supports(): boolean {
    return true
  }

  public validate(value: any): ValidationError[] {
    const errors: ValidationError[] = []
    for (const validator of this.validators) {
      if (validator.supports(value)) {
        errors.push(...validator.validate(value))
      }
    }

    return errors
  }
}
