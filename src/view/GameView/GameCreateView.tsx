import { ChangeEvent, JSX, useState } from "react"
import { useNavigate } from "react-router"
import { Game, Season } from "@/model"
import { VoidFunction } from "@/types"
import { seasonRepository, storage } from "@/container"

export function GameCreateView(): JSX.Element {
  const seasons: Season[] = seasonRepository.findAll()

  const [season, setSeason] = useState<Season>(seasons[0])
  const navigate = useNavigate()

  const handleSeasonSelect = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSeason(
      seasons.find((s: Season): boolean => s._id === e.currentTarget.value)!,
    )
  }

  const handleSubmit: VoidFunction = (): void => {
    const game: Game = new Game(season)
    storage.persist(game)

    navigate(`/game/${game._id}`)
  }

  if (seasons.length === 0) {
    return <h3>No seasons exist. Create one first.</h3>
  }

  return (
    <form onSubmit={handleSubmit}>
      <select value={season._id} onChange={handleSeasonSelect}>
        {seasons.map(
          (season: Season, key: number): JSX.Element => (
            <option key={key} value={season._id}>
              {season.name}
            </option>
          ),
        )}
      </select>
      <button type="submit">Create game</button>
    </form>
  )
}
