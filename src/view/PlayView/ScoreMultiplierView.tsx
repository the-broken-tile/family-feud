import { JSX } from "react"

type Props = {
  scoreMultiplier: number
}

export function ScoreMultiplierView({ scoreMultiplier }: Props): JSX.Element {
  return (
    <div
      className={`score-multiplier ${scoreMultiplier === 1 ? "" : "visible"}`}
    >
      x{scoreMultiplier}
    </div>
  )
}
