import { ValidatorInterface, ValidationError } from "."
import { Season } from "@/model"

export class SeasonValidator implements ValidatorInterface {
  public supports(value: any): boolean {
    return value instanceof Season
  }

  public validate(value: Season): ValidationError[] {
    const errors: ValidationError[] = []
    if (value.name.trim() === "") {
      errors.push(new ValidationError("Name is required"))
    }

    return errors
  }
}
