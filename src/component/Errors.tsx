import { JSX } from "react"
import { ValidationError } from "@/container/ValidationError"

type Props = {
  errors: ValidationError[]
}

export function Errors({ errors }: Props): JSX.Element {
  return (
    <ul className="errors">
      {errors.map(
        (e: ValidationError, key: number): JSX.Element => (
          <li key={key}>{e.message}</li>
        ),
      )}
    </ul>
  )
}
