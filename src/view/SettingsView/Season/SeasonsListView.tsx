import { JSX, useEffect, useState } from "react"
import { Link } from "react-router"
import { Season } from "@/model"
import { seasonRepository, storage } from "@/container"
import { CreateSeasonForm } from "@/view/SettingsView/Season/CreateSeasonForm"
import { SeasonInfo } from "@/view/SettingsView/Season/SeasonInfo"
import "./seasons.css"

export function SeasonsListView(): JSX.Element {
  const [seasons, setSeasons] = useState<Season[]>([])
  const [addingSeason, setAddingSeason] = useState<boolean>(false)

  useEffect((): void => {
    setSeasons(seasonRepository.findAll())
  }, [])

  const toggleSeasonCreation: VoidFunction = (): void => {
    setAddingSeason((prev: boolean): boolean => !prev)
  }

  const handleAddNewSeason = (season: Season): void => {
    storage.persist(season)
    setSeasons([...seasons, season])
    setAddingSeason(false)
  }

  return (
    <ul>
      {seasons.map(
        (season: Season, key: number): JSX.Element => (
          <li key={key} className="season">
            <Link to={`/settings/seasons/${season._id}`}>✏️</Link>
            <SeasonInfo season={season} />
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
