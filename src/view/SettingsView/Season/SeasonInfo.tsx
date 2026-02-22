import { JSX } from "react"
import { Game, Season } from "@/model"
import { gameRepository } from "@/container"

type Props = {
  season: Season
}

export function SeasonInfo({ season }: Props): JSX.Element {
  const games: Game[] = gameRepository.findBy({ season })

  return (
    <>
      <span className="season-name">{season.name}</span>
      <span className="season-game">{games.length} games</span>
    </>
  )
}
