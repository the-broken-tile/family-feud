import { JSX } from "react"
import { Season } from "../../model/Season"

type Props = {
  season: Season
}

export function SeasonInfo({ season }: Props): JSX.Element {
  return (
    <>
      <span className="season-name">{season.name}</span>
      <span className="season-game">{season.games.length} games</span>
    </>
  )
}
