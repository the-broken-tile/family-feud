import { JSX } from "react"
import { Link, NavigateFunction, useNavigate } from "react-router"
import { Season } from "@/model"
import { seasonFactory, seasonRepository } from "@/container"
import { SeasonInfo } from "@/view/SettingsView/Season/SeasonInfo"
import "./seasons.css"

export function SeasonsListView(): JSX.Element {
  const navigate: NavigateFunction = useNavigate()
  const handleSubmit: VoidFunction = (): void => {
    const season: Season = seasonFactory.build(
      `new season ${new Date().toDateString()}`,
    )
    navigate(`/settings/seasons/${season._id}`)
  }

  return (
    <ul>
      {seasonRepository.findAll().map(
        (season: Season, key: number): JSX.Element => (
          <li key={key} className="season">
            <Link to={`/settings/seasons/${season._id}`}>✏️</Link>
            <SeasonInfo season={season} />
          </li>
        ),
      )}
      <li>
        <form onSubmit={handleSubmit}>
          <button type="submit">Create new session</button>
        </form>
      </li>
    </ul>
  )
}
