import { ValidatorInterface } from "@/container/ValidatorInterface"
import { ValidationError } from "@/container/ValidationError"

export class ArrayValidator implements ValidatorInterface {
  private validator!: ValidatorInterface

  public setValidator(validator: ValidatorInterface): void {
    this.validator = validator
  }

  public supports(value: any): boolean {
    return Array.isArray(value)
  }

  public validate(value: Array<any>): ValidationError[] {
    const errors: ValidationError[] = []
    for (const v of value) {
      errors.push(...this.validator.validate(v))
    }

    return errors
  }
}
