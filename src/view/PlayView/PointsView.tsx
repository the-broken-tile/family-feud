import { JSX } from "react"

type Props = {
  points: number
}

export function PointsView({ points }: Props): JSX.Element {
  return (
    <div className="points-container">
      <span className="points">{points}</span>
    </div>
  )
}
