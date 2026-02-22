import { ValidationError } from "./ValidationError"

export interface ValidatorInterface {
  supports(value: any): boolean
  validate(value: any): ValidationError[]
  setValidator?(validator: ValidatorInterface): void
}
