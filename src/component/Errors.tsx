import { JSX } from "react"
import { ValidationError } from "@/container/validation"

type Props = {
  errors: ValidationError[] | string[]
}

export function Errors({ errors }: Props): JSX.Element {
  return (
    <ul className="errors">
      {errors.map(
        (e: ValidationError | string, key: number): JSX.Element => (
          <li key={key}>{typeof e === "string" ? e : e.message}</li>
        ),
      )}
    </ul>
  )
}
