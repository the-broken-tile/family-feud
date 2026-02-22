import { Team } from "@/model"
import { ValidatorInterface } from "./ValidatorInterface"
import { ValidationError } from "./ValidationError"

export class TeamValidator implements ValidatorInterface {
  public supports(value: any): boolean {
    return value instanceof Team
  }

  public validate(value: Team): ValidationError[] {
    if (value.name.trim() === "") {
      return [new ValidationError("Team name cannot be empty")]
    }

    return []
  }
}
