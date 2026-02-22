import { JSX } from "react"
import { Link } from "react-router"
import { Season } from "@/model"
import { seasonRepository } from "@/container"
import { SeasonInfo } from "@/view/SettingsView/Season/SeasonInfo"
import "./seasons.css"

export function SeasonsListView(): JSX.Element {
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
        <Link to="/settings/seasons/new">Create a new season</Link>
      </li>
    </ul>
  )
}
