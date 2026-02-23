import { JSX } from "react"

type Props = {
  number: number
}

export function NumberBadge({ number }: Props): JSX.Element {
  return <span className="badge">{number}</span>
}
