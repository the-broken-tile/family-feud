import { InputEvent, JSX, useEffect, useState } from "react"
import { Season } from "../../model/Season"
import { seasonRepository, storage } from "../../container"
import { UpdateSeasonForm } from "./UpdateSeasonForm"
import "./seasons.css"

export function SeasonsView(): JSX.Element {
  const [seasons, setSeasons] = useState<Season[]>([])
  const [newSeasonName, setNewSeasonName] = useState<string>("")
  const [addingSeason, setAddingSeason] = useState<boolean>(false)

  useEffect((): void => {
    setSeasons(seasonRepository.findAll())
  }, [])

  const createNewSeason = (): void => {
    setAddingSeason(true)
  }

  const handleAddNewSeason = (): void => {
    const season: Season = new Season(newSeasonName, [])
    storage.persist(season)
    setSeasons([...seasons, season])
    setAddingSeason(false)
    setNewSeasonName("")
  }

  const handleUpdateNewSeasonName = (e: InputEvent<HTMLInputElement>): void => {
    setNewSeasonName(e.currentTarget.value)
  }

  const handleDeleteSeason = (season: Season): void => {
    const newSeasons: Season[] = seasons.filter(
      (s: Season): boolean => s.id !== season.id,
    )
    setSeasons(newSeasons)
    storage.delete(season)
  }

  const handleUpdateSeason = (s: Season): void => {
    storage.persist(s)
    setSeasons(seasonRepository.findAll())
  }

  return (
    <ul>
      {seasons.map(
        (season: Season, key: number): JSX.Element => (
          <li key={key} className="season">
            <UpdateSeasonForm
              season={season}
              onDelete={handleDeleteSeason}
              onUpdate={handleUpdateSeason}
            />
          </li>
        ),
      )}
      <li>
        {addingSeason ?
          <form onSubmit={handleAddNewSeason}>
            <label>
              Season name:{" "}
              <input
                value={newSeasonName}
                onInput={handleUpdateNewSeasonName}
              />
            </label>
          </form>
        : <button onClick={createNewSeason}>Create a new season</button>}
      </li>
    </ul>
  )
}
