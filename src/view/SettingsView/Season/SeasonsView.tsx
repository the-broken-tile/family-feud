import { JSX, useEffect, useState } from "react"
import { Season } from "@/model"
import { seasonRepository, storage } from "@/container"
import { UpdateSeasonForm } from "./UpdateSeasonForm"
import { CreateSeasonForm } from "@/view/SettingsView/Season/CreateSeasonForm"
import "./seasons.css"

export function SeasonsView(): JSX.Element {
  const [seasons, setSeasons] = useState<Season[]>([])
  const [addingSeason, setAddingSeason] = useState<boolean>(false)

  useEffect((): void => {
    setSeasons(seasonRepository.findAll())
  }, [])

  const toggleSeasonCreation = (): void => {
    setAddingSeason((prev: boolean): boolean => !prev)
  }

  const handleAddNewSeason = (season: Season): void => {
    storage.persist(season)
    setSeasons([...seasons, season])
    setAddingSeason(false)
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
          <CreateSeasonForm
            onSubmit={handleAddNewSeason}
            onCancel={toggleSeasonCreation}
          />
        : <button onClick={toggleSeasonCreation}>Create a new season</button>}
      </li>
    </ul>
  )
}
